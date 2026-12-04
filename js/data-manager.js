(function (global) {
    'use strict';

    const Utils = global.PortfolioUtils;
    const FILE_NAME = 'portfolio.json';

    function parseAndValidate(text) {
        let data;
        try { data = JSON.parse(text); }
        catch (error) { throw new Error(`Invalid JSON: ${error.message}`); }
        const errors = Utils.validate(data);
        if (errors.length) throw new Error(errors.join('\n'));
        return data;
    }

    async function writeText(handle, text) {
        const writable = await handle.createWritable();
        try { await writable.write(text); }
        finally { await writable.close(); }
    }

    async function ensurePermission(handle) {
        if (typeof handle.queryPermission !== 'function') return true;
        let permission = await handle.queryPermission({ mode: 'readwrite' });
        if (permission !== 'granted' && typeof handle.requestPermission === 'function') {
            permission = await handle.requestPermission({ mode: 'readwrite' });
        }
        return permission === 'granted';
    }

    function download(text, name) {
        const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
        const link = document.createElement('a');
        link.href = url;
        link.download = name;
        link.hidden = true;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    function create(initialData) {
        let data = Utils.clone(initialData);
        return {
            getData: () => Utils.clone(data),
            setData(next) {
                const errors = Utils.validate(next);
                if (errors.length) throw new Error(errors.join('\n'));
                data = Utils.clone(next);
            },
            importText: parseAndValidate,
            async saveToDirectory(root, nextData) {
                const errors = Utils.validate(nextData);
                if (errors.length) throw new Error(errors.join('\n'));
                if (!await ensurePermission(root)) throw new Error('Write permission was not granted.');

                const dataDir = await root.getDirectoryHandle('data', { create: true });
                let existingHandle = null;
                let oldText = null;
                try {
                    existingHandle = await dataDir.getFileHandle(FILE_NAME);
                    oldText = await (await existingHandle.getFile()).text();
                } catch (error) {
                    if (error.name !== 'NotFoundError') throw error;
                }

                let backupName = '';
                if (oldText !== null) {
                    const backupDir = await dataDir.getDirectoryHandle('backups', { create: true });
                    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
                    backupName = `portfolio-${stamp}.json`;
                    const backupHandle = await backupDir.getFileHandle(backupName, { create: true });
                    await writeText(backupHandle, oldText);
                }

                const fileHandle = await dataDir.getFileHandle(FILE_NAME, { create: true });
                await writeText(fileHandle, JSON.stringify(nextData, null, 2) + '\n');
                data = Utils.clone(nextData);
                return { backupName, fileName: FILE_NAME };
            },
            async saveImage(root, kind, file) {
                if (!file || !root) return '';
                if (!await ensurePermission(root)) throw new Error('Write permission was not granted for the image.');
                const safeKind = kind === 'digitalCards' ? 'digital-cards' : 'projects';
                const folder = await root.getDirectoryHandle('images', { create: true });
                const target = await folder.getDirectoryHandle(safeKind, { create: true });
                const cleanName = file.name.normalize('NFKD').replace(/[^a-zA-Z0-9._-]+/g, '-').replace(/^-|-$/g, '') || 'image';
                const base = cleanName.replace(/(\.[^.]+)$/, '');
                const ext = cleanName.match(/\.[^.]+$/)?.[0] || '';
                const outputName = `${base}-${Date.now()}${ext}`;
                const imageHandle = await target.getFileHandle(outputName, { create: true });
                const writable = await imageHandle.createWritable();
                try { await writable.write(file); }
                finally { await writable.close(); }
                return `images/${safeKind}/${outputName}`;
            },
            downloadJSON(nextData, name) {
                const errors = Utils.validate(nextData);
                if (errors.length) throw new Error(errors.join('\n'));
                download(JSON.stringify(nextData, null, 2) + '\n', name || FILE_NAME);
                data = Utils.clone(nextData);
            },
            downloadBackup(name) {
                download(JSON.stringify(data, null, 2) + '\n', name || 'portfolio-backup.json');
            }
        };
    }

    global.PortfolioDataManager = { create, parseAndValidate, download };
})(window);
