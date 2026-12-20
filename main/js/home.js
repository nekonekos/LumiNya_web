/* ==========================================================================
   LumiNya 首页 · Mint Neko
   负责 index.json 渲染、主题、移动菜单、滚动揭示、数字动画与适度动效。
   ========================================================================== */
(function () {
    'use strict';

    const THEME_KEY = 'theme-preference';
    const CONSENT_KEY = 'luminya-consent';
    const root = document.documentElement;
    const pageContent = document.getElementById('pageContent');

    /* ===== 内联 SVG 图标 ===== */
    const ICON_PATHS = {
        cat: '<path d="M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7 1.39-.58 4.72.23 6.5 2.23A9.04 9.04 0 0 1 12 5Z"/><path d="M8 14v.5"/><path d="M16 14v.5"/><path d="M11.25 16.25h1.5L12 17l-.75-.75Z"/>',
        paw: '<circle cx="5.7" cy="9.4" r="1.9" fill="currentColor" stroke="none"/><circle cx="10" cy="5.6" r="1.9" fill="currentColor" stroke="none"/><circle cx="14" cy="5.6" r="1.9" fill="currentColor" stroke="none"/><circle cx="18.3" cy="9.4" r="1.9" fill="currentColor" stroke="none"/><path d="M12 11c-2.8 0-5.4 2.5-5.4 5.1 0 1.6 1.1 2.9 2.7 2.9 1 0 1.8-.5 2.7-.5s1.7.5 2.7.5c1.6 0 2.7-1.3 2.7-2.9 0-2.6-2.6-5.1-5.4-5.1Z" fill="currentColor" stroke="none"/>',
        sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>',
        pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
        mail: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
        chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
        github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
        layout: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18"/><path d="M9 21V9"/>',
        wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
        globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
        gamepad: '<path d="M6 12h4"/><path d="M8 10v4"/><path d="M15 13h.01"/><path d="M18 11h.01"/><rect x="2" y="6" width="20" height="12" rx="5"/>',
        'book-open': '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
        box: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
        'shopping-bag': '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
        palette: '<circle cx="13.5" cy="6.5" r=".9" fill="currentColor" stroke="none"/><circle cx="17.5" cy="10.5" r=".9" fill="currentColor" stroke="none"/><circle cx="8.5" cy="7.5" r=".9" fill="currentColor" stroke="none"/><circle cx="6.5" cy="12.5" r=".9" fill="currentColor" stroke="none"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c1.4 0 2.5-1.1 2.5-2.5 0-.6-.2-1.2-.6-1.7-.4-.4-.6-1-.6-1.6 0-1.4 1.1-2.5 2.5-2.5H18c2.2 0 4-1.8 4-4 0-4.4-4.5-7.7-10-7.7Z"/>',
        code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
        git: '<circle cx="12" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><path d="M18 9v1a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9"/><path d="M12 12v3"/>',
        'pen-tool': '<path d="m12 19 7-7 3 3-7 7-3-3z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="m2 2 7.586 7.586"/><circle cx="11" cy="11" r="2"/>',
        'file-code': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m10 13-2 2 2 2"/><path d="m14 17 2-2-2-2"/>',
        brush: '<path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"/><path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"/>',
        zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
        terminal: '<path d="m4 17 6-6-6-6"/><path d="M12 19h8"/>',
        layers: '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
        'graduation-cap': '<path d="M22 10v6"/><path d="M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
        heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
        star: '<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
        link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
        archive: '<rect x="2" y="3" width="20" height="5" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
        server: '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01"/><path d="M6 18h.01"/>',
        'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
        'arrow-up-right': '<path d="M7 17 17 7"/><path d="M7 7h10v10"/>',
        'arrow-down': '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
        sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
        moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
        refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>'
    };

    const ICON_ALIASES = {
        tools: 'wrench',
        school: 'graduation-cap',
        blog: 'book-open',
        game: 'box',
        shop: 'shopping-bag',
        css: 'brush',
        html: 'file-code',
        js: 'zap',
        python: 'terminal',
        minecraft: 'box',
        design: 'pen-tool',
        server: 'server',
        book: 'book-open',
        cube: 'box',
        writing: 'pen-tool'
    };

    function icon(name, className) {
        const key = ICON_ALIASES[name] || name;
        const paths = ICON_PATHS[key] || ICON_PATHS.star;
        const extra = className ? ` ${className}` : '';
        return `<svg class="icon${extra}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${paths}</svg>`;
    }

    /* ===== 工具函数 ===== */
    function escapeHtml(value) {
        return String(value == null ? '' : value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function isUsableHref(href) {
        const value = String(href == null ? '' : href).trim();
        if (!value || value === '#') return false;
        if (/^javascript:/i.test(value)) return false;
        return true;
    }

    function getStoredTheme() {
        try {
            const stored = localStorage.getItem(THEME_KEY);
            return stored === 'dark' || stored === 'light' ? stored : null;
        } catch (error) {
            return null;
        }
    }

    function getSystemTheme() {
        return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    /* ===== 主题 ===== */
    function applyTheme(theme, persist) {
        const next = theme === 'dark' ? 'dark' : 'light';
        if (next === 'dark') {
            root.setAttribute('data-theme', 'dark');
        } else {
            root.removeAttribute('data-theme');
        }

        if (persist) {
            try {
                localStorage.setItem(THEME_KEY, next);
            } catch (error) { /* 忽略隐私模式写入失败 */ }
        }

        const toggle = document.getElementById('themeToggle');
        if (toggle) {
            const label = next === 'dark' ? '切换到浅色模式' : '切换到深色模式';
            toggle.setAttribute('aria-label', label);
            toggle.setAttribute('title', label);
        }

        const themeMeta = document.querySelector('meta[name="theme-color"]');
        if (themeMeta) {
            themeMeta.setAttribute('content', next === 'dark' ? '#0F1D1A' : '#FFFDF6');
        }
    }

    function initTheme() {
        applyTheme(getStoredTheme() || getSystemTheme(), false);

        const toggle = document.getElementById('themeToggle');
        if (toggle) {
            toggle.addEventListener('click', function () {
                const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
                applyTheme(current === 'dark' ? 'light' : 'dark', true);
            });
        }

        if (window.matchMedia) {
            const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
            const onSystemChange = function (event) {
                if (!getStoredTheme()) {
                    applyTheme(event.matches ? 'dark' : 'light', false);
                }
            };
            if (mediaQuery.addEventListener) {
                mediaQuery.addEventListener('change', onSystemChange);
            } else if (mediaQuery.addListener) {
                mediaQuery.addListener(onSystemChange);
            }
        }

        window.addEventListener('storage', function (event) {
            if (event.key === THEME_KEY) {
                applyTheme(getStoredTheme() || getSystemTheme(), false);
            }
        });
    }

    /* ===== 渲染：导航 ===== */
    function renderHeader(site, nav) {
        const navHtml = (nav || []).map(function (item) {
            if (!item || !item.label) return '';
            const href = isUsableHref(item.href) ? item.href : '#';
            return `<li><a href="${escapeHtml(href)}">${escapeHtml(item.label)}</a></li>`;
        }).join('');

        const prefix = site.logoPrefix || 'Lumi';
        const accent = site.logoAccent || 'Nya';

        return `
            <header class="site-header" id="top">
                <div class="site-header__inner">
                    <a href="#top" class="logo site-header__logo" aria-label="${escapeHtml(prefix + accent)} 首页">
                        <span class="logo__mark" aria-hidden="true">${icon('cat')}</span>
                        <span class="logo__word">${escapeHtml(prefix)}<span>${escapeHtml(accent)}</span></span>
                    </a>
                    <nav class="site-nav" id="siteNav" aria-label="主导航">
                        <ul class="nav-links">${navHtml}</ul>
                    </nav>
                    <div class="site-header__actions">
                        <button class="theme-toggle" id="themeToggle" type="button" aria-label="${escapeHtml(site.themeToggleLabel || '切换深浅色')}">
                            <span class="icon-sun">${icon('sun')}</span>
                            <span class="icon-moon">${icon('moon')}</span>
                        </button>
                        <button class="menu-toggle" id="menuToggle" type="button" aria-expanded="false" aria-controls="siteNav" aria-label="打开导航菜单">
                            <span class="menu-toggle__bars" aria-hidden="true"><span></span><span></span><span></span></span>
                        </button>
                    </div>
                </div>
            </header>
        `;
    }

    /* ===== 渲染：首屏 ===== */
    function highlightAccent(raw, accent) {
        const text = String(raw || '');
        const acc = String(accent || '');
        if (!acc || text.indexOf(acc) === -1) return escapeHtml(text);

        const index = text.indexOf(acc);
        return escapeHtml(text.slice(0, index)) +
            `<span class="hero__title-accent">${escapeHtml(acc)}` +
            '<svg class="hero__title-wave" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M2 8 Q 14 2 26 8 T 50 8 T 74 8 T 98 8 T 122 8 T 146 8 T 170 8 T 194 8" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>' +
            '</span>' +
            escapeHtml(text.slice(index + acc.length));
    }

    function renderTitle(title, accent) {
        const raw = String(title || 'LumiNya');
        const acc = String(accent || '');
        // 在第一个逗号后主动换行，避免中文标题出现“我 / 是”这种断句
        const match = raw.match(/^(.+?[，,、])\s*(.+)$/);
        if (match && (!acc || match[2].indexOf(acc) !== -1)) {
            return `<span class="hero__title-line">${escapeHtml(match[1])}</span><span class="hero__title-line">${highlightAccent(match[2], acc)}</span>`;
        }
        return `<span class="hero__title-line">${highlightAccent(raw, acc)}</span>`;
    }

    function renderHero(hero) {
        const data = hero || {};
        const profile = data.profile || {};
        const buttons = (data.buttons || []).map(function (button) {
            if (!button || !button.label) return '';
            const href = isUsableHref(button.href) ? button.href : '#';
            const cls = button.className === 'btn--outline' ? 'btn--outline' : 'btn--primary';
            return `<a href="${escapeHtml(href)}" class="btn ${cls}">${button.icon ? icon(button.icon) : ''}<span>${escapeHtml(button.label)}</span></a>`;
        }).join('');

        // avatar 为优先加载的 WebP；avatarFallback 为不支持 WebP 或加载失败时的 PNG 回退
        const avatarSrc = typeof data.avatar === 'string' ? data.avatar.trim() : '';
        const avatarFallback = typeof data.avatarFallback === 'string' ? data.avatarFallback.trim() : '';
        const avatarAlt = data.avatarAlt || `${profile.name || 'LumiNya'} 的头像`;
        const avatarImgSrc = avatarFallback || avatarSrc;
        const hasAvatarSource = avatarSrc && avatarFallback && avatarSrc !== avatarFallback;
        const avatarPicture = avatarImgSrc
            ? `<picture class="avatar-frame__picture">${hasAvatarSource ? `<source srcset="${escapeHtml(avatarSrc)}" type="image/webp">` : ''}<img class="avatar-frame__img" src="${escapeHtml(avatarImgSrc)}"${hasAvatarSource ? ` data-fallback-src="${escapeHtml(avatarFallback)}"` : ''} alt="${escapeHtml(avatarAlt)}" width="1028" height="1027" loading="eager" decoding="async" fetchpriority="high" data-fallback="avatar"></picture>`
            : '';

        const minis = (data.miniCards || []).slice(0, 2).map(function (card, index) {
            if (!card) return '';
            return `
                <div class="hero__mini hero__mini--${index + 1}">
                    <span class="hero__mini-icon" aria-hidden="true">${icon(card.icon || (index === 0 ? 'sparkles' : 'pin'))}</span>
                    <span class="hero__mini-text">
                        <small class="hero__mini-label">${escapeHtml(card.label || '')}</small>
                        <strong class="hero__mini-value">${escapeHtml(card.value || '')}</strong>
                    </span>
                </div>
            `;
        }).join('');

        return `
            <section class="hero" aria-labelledby="hero-title" data-hero>
                <div class="hero__copy">
                    ${data.eyebrow ? `<p class="eyebrow reveal"><span class="eyebrow__icon" aria-hidden="true">${icon(data.eyebrowIcon || 'paw')}</span><span>${escapeHtml(data.eyebrow)}</span></p>` : ''}
                    <h1 class="hero__title reveal" id="hero-title" style="--reveal-delay:60ms">${renderTitle(data.title, data.titleAccent)}</h1>
                    ${data.subhead ? `<p class="hero__subhead reveal" style="--reveal-delay:120ms">${escapeHtml(data.subhead)}</p>` : ''}
                    ${data.bio ? `<p class="hero__bio reveal" style="--reveal-delay:180ms">${escapeHtml(data.bio)}</p>` : ''}
                    ${buttons ? `<div class="hero__actions btn-group reveal" style="--reveal-delay:240ms">${buttons}</div>` : ''}
                </div>
                <div class="hero__visual">
                    <div class="hero__stage" data-hero-stage>
                        <div class="id-card">
                            <div class="avatar-frame">
                                <div class="avatar-frame__inner">
                                    <div class="avatar-frame__fallback" aria-hidden="true">
                                        ${icon('cat')}
                                        <span class="avatar-frame__fallback-label">头像占位</span>
                                    </div>
                                    ${avatarPicture}
                                </div>
                                ${data.status ? `<div class="id-card__status"><span class="status-dot" aria-hidden="true"></span><span>${escapeHtml(data.status)}</span></div>` : ''}
                            </div>
                            <div class="id-card__plate">
                                <span class="id-card__name">${escapeHtml(profile.name || 'LumiNya')}</span>
                                ${profile.role ? `<span class="id-card__role">${escapeHtml(profile.role)}</span>` : ''}
                            </div>
                        </div>
                        <span class="hero__doodle hero__doodle--a" aria-hidden="true">${icon('paw')}</span>
                    </div>
                    ${minis ? `<div class="hero__minis">${minis}</div>` : ''}
                </div>
            </section>
        `;
    }

    /* ===== 渲染：区块标题 ===== */
    function renderSectionHeading(section, defaultDoodle, variant) {
        const eyebrowIcon = section.eyebrowIcon || 'sparkles';
        const doodleClass = variant ? ` section-heading__doodle--${variant}` : '';
        return `
            <div class="section-heading reveal">
                <div class="section-header">
                    ${section.eyebrow ? `<p class="card-eyebrow"><span class="card-eyebrow__icon" aria-hidden="true">${icon(eyebrowIcon)}</span>${escapeHtml(section.eyebrow)}</p>` : ''}
                    <h2 class="section-title">${escapeHtml(section.title || '')}</h2>
                    ${section.subtitle ? `<p class="section-subtitle">${escapeHtml(section.subtitle)}</p>` : ''}
                </div>
                <span class="section-heading__doodle${doodleClass}" aria-hidden="true">${icon(section.doodle || defaultDoodle)}</span>
            </div>
        `;
    }

    /* ===== 渲染：Bento 卡片 ===== */
    function renderAbout(section) {
        const facts = Array.isArray(section.facts) ? section.facts : [];
        const factsHtml = facts.length
            ? `<ul class="about-facts">${facts.map(function (fact) {
                return `<li class="fact-chip">
                    <span class="fact-chip__icon" aria-hidden="true">${icon(fact.icon || 'sparkles')}</span>
                    <span class="fact-chip__text"><small>${escapeHtml(fact.label || '')}</small><strong>${escapeHtml(fact.value || '')}</strong></span>
                </li>`;
            }).join('')}</ul>`
            : '';

        return `
            <article class="bento-card bento-card--about reveal" id="${escapeHtml(section.id || 'about')}">
                <p class="card-eyebrow"><span class="card-eyebrow__icon" aria-hidden="true">${icon(section.eyebrowIcon || 'paw')}</span>${escapeHtml(section.eyebrow || 'ABOUT ME')}</p>
                <div class="bento-card__head">
                    <h2 class="section-title">${escapeHtml(section.title || '')}</h2>
                    ${section.subtitle ? `<p class="section-subtitle">${escapeHtml(section.subtitle)}</p>` : ''}
                </div>
                <p class="about-text">${escapeHtml(section.content || '')}${section.highlight ? ` <span class="highlight">${escapeHtml(section.highlight)}</span>` : ''}</p>
                ${factsHtml}
                <span class="bento-card__paw" aria-hidden="true">${icon('paw')}</span>
            </article>
        `;
    }

    function renderMetrics(section) {
        const items = Array.isArray(section.items) ? section.items : [];
        const itemsHtml = items.map(function (item) {
            const count = item.count == null ? '' : String(item.count);
            const suffix = item.suffix == null ? '' : String(item.suffix);
            return `<div class="metric-item">
                <div class="number" data-count="${escapeHtml(count)}" data-suffix="${escapeHtml(suffix)}">${escapeHtml(count + suffix)}</div>
                <div class="label">${escapeHtml(item.label || '')}</div>
            </div>`;
        }).join('');

        return `
            <article class="bento-card bento-card--metrics reveal" id="${escapeHtml(section.id || 'metrics')}">
                <p class="card-eyebrow"><span class="card-eyebrow__icon" aria-hidden="true">${icon(section.eyebrowIcon || 'sparkles')}</span>${escapeHtml(section.eyebrow || 'NUMBERS')}</p>
                <div class="bento-card__head">
                    <h2 class="section-title">${escapeHtml(section.title || '')}</h2>
                    ${section.subtitle ? `<p class="section-subtitle">${escapeHtml(section.subtitle)}</p>` : ''}
                </div>
                <div class="metrics-grid home-metrics" id="metricsGrid">${itemsHtml}</div>
            </article>
        `;
    }

    function renderToolbox(section) {
        const skills = Array.isArray(section.skills) ? section.skills : [];
        const tools = Array.isArray(section.tools) ? section.tools : [];

        const skillsHtml = skills.map(function (item) {
            return `<li><span class="skill-pill"><span class="skill-pill__icon" aria-hidden="true">${icon(item.icon || 'sparkles')}</span><span>${escapeHtml(item.name || '')}</span></span></li>`;
        }).join('');

        const toolsHtml = tools.map(function (item) {
            return `<li><span class="tool-pill">${icon(item.icon || 'wrench')}<span>${escapeHtml(item.name || '')}</span></span></li>`;
        }).join('');

        const groups = [];
        if (skills.length) {
            groups.push(`
                <div class="toolbox__group">
                    <h3 class="toolbox__label">${icon('sparkles')}<span>${escapeHtml(section.skillsLabel || '正在点亮')}</span></h3>
                    <ul class="skill-list">${skillsHtml}</ul>
                </div>
            `);
        }
        if (tools.length) {
            groups.push(`
                <div class="toolbox__group">
                    <h3 class="toolbox__label">${icon('wrench')}<span>${escapeHtml(section.toolsLabel || '顺手工具')}</span></h3>
                    <ul class="tool-list">${toolsHtml}</ul>
                </div>
            `);
        }

        return `
            <article class="bento-card bento-card--toolbox reveal" id="${escapeHtml(section.id || 'toolbox')}">
                <div class="bento-card__head">
                    <div>
                        <p class="card-eyebrow"><span class="card-eyebrow__icon" aria-hidden="true">${icon(section.eyebrowIcon || 'wrench')}</span>${escapeHtml(section.eyebrow || 'TOOLBOX')}</p>
                        <h2 class="section-title">${escapeHtml(section.title || '')}</h2>
                        ${section.subtitle ? `<p class="section-subtitle">${escapeHtml(section.subtitle)}</p>` : ''}
                    </div>
                    <span class="bento-card__sticker" aria-hidden="true">${icon(section.sticker || 'cat')}</span>
                </div>
                ${groups.length ? `<div class="toolbox__groups">${groups.join('')}</div>` : ''}
            </article>
        `;
    }

    /* ===== 渲染：服务 / 作品 / 动态 ===== */
    function renderServices(section) {
        const items = Array.isArray(section.items) ? section.items : [];
        const cards = items.map(function (item, index) {
            return `
                <article class="service-card reveal" style="--reveal-delay:${index * 70}ms">
                    <span class="service-card__icon" aria-hidden="true">${icon(item.icon || 'wrench')}</span>
                    <h3 class="service-card__title">${escapeHtml(item.name || '')}</h3>
                    <p class="service-card__desc">${escapeHtml(item.desc || '')}</p>
                </article>
            `;
        }).join('');

        return `
            <section class="section-wrapper home-section" id="${escapeHtml(section.id || 'services')}">
                ${renderSectionHeading(section, 'heart', '')}
                <div class="services-grid home-services">${cards}</div>
            </section>
        `;
    }

    function renderWorks(section) {
        const items = Array.isArray(section.items) ? section.items : [];
        const accents = ['mint', 'sky', 'lemon'];

        const cards = items.map(function (item, index) {
            const accent = accents.indexOf(item.accent) !== -1 ? item.accent : accents[index % accents.length];
            const href = String(item.link == null ? '' : item.link).trim();
            const clickable = isUsableHref(href);
            const tag = clickable ? 'a' : 'article';
            const attrs = clickable ? ` href="${escapeHtml(href)}"` : '';
            // cover 为优先加载的 WebP；coverFallback 为加载失败时的 PNG 回退
            const coverSrc = typeof item.cover === 'string' ? item.cover.trim() : '';
            const coverFallback = typeof item.coverFallback === 'string' ? item.coverFallback.trim() : '';
            const coverAlt = item.coverAlt || `${item.title || '作品'} 的封面`;
            const coverImgSrc = coverFallback || coverSrc;
            const hasCoverSource = coverSrc && coverFallback && coverSrc !== coverFallback;
            const coverImg = coverImgSrc
                ? `<picture class="work-card__picture">${hasCoverSource ? `<source srcset="${escapeHtml(coverSrc)}" type="image/webp">` : ''}<img class="work-card__img" src="${escapeHtml(coverImgSrc)}"${hasCoverSource ? ` data-fallback-src="${escapeHtml(coverFallback)}"` : ''} alt="${escapeHtml(coverAlt)}" width="800" height="500" loading="lazy" decoding="async" data-fallback="cover"></picture>`
                : '';
            const tags = (item.tags || []).map(function (tagText) {
                return `<span class="tag">${escapeHtml(tagText)}</span>`;
            }).join('');
            const indexLabel = String(index + 1).padStart(2, '0');

            return `
                <${tag} class="work-card work-card--${accent}${clickable ? '' : ' work-card--static'} reveal"${attrs} data-tilt style="--reveal-delay:${index * 80}ms">
                    <div class="work-card__cover">
                        <div class="cover-placeholder" aria-hidden="true">
                            <span class="cover-placeholder__icon">${icon(item.icon || 'star')}</span>
                            <span class="cover-placeholder__label">封面占位</span>
                        </div>
                        ${coverImg}
                        <span class="work-card__index">${indexLabel}</span>
                    </div>
                    <div class="work-card__body">
                        <h3 class="work-card__title">${escapeHtml(item.title || '')}</h3>
                        <p class="work-card__desc">${escapeHtml(item.desc || '')}</p>
                        ${tags ? `<div class="work-card__tags">${tags}</div>` : ''}
                        <span class="work-card__action">
                            <span>${escapeHtml(item.action || '了解更多')}</span>
                            ${clickable ? `<span class="work-card__arrow" aria-hidden="true">${icon('arrow-up-right')}</span>` : ''}
                        </span>
                    </div>
                </${tag}>
            `;
        }).join('');

        return `
            <section class="section-wrapper home-section" id="${escapeHtml(section.id || 'work')}">
                ${renderSectionHeading(section, 'paw', 'sky')}
                <div class="works-grid">${cards}</div>
            </section>
        `;
    }

    function renderPostDate(raw) {
        const text = String(raw == null ? '' : raw).trim();
        const parts = text.split(/[.\-/]/).filter(Boolean);
        if (parts.length >= 3) {
            const year = parts[0];
            const month = parts[1].padStart(2, '0');
            const day = parts[2].padStart(2, '0');
            return `<time class="post-date" datetime="${escapeHtml(`${year}-${month}-${day}`)}"><small>${escapeHtml(year)}</small><strong>${escapeHtml(`${month}.${day}`)}</strong></time>`;
        }
        return `<time class="post-date"><strong>${escapeHtml(text)}</strong></time>`;
    }

    function renderPosts(section) {
        const items = Array.isArray(section.items) ? section.items : [];
        const rows = items.map(function (item, index) {
            const title = item.title || '';
            const clickable = isUsableHref(item.link);
            const arrow = clickable ? `<span class="post-row__arrow" aria-hidden="true">${icon('arrow-up-right')}</span>` : '';
            const overlay = clickable
                ? `<a class="post-row__link" href="${escapeHtml(String(item.link).trim())}" aria-label="${escapeHtml(`阅读全文：${title}`)}"></a>`
                : '';

            return `
                <article class="post-row${clickable ? '' : ' is-static'} reveal" style="--reveal-delay:${index * 70}ms">
                    ${renderPostDate(item.date)}
                    <div class="post-row__body">
                        <h3 class="post-row__title">${escapeHtml(title)}</h3>
                        ${item.excerpt ? `<p class="post-row__excerpt">${escapeHtml(item.excerpt)}</p>` : ''}
                    </div>
                    ${arrow}
                    ${overlay}
                </article>
            `;
        }).join('');

        return `
            <section class="section-wrapper home-section" id="${escapeHtml(section.id || 'posts')}">
                ${renderSectionHeading(section, 'sparkles', 'lemon')}
                <div class="posts-list">${rows}</div>
            </section>
        `;
    }

    /* ===== 渲染：联系 CTA ===== */
    function renderContact(section) {
        const items = Array.isArray(section.items) ? section.items : [];
        const profileName = (section.contactName || 'LumiNya');

        const cards = items.map(function (item) {
            const href = String(item.href == null ? '' : item.href).trim();
            const clickable = isUsableHref(href);
            const tag = clickable ? 'a' : 'div';
            const attrs = clickable ? ` href="${escapeHtml(href)}"` : '';
            return `
                <${tag} class="contact-card${clickable ? '' : ' contact-card--static'}"${attrs}>
                    <span class="contact-icon" aria-hidden="true">${icon(item.icon || 'link')}</span>
                    <span class="contact-card__text">
                        <span class="contact-label">${escapeHtml(item.label || '')}</span>
                        <span class="contact-value">${escapeHtml(item.value || '')}</span>
                    </span>
                </${tag}>
            `;
        }).join('');

        const mailItem = items.find(function (item) {
            return isUsableHref(item.href) && /^mailto:/i.test(String(item.href).trim());
        });
        const ctaButton = mailItem
            ? `<a class="btn btn--primary contact-cta__btn" href="${escapeHtml(String(mailItem.href).trim())}">${icon('mail')}<span>${escapeHtml(section.ctaLabel || `写信给 ${profileName}`)}</span></a>`
            : '';

        return `
            <section class="contact-cta reveal" id="${escapeHtml(section.id || 'contact-info')}" aria-labelledby="contact-title">
                <div class="contact-cta__intro">
                    <p class="card-eyebrow"><span class="card-eyebrow__icon" aria-hidden="true">${icon(section.eyebrowIcon || 'chat')}</span>${escapeHtml(section.eyebrow || 'SAY HI')}</p>
                    <h2 class="section-title" id="contact-title">${escapeHtml(section.title || '')}</h2>
                    ${section.subtitle ? `<p class="contact-cta__subtitle">${escapeHtml(section.subtitle)}</p>` : ''}
                    ${ctaButton}
                    <span class="contact-cta__doodle" aria-hidden="true">${icon(section.doodle || 'paw')}</span>
                </div>
                <div class="contact-grid">${cards}</div>
            </section>
        `;
    }

    function renderGenericSection(section) {
        return `
            <section class="section-wrapper home-section" id="${escapeHtml(section.id || '')}">
                ${renderSectionHeading(section, 'paw', '')}
                <div class="bento-card reveal">
                    <p class="about-text">${escapeHtml(section.content || '')}</p>
                </div>
            </section>
        `;
    }

    /* ===== 渲染：页脚 ===== */
    function renderFooter(footer, site) {
        const data = footer || {};
        const prefix = data.brandPrefix || site.logoPrefix || 'Lumi';
        const accent = data.brandAccent || site.logoAccent || 'Nya';

        const navItems = (data.nav || []).map(function (item) {
            return `<li><a href="${escapeHtml(item.href || '#')}">${escapeHtml(item.label || '')}</a></li>`;
        }).join('');

        const contactLinks = (data.contactLinks || []).map(function (link) {
            const inner = `<span class="link-icon" aria-hidden="true">${icon(link.icon || 'link')}</span><span>${escapeHtml(link.label || '')}</span>`;
            if (isUsableHref(link.href)) {
                return `<a href="${escapeHtml(String(link.href).trim())}">${inner}</a>`;
            }
            return `<span class="is-static">${inner}</span>`;
        }).join('');

        const socialLinks = (data.socialLinks || []).map(function (link) {
            const inner = `${link.icon ? icon(link.icon) : ''}<span>${escapeHtml(link.label || '')}</span>`;
            if (isUsableHref(link.href)) {
                return `<a href="${escapeHtml(String(link.href).trim())}">${inner}</a>`;
            }
            return `<span class="footer-social__item is-static">${inner}</span>`;
        }).join('');

        const legalLinks = (data.legalLinks || []).map(function (link) {
            return `<a href="${escapeHtml(link.href || '#')}">${escapeHtml(link.label || '')}</a>`;
        }).join('');

        return `
            <footer class="site-footer">
                <div class="footer-grid">
                    <div class="footer-brand">
                        <div class="brand">${icon('cat', 'brand__mark')}<span class="brand__text">${escapeHtml(prefix)}<span>${escapeHtml(accent)}</span></span></div>
                        <p class="brand-desc">${escapeHtml(data.description || '')}</p>
                    </div>
                    <div class="footer-nav">
                        <h3>${escapeHtml(data.navTitle || '导航')}</h3>
                        <ul>${navItems}</ul>
                    </div>
                    <div class="footer-contact">
                        <h3>${escapeHtml(data.contactTitle || '联系方式')}</h3>
                        <div class="contact-links">${contactLinks}</div>
                    </div>
                </div>
                <div class="footer-social">${socialLinks}</div>
                <div class="footer-bottom">
                    <span class="copy">${escapeHtml(data.copyright || '')}</span>
                    <div class="legal">${legalLinks}</div>
                </div>
            </footer>
        `;
    }

    /* ===== 组装页面 ===== */
    function renderPage(data) {
        const site = data.site || {};
        const sections = Array.isArray(data.sections) ? data.sections : [];

        if (site.title) document.title = site.title;
        if (site.description) {
            let meta = document.querySelector('meta[name="description"]');
            if (!meta) {
                meta = document.createElement('meta');
                meta.setAttribute('name', 'description');
                document.head.appendChild(meta);
            }
            meta.setAttribute('content', site.description);
        }

        const about = sections.find(function (section) { return section.type === 'about'; });
        const metrics = sections.find(function (section) { return section.type === 'metrics'; });
        const toolbox = sections.find(function (section) { return section.type === 'toolbox'; });
        const consumed = new Set([about, metrics, toolbox].filter(Boolean));

        let mainHtml = renderHero(data.hero);

        const bentoCards = [];
        if (about) bentoCards.push(renderAbout(about));
        if (metrics) bentoCards.push(renderMetrics(metrics));
        if (toolbox) bentoCards.push(renderToolbox(toolbox));
        if (bentoCards.length) {
            mainHtml += `<div class="bento-grid" aria-label="个人速览">${bentoCards.join('')}</div>`;
        }

        sections.forEach(function (section) {
            if (!section || consumed.has(section)) return;
            switch (section.type) {
                case 'services':
                    mainHtml += renderServices(section);
                    break;
                case 'works':
                    mainHtml += renderWorks(section);
                    break;
                case 'posts':
                    mainHtml += renderPosts(section);
                    break;
                case 'contact':
                    mainHtml += renderContact(section);
                    break;
                default:
                    mainHtml += renderGenericSection(section);
            }
        });

        pageContent.innerHTML =
            renderHeader(site, data.nav) +
            `<main id="main" tabindex="-1">${mainHtml}</main>` +
            renderFooter(data.footer, site);
    }

    /* ===== 交互：吸顶导航状态 ===== */
    function initHeader() {
        const header = root.querySelector('.site-header');
        if (!header) return;

        let ticking = false;
        function update() {
            ticking = false;
            header.classList.toggle('is-scrolled', window.scrollY > 16);
        }
        window.addEventListener('scroll', function () {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(update);
            }
        }, { passive: true });
        update();
    }

    /* ===== 交互：移动菜单 ===== */
    function initMenu() {
        const header = root.querySelector('.site-header');
        const toggle = document.getElementById('menuToggle');
        const nav = document.getElementById('siteNav');
        if (!header || !toggle || !nav) return;

        function setOpen(open) {
            header.classList.toggle('is-menu-open', open);
            toggle.setAttribute('aria-expanded', String(open));
            toggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
        }

        toggle.addEventListener('click', function () {
            const willOpen = !header.classList.contains('is-menu-open');
            setOpen(willOpen);
            if (willOpen) {
                const firstLink = nav.querySelector('a');
                if (firstLink) {
                    window.requestAnimationFrame(function () {
                        firstLink.focus({ preventScroll: true });
                    });
                }
            }
        });

        nav.addEventListener('click', function (event) {
            if (event.target.closest('a')) setOpen(false);
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && header.classList.contains('is-menu-open')) {
                setOpen(false);
                toggle.focus();
            }
        });

        document.addEventListener('click', function (event) {
            if (header.classList.contains('is-menu-open') && !header.contains(event.target)) {
                setOpen(false);
            }
        });

        document.addEventListener('focusin', function (event) {
            if (header.classList.contains('is-menu-open') && !header.contains(event.target)) {
                setOpen(false);
            }
        });

        if (window.matchMedia) {
            const desktop = window.matchMedia('(min-width: 901px)');
            const onChange = function (event) {
                if (event.matches) setOpen(false);
            };
            if (desktop.addEventListener) desktop.addEventListener('change', onChange);
            else if (desktop.addListener) desktop.addListener(onChange);
        }
    }

    /* ===== 交互：滚动揭示 ===== */
    function initReveal() {
        const items = Array.from(root.querySelectorAll('.reveal'));
        if (!items.length) return;

        const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduceMotion || !('IntersectionObserver' in window)) {
            items.forEach(function (item) { item.classList.add('is-visible'); });
            return;
        }

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });

        items.forEach(function (item) { observer.observe(item); });

        // 兜底：若浏览器未触发观察（例如特殊嵌入环境），1.2 秒后显示视口内元素
        window.setTimeout(function () {
            items.forEach(function (item) {
                const rect = item.getBoundingClientRect();
                if (rect.top < window.innerHeight && rect.bottom > 0) {
                    item.classList.add('is-visible');
                }
            });
        }, 1200);
    }

    /* ===== 交互：当前导航高亮 ===== */
    function initNavSpy() {
        const links = Array.from(root.querySelectorAll('.site-nav .nav-links a[href^="#"]'));
        if (!links.length) return;

        const entries = links.map(function (link) {
            return { link: link, el: document.getElementById(link.getAttribute('href').slice(1)) };
        }).filter(function (entry) { return entry.el; });

        if (!entries.length) return;
        entries.sort(function (a, b) {
            return (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING) ? -1 : 1;
        });

        let activeLink = null;
        function setActive(link) {
            if (activeLink === link) return;
            activeLink = link;
            links.forEach(function (item) {
                const on = item === link;
                item.classList.toggle('is-active', on);
                if (on) item.setAttribute('aria-current', 'location');
                else item.removeAttribute('aria-current');
            });
        }

        function update() {
            const marker = window.scrollY + window.innerHeight * 0.38;
            let current = null;
            entries.forEach(function (entry) {
                const top = entry.el.getBoundingClientRect().top + window.scrollY;
                if (top <= marker) current = entry.link;
            });
            setActive(current);
        }

        let ticking = false;
        function onScroll() {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(function () {
                    ticking = false;
                    update();
                });
            }
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        update();
    }

    /* ===== 交互：数字滚动 ===== */
    function initMetrics() {
        const grid = document.getElementById('metricsGrid');
        if (!grid) return;

        const numbers = Array.from(grid.querySelectorAll('.number[data-count]'));
        if (!numbers.length) return;

        const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let started = false;

        function setFinal(el, target, suffix) {
            el.textContent = String(target) + suffix;
        }

        function run() {
            if (started) return;
            started = true;

            numbers.forEach(function (el) {
                const target = parseInt(el.getAttribute('data-count'), 10);
                const suffix = el.getAttribute('data-suffix') || '';
                if (isNaN(target)) return;

                if (reduceMotion || typeof window.requestAnimationFrame !== 'function') {
                    setFinal(el, target, suffix);
                    return;
                }

                const duration = 1100;
                const startTime = performance.now();
                el.textContent = '0' + suffix;

                function tick(now) {
                    const progress = Math.min((now - startTime) / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    const value = Math.round(eased * target);
                    el.textContent = String(value) + suffix;
                    if (progress < 1) {
                        window.requestAnimationFrame(tick);
                    } else {
                        setFinal(el, target, suffix);
                    }
                }
                window.requestAnimationFrame(tick);
            });
        }

        if (reduceMotion || !('IntersectionObserver' in window)) {
            run();
            return;
        }

        const observer = new IntersectionObserver(function (entries) {
            if (entries.some(function (entry) { return entry.isIntersecting; })) {
                run();
                observer.disconnect();
            }
        }, { threshold: 0.35 });

        observer.observe(grid);
    }

    /* ===== 交互：首屏轻微视差 ===== */
    function initHeroParallax() {
        const hero = root.querySelector('[data-hero]');
        const stage = root.querySelector('[data-hero-stage]');
        if (!hero || !stage) return;

        const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!finePointer || reduceMotion) return;

        let targetX = 0;
        let targetY = 0;
        let frame = 0;

        function apply() {
            frame = 0;
            stage.style.setProperty('--hero-x', targetX.toFixed(2));
            stage.style.setProperty('--hero-y', targetY.toFixed(2));
        }

        function schedule() {
            if (!frame) frame = window.requestAnimationFrame(apply);
        }

        hero.addEventListener('pointermove', function (event) {
            const rect = hero.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            const nx = (event.clientX - rect.left) / rect.width - 0.5;
            const ny = (event.clientY - rect.top) / rect.height - 0.5;
            targetX = Math.max(-1, Math.min(1, nx * 2)) * 9;
            targetY = Math.max(-1, Math.min(1, ny * 2)) * 8;
            schedule();
        });

        hero.addEventListener('pointerleave', function () {
            targetX = 0;
            targetY = 0;
            schedule();
        });
    }

    /* ===== 交互：作品卡轻微倾斜与光晕 ===== */
    function initCardTilt() {
        const cards = Array.from(root.querySelectorAll('[data-tilt]'));
        if (!cards.length) return;

        const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!finePointer || reduceMotion) return;

        cards.forEach(function (card) {
            let rect = null;
            let frame = 0;
            let tiltX = 0;
            let tiltY = 0;
            let glowX = 50;
            let glowY = 50;

            function apply() {
                frame = 0;
                card.style.setProperty('--tilt-x', tiltX.toFixed(2));
                card.style.setProperty('--tilt-y', tiltY.toFixed(2));
                card.style.setProperty('--glow-x', glowX.toFixed(1) + '%');
                card.style.setProperty('--glow-y', glowY.toFixed(1) + '%');
            }

            function schedule() {
                if (!frame) frame = window.requestAnimationFrame(apply);
            }

            card.addEventListener('pointerenter', function (event) {
                if (event.pointerType && event.pointerType !== 'mouse') return;
                rect = card.getBoundingClientRect();
            });

            card.addEventListener('pointermove', function (event) {
                if (event.pointerType && event.pointerType !== 'mouse') return;
                if (!rect) rect = card.getBoundingClientRect();
                if (!rect.width || !rect.height) return;
                const nx = (event.clientX - rect.left) / rect.width;
                const ny = (event.clientY - rect.top) / rect.height;
                tiltX = (nx - 0.5) * 5;
                tiltY = -(ny - 0.5) * 5;
                glowX = nx * 100;
                glowY = ny * 100;
                schedule();
            });

            function reset() {
                rect = null;
                tiltX = 0;
                tiltY = 0;
                glowX = 50;
                glowY = 50;
                schedule();
            }

            card.addEventListener('pointerleave', reset);
            card.addEventListener('pointercancel', reset);
        });
    }

    /* ===== 图片加载失败时回退：WebP → PNG → 内置占位图 ===== */
    function initImageFallbacks() {
        root.querySelectorAll('img[data-fallback]').forEach(function (img) {
            let usingFallback = false;

            function fallback() {
                const fallbackSrc = img.getAttribute('data-fallback-src');
                if (fallbackSrc && !usingFallback) {
                    usingFallback = true;
                    const picture = img.parentElement;
                    if (picture && picture.tagName === 'PICTURE') {
                        const source = picture.querySelector('source');
                        if (source) source.remove();
                    }
                    img.src = fallbackSrc;
                    return;
                }
                img.hidden = true;
            }

            img.addEventListener('error', fallback);
            if (img.complete && img.naturalWidth === 0) fallback();
        });
    }

    /* ===== Cookie 同意（保持原有 localStorage 协议） ===== */
    function initCookieConsent() {
        const banner = document.getElementById('cookieBanner');
        const accept = document.getElementById('cookieAccept');
        if (!banner || !accept) return;

        function readStored() {
            try {
                const raw = localStorage.getItem(CONSENT_KEY);
                return raw ? JSON.parse(raw) : null;
            } catch (error) {
                return null;
            }
        }

        function isCurrent(record, privacyUpdated, termsUpdated) {
            return !!record &&
                record.privacy === privacyUpdated &&
                record.terms === termsUpdated;
        }

        function hide() {
            banner.hidden = true;
        }

        function fetchJson(url) {
            return fetch(url).then(function (response) {
                if (!response.ok) throw new Error('加载失败: ' + url);
                return response.json();
            });
        }

        function persist() {
            return Promise.all([fetchJson('./privacy.json'), fetchJson('./terms.json')]).then(function (results) {
                return {
                    privacy: (results[0].meta && results[0].meta.updated) || '',
                    terms: (results[1].meta && results[1].meta.updated) || ''
                };
            });
        }

        persist().then(function (current) {
            if (isCurrent(readStored(), current.privacy, current.terms)) {
                hide();
                return;
            }
            banner.hidden = false;
            accept.addEventListener('click', function () {
                try {
                    localStorage.setItem(CONSENT_KEY, JSON.stringify(current));
                } catch (error) { /* 忽略写入失败 */ }
                hide();
            });
        }).catch(function () {
            // 策略文件加载失败时不弹窗，避免阻塞浏览
            hide();
        });
    }

    /* ===== 失败状态 ===== */
    function showLoadError() {
        if (!pageContent) return;
        pageContent.innerHTML = `
            <div class="load-error" role="alert">
                <strong class="load-error__title">猫猫没能打开这个页面…</strong>
                <span>页面配置加载失败，请检查 index.json 或稍后再试。</span><br>
                <button class="btn btn--primary" type="button" id="retryBtn">${icon('refresh')}<span>再试一次</span></button>
            </div>
        `;
        const retry = document.getElementById('retryBtn');
        if (retry) retry.addEventListener('click', function () { window.location.reload(); });
    }

    /* ===== 初始化 ===== */
    function init() {
        root.classList.add('js');
        initCookieConsent();

        if (!pageContent) return;

        fetch('./index.json')
            .then(function (response) {
                if (!response.ok) throw new Error('HTTP ' + response.status);
                return response.json();
            })
            .then(function (data) {
                renderPage(data);
                initTheme();
                initHeader();
                initMenu();
                initReveal();
                initNavSpy();
                initMetrics();
                initHeroParallax();
                initCardTilt();
                initImageFallbacks();
            })
            .catch(function () {
                showLoadError();
            });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
