(function () {
    'use strict';

    if (!document.documentElement.classList.contains('authenticated')) return;

    const Utils = window.PortfolioUtils;
    const DataManager = window.PortfolioDataManager;
    const $ = selector => document.querySelector(selector);
    const strings = {
        overview: ['Overview', 'Overview'], projects: ['Projects', 'Projects'], digitalCards: ['Digital cards', 'Cartes digitales'],
        empty: ['No items yet. Add your first one.', 'Aucun élément. Ajoutez le premier.'],
        published: ['Published', 'Publié'], draft: ['Draft', 'Brouillon'],
        name: ['Project title', 'Titre du projet'], client: ['Client name', 'Nom du client'],
        business: ['Business name (optional)', 'Entreprise (facultatif)'], description: ['Description', 'Description'],
        category: ['Category', 'Catégorie'], image: ['Image path', 'Chemin de l’image'],
        imageAlt: ['Image description', 'Description de l’image'], url: ['Live URL', 'Lien public'],
        github: ['GitHub URL (optional)', 'Lien GitHub (facultatif)'], technologies: ['Technologies (comma separated)', 'Technologies (séparées par des virgules)'],
        year: ['Year', 'Année'], english: ['English', 'Anglais'], french: ['French', 'Français'],
        select: ['Select an item to edit it, or add a new item.', 'Choisissez un élément ou ajoutez-en un.'],
        addToDraft: ['Add to changes', 'Ajouter aux modifications'], updateDraft: ['Update changes', 'Mettre à jour'],
        chooseImage: ['Choose image', 'Choisir une image'], imageHelp: ['With a project folder selected, this file will be copied into images/. Otherwise copy it there yourself.', 'Avec un dossier projet choisi, cette image sera copiée dans images/. Sinon, copiez-la manuellement.'],
        projectsDesc: ['Add and organize the work shown in your portfolio.', 'Ajoutez et organisez les projets du portfolio.'],
        cardsDesc: ['Manage NFC client cards and their public links.', 'Gérez les cartes NFC et leurs liens publics.'],
        live: ['View live item', 'Ouvrir le lien public']
    };
    let language = document.documentElement.lang === 'fr' ? 'fr' : 'en';
    const text = key => (strings[key] && strings[key][language === 'fr' ? 1 : 0]) || key;
    let manager = null;
    let data = null;
    let rootHandle = null;
    let currentKind = 'projects';
    let selected = null;
    let draft = null;
    let isNewDraft = false;
    let isDirty = false;
    let changeIntent = 'fix: update portfolio content';
    let pendingImageFile = null;
    let pendingImageKind = null;
    let previewObjectUrl = '';
    let draggedId = null;
    let toastTimer = null;

    const getItems = kind => kind === 'projects' ? data.projects : data.digitalCards;
    const itemName = (kind, item) => kind === 'projects'
        ? Utils.localized(item.title, language) || text('name')
        : item.businessName || item.clientName || text('client');
    const safeText = value => String(value == null ? '' : value);

    function notify(message, error) {
        const toast = $('#toast');
        toast.textContent = message;
        toast.classList.toggle('error', Boolean(error));
        toast.classList.add('visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('visible'), 4200);
    }

    function markDirty(intent) {
        isDirty = true;
        if (intent) changeIntent = intent;
        $('#save-state').textContent = 'Unsaved changes';
        $('#save-state').classList.add('dirty');
        $('#save-changes').disabled = false;
    }

    function markSaved(message) {
        isDirty = false;
        $('#save-state').textContent = message || 'All changes exported';
        $('#save-state').classList.remove('dirty');
        $('#save-changes').disabled = true;
    }

    function renderStats() {
        const projects = data.projects || [];
        const cards = data.digitalCards || [];
        const publishedProjects = projects.filter(item => item.published).length;
        const publishedCards = cards.filter(item => item.published).length;
        $('#stat-projects').textContent = projects.length;
        $('#stat-published-projects').textContent = `${publishedProjects} published`;
        $('#stat-cards').textContent = cards.length;
        $('#stat-published-cards').textContent = `${publishedCards} published`;
        $('#stat-published').textContent = publishedProjects + publishedCards;
        $('#stat-drafts').textContent = projects.length + cards.length - publishedProjects - publishedCards;
    }

    function renderRecent() {
        const rows = [
            ...(data.projects || []).map(item => ({ ...item, kind: 'projects', name: itemName('projects', item) })),
            ...(data.digitalCards || []).map(item => ({ ...item, kind: 'digitalCards', name: itemName('digitalCards', item) }))
        ].sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0)).slice(0, 5);
        const list = $('#recent-list');
        list.replaceChildren();
        if (!rows.length) { list.appendChild(make('p', 'empty-editor', text('empty'))); return; }
        rows.forEach(item => {
            const row = make('div', 'recent-row');
            row.appendChild(make('span', 'recent-marker'));
            const detail = make('div');
            detail.appendChild(make('strong', '', item.name));
            detail.appendChild(make('small', '', item.kind === 'projects' ? 'Project' : 'Digital business card'));
            row.appendChild(detail);
            row.appendChild(make('time', 'recent-date', formatDate(item.updatedAt)));
            list.appendChild(row);
        });
    }

    function formatDate(value) {
        if (!value) return '—';
        const date = new Date(value);
        return Number.isNaN(date.getTime()) ? '—' : new Intl.DateTimeFormat(language === 'fr' ? 'fr-FR' : 'en', { dateStyle: 'medium' }).format(date);
    }

    function make(tag, className, content) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (content !== undefined) node.textContent = content;
        return node;
    }

    function renderList() {
        const list = $('#content-list');
        const items = getItems(currentKind).slice().sort((a, b) => Number(a.order) - Number(b.order));
        $('#list-title').textContent = currentKind === 'projects' ? 'Projects' : 'Digital cards';
        $('#item-count').textContent = items.length;
        list.replaceChildren();
        if (!items.length) { list.appendChild(make('p', 'empty-editor', text('empty'))); return; }

        items.forEach(item => {
            const row = make('article', 'item-row');
            row.draggable = true;
            row.dataset.id = item.id;
            if (selected && selected.id === item.id && selected.kind === currentKind) row.classList.add('selected');
            row.addEventListener('dragstart', event => {
                draggedId = item.id;
                event.dataTransfer.effectAllowed = 'move';
                event.dataTransfer.setData('text/plain', item.id);
                row.classList.add('dragging');
            });
            row.addEventListener('dragend', () => row.classList.remove('dragging'));
            row.addEventListener('dragover', event => {
                event.preventDefault();
                event.dataTransfer.dropEffect = 'move';
            });
            row.addEventListener('drop', event => {
                event.preventDefault();
                const sourceId = draggedId || event.dataTransfer.getData('text/plain');
                if (!sourceId || sourceId === item.id) return;
                const sorted = getItems(currentKind).slice().sort((a, b) => Number(a.order) - Number(b.order));
                const from = sorted.findIndex(entry => entry.id === sourceId);
                const to = sorted.findIndex(entry => entry.id === item.id);
                if (from < 0 || to < 0) return;
                const [moved] = sorted.splice(from, 1);
                sorted.splice(to, 0, moved);
                sorted.forEach((entry, index) => { entry.order = index + 1; });
                draggedId = null;
                markDirty(`chore: reorder ${currentKind === 'projects' ? 'projects' : 'digital cards'}`);
                renderList(); renderStats(); renderRecent();
            });

            row.appendChild(make('span', 'drag-handle', '⠿'));
            const labels = make('div');
            labels.appendChild(make('div', 'item-name', itemName(currentKind, item)));
            labels.appendChild(make('div', 'item-subtitle', `${item.category || '—'} · ${item.published ? text('published') : text('draft')}`));
            row.appendChild(labels);
            const actions = make('div', 'row-actions');
            const visibility = make('button', `icon-button ${item.published ? 'is-published' : 'is-draft'}`, item.published ? '●' : '◌');
            visibility.type = 'button'; visibility.title = item.published ? 'Unpublish' : 'Publish'; visibility.setAttribute('aria-label', visibility.title);
            visibility.addEventListener('click', () => {
                item.published = !item.published;
                item.updatedAt = new Date().toISOString();
                markDirty(item.published ? 'feat: publish portfolio content' : 'chore: unpublish portfolio content');
                if (selected && selected.id === item.id) {
                    draft = Utils.clone(item);
                    renderEditorForm();
                }
                renderList(); renderStats(); renderRecent(); renderPreview();
            });
            const edit = make('button', 'icon-button', '✎');
            edit.type = 'button'; edit.title = 'Edit'; edit.setAttribute('aria-label', `Edit ${itemName(currentKind, item)}`);
            edit.addEventListener('click', () => openEditor(currentKind, item.id));
            const remove = make('button', 'icon-button', '×');
            remove.type = 'button'; remove.title = 'Delete'; remove.setAttribute('aria-label', `Delete ${itemName(currentKind, item)}`);
            remove.addEventListener('click', () => deleteItem(currentKind, item.id));
            actions.append(visibility, edit, remove);
            row.appendChild(actions);
            list.appendChild(row);
        });
    }

    function field(label, key, value, options) {
        const wrapper = make('div', `field${options && options.full ? ' full' : ''}`);
        const input = document.createElement(options && options.type === 'textarea' ? 'textarea' : (options && options.type === 'select' ? 'select' : 'input'));
        input.id = `field-${key.replace(/[^a-z0-9-]/gi, '-')}`;
        const labelNode = make('label', '', label);
        labelNode.htmlFor = input.id;
        if (options && options.type === 'textarea') input.rows = 3;
        else if (options && options.type !== 'select') input.type = options && options.type || 'text';
        if (options && options.placeholder) input.placeholder = options.placeholder;
        if (options && options.type === 'select') {
            options.options.forEach(option => {
                const node = make('option', '', option.label);
                node.value = option.value;
                input.appendChild(node);
            });
            input.value = value == null ? '' : value;
        } else input.value = value == null ? '' : value;
        if (options && options.required) input.required = true;
        if (options && options.step) input.step = options.step;
        wrapper.append(labelNode, input);
        if (options && options.hint) wrapper.appendChild(make('small', 'field-hint', options.hint));
        return { wrapper, input };
    }

    function checkbox(label, checked, key) {
        const wrapper = make('label', 'check-row');
        const input = document.createElement('input');
        input.type = 'checkbox'; input.checked = Boolean(checked); input.id = `check-${key}`;
        wrapper.append(input, make('span', '', label));
        return { wrapper, input };
    }

    function syncDraft(fieldKey, value) {
        const parts = fieldKey.split('.');
        let target = draft;
        while (parts.length > 1) {
            const part = parts.shift();
            if (!target[part] || typeof target[part] !== 'object') target[part] = {};
            target = target[part];
        }
        const key = parts[0];
        if (key === 'year') target[key] = value ? Number(value) : '';
        else if (key === 'technologies') target[key] = value.split(',').map(item => item.trim()).filter(Boolean);
        else target[key] = value;
        if (currentKind === 'projects' && key === 'category') {
            const category = (data.categories?.projects || []).find(entry => entry.id === value);
            if (category) draft.categoryLabel = Utils.clone(category.label);
        }
        draft.updatedAt = new Date().toISOString();
        const items = getItems(currentKind);
        const index = items.findIndex(item => item.id === draft.id);
        if (index < 0) items.push(Utils.clone(draft)); else items[index] = Utils.clone(draft);
        if (!selected) selected = { kind: currentKind, id: draft.id };
        markDirty(isNewDraft
            ? (currentKind === 'projects' ? 'feat: add new project' : 'feat: add new digital business card')
            : key === 'image'
                ? (currentKind === 'projects' ? 'fix: update project image' : 'fix: update digital card image')
                : (currentKind === 'projects' ? 'fix: update project information' : 'fix: update digital business card'));
        renderList(); renderStats(); renderRecent(); renderPreview();
    }

    function renderEditorForm() {
        const form = $('#editor-form');
        form.replaceChildren();
        if (!draft) { form.appendChild(make('p', 'empty-editor', text('select'))); return; }
        const grid = make('div', 'form-grid');
        const isProject = currentKind === 'projects';
        const add = (label, key, value, opts) => {
            const control = field(label, key, value, opts);
            grid.appendChild(control.wrapper);
            control.input.addEventListener('input', () => syncDraft(key, control.input.value));
            control.input.addEventListener('change', () => syncDraft(key, control.input.value));
            return control.input;
        };

        if (isProject) {
            add(`${text('name')} · ${text('english')}`, 'title.en', draft.title.en, { required: true, full: true });
            add(`${text('name')} · ${text('french')}`, 'title.fr', draft.title.fr, { full: true });
        } else {
            add(text('client'), 'clientName', draft.clientName, { required: true });
            add(text('business'), 'businessName', draft.businessName || '');
        }
        add(`${text('description')} · ${text('english')}`, 'description.en', draft.description.en, { type: 'textarea', full: true });
        add(`${text('description')} · ${text('french')}`, 'description.fr', draft.description.fr, { type: 'textarea', full: true });

        if (isProject) {
            const categories = (data.categories && data.categories.projects) || [];
            const choices = categories.map(category => ({ value: category.id, label: Utils.localized(category.label, language) || category.id }));
            if (!choices.some(option => option.value === draft.category)) choices.push({ value: draft.category, label: draft.category });
            add(text('category'), 'category', draft.category, { type: 'select', options: choices, required: true });
            add(text('year'), 'year', draft.year, { type: 'number', step: '1' });
        } else {
            add(text('category'), 'category', draft.category, { required: true, placeholder: 'Restaurant, design, technology…' });
        }
        const image = add(text('image'), 'image', draft.image, { required: true, full: true, hint: text('imageHelp') });
        add(`${text('imageAlt')} · ${text('english')}`, 'imageAlt.en', draft.imageAlt.en, { full: true });
        add(`${text('imageAlt')} · ${text('french')}`, 'imageAlt.fr', draft.imageAlt.fr, { full: true });
        add(text('url'), 'liveUrl', draft.liveUrl, { type: 'url' });
        if (isProject) add(text('github'), 'githubUrl', draft.githubUrl, { type: 'url' });
        add(text('technologies'), 'technologies', (draft.technologies || []).join(', '), { full: true });

        const imageButton = make('button', 'button button-quiet button-small', `＋ ${text('chooseImage')}`);
        imageButton.type = 'button';
        imageButton.addEventListener('click', () => { pendingImageKind = currentKind; $('#image-file').click(); });
        const imageActions = make('div', 'field full');
        imageActions.appendChild(imageButton);
        grid.appendChild(imageActions);

        const published = checkbox('Published on the public portfolio', draft.published, 'published');
        published.input.addEventListener('change', () => syncDraft('published', published.input.checked));
        const featured = isProject ? checkbox('Featured project', draft.featured, 'featured') : null;
        if (featured) featured.input.addEventListener('change', () => syncDraft('featured', featured.input.checked));
        const toggles = make('div', 'field full');
        toggles.appendChild(published.wrapper);
        if (featured) toggles.appendChild(featured.wrapper);
        grid.appendChild(toggles);

        form.appendChild(grid);
        const footer = make('div', 'editor-footer');
        footer.appendChild(make('small', 'field-hint', 'Editing changes stay in the local data model until you save or export.'));
        const previewLink = draft.liveUrl && !Utils.safeUrl(draft.liveUrl, false) ? make('a', 'text-button', text('live')) : null;
        if (previewLink) { previewLink.href = draft.liveUrl; previewLink.target = '_blank'; previewLink.rel = 'noopener noreferrer'; }
        const right = make('div');
        if (previewLink) right.appendChild(previewLink);
        footer.appendChild(right);
        form.appendChild(footer);
        image.dataset.imagePath = 'true';
    }

    function renderPreview() {
        const area = $('#item-preview');
        area.replaceChildren();
        if (!draft) { area.appendChild(make('p', 'empty-editor', 'A preview appears while you edit.')); return; }
        const card = make('article', 'preview-card');
        let image;
        if (previewObjectUrl) {
            image = document.createElement('img'); image.src = previewObjectUrl; image.alt = Utils.localized(draft.imageAlt, language) || '';
        } else if (draft.image && !Utils.safeImage(draft.image, false)) {
            image = document.createElement('img'); image.src = draft.image; image.alt = Utils.localized(draft.imageAlt, language) || ''; image.onerror = () => image.remove();
        } else image = make('div', '', 'No image');
        card.appendChild(image);
        const copy = make('div', 'preview-copy');
        copy.appendChild(make('h4', '', itemName(currentKind, draft)));
        copy.appendChild(make('p', '', Utils.localized(draft.description, language) || 'Add a short description.'));
        copy.appendChild(make('div', 'preview-meta', `${draft.category || 'Category'}${draft.year ? ` · ${draft.year}` : ''}`));
        if (draft.liveUrl && !Utils.safeUrl(draft.liveUrl, false)) {
            const link = make('a', 'preview-link', text('live'));
            link.href = draft.liveUrl; link.target = '_blank'; link.rel = 'noopener noreferrer';
            copy.appendChild(link);
        }
        card.appendChild(copy);
        area.appendChild(card);
    }

    function openEditor(kind, id) {
        currentKind = kind;
        selected = { kind, id };
        draft = Utils.clone(getItems(kind).find(item => item.id === id));
        isNewDraft = false;
        if (kind === 'projects' && typeof draft.title === 'string') draft.title = { en: draft.title, fr: draft.title };
        if (typeof draft.description === 'string') draft.description = { en: draft.description, fr: draft.description };
        if (typeof draft.imageAlt === 'string') draft.imageAlt = { en: draft.imageAlt, fr: draft.imageAlt };
        draft.title ||= { en: '', fr: '' };
        draft.description ||= { en: '', fr: '' };
        draft.imageAlt ||= { en: '', fr: '' };
        if (previewObjectUrl) URL.revokeObjectURL(previewObjectUrl);
        previewObjectUrl = '';
        pendingImageFile = null;
        $('#editor-title').textContent = itemName(kind, draft);
        $('#delete-item').hidden = false;
        renderList(); renderEditorForm(); renderPreview();
    }

    function addItem() {
        const items = getItems(currentKind);
        const isProject = currentKind === 'projects';
        const baseName = isProject ? 'New project' : 'New client card';
        const id = Utils.uniqueId(baseName, [...data.projects, ...data.digitalCards]);
        draft = isProject
            ? { id, title: { en: '', fr: '' }, description: { en: '', fr: '' }, category: 'frontend', categoryLabel: { en: 'Frontend', fr: 'Frontend' }, image: '', imageAlt: { en: '', fr: '' }, technologies: [], liveUrl: '', githubUrl: '', year: new Date().getFullYear(), featured: false, published: false, order: items.length + 1, updatedAt: new Date().toISOString() }
            : { id, clientName: '', businessName: '', description: { en: '', fr: '' }, category: '', image: '', imageAlt: { en: '', fr: '' }, liveUrl: '', technologies: [], published: false, order: items.length + 1, updatedAt: new Date().toISOString() };
        isNewDraft = true;
        items.push(Utils.clone(draft));
        selected = { kind: currentKind, id };
        markDirty(currentKind === 'projects' ? 'feat: add new project' : 'feat: add new digital business card');
        $('#editor-title').textContent = isProject ? 'New project' : 'New digital card';
        $('#delete-item').hidden = false;
        renderStats(); renderRecent(); renderList(); renderEditorForm(); renderPreview();
        $('#manager-view').scrollIntoView({ block: 'start' });
    }

    function deleteItem(kind, id) {
        const items = kind === 'projects' ? data.projects : data.digitalCards;
        const item = items.find(entry => entry.id === id);
        if (!item || !window.confirm(`Delete “${itemName(kind, item)}”? This removes it from the current data model.`)) return;
        const index = items.findIndex(entry => entry.id === id);
        items.splice(index, 1);
        items.forEach((entry, position) => { entry.order = position + 1; });
        if (selected && selected.id === id) { selected = null; draft = null; $('#editor-title').textContent = 'Select an item'; $('#delete-item').hidden = true; renderEditorForm(); renderPreview(); }
        markDirty(kind === 'projects' ? 'chore: remove project' : 'chore: remove digital business card');
        renderStats(); renderRecent(); renderList();
    }

    function navigate(view) {
        const overview = view === 'overview';
        $('#overview-view').hidden = !overview;
        $('#manager-view').hidden = overview;
        $('#save-instructions').hidden = true;
        document.querySelectorAll('[data-view]').forEach(button => {
            if (button.matches('.nav-item')) button.classList.toggle('active', button.dataset.view === view);
        });
        if (!overview) {
            currentKind = view === 'digitalCards' ? 'digitalCards' : 'projects';
            $('#page-title').textContent = view === 'digitalCards' ? 'Digital cards' : 'Projects';
            $('#manager-title').textContent = view === 'digitalCards' ? 'Digital cards' : 'Projects';
            $('#manager-eyebrow').textContent = view === 'digitalCards' ? 'CLIENT DIRECTORY' : 'PROJECT LIBRARY';
            $('#manager-description').textContent = view === 'digitalCards' ? text('cardsDesc') : text('projectsDesc');
            $('#add-item').textContent = view === 'digitalCards' ? '＋ Add digital card' : '＋ Add project';
            if (!selected || selected.kind !== currentKind) { selected = null; draft = null; $('#editor-title').textContent = 'Select an item'; $('#delete-item').hidden = true; renderEditorForm(); renderPreview(); }
            renderList();
        } else $('#page-title').textContent = 'Overview';
    }

    function validateCurrent() {
        data.updatedAt = new Date().toISOString();
        const errors = Utils.validate(data);
        const formErrors = errors.filter(message => !message.startsWith('projects[') && !message.startsWith('digitalCards['));
        if (errors.length) {
            const list = make('ul', 'validation-list');
            errors.slice(0, 12).forEach(error => list.appendChild(make('li', '', error)));
            const form = $('#editor-form');
            form.querySelector('.validation-list')?.remove();
            form.prepend(list);
            notify(errors[0], true);
            return false;
        }
        $('#editor-form').querySelector('.validation-list')?.remove();
        return true;
    }

    function gitCommands() {
        const message = changeIntent.replace(/"/g, '\\"');
        const hasNewImages = changeIntent.includes('image') || Boolean(pendingImageFile);
        return `git add data/portfolio.json${hasNewImages ? ' images/' : ''}\ngit commit -m "${message}"\ngit push origin main`;
    }

    async function saveChanges() {
        if (!validateCurrent()) return;
        try {
            if (pendingImageFile && rootHandle) {
                const path = await manager.saveImage(rootHandle, pendingImageKind, pendingImageFile);
                const item = getItems(pendingImageKind).find(entry => entry.id === selected?.id);
                if (item) item.image = path;
                if (draft && draft.id === selected?.id) {
                    draft.image = path;
                    const imagePathInput = $('#field-image');
                    if (imagePathInput) imagePathInput.value = path;
                }
            }
            let message;
            if (rootHandle) {
                const result = await manager.saveToDirectory(rootHandle, data);
                message = result.backupName
                    ? `Saved data/portfolio.json. A backup was created at data/backups/${result.backupName}. The changes still need a Git commit and push.`
                    : 'Saved data/portfolio.json. The changes still need a Git commit and push.';
                $('#save-message-title').textContent = 'Your data file was saved';
            } else {
                manager.downloadJSON(data, 'portfolio.json');
                const imageNote = pendingImageFile ? ' Copy the selected image manually to its images/ path shown in the editor.' : '';
                message = `The updated portfolio.json was exported. Replace data/portfolio.json in your project with this download, then commit and push.${imageNote}`;
                $('#save-message-title').textContent = 'Your JSON was exported';
            }
            pendingImageFile = null; pendingImageKind = null;
            isNewDraft = false;
            if (previewObjectUrl) URL.revokeObjectURL(previewObjectUrl);
            previewObjectUrl = '';
            $('#save-message').textContent = message;
            $('#git-commands').textContent = gitCommands();
            $('#save-instructions').hidden = false;
            $('#overview-view').hidden = true; $('#manager-view').hidden = true;
            markSaved('Exported · Git push pending');
            notify(rootHandle ? 'Portfolio data saved locally.' : 'Portfolio JSON downloaded.');
        } catch (error) { notify(error.message || 'Could not save the portfolio data.', true); }
    }

    async function chooseFolder() {
        if (!('showDirectoryPicker' in window)) {
            notify('Folder access is not available in this browser. Use Export JSON instead.', true);
            return;
        }
        try {
            const handle = await window.showDirectoryPicker({ mode: 'readwrite' });
            const dataDir = await handle.getDirectoryHandle('data');
            const fileHandle = await dataDir.getFileHandle('portfolio.json');
            const loaded = manager.importText(await (await fileHandle.getFile()).text());
            if (isDirty && !window.confirm('Discard the current unsaved edits and load the selected folder data?')) return;
            rootHandle = handle;
            manager.setData(loaded);
            data = manager.getData();
            selected = null; draft = null;
            $('#folder-label').textContent = handle.name;
            markSaved('Folder data loaded');
            renderAll();
            notify('Project folder connected. Existing content was loaded.');
        } catch (error) {
            if (error.name === 'AbortError') return;
            notify(`Could not read data/portfolio.json from that folder: ${error.message}`, true);
        }
    }

    function renderAll() { renderStats(); renderRecent(); renderList(); renderEditorForm(); renderPreview(); }

    function startImport() { $('#json-file').click(); }

    async function importFile(file) {
        if (!file) return;
        try {
            const imported = manager.importText(await file.text());
            if (!window.confirm('Import this JSON and replace the current in-memory portfolio data? A backup download will be created first.')) return;
            manager.downloadBackup('portfolio-before-import.json');
            data = Utils.clone(imported);
            selected = null; draft = null;
            markDirty('fix: import portfolio data');
            renderAll();
            notify('JSON imported. Review it, then save or export changes.');
        } catch (error) { notify(error.message || 'The JSON could not be imported.', true); }
    }

    function selectImage(file) {
        if (!file || !draft) return;
        if (!file.type.startsWith('image/')) { notify('Choose an image file.', true); return; }
        if (previewObjectUrl) URL.revokeObjectURL(previewObjectUrl);
        previewObjectUrl = URL.createObjectURL(file);
        pendingImageFile = file;
        pendingImageKind = currentKind;
        const folder = currentKind === 'projects' ? 'projects' : 'digital-cards';
        const cleanName = file.name.normalize('NFKD').replace(/[^a-zA-Z0-9._-]+/g, '-').replace(/^-|-$/g, '') || 'image';
        draft.image = `images/${folder}/${cleanName}`;
        const items = getItems(currentKind);
        const index = items.findIndex(entry => entry.id === draft.id);
        if (index < 0) items.push(Utils.clone(draft)); else items[index] = Utils.clone(draft);
        markDirty(currentKind === 'projects' ? 'fix: update project image' : 'fix: update digital card image');
        renderEditorForm(); renderPreview(); renderList();
        const pathInput = $('#field-image');
        if (pathInput) pathInput.value = draft.image;
    }

    function wireEvents() {
        document.querySelectorAll('.nav-item').forEach(button => button.addEventListener('click', () => navigate(button.dataset.view)));
        document.querySelectorAll('[data-view]:not(.nav-item)').forEach(button => button.addEventListener('click', () => navigate(button.dataset.view)));
        $('#add-item').addEventListener('click', addItem);
        $('#delete-item').addEventListener('click', () => selected && deleteItem(selected.kind, selected.id));
        $('#choose-folder').addEventListener('click', chooseFolder);
        $('#save-changes').addEventListener('click', saveChanges);
        $('#import-json').addEventListener('click', startImport);
        $('#import-json-secondary').addEventListener('click', startImport);
        $('#json-file').addEventListener('change', event => { importFile(event.target.files[0]); event.target.value = ''; });
        $('#image-file').addEventListener('change', event => { selectImage(event.target.files[0]); event.target.value = ''; });
        $('#export-json').addEventListener('click', () => {
            if (!validateCurrent()) return;
            try { manager.downloadJSON(data, 'portfolio.json'); markSaved('JSON exported · Git push pending'); notify('JSON downloaded. Copy it into data/portfolio.json.'); }
            catch (error) { notify(error.message, true); }
        });
        $('#export-backup').addEventListener('click', () => manager.downloadBackup());
        $('#copy-commands').addEventListener('click', async () => {
            try { await navigator.clipboard.writeText($('#git-commands').textContent); notify('Git commands copied.'); }
            catch (_) { notify('Select and copy the Git commands manually.', true); }
        });
        $('#return-to-editor').addEventListener('click', () => navigate(currentKind));
        window.addEventListener('beforeunload', event => {
            if (!isDirty) return;
            event.preventDefault(); event.returnValue = '';
        });
    }

    async function boot() {
        wireEvents();
        try {
            const response = await fetch('data/portfolio.json', { cache: 'no-store' });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const loaded = await response.json();
            const errors = Utils.validate(loaded);
            if (errors.length) throw new Error(errors.join('\n'));
            manager = DataManager.create(loaded);
            data = manager.getData();
            $('#save-state').textContent = 'Data loaded';
            renderAll();
        } catch (error) {
            $('#save-state').textContent = 'Could not load JSON';
            notify(`Open this page from a local web server and check data/portfolio.json. ${error.message}`, true);
        }
    }

    document.addEventListener('DOMContentLoaded', boot, { once: true });
})();
