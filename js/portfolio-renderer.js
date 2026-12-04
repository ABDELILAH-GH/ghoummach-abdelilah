(function (global) {
    'use strict';

    const Utils = global.PortfolioUtils;
    let portfolioData = null;

    function element(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function localized(value, language) {
        return Utils.localized(value, language);
    }

    function safeLink(url, label, className) {
        if (!url) return null;
        const error = Utils.safeUrl(url, false);
        if (error) return null;
        const link = element('a', className, label);
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        return link;
    }

    function imageFor(path, alt, className) {
        if (!path || Utils.safeImage(path, false)) {
            const placeholder = element('div', `${className} image-placeholder`, alt || 'Image unavailable');
            placeholder.setAttribute('role', 'img');
            return placeholder;
        }
        const image = element('img', className);
        image.src = path;
        image.alt = alt || '';
        image.loading = 'lazy';
        image.decoding = 'async';
        image.addEventListener('error', () => {
            const fallback = element('div', `${className} image-placeholder`, alt || 'Image unavailable');
            fallback.setAttribute('role', 'img');
            image.replaceWith(fallback);
        }, { once: true });
        return image;
    }

    function renderProjects() {
        const grid = document.querySelector('.portfolio-grid');
        if (!grid || !portfolioData) return;
        const language = document.documentElement.lang === 'fr' ? 'fr' : 'en';
        const projects = portfolioData.projects
            .filter(project => project.published)
            .sort((a, b) => Number(a.order) - Number(b.order));
        const fragment = document.createDocumentFragment();

        projects.forEach(project => {
            const card = element('article', 'project-card');
            card.dataset.category = project.category || '';
            card.dataset.id = project.id;
            const picture = element('div', 'project-image');
            picture.appendChild(imageFor(project.image, localized(project.imageAlt, language), 'project-preview-image'));
            card.appendChild(picture);

            const info = element('div', 'project-info');
            const meta = element('div', 'project-meta');
            meta.appendChild(element('span', 'project-category', localized(project.categoryLabel, language) || project.category || 'Project'));
            if (project.year) meta.appendChild(element('span', 'project-year', String(project.year)));
            info.appendChild(meta);
            info.appendChild(element('h3', '', localized(project.title, language) || 'Untitled project'));
            info.appendChild(element('p', 'project-description', localized(project.description, language)));

            const tags = element('div', 'project-tags');
            (Array.isArray(project.technologies) ? project.technologies : []).forEach(name => tags.appendChild(element('span', '', name)));
            if (tags.childElementCount) info.appendChild(tags);

            const links = element('div', 'project-links');
            const live = safeLink(project.liveUrl, language === 'fr' ? 'Voir le projet' : 'View project', 'view-btn');
            const source = safeLink(project.githubUrl, 'GitHub', 'view-btn view-btn-secondary');
            if (live) links.appendChild(live);
            if (source) links.appendChild(source);
            if (links.childElementCount) info.appendChild(links);
            card.appendChild(info);
            fragment.appendChild(card);
        });

        grid.replaceChildren(fragment);
        if (!projects.length) grid.appendChild(element('p', 'portfolio-empty', language === 'fr' ? 'Aucun projet publié pour le moment.' : 'No published projects yet.'));
    }

    function renderDigitalCards() {
        const grid = document.querySelector('.digital-cards-grid');
        if (!grid || !portfolioData) return;
        const language = document.documentElement.lang === 'fr' ? 'fr' : 'en';
        const cards = portfolioData.digitalCards
            .filter(card => card.published)
            .sort((a, b) => Number(a.order) - Number(b.order));
        const fragment = document.createDocumentFragment();

        cards.forEach(cardData => {
            const card = element('article', 'digital-card-item');
            card.dataset.id = cardData.id;
            const preview = element('div', 'digital-card-preview');
            preview.appendChild(imageFor(cardData.image, localized(cardData.imageAlt, language), 'digital-card-image'));
            card.appendChild(preview);

            const info = element('div', 'digital-card-info');
            info.appendChild(element('h3', '', cardData.businessName || cardData.clientName || 'Client'));
            const description = localized(cardData.description, language);
            if (description) info.appendChild(element('p', '', description));
            if (cardData.category) info.appendChild(element('p', 'digital-card-category', cardData.category));
            const tags = element('div', 'card-tags');
            (Array.isArray(cardData.technologies) ? cardData.technologies : []).forEach(name => tags.appendChild(element('span', '', name)));
            if (tags.childElementCount) info.appendChild(tags);
            const link = safeLink(cardData.liveUrl, language === 'fr' ? 'Voir la carte' : 'Visit card', 'card-link-btn');
            if (link) info.appendChild(link);
            card.appendChild(info);
            fragment.appendChild(card);
        });

        grid.replaceChildren(fragment);
        if (!cards.length) grid.appendChild(element('p', 'portfolio-empty', language === 'fr' ? 'Aucune carte publiée pour le moment.' : 'No published cards yet.'));
    }

    function render() {
        renderProjects();
        renderDigitalCards();
    }

    async function load() {
        const status = document.getElementById('portfolio-data-status');
        try {
            const response = await fetch('data/portfolio.json', { cache: 'no-store' });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const data = await response.json();
            const errors = Utils.validate(data);
            if (errors.length) throw new Error(errors.join(' '));
            portfolioData = data;
            global.portfolioData = data;
            render();
            if (status) status.textContent = '';
            document.dispatchEvent(new CustomEvent('portfolio:loaded', { detail: { data } }));
        } catch (error) {
            if (status) status.textContent = 'Portfolio content could not be loaded. Open this site through a local web server and check data/portfolio.json.';
            console.error('Portfolio data could not be loaded:', error);
        }
    }

    document.addEventListener('portfolio:languagechange', render);
    document.addEventListener('DOMContentLoaded', load, { once: true });
    global.PortfolioRenderer = { render, getData: () => Utils.clone(portfolioData) };
})(window);
