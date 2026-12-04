(function (global) {
    'use strict';

    function clone(value) {
        return JSON.parse(JSON.stringify(value));
    }

    function localized(value, language, fallback) {
        if (value && typeof value === 'object') return value[language] || value.en || fallback || '';
        return value || fallback || '';
    }

    function slugify(value) {
        return String(value || '')
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            .toLowerCase().replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '').slice(0, 48) || 'item';
    }

    function uniqueId(label, items) {
        const base = slugify(label);
        const existing = new Set(items.map(item => item.id));
        let id = base;
        let suffix = 2;
        while (existing.has(id)) id = `${base}-${suffix++}`;
        return id;
    }

    function safeUrl(value, required) {
        const input = String(value || '').trim();
        if (!input) return required ? 'A URL is required.' : '';
        try {
            const url = new URL(input);
            return ['http:', 'https:'].includes(url.protocol) ? '' : 'Use an http or https URL.';
        } catch (_) {
            return 'Enter a complete URL, including https://.';
        }
    }

    function safeImage(value, required) {
        const input = String(value || '').trim();
        if (!input) return required ? 'An image path is required.' : '';
        if (/^https:\/\//i.test(input)) return '';
        if (!/^images\/[a-z0-9_./ -]+$/i.test(input) || input.includes('..')) {
            return 'Use a relative path inside images/ or a secure https image URL.';
        }
        return '';
    }

    function validate(data) {
        const errors = [];
        if (!data || typeof data !== 'object') return ['The JSON root must be an object.'];
        for (const group of ['projects', 'digitalCards']) {
            if (!Array.isArray(data[group])) errors.push(`${group} must be a list.`);
        }
        if (errors.length) return errors;

        const ids = new Set();
        for (const [group, items] of [['projects', data.projects], ['digitalCards', data.digitalCards]]) {
            items.forEach((item, index) => {
                const where = `${group}[${index + 1}]`;
                if (!item || typeof item !== 'object') { errors.push(`${where} must be an object.`); return; }
                if (!String(item.id || '').trim()) errors.push(`${where}: id is required.`);
                else if (ids.has(item.id)) errors.push(`Duplicate id: ${item.id}.`);
                else ids.add(item.id);

                const title = group === 'projects' ? item.title : item.clientName;
                if (!String(localized(title, 'en')).trim()) errors.push(`${where}: a name/title is required.`);
                if (!String(item.category || '').trim()) errors.push(`${where}: category is required.`);
                const imageError = safeImage(item.image, true);
                if (imageError) errors.push(`${where}: ${imageError}`);
                const urls = group === 'projects' ? [item.liveUrl, item.githubUrl] : [item.liveUrl];
                urls.forEach(url => { const error = safeUrl(url, false); if (error) errors.push(`${where}: ${error}`); });
                if (item.technologies != null && !Array.isArray(item.technologies)) errors.push(`${where}: technologies must be a list.`);
                if (typeof item.published !== 'boolean') errors.push(`${where}: published must be true or false.`);
                if (!Number.isFinite(Number(item.order))) errors.push(`${where}: order must be a number.`);
            });
        }
        return errors;
    }

    global.PortfolioUtils = { clone, localized, slugify, uniqueId, safeUrl, safeImage, validate };
})(window);
