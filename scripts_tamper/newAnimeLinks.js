// ==UserScript==
// @name         Shiki New Anime Links (Ruracker|MangaLib|Nyaa|Other)
// @author       Chortowod (https://openuserjs.org/scripts/Chortowod)
// @description  Добавляет пункты "Rutracker", "NNMClub", "MangaLib", "RanobeLib" и др. в список "На других сайтах" для поиска аниме|манги|ранобэ на торрентах/сайтах
// @namespace    http://shikimori.me/
// @version      1.6.2
// @include      /^https?:\/\/(shikimori\.[a-z]+|shiki\.one)\/.*$/
// @icon         https://www.google.com/s2/favicons?domain=shikimori.io&sz=64
// @license      MIT
// @require      https://gist.githubusercontent.com/Chortowod/814b010c68fc97e5f900df47bf79059c/raw/chtw_settings.js
// @copyright    2026, Chortowod
// @downloadURL  https://openuserjs.org/install/Chortowod/Shiki_New_Anime_Links_(RurackerMangaLibNyaaOther).user.js
// @updateURL    https://openuserjs.org/meta/Chortowod/Shiki_New_Anime_Links_(RurackerMangaLibNyaaOther).meta.js
// ==/UserScript==

(() => {
    'use strict';

    const settings = new ChtwSettings('chtwNewLinks', '<a target="_blank" href="https://openuserjs.org/scripts/Chortowod/Shiki_New_Anime_Links_(RurackerMangaLibNyaaOther)">Новые ссылки</a>');
    const encode = encodeURIComponent;
    const rutracker = (forums, title) => `https://rutracker.org/forum/tracker.php?f=${forums}&nm=${encode(title)}`;
    const animeForums = '1105,1106,1386,1387,1389,1390,1391,1642,2484,2491,2544,33,404,599,809,893';
    const forums = { animes: animeForums, mangas: '2461,2462,2463,2464,2465,2473,281,862', ranobe: '2458' };
    const favicon = domain => `https://www.google.com/s2/favicons?domain=${encode(domain)}&sz=32`;

    // По умолчанию ссылка относится к аниме. Порядок в массиве — порядок на странице.
    const links = [
        { key: 'rutracker', id: 'linkRutracker', label: 'Rutracker (англ. название)', option: 'Rutracker',
            pages: ['animes', 'mangas', 'ranobe'], domain: 'https://rutracker.org',
            url: ({ type, title }) => rutracker(forums[type], title) },
        { key: 'rutrackerRU', id: 'linkRutrackerRu', label: 'Rutracker (рус. название)', option: 'Rutracker (RU)',
            domain: 'https://rutracker.org', url: ({ titleRu }) => titleRu && rutracker(animeForums, titleRu) },
        { key: 'rutrackerOST', id: 'linkRutrackerOST', label: 'Rutracker [OST]', option: 'Rutracker (OST)',
            domain: 'https://rutracker.org', url: ({ title }) => rutracker('1388,282', title) },
        { key: 'nyaa', id: 'linkNyaa', label: 'Nyaa.si', option: 'Nyaa',
            domain: 'nyaa.si', url: ({ title }) => `https://nyaa.si/?f=0&c=0_0&q=${encode(title)}` },
        { key: 'nyaaOST', id: 'linkNyaaOST', label: 'Nyaa.si [OST]', option: 'Nyaa (OST)',
            domain: 'nyaa.si', url: ({ title }) => `https://nyaa.si/?f=0&c=2_0&q=${encode(title)}` },
        { key: 'eraiRaws', id: 'eraiRaws', label: 'Erai Raws',
            icon: 'https://favicon.yandex.net/favicon/v2/www.erai-raws.info?size=32',
            url: ({ title }) => `https://www.erai-raws.info/?s=${encode(title)}` },
        { key: 'nnmClub', id: 'NNMLink', label: 'NNM-Club', option: 'NnmClub', domain: 'nnmclub.to',
            url: ({ title }) => `https://nnmclub.to/forum/tracker.php?f=620,621,622,623,624,625,626,627,628,632,634,635,638,644,646&nm=${encode(title)}` },
        { key: 'kodik', id: 'linkKodik', label: 'Kodik (онлайн просмотр)', domain: 'kodikdb.com',
            url: ({ id }) => `https://kodikdb.com/find-player?shikimoriID=${id}` },
        { key: 'sovetRom', id: 'sovetRom', label: 'SovetRomantica', option: 'Sovetromantica', domain: 'sovetromantica.com',
            url: ({ title }) => `https://sovetromantica.com/anime?query=${encode(title)}` },
        { key: 'animeLib', id: 'animeLib', label: 'Animelib', option: 'AnimeLib', domain: 'anilib.me',
            url: ({ title }) => `https://anilib.me/ru/anime/${title.toLowerCase().replace(/[^a-z0-9 -]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-')}-anime` },
        { key: 'animego', id: 'animegoLink', label: 'AnimeGo', option: 'Animego', domain: 'animego.org',
            url: ({ title, titleRu }) => `https://animego.org/search/anime?q=${encode(titleRu || title)}` },
        { key: 'smotretAnime', id: 'smotretLink', label: 'Smotret Anime', option: 'SmotretAnime', domain: 'smotret-anime.online',
            url: ({ pageUrl }) => `https://smotret-anime.online/catalog/search?q=${encode(pageUrl)}` },
        { key: 'funSubs', id: 'linkFunSubs', label: 'FunSubs', domain: 'fansubs.ru', skip: '.kage_project',
            url: () => 'http://www.fansubs.ru/search.php', copyTitle: true },
        { key: 'rulate', id: 'linkRanobeRulate', label: 'Rulate', pages: ['ranobe'], domain: 'tl.rulate.ru',
            url: ({ title }) => `https://tl.rulate.ru/search?from=header&t=${encode(title)}` },
        { key: 'ranobeHub', id: 'linkRanobeHub', label: 'RanobeHub (главы)', option: 'RanobeHub', pages: ['ranobe'], domain: 'ranobehub.org',
            url: ({ title }) => `https://ranobehub.org/search?query=${encode(title)}` },
        { key: 'ranobeLib', id: 'linkRanobeLib', label: 'RanobeLib', pages: ['ranobe'], domain: 'ranobelib.me', skip: '.ranobelib',
            url: ({ title }) => `https://ranobelib.me/ru/catalog?q=${encode(title)}` },
        { key: 'mangaLib', id: 'linkMangaFind', label: 'MangaLib', pages: ['mangas'], domain: 'mangalib.me', skip: '.mangalib',
            url: ({ title }) => `https://mangalib.me/ru/catalog?q=${encode(title)}&sort=rate` },
    ];

    function initSettings() {
        for (const { key, label, option } of links) {
            settings.createOption(key, option ?? label);
        }
    }

    function ensureStyle() {
        if (document.getElementById('chtw-new-links-style')) return;

        const style = document.createElement('style');
        style.id = 'chtw-new-links-style';
        style.textContent = `
        .chtw-new-links-anime .b-external_link.official_site a::before {
            background-size: cover !important;
        }

        .b-external_link.chtw-new-link > a.b-link::before {
            content: "" !important;
            display: inline-block !important;
            position: static !important;
            width: 23px !important;
            height: 23px !important;
            margin-right: 8px !important;
            vertical-align: middle;
            background: var(--chtw-icon) no-repeat center / 19px 19px !important;
        }
    `;
        document.head.append(style);
    }

    async function copyText(text) {
        try {
            await navigator.clipboard.writeText(text);
        } catch {
            const field = document.createElement('textarea');
            field.value = text;
            field.style.cssText = 'position:fixed;left:-9999px;top:0';
            document.body.append(field);
            field.select();
            try {
                if (!document.execCommand('copy')) console.warn('Shiki New Anime Links: copy failed');
            } finally {
                field.remove();
            }
        }
    }

    function createLink(config, url, title) {
        const row = document.createElement('div');
        row.className = 'b-external_link chtw-new-link';

        const a = document.createElement('a');
        a.className = 'b-link';
        a.id = config.id;
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener';
        a.textContent = config.label;
        a.style.setProperty('--chtw-icon', `url("${config.icon ?? favicon(config.domain)}")`);
        if (config.copyTitle) a.addEventListener('click', () => void copyText(title));

        row.append(a);
        return row;
    }

    function newLinks() {
        const match = location.pathname.match(/^\/(animes|mangas|ranobe)\/[a-z]*(\d+)(?:[-/]|$)/i);
        if (!match) return;

        const [, type, id] = match;
        const title = document.querySelector('meta[itemprop="headline"]')?.content?.trim();
        const titleRu = document.querySelector('meta[itemprop="alternativeHeadline"]')?.content?.trim() || '';
        if (!title) return;

        const headings = [...document.querySelectorAll('.subheadline.m8')];
        const heading = headings.find(el => /на других сайтах|other sites/i.test(el.textContent))
            ?? headings.find(el => el.parentElement?.querySelector(':scope > .b-external_link'));
        if (!heading) return;

        const parent = heading.parentElement;
        const firstNative = parent.querySelector(':scope > .b-external_link:not(.chtw-new-link)');
        const context = { type, id, title, titleRu, pageUrl: location.href };
        const fragment = document.createDocumentFragment();

        ensureStyle();
        parent.classList.toggle('chtw-new-links-anime', type === 'animes');

        for (const config of links) {
            if (!(config.pages ?? ['animes']).includes(type)) continue;
            if (!settings.getOption(config.key) || document.getElementById(config.id)) continue;
            if (config.skip && document.querySelector(config.skip)) continue;
            const url = config.url(context);
            if (url) fragment.append(createLink(config, url, title));
        }

        parent.insertBefore(fragment, firstNative ?? heading.nextSibling);
    }

    function init() {
        initSettings();
        newLinks();
    }

    document.addEventListener('page:load', init);
    document.addEventListener('turbolinks:load', init);
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
})();
