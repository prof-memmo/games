/* ==========================================================================
   Parla con me — Sezione 7: Corso in Classe · 30 Ore (15 Lezioni × 90 min)
   Scuola Secondaria di I grado · Livello Misto (Base ⭐ / Sfida ⭐⭐)
   - Regia 30 Ore (30001) + Registro Docente Stampabile & Nuovo Corso (30002)
   - 4 Giochi LIM 50/50 Destra vs Sinistra (30003–30006): due studenti giocano
     contemporaneamente alla lavagna touch (Squadra Blu a sinistra, Rossa a destra)
   - Interfaccia essenziale: consegna sempre in alto, zero barre superflue.
   ========================================================================== */
(function () {
    'use strict';

    window.PARLA_EXTRA_SHEETS = window.PARLA_EXTRA_SHEETS || {};
    window.PARLA_EXTRA_INSERTS = window.PARLA_EXTRA_INSERTS || {};
    window.PARLA_C30_LEZ_MAP = window.PARLA_C30_LEZ_MAP || {};

    var STORAGE_KEY = 'parla_c30_state_v1';

    /* ----------------------------------------------------------------------
       1. STILI ISOLATI (.c30-*) — LIM 50/50 · ZERO-SCROLL 1280×720 · PRINT
       ---------------------------------------------------------------------- */
    function ensureCorso30hStyles() {
        if (typeof document === 'undefined' || document.getElementById('parla-corso30h-css')) return;
        var st = document.createElement('style');
        st.id = 'parla-corso30h-css';
        st.textContent = [
            '.c30-sub{margin:0 auto 6px auto !important;font-size:0.96rem;line-height:1.28;color:#334155;font-weight:600;flex-shrink:0;}',
            '.c30-shell{width:100%;max-width:1120px;margin:0 auto;display:flex;flex-direction:column;gap:8px;box-sizing:border-box;flex:0 0 auto;color:#0f172a;}',
            '.c30-top-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:14px;padding:6px 12px;box-sizing:border-box;}',
            '.c30-score-pill{display:inline-flex;align-items:center;gap:8px;padding:4px 12px;border-radius:11px;font-weight:800;font-size:0.94rem;border:2px solid transparent;min-height:42px;box-sizing:border-box;}',
            '.c30-score-blu{background:#eff6ff;border-color:#1d4ed8;color:#1e3a8a;}',
            '.c30-score-rossa{background:#fef2f2;border-color:#b91c1c;color:#7f1d1d;}',
            '.c30-score-num{font-size:1.25rem;font-weight:900;min-width:24px;text-align:center;}',
            '.c30-nudge{width:28px;height:28px;border-radius:7px;border:1.5px solid currentColor;background:#ffffff;color:inherit;font-weight:900;font-size:0.92rem;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0;line-height:1;}',
            '.c30-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:42px;padding:6px 13px;border-radius:10px;border:1.5px solid #cbd5e1;background:#ffffff;color:#0f172a;font-weight:800;font-size:0.88rem;cursor:pointer;transition:transform 0.1s,background-color 0.12s,border-color 0.12s;box-sizing:border-box;white-space:nowrap;}',
            '.c30-btn:hover{background:#f1f5f9;border-color:#64748b;}',
            '.c30-btn:active{transform:scale(0.98);}',
            '.c30-btn-primary{background:#0f766e;border-color:#0f766e;color:#ffffff;}',
            '.c30-btn-primary:hover{background:#115e59;}',
            '.c30-btn-blu{background:#1d4ed8;border-color:#1d4ed8;color:#ffffff;}',
            '.c30-btn-blu:hover{background:#1e40af;}',
            '.c30-btn-rossa{background:#b91c1c;border-color:#b91c1c;color:#ffffff;}',
            '.c30-btn-rossa:hover{background:#991b1b;}',
            '.c30-btn-amber{background:#b45309;border-color:#b45309;color:#ffffff;}',
            '.c30-btn-amber:hover{background:#92400e;}',
            '.c30-btn-sm{min-height:36px;padding:4px 10px;font-size:0.82rem;}',
            '.c30-games-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;width:100%;}',
            '.c30-game-card{background:#ffffff;border:2px solid var(--c30-accent,#0f766e);border-radius:13px;padding:9px 11px;cursor:pointer;text-align:left;display:flex;flex-direction:column;justify-content:space-between;gap:3px;min-height:76px;box-sizing:border-box;transition:transform 0.12s,box-shadow 0.12s;}',
            '.c30-game-card:hover{transform:translateY(-2px);box-shadow:0 6px 14px rgba(15,23,42,0.1);}',
            '.c30-game-title{font-size:0.96rem;font-weight:800;color:#0f172a;margin:0;display:flex;align-items:center;gap:6px;}',
            '.c30-game-desc{font-size:0.78rem;color:#475569;line-height:1.22;margin:0;}',
            '.c30-modules-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;width:100%;}',
            '.c30-mod-card{background:#f8fafc;border:1.5px solid #cbd5e1;border-top:4px solid var(--c30-mod,#0f766e);border-radius:12px;padding:8px 9px;display:flex;flex-direction:column;gap:4px;box-sizing:border-box;text-align:left;}',
            '.c30-mod-head{font-size:0.78rem;font-weight:900;color:var(--c30-mod,#0f766e);text-transform:uppercase;letter-spacing:0.3px;margin:0 0 2px 0;}',
            '.c30-lez-row{display:flex;align-items:center;justify-content:space-between;gap:6px;background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;padding:5px 7px;font-size:0.8rem;line-height:1.2;color:#1e293b;text-align:left;width:100%;box-sizing:border-box;cursor:pointer;font-weight:700;}',
            '.c30-lez-row:hover{background:#f0fdfa;border-color:#0f766e;}',
            '.c30-lez-row.is-done{background:#f0fdf4;border-color:#86efac;}',
            '.c30-lez-num{background:#e2e8f0;color:#0f172a;font-weight:900;font-size:0.72rem;padding:2px 6px;border-radius:6px;flex-shrink:0;}',
            '.c30-lez-tag{font-size:0.68rem;font-weight:800;color:#0f766e;background:#ccfbf1;padding:1px 6px;border-radius:999px;flex-shrink:0;}',
            '.c30-lez-tag.done{background:#dcfce7;color:#15803d;}',
            '.c30-split{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%;align-items:stretch;}',
            '.c30-side{border-radius:14px;padding:9px 11px;display:flex;flex-direction:column;gap:7px;box-sizing:border-box;border:2.5px solid #cbd5e1;background:#ffffff;}',
            '.c30-side.blu{border-color:#1d4ed8;background:#f8fbff;}',
            '.c30-side.rossa{border-color:#b91c1c;background:#fffafa;}',
            '.c30-side-head{display:flex;align-items:center;justify-content:space-between;gap:6px;}',
            '.c30-banner{background:linear-gradient(135deg,#0f766e,#0369a1);color:#ffffff;border-radius:13px;padding:7px 13px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;box-sizing:border-box;}',
            '.c30-banner-title{font-size:1.18rem;font-weight:900;margin:0;line-height:1.2;}',
            '.c30-timer-pill{background:#ffffff;color:#0f172a;font-weight:900;font-size:1.2rem;padding:3px 12px;border-radius:9px;min-width:64px;text-align:center;border:2px solid #e2e8f0;}',
            '.c30-timer-pill.warn{background:#fef3c7;color:#92400e;border-color:#d97706;}',
            '.c30-timer-pill.danger{background:#fee2e2;color:#991b1b;border-color:#dc2626;}',
            '.c30-progress-wrap{width:100%;height:7px;background:#e2e8f0;border-radius:999px;overflow:hidden;}',
            '.c30-progress-bar{height:100%;background:#0f766e;transition:width 0.35s linear,background-color 0.25s;}',
            '.c30-input{min-height:42px;padding:5px 10px;border:1.5px solid #94a3b8;border-radius:10px;font-size:0.92rem;color:#0f172a;background:#ffffff;box-sizing:border-box;font-family:inherit;}',
            '.c30-input:focus{outline:none;border-color:#0f766e;}',
            '.c30-bomba-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;width:100%;}',
            '.c30-bomba-tile{min-height:50px;padding:6px 8px;border-radius:11px;border:2px solid #cbd5e1;background:#ffffff;color:#0f172a;font-size:0.96rem;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:4px;text-align:center;line-height:1.15;box-sizing:border-box;}',
            '.c30-bomba-tile:hover{border-color:#0f766e;background:#f0fdfa;}',
            '.c30-bomba-tile.is-ok{background:#dcfce7;border-color:#15803d;color:#14532d;cursor:default;}',
            '.c30-bomba-tile.is-ko{background:#fee2e2;border-color:#b91c1c;color:#7f1d1d;opacity:0.75;cursor:default;}',
            '.c30-words-wrap{display:flex;flex-wrap:wrap;gap:5px;align-content:flex-start;min-height:30px;max-height:60px;overflow-y:auto;}',
            '.c30-word-pill{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:999px;font-size:0.84rem;font-weight:800;border:1.5px solid transparent;}',
            '.c30-word-pill.blu{background:#dbeafe;color:#1e3a8a;border-color:#93c5fd;}',
            '.c30-word-pill.rossa{background:#fee2e2;color:#7f1d1d;border-color:#fca5a5;}',
            '.c30-letter-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;width:100%;}',
            '.c30-letter-tile{min-height:56px;border-radius:12px;border:2px solid #0f766e;background:#ffffff;color:#0f172a;font-size:1.55rem;font-weight:900;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;box-shadow:0 2px 0 #cbd5e1;}',
            '.c30-letter-tile.golden{background:#fef3c7;border-color:#b45309;color:#78350f;}',
            '.c30-letter-tile.used{opacity:0.35;transform:scale(0.95);}',
            '.c30-gold-tag{font-size:0.62rem;font-weight:900;position:absolute;top:2px;right:4px;color:#92400e;}',
            '.c30-synth-track{min-height:54px;background:#ffffff;border:2px dashed #64748b;border-radius:11px;padding:6px 8px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;box-sizing:border-box;}',
            '.c30-synth-pool{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;}',
            '.c30-synth-tile{min-height:44px;padding:6px 12px;border-radius:10px;border:2px solid #0369a1;background:#ffffff;color:#0f172a;font-size:0.96rem;font-weight:800;cursor:pointer;box-shadow:0 2px 0 #cbd5e1;}',
            '.c30-synth-tile.role-subj{border-color:#1d4ed8;background:#eff6ff;color:#1e3a8a;}',
            '.c30-synth-tile.role-verb{border-color:#047857;background:#ecfdf5;color:#065f46;}',
            '.c30-synth-tile.role-comp{border-color:#b45309;background:#fffbeb;color:#78350f;}',
            '.c30-synth-tile.is-placed{opacity:0.3;pointer-events:none;}',
            '.c30-lampo-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;width:100%;}',
            '.c30-lampo-card{min-height:84px;border-radius:12px;border:2px solid #cbd5e1;background:#ffffff;padding:8px 10px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:1.05rem;font-weight:800;color:#0f172a;box-sizing:border-box;}',
            '.c30-lampo-card:hover{border-color:#0f766e;background:#f0fdfa;}',
            '.c30-lampo-card.is-ok{border-color:#15803d;background:#dcfce7;color:#14532d;}',
            '.c30-lampo-card.is-ko{border-color:#b91c1c;background:#fee2e2;color:#7f1d1d;}',
            '.c30-mini-fb{min-height:28px;border-radius:8px;padding:4px 9px;font-size:0.84rem;font-weight:800;display:flex;align-items:center;justify-content:center;text-align:center;}',
            '.c30-mini-fb.ok{background:#dcfce7;color:#14532d;}',
            '.c30-mini-fb.ko{background:#fee2e2;color:#7f1d1d;}',
            '.c30-mini-fb.info{background:#f1f5f9;color:#475569;}',
            '.c30-reg-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;width:100%;}',
            '.c30-reg-card{background:#ffffff;border:1.5px solid #cbd5e1;border-radius:10px;padding:6px 9px;display:flex;flex-direction:column;gap:4px;text-align:left;box-sizing:border-box;}',
            '.c30-reg-card.done{background:#f0fdf4;border-color:#16a34a;}',
            '@media (max-width:960px){.c30-games-grid{grid-template-columns:repeat(2,minmax(0,1fr));}.c30-modules-grid{grid-template-columns:repeat(2,minmax(0,1fr));}.c30-split{grid-template-columns:1fr;}.c30-reg-grid{grid-template-columns:repeat(2,minmax(0,1fr));}}',
            '@media (max-width:600px){.c30-games-grid{grid-template-columns:1fr;}.c30-modules-grid{grid-template-columns:1fr;}.c30-reg-grid{grid-template-columns:1fr;}}',
            '@media print{.reader-page-dock,.reader-tools-dock,.site-header,.site-footer,.c30-no-print{display:none !important;}.c30-reg-grid{grid-template-columns:repeat(3,1fr) !important;}}'
        ].join('\n');
        document.head.appendChild(st);
    }
    ensureCorso30hStyles();

    /* ----------------------------------------------------------------------
       2. STATO PERSISTENTE (localStorage) — CORSO, REGISTRO & PUNTEGGI
       ---------------------------------------------------------------------- */
    function hEsc(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function jsEsc(str) {
        return String(str == null ? '' : str)
            .replace(/\\/g, '\\\\')
            .replace(/'/g, "\\'")
            .replace(/"/g, '&quot;')
            .replace(/\r?\n/g, ' ');
    }

    function todayShort() {
        var d = new Date();
        var dd = String(d.getDate()).padStart(2, '0');
        var mm = String(d.getMonth() + 1).padStart(2, '0');
        return dd + '/' + mm + '/' + d.getFullYear();
    }

    function defaultState() {
        return {
            courseLabel: 'Corso Italiano L2 · 30 Ore',
            teamBlueName: 'Squadra Blu',
            teamRedName: 'Squadra Rossa',
            scoreBlue: 0,
            scoreRed: 0,
            bombaIdx: 0,
            fabbricaIdx: 0,
            fraseIdx: 0,
            fraseLevelFilter: 'all',
            lampoIdx: 0,
            completedLessons: {},
            completedDates: {},
            lessonNotes: {},
            portfolioChecks: {},
            lastSaved: null
        };
    }

    var state = loadState();
    var confirmNewCoursePending = false;
    var confirmResetPtsPending = false;

    function loadState() {
        var base = defaultState();
        try {
            var raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return base;
            var parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== 'object') return base;
            for (var k in parsed) {
                if (Object.prototype.hasOwnProperty.call(base, k)) base[k] = parsed[k];
            }
            base.scoreBlue = parseInt(base.scoreBlue, 10) || 0;
            base.scoreRed = parseInt(base.scoreRed, 10) || 0;
            if (!base.completedLessons || typeof base.completedLessons !== 'object') base.completedLessons = {};
            if (!base.completedDates || typeof base.completedDates !== 'object') base.completedDates = {};
            if (!base.lessonNotes || typeof base.lessonNotes !== 'object') base.lessonNotes = {};
            if (!base.portfolioChecks || typeof base.portfolioChecks !== 'object') base.portfolioChecks = {};
        } catch (e) {}
        return base;
    }

    function saveState() {
        state.lastSaved = new Date().toISOString();
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
    }

    function rerenderCurrentPage() {
        var pid = (typeof window.currentPage !== 'undefined') ? parseInt(window.currentPage, 10) : 0;
        var sheet = window.PARLA_EXTRA_SHEETS && window.PARLA_EXTRA_SHEETS[pid];
        var body = document.getElementById('sheet-body-content');
        if (sheet && typeof sheet.render === 'function' && body && typeof window.renderSheetHeader === 'function') {
            body.style.justifyContent = 'flex-start';
            body.innerHTML = sheet.render({
                pageId: pid,
                section: window.currentSection || 'corso_30h',
                sectionPage: window.currentSectionPage || 1,
                sectionTotal: (typeof window.getSectionTotalPages === 'function') ? window.getSectionTotalPages('corso_30h') : 51,
                savedName: (localStorage.getItem('l2_student_name') || '').toUpperCase(),
                renderSheetHeader: window.renderSheetHeader
            });
            if (typeof window.applyDynamicHelpTranslations === 'function') {
                setTimeout(window.applyDynamicHelpTranslations, 10);
            }
            return;
        }
        if (typeof window.goToPage === 'function' && pid) window.goToPage(pid);
    }

    function jumpTo(pageId) {
        stopAllTimers();
        if (typeof window.goToPage === 'function') window.goToPage(pageId);
    }

    function speakSafe(text) {
        if (typeof window.speakWord === 'function' && text) {
            try { window.speakWord(text); } catch (e) {}
        }
    }

    /* ----------------------------------------------------------------------
       3. PROGRAMMA 15 LEZIONI & CONTENUTI ORIGINALI DEI 4 GIOCHI 50/50
       ---------------------------------------------------------------------- */
    var SYLLABUS_MODULES = [
        {
            mod: 1, title: 'Mod. 1 · Accoglienza & Identità', color: '#0284c7',
            lessons: [
                { n: 1, title: 'Saluti, nomi e alfabeto' },
                { n: 2, title: 'Numeri, età e classe' },
                { n: 3, title: 'Scuola Secondaria e orario' },
                { n: 4, title: 'Famiglia e Paesi d\'origine' }
            ]
        },
        {
            mod: 2, title: 'Mod. 2 · Vita Quotidiana', color: '#059669',
            lessons: [
                { n: 5, title: 'Giornata tipo e le ore' },
                { n: 6, title: 'Cibo, mensa e gusti' },
                { n: 7, title: 'Corpo, salute e vestiti' },
                { n: 8, title: 'Casa, stanze e oggetti' }
            ]
        },
        {
            mod: 3, title: 'Mod. 3 · Territorio & Città', color: '#d97706',
            lessons: [
                { n: 9, title: 'Sport, tempo libero e feste' },
                { n: 10, title: 'Quartiere, mappa e percorsi' },
                { n: 11, title: 'Negozi, spesa e dialoghi' },
                { n: 12, title: 'Trasporti, meteo e stagioni' }
            ]
        },
        {
            mod: 4, title: 'Mod. 4 · Studio & Traguardo', color: '#7c3aed',
            lessons: [
                { n: 13, title: 'Leggere e raccontare storie' },
                { n: 14, title: 'Le parole dello studio' },
                { n: 15, title: 'Torneo Finale & Portfolio' }
            ]
        }
    ];

    function lessonFirstPageId(n) {
        if (window.PARLA_C30_LEZ_MAP && window.PARLA_C30_LEZ_MAP[n]) return window.PARLA_C30_LEZ_MAP[n];
        return 30010 + (n - 1) * 3 + 1;
    }

    var BOMBA_ROUNDS = [
        {
            icon: '🏫', topic: 'Oggetti e persone della scuola',
            bluTiles: [{ w: 'Zaino', ok: true }, { w: 'Banana', ok: false }, { w: 'Quaderno', ok: true }, { w: 'Docente', ok: true }, { w: 'Divano', ok: false }, { w: 'Matita', ok: true }],
            redTiles: [{ w: 'Lavagna', ok: true }, { w: 'Nuvola', ok: false }, { w: 'Banco', ok: true }, { w: 'Diario', ok: true }, { w: 'Forchetta', ok: false }, { w: 'Astuccio', ok: true }]
        },
        {
            icon: '🍎', topic: 'Cibi, frutta e bevande',
            bluTiles: [{ w: 'Mela', ok: true }, { w: 'Righello', ok: false }, { w: 'Pane', ok: true }, { w: 'Acqua', ok: true }, { w: 'Giacca', ok: false }, { w: 'Pasta', ok: true }],
            redTiles: [{ w: 'Arancia', ok: true }, { w: 'Sedia', ok: false }, { w: 'Latte', ok: true }, { w: 'Formaggio', ok: true }, { w: 'Autobus', ok: false }, { w: 'Zuppa', ok: true }]
        },
        {
            icon: '🔤', topic: 'Parole che iniziano con la lettera M',
            bluTiles: [{ w: 'Mare', ok: true }, { w: 'Sole', ok: false }, { w: 'Mano', ok: true }, { w: 'Musica', ok: true }, { w: 'Cane', ok: false }, { w: 'Mela', ok: true }],
            redTiles: [{ w: 'Matita', ok: true }, { w: 'Treno', ok: false }, { w: 'Mensa', ok: true }, { w: 'Montagna', ok: true }, { w: 'Libro', ok: false }, { w: 'Mattina', ok: true }]
        },
        {
            icon: '🏠', topic: 'Stanze e oggetti della casa',
            bluTiles: [{ w: 'Cucina', ok: true }, { w: 'Palestra', ok: false }, { w: 'Letto', ok: true }, { w: 'Finestra', ok: true }, { w: 'Cavallo', ok: false }, { w: 'Tavolo', ok: true }],
            redTiles: [{ w: 'Divano', ok: true }, { w: 'Semaforo', ok: false }, { w: 'Porta', ok: true }, { w: 'Lampada', ok: true }, { w: 'Mela', ok: false }, { w: 'Bagno', ok: true }]
        },
        {
            icon: '⚽', topic: 'Sport, giochi e azioni del corpo',
            bluTiles: [{ w: 'Calcio', ok: true }, { w: 'Armadio', ok: false }, { w: 'Correre', ok: true }, { w: 'Nuoto', ok: true }, { w: 'Piatto', ok: false }, { w: 'Saltare', ok: true }],
            redTiles: [{ w: 'Pallavolo', ok: true }, { w: 'Gesso', ok: false }, { w: 'Basket', ok: true }, { w: 'Ciclismo', ok: true }, { w: 'Tende', ok: false }, { w: 'Danzare', ok: true }]
        },
        {
            icon: '🔤', topic: 'Parole che iniziano con la lettera S',
            bluTiles: [{ w: 'Sole', ok: true }, { w: 'Pane', ok: false }, { w: 'Scuola', ok: true }, { w: 'Sedia', ok: true }, { w: 'Gatto', ok: false }, { w: 'Sport', ok: true }],
            redTiles: [{ w: 'Strada', ok: true }, { w: 'Fiore', ok: false }, { w: 'Scarpe', ok: true }, { w: 'Stelle', ok: true }, { w: 'Banco', ok: false }, { w: 'Storia', ok: true }]
        },
        {
            icon: '🚌', topic: 'Luoghi della città e trasporti',
            bluTiles: [{ w: 'Autobus', ok: true }, { w: 'Cuscino', ok: false }, { w: 'Piazza', ok: true }, { w: 'Parco', ok: true }, { w: 'Fragola', ok: false }, { w: 'Treno', ok: true }],
            redTiles: [{ w: 'Stazione', ok: true }, { w: 'Gomma', ok: false }, { w: 'Bicicletta', ok: true }, { w: 'Biblioteca', ok: true }, { w: 'Cucchiaio', ok: false }, { w: 'Ponte', ok: true }]
        },
        {
            icon: '👕', topic: 'Vestiti, scarpe e accessori',
            bluTiles: [{ w: 'Giacca', ok: true }, { w: 'Tavolo', ok: false }, { w: 'Scarpe', ok: true }, { w: 'Cappello', ok: true }, { w: 'Pesce', ok: false }, { w: 'Maglia', ok: true }],
            redTiles: [{ w: 'Sciarpa', ok: true }, { w: 'Orologio', ok: false }, { w: 'Pantaloni', ok: true }, { w: 'Felpa', ok: true }, { w: 'Palla', ok: false }, { w: 'Guanti', ok: true }]
        },
        {
            icon: '🔤', topic: 'Parole che iniziano con la lettera P',
            bluTiles: [{ w: 'Pane', ok: true }, { w: 'Casa', ok: false }, { w: 'Porta', ok: true }, { w: 'Penna', ok: true }, { w: 'Mano', ok: false }, { w: 'Parco', ok: true }],
            redTiles: [{ w: 'Pallone', ok: true }, { w: 'Letto', ok: false }, { w: 'Piazza', ok: true }, { w: 'Piscina', ok: true }, { w: 'Zaino', ok: false }, { w: 'Pioggia', ok: true }]
        },
        {
            icon: '🦁', topic: 'Animali di terra, mare e cielo',
            bluTiles: [{ w: 'Cane', ok: true }, { w: 'Albero', ok: false }, { w: 'Gatto', ok: true }, { w: 'Pesce', ok: true }, { w: 'Sedia', ok: false }, { w: 'Uccello', ok: true }],
            redTiles: [{ w: 'Cavallo', ok: true }, { w: 'Nuvola', ok: false }, { w: 'Delfino', ok: true }, { w: 'Farfalla', ok: true }, { w: 'Matita', ok: false }, { w: 'Leone', ok: true }]
        },
        {
            icon: '🌤️', topic: 'Colori, stagioni e meteo',
            bluTiles: [{ w: 'Estate', ok: true }, { w: 'Forchetta', ok: false }, { w: 'Pioggia', ok: true }, { w: 'Azzurro', ok: true }, { w: 'Banco', ok: false }, { w: 'Vento', ok: true }],
            redTiles: [{ w: 'Inverno', ok: true }, { w: 'Zaino', ok: false }, { w: 'Neve', ok: true }, { w: 'Verde', ok: true }, { w: 'Pane', ok: false }, { w: 'Primavera', ok: true }]
        },
        {
            icon: '🔤', topic: 'Parole che iniziano con la lettera C',
            bluTiles: [{ w: 'Casa', ok: true }, { w: 'Sole', ok: false }, { w: 'Classe', ok: true }, { w: 'Colore', ok: true }, { w: 'Mela', ok: false }, { w: 'Cuore', ok: true }],
            redTiles: [{ w: 'Cane', ok: true }, { w: 'Libro', ok: false }, { w: 'Cucina', ok: true }, { w: 'Compagno', ok: true }, { w: 'Treno', ok: false }, { w: 'Cielo', ok: true }]
        }
    ];

    var FABBRICA_SETS = [
        { letters: ['A', 'E', 'O', 'M', 'S', 'L', 'R', 'T'], goldIdx: 3, sample: 'MARE / SOLE / TELA' },
        { letters: ['A', 'I', 'O', 'P', 'N', 'C', 'R', 'L'], goldIdx: 5, sample: 'PANE / CANE / PIANO' },
        { letters: ['A', 'E', 'U', 'S', 'C', 'O', 'L', 'A'], goldIdx: 3, sample: 'SCUOLA / CASA / SOLE' },
        { letters: ['E', 'I', 'O', 'L', 'B', 'R', 'T', 'A'], goldIdx: 4, sample: 'LIBRO / ALBERO / ARTE' },
        { letters: ['A', 'I', 'O', 'M', 'C', 'N', 'T', 'E'], goldIdx: 6, sample: 'AMICO / NOTTE / MENTE' },
        { letters: ['A', 'E', 'O', 'P', 'R', 'T', 'S', 'I'], goldIdx: 3, sample: 'PORTA / SPORT / SERA' },
        { letters: ['A', 'E', 'I', 'F', 'R', 'M', 'G', 'L'], goldIdx: 3, sample: 'FIORE / MARE / FAME' },
        { letters: ['A', 'O', 'U', 'V', 'N', 'T', 'E', 'R'], goldIdx: 3, sample: 'VENTO / NUOVA / RANA' }
    ];

    /* GIOCO 3: 6 Coppie Parallele (Blu a sinistra, Rossa a destra giocano INSIEME!) */
    var FRASE_DUELS = [
        {
            level: 'base', theme: '🏫 A scuola',
            blu: { chunks: [{ t: 'La ragazza', r: 'subj' }, { t: 'apre', r: 'verb' }, { t: 'il quaderno', r: 'comp' }, { t: 'sul banco.', r: 'comp' }], order: [2, 0, 3, 1] },
            red: { chunks: [{ t: 'Lo studente', r: 'subj' }, { t: 'scrive', r: 'verb' }, { t: 'la data', r: 'comp' }, { t: 'alla lavagna.', r: 'comp' }], order: [3, 1, 0, 2] }
        },
        {
            level: 'base', theme: '🍽️ A merenda',
            blu: { chunks: [{ t: 'Noi', r: 'subj' }, { t: 'mangiamo', r: 'verb' }, { t: 'una mela', r: 'comp' }, { t: 'in cortile.', r: 'comp' }], order: [3, 1, 0, 2] },
            red: { chunks: [{ t: 'Amina', r: 'subj' }, { t: 'beve', r: 'verb' }, { t: 'un succo', r: 'comp' }, { t: 'a mensa.', r: 'comp' }], order: [2, 3, 1, 0] }
        },
        {
            level: 'sfida', theme: '🚌 Verso scuola',
            blu: { chunks: [{ t: 'Ogni mattina', r: 'comp' }, { t: 'Youssef', r: 'subj' }, { t: 'prende', r: 'verb' }, { t: 'il bus 4', r: 'comp' }, { t: 'alle sette.', r: 'comp' }], order: [2, 4, 1, 0, 3] },
            red: { chunks: [{ t: 'Ogni giorno', r: 'comp' }, { t: 'Elena', r: 'subj' }, { t: 'arriva', r: 'verb' }, { t: 'a scuola', r: 'comp' }, { t: 'in bici.', r: 'comp' }], order: [3, 0, 4, 2, 1] }
        },
        {
            level: 'base', theme: '⚽ Tempo libero',
            blu: { chunks: [{ t: 'Gli amici', r: 'subj' }, { t: 'giocano', r: 'verb' }, { t: 'a pallavolo', r: 'comp' }, { t: 'in palestra.', r: 'comp' }], order: [1, 3, 0, 2] },
            red: { chunks: [{ t: 'I ragazzi', r: 'subj' }, { t: 'corrono', r: 'verb' }, { t: 'nel parco', r: 'comp' }, { t: 'nel pomeriggio.', r: 'comp' }], order: [2, 0, 3, 1] }
        },
        {
            level: 'sfida', theme: '🗺️ Nel quartiere',
            blu: { chunks: [{ t: 'Dopo scuola', r: 'comp' }, { t: 'Sofia', r: 'subj' }, { t: 'compra', r: 'verb' }, { t: 'il pane caldo', r: 'comp' }, { t: 'dal fornaio.', r: 'comp' }], order: [4, 2, 0, 1, 3] },
            red: { chunks: [{ t: 'Nel pomeriggio', r: 'comp' }, { t: 'la classe', r: 'subj' }, { t: 'sceglie', r: 'verb' }, { t: 'due libri', r: 'comp' }, { t: 'in biblioteca.', r: 'comp' }], order: [3, 0, 2, 4, 1] }
        },
        {
            level: 'sfida', theme: '📖 Studio guidato',
            blu: { chunks: [{ t: 'Prima della prova', r: 'comp' }, { t: 'noi', r: 'subj' }, { t: 'sottolineiamo', r: 'verb' }, { t: 'le parole chiave', r: 'comp' }, { t: 'sul foglio.', r: 'comp' }], order: [4, 0, 3, 2, 1] },
            red: { chunks: [{ t: 'In laboratorio', r: 'comp' }, { t: 'gli alunni', r: 'subj' }, { t: 'osservano', r: 'verb' }, { t: 'le foglie', r: 'comp' }, { t: 'con la lente.', r: 'comp' }], order: [2, 0, 4, 1, 3] }
        }
    ];

    /* GIOCO 4: 10 Sfide Simultanee Destra vs Sinistra (Intruso & Vero/Falso) */
    var LAMPO_ITEMS = [
        { type: 'intruso', prompt: 'Trova l\'INTRUSO tra gli oggetti scolastici!', cards: [{ icon: '✏️', label: 'Matita' }, { icon: '📓', label: 'Quaderno' }, { icon: '🍌', label: 'Banana', ok: true }, { icon: '🎒', label: 'Zaino' }], explain: 'La banana è un frutto!' },
        { type: 'vf', icons: '🏥 🩺 👨‍⚕️', statement: 'Il medico lavora in ospedale e aiuta le persone malate.', isTrue: true, explain: 'VERO! Il medico visita e cura i pazienti.' },
        { type: 'intruso', prompt: 'Trova l\'INTRUSO tra i mezzi di trasporto!', cards: [{ icon: '🚌', label: 'Autobus' }, { icon: '🚲', label: 'Bicicletta' }, { icon: '🚂', label: 'Treno' }, { icon: '🛋️', label: 'Divano', ok: true }], explain: 'Il divano è un mobile della casa!' },
        { type: 'vf', icons: '❄️ ☃️ 🧣', statement: 'In agosto in Italia nevica sulle spiagge.', isTrue: false, explain: 'FALSO! Agosto è piena estate!' },
        { type: 'intruso', prompt: 'Trova l\'INTRUSO tra i cibi e le bevande!', cards: [{ icon: '🥖', label: 'Pane' }, { icon: '🧀', label: 'Formaggio' }, { icon: '📏', label: 'Righello', ok: true }, { icon: '💧', label: 'Acqua' }], explain: 'Il righello serve per misurare!' },
        { type: 'vf', icons: '📚 🤫 🏫', statement: 'In biblioteca si legge e si prendono libri parlando a bassa voce.', isTrue: true, explain: 'VERO! La biblioteca è un luogo tranquillo.' },
        { type: 'intruso', prompt: 'Trova l\'INTRUSO tra gli animali!', cards: [{ icon: '🐶', label: 'Cane' }, { icon: '🐦', label: 'Uccello' }, { icon: '🐠', label: 'Pesce' }, { icon: '🌳', label: 'Albero', ok: true }], explain: 'L\'albero è una pianta!' },
        { type: 'vf', icons: '🌅 🥣 🕗', statement: 'La colazione è il pasto della sera prima di dormire.', isTrue: false, explain: 'FALSO! La colazione si fa al mattino.' },
        { type: 'intruso', prompt: 'Trova l\'INTRUSO tra i vestiti!', cards: [{ icon: '🧥', label: 'Giacca' }, { icon: '👟', label: 'Scarpe' }, { icon: '🕒', label: 'Orologio', ok: true }, { icon: '🧢', label: 'Cappello' }], explain: 'L\'orologio a muro non è un vestito!' },
        { type: 'vf', icons: '🚦 🚶 🦓', statement: 'Per attraversare in sicurezza si usano le strisce pedonali.', isTrue: true, explain: 'VERO! Le strisce proteggono i pedoni.' }
    ];

    /* ----------------------------------------------------------------------
       4. STATI RUNTIME (SIMULTANEI BLU + ROSSA) & TIMER PULITI
       ---------------------------------------------------------------------- */
    var timers = { bomba: null, fabbrica: null, lampo: null };
    function stopTimer(key) { if (timers[key]) { clearInterval(timers[key]); timers[key] = null; } }
    function stopAllTimers() { stopTimer('bomba'); stopTimer('fabbrica'); stopTimer('lampo'); }

    var bombaRun = { duration: 45, remaining: 45, running: false, wordsBlue: [], wordsRed: [], pickedBlue: {}, pickedRed: {}, roundPtsBlue: 0, roundPtsRed: 0, msg: '' };
    var fabbricaRun = {
        duration: 60, remaining: 60, running: false,
        usedTilesBlu: [], usedTilesRed: [],
        wordsBlu: [], wordsRed: [], usedWords: {},
        fbBlu: { type: 'info', text: 'Tocca le lettere e premi ✓' },
        fbRed: { type: 'info', text: 'Tocca le lettere e premi ✓' }
    };
    var fraseRun = {
        placedBlu: [], placedRed: [], solvedBlu: false, solvedRed: false,
        fbBlu: { type: 'info', text: 'Tocca i sintagmi in ordine!' },
        fbRed: { type: 'info', text: 'Tocca i sintagmi in ordine!' }
    };
    var lampoRun = {
        duration: 20, remaining: 20, running: false,
        winner: null, pickedBlu: null, pickedRed: null,
        fbBlu: { type: 'info', text: 'Pronti a toccare!' },
        fbRed: { type: 'info', text: 'Pronti a toccare!' }
    };

    /* ----------------------------------------------------------------------
       5. SCHEDA 30001 — REGIA CORSO 30 ORE
       ---------------------------------------------------------------------- */
    function renderHub30001(ctx) {
        var doneCount = 0;
        for (var d = 1; d <= 15; d++) { if (state.completedLessons && state.completedLessons[d]) doneCount++; }
        var newCourseLbl = confirmNewCoursePending ? '⚠️ Conferma Nuovo Corso?' : '🔄 Nuovo Corso';
        var newCourseCls = confirmNewCoursePending ? 'c30-btn c30-btn-sm c30-btn-rossa' : 'c30-btn c30-btn-sm';

        var gamesHtml =
            '<div class="c30-games-grid">' +
                '<button type="button" class="c30-game-card" style="--c30-accent:#dc2626;" onclick="PARLA_C30.jumpTo(30003)">' +
                    '<div class="c30-game-title">💣 Bomba di Parole</div>' +
                    '<p class="c30-game-desc">Sfida 50/50 · Tessere touch + parole libere.</p>' +
                '</button>' +
                '<button type="button" class="c30-game-card" style="--c30-accent:#d97706;" onclick="PARLA_C30.jumpTo(30004)">' +
                    '<div class="c30-game-title">🔤 Fabbrica di Parole</div>' +
                    '<p class="c30-game-desc">Sfida 50/50 · 8 lettere LIM + Stella d\'Oro.</p>' +
                '</button>' +
                '<button type="button" class="c30-game-card" style="--c30-accent:#0284c7;" onclick="PARLA_C30.jumpTo(30005)">' +
                    '<div class="c30-game-title">🧩 Costruisci la Frase</div>' +
                    '<p class="c30-game-desc">Sfida 50/50 · Riordino sintagmi simultaneo.</p>' +
                '</button>' +
                '<button type="button" class="c30-game-card" style="--c30-accent:#7c3aed;" onclick="PARLA_C30.jumpTo(30006)">' +
                    '<div class="c30-game-title">🎯 Lampo Visivo</div>' +
                    '<p class="c30-game-desc">Sfida 50/50 · Intruso &amp; Vero/Falso a tempo.</p>' +
                '</button>' +
            '</div>';

        var modsHtml = '<div class="c30-modules-grid">';
        for (var m = 0; m < SYLLABUS_MODULES.length; m++) {
            var mod = SYLLABUS_MODULES[m];
            modsHtml += '<div class="c30-mod-card" style="--c30-mod:' + mod.color + ';">';
            modsHtml += '<div class="c30-mod-head">' + hEsc(mod.title) + '</div>';
            for (var l = 0; l < mod.lessons.length; l++) {
                var lez = mod.lessons[l];
                var isDone = !!(state.completedLessons && state.completedLessons[lez.n]);
                var targetId = lessonFirstPageId(lez.n);
                modsHtml += '<button type="button" class="c30-lez-row' + (isDone ? ' is-done' : '') + '" onclick="PARLA_C30.jumpTo(' + targetId + ')">' +
                    '<span class="c30-lez-num">L' + lez.n + '</span>' +
                    '<span style="flex:1;">' + hEsc(lez.title) + '</span>' +
                    '<span class="c30-lez-tag' + (isDone ? ' done' : '') + '">' + (isDone ? '✓ Svolta' : 'Apri →') + '</span>' +
                '</button>';
            }
            modsHtml += '</div>';
        }
        modsHtml += '</div>';

        return ctx.renderSheetHeader('Corso in Classe · 30 Ore (Regia LIM)', ctx.pageId) +
            '<p class="page-subheadline c30-sub">Scegli una delle 15 lezioni (scorri le slide con le frecce laterali) oppure avvia un gioco a squadre 50/50 alla LIM:</p>' +
            '<div class="c30-shell">' +
                '<div class="c30-top-bar">' +
                    '<div class="c30-score-pill c30-score-blu"><span>🔵 ' + hEsc(state.teamBlueName) + '</span><span class="c30-score-num">' + state.scoreBlue + '</span>' +
                        '<button type="button" class="c30-nudge" onclick="PARLA_C30.addScore(\'blu\',-1)">−</button><button type="button" class="c30-nudge" onclick="PARLA_C30.addScore(\'blu\',1)">+</button></div>' +
                    '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;">' +
                        '<button type="button" class="c30-btn c30-btn-primary c30-btn-sm" onclick="PARLA_C30.jumpTo(30002)">📋 Registro Docente (' + doneCount + '/15)</button>' +
                        '<button type="button" class="' + newCourseCls + '" onclick="PARLA_C30.startNewCourse()">' + newCourseLbl + '</button>' +
                    '</div>' +
                    '<div class="c30-score-pill c30-score-rossa"><span>🔴 ' + hEsc(state.teamRedName) + '</span><span class="c30-score-num">' + state.scoreRed + '</span>' +
                        '<button type="button" class="c30-nudge" onclick="PARLA_C30.addScore(\'rossa\',-1)">−</button><button type="button" class="c30-nudge" onclick="PARLA_C30.addScore(\'rossa\',1)">+</button></div>' +
                '</div>' +
                gamesHtml +
                modsHtml +
            '</div>';
    }

    /* ----------------------------------------------------------------------
       6. SCHEDA 30002 — REGISTRO DOCENTE STAMPABILE & NUOVO CORSO
       ---------------------------------------------------------------------- */
    function renderRegistro30002(ctx) {
        var doneCount = 0;
        var flat = [];
        for (var m = 0; m < SYLLABUS_MODULES.length; m++) {
            for (var l = 0; l < SYLLABUS_MODULES[m].lessons.length; l++) {
                var item = SYLLABUS_MODULES[m].lessons[l];
                if (state.completedLessons[item.n]) doneCount++;
                flat.push(item);
            }
        }
        var gridHtml = '<div class="c30-reg-grid">';
        for (var i = 0; i < flat.length; i++) {
            var lz = flat[i];
            var done = !!state.completedLessons[lz.n];
            var dt = state.completedDates[lz.n] || '';
            var note = state.lessonNotes[lz.n] || '';
            gridHtml += '<div class="c30-reg-card' + (done ? ' done' : '') + '">' +
                '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">' +
                    '<button type="button" style="border:none;background:none;padding:0;font-weight:900;font-size:0.84rem;color:#0f172a;cursor:pointer;text-align:left;flex:1;" onclick="PARLA_C30.toggleLessonDone(' + lz.n + ')">' +
                        (done ? '✅ ' : '⬜ ') + 'L' + lz.n + ' · ' + hEsc(lz.title) +
                    '</button>' +
                    '<span style="font-size:0.72rem;font-weight:800;color:' + (done ? '#15803d' : '#64748b') + ';">' + (done ? hEsc(dt || 'Svolta') : 'Da fare') + '</span>' +
                '</div>' +
                '<input class="c30-input" style="min-height:30px;padding:2px 7px;font-size:0.78rem;" type="text" maxlength="60" value="' + hEsc(note) + '" placeholder="Note classe / assenti / livello..." onchange="PARLA_C30.setLessonNote(' + lz.n + ', this.value)">' +
            '</div>';
        }
        gridHtml += '</div>';

        var newCourseLbl = confirmNewCoursePending ? '⚠️ Conferma: Azzera e Riparti!' : '🔄 Nuovo Corso (Riparti da zero)';
        var newCourseCls = confirmNewCoursePending ? 'c30-btn c30-btn-sm c30-btn-rossa' : 'c30-btn c30-btn-sm';

        return ctx.renderSheetHeader('Registro Docente · Corso 30 Ore', ctx.pageId) +
            '<p class="page-subheadline c30-sub">Segna le lezioni svolte, aggiungi note per la classe, stampa il registro o azzera tutto per avviare un nuovo corso:</p>' +
            '<div class="c30-shell">' +
                '<div class="c30-top-bar">' +
                    '<div style="display:flex;align-items:center;gap:8px;flex:1;min-width:220px;">' +
                        '<input class="c30-input" style="min-height:38px;flex:1;max-width:290px;font-weight:800;" type="text" maxlength="40" value="' + hEsc(state.courseLabel) + '" placeholder="Nome classe / anno scolastico" onchange="PARLA_C30.setCourseLabel(this.value)">' +
                        '<span style="font-size:0.86rem;font-weight:900;color:#0f766e;background:#ccfbf1;padding:5px 11px;border-radius:999px;">Svolte: ' + doneCount + ' / 15 (' + (doneCount * 2) + ' ore)</span>' +
                    '</div>' +
                    '<div class="c30-no-print" style="display:flex;flex-wrap:wrap;gap:6px;">' +
                        '<button type="button" class="c30-btn c30-btn-primary c30-btn-sm" onclick="window.print()">🖨️ Stampa Registro</button>' +
                        '<button type="button" class="' + newCourseCls + '" onclick="PARLA_C30.startNewCourse()">' + newCourseLbl + '</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.jumpTo(30001)">🏠 Regia</button>' +
                    '</div>' +
                '</div>' +
                gridHtml +
            '</div>';
    }

    /* ----------------------------------------------------------------------
       7. SCHEDA 30003 — GIOCO 1 · BOMBA DI PAROLE (50/50 SINISTRA VS DESTRA)
       ---------------------------------------------------------------------- */
    function renderBomba30003(ctx) {
        var rIdx = state.bombaIdx % BOMBA_ROUNDS.length;
        var round = BOMBA_ROUNDS[rIdx];
        var pct = bombaRun.duration > 0 ? Math.max(0, Math.round((bombaRun.remaining / bombaRun.duration) * 100)) : 0;
        var timerCls = bombaRun.remaining <= 5 ? 'danger' : (bombaRun.remaining <= 15 ? 'warn' : '');
        var barColor = bombaRun.remaining <= 5 ? '#dc2626' : (bombaRun.remaining <= 15 ? '#d97706' : '#0f766e');

        function tilesHtml(tiles, pickedMap, team) {
            var out = '<div class="c30-bomba-grid">';
            for (var t = 0; t < tiles.length; t++) {
                var tile = tiles[t];
                var st = pickedMap[t];
                var cls = 'c30-bomba-tile' + (st === 'ok' ? ' is-ok' : (st === 'ko' ? ' is-ko' : ''));
                var prefix = st === 'ok' ? '✓ ' : (st === 'ko' ? '✗ ' : '');
                out += '<button type="button" class="' + cls + '" onclick="PARLA_C30.bombaTapTile(\'' + team + '\',' + t + ')">' + prefix + hEsc(tile.w) + '</button>';
            }
            out += '</div>';
            return out;
        }
        function pillsHtml(list, team) {
            var out = '';
            for (var i = 0; i < list.length; i++) {
                out += '<span class="c30-word-pill ' + team + '">' + hEsc(list[i]) +
                    '<button type="button" style="border:none;background:none;color:inherit;font-weight:900;cursor:pointer;padding:0 2px;" onclick="PARLA_C30.bombaRemove(\'' + team + '\',' + i + ')">×</button></span>';
            }
            return out;
        }

        return ctx.renderSheetHeader('Gioco 1 · Bomba di Parole', ctx.pageId) +
            '<p class="page-subheadline c30-sub">Tocca alla LIM le parole giuste del tema o aggiungi parole libere prima dello scadere del tempo!</p>' +
            '<div class="c30-shell">' +
                '<div class="c30-banner">' +
                    '<div style="display:flex;align-items:center;gap:9px;flex:1;min-width:220px;">' +
                        '<span style="font-size:1.6rem;">' + round.icon + '</span>' +
                        '<div class="c30-banner-title" id="c30-bomba-topic">' + (rIdx + 1) + '/' + BOMBA_ROUNDS.length + ' · ' + hEsc(round.topic) + '</div>' +
                    '</div>' +
                    '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
                        '<span class="c30-timer-pill ' + timerCls + '" id="c30-bomba-timer">' + bombaRun.remaining + 's</span>' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.bombaToggleTimer()">' + (bombaRun.running ? '⏸ Pausa' : '▶ Avvia') + '</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.speakText(\'' + jsEsc(round.topic) + '\')">🔊</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm c30-btn-amber" onclick="PARLA_C30.bombaNextRound()">⏭ Tema</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.jumpTo(30001)">🏠</button>' +
                    '</div>' +
                '</div>' +
                '<div class="c30-progress-wrap"><div class="c30-progress-bar" id="c30-bomba-bar" style="width:' + pct + '%;background:' + barColor + ';"></div></div>' +
                '<div class="c30-split">' +
                    '<div class="c30-side blu">' +
                        '<div class="c30-side-head"><strong style="font-size:1.05rem;color:#1e3a8a;">🔵 ' + hEsc(state.teamBlueName) + '</strong>' +
                            '<span style="background:#1d4ed8;color:#ffffff;padding:3px 11px;border-radius:999px;font-size:0.9rem;font-weight:900;">' + state.scoreBlue + ' pt</span></div>' +
                        tilesHtml(round.bluTiles || [], bombaRun.pickedBlue, 'blu') +
                        '<div style="display:flex;gap:6px;">' +
                            '<input id="c30-bomba-in-blu" class="c30-input" type="text" maxlength="26" placeholder="Parola libera..." style="flex:1;" onkeydown="if(event.key===\'Enter\'){event.preventDefault();PARLA_C30.bombaAddWord(\'blu\');}">' +
                            '<button type="button" class="c30-btn c30-btn-blu" onclick="PARLA_C30.bombaAddWord(\'blu\')">+</button>' +
                        '</div>' +
                        '<div class="c30-words-wrap">' + pillsHtml(bombaRun.wordsBlue, 'blu') + '</div>' +
                    '</div>' +
                    '<div class="c30-side rossa">' +
                        '<div class="c30-side-head"><strong style="font-size:1.05rem;color:#7f1d1d;">🔴 ' + hEsc(state.teamRedName) + '</strong>' +
                            '<span style="background:#b91c1c;color:#ffffff;padding:3px 11px;border-radius:999px;font-size:0.9rem;font-weight:900;">' + state.scoreRed + ' pt</span></div>' +
                        tilesHtml(round.redTiles || [], bombaRun.pickedRed, 'rossa') +
                        '<div style="display:flex;gap:6px;">' +
                            '<input id="c30-bomba-in-rossa" class="c30-input" type="text" maxlength="26" placeholder="Parola libera..." style="flex:1;" onkeydown="if(event.key===\'Enter\'){event.preventDefault();PARLA_C30.bombaAddWord(\'rossa\');}">' +
                            '<button type="button" class="c30-btn c30-btn-rossa" onclick="PARLA_C30.bombaAddWord(\'rossa\')">+</button>' +
                        '</div>' +
                        '<div class="c30-words-wrap">' + pillsHtml(bombaRun.wordsRed, 'rossa') + '</div>' +
                    '</div>' +
                '</div>' +
            '</div>';
    }

    /* ----------------------------------------------------------------------
       8. SCHEDA 30004 — GIOCO 2 · FABBRICA DI PAROLE (50/50 LIM SIMULTANEO)
       ---------------------------------------------------------------------- */
    function renderFabbrica30004(ctx) {
        var sIdx = state.fabbricaIdx % FABBRICA_SETS.length;
        var setObj = FABBRICA_SETS[sIdx];
        var timerCls = fabbricaRun.remaining <= 10 ? 'danger' : (fabbricaRun.remaining <= 20 ? 'warn' : '');

        function renderSideFabbrica(team) {
            var isBlu = (team === 'blu');
            var usedArr = isBlu ? fabbricaRun.usedTilesBlu : fabbricaRun.usedTilesRed;
            var wordsArr = isBlu ? fabbricaRun.wordsBlu : fabbricaRun.wordsRed;
            var fb = isBlu ? fabbricaRun.fbBlu : fabbricaRun.fbRed;
            var built = '';
            for (var u = 0; u < usedArr.length; u++) built += setObj.letters[usedArr[u]] || '';

            var grid = '<div class="c30-letter-grid">';
            for (var i = 0; i < setObj.letters.length; i++) {
                var isGold = (i === setObj.goldIdx);
                var isUsed = usedArr.indexOf(i) !== -1;
                grid += '<button type="button" class="c30-letter-tile' + (isGold ? ' golden' : '') + (isUsed ? ' used' : '') + '" onclick="PARLA_C30.fabbricaTapTile(\'' + team + '\',' + i + ')">' +
                    (isGold ? '<span class="c30-gold-tag">⭐</span>' : '') + setObj.letters[i] + '</button>';
            }
            grid += '</div>';

            var wHtml = '';
            for (var k = 0; k < wordsArr.length; k++) {
                wHtml += '<span class="c30-word-pill ' + team + '">' + hEsc(wordsArr[k].word) + ' +' + wordsArr[k].pts + (wordsArr[k].gold ? '⭐' : '') + '</span>';
            }

            return '<div class="c30-side ' + team + '">' +
                '<div class="c30-side-head">' +
                    '<strong style="font-size:1.04rem;color:' + (isBlu ? '#1e3a8a' : '#7f1d1d') + ';">' + (isBlu ? '🔵 ' + hEsc(state.teamBlueName) : '🔴 ' + hEsc(state.teamRedName)) + '</strong>' +
                    '<span style="background:' + (isBlu ? '#1d4ed8' : '#b91c1c') + ';color:#ffffff;padding:3px 11px;border-radius:999px;font-size:0.9rem;font-weight:900;">' + (isBlu ? state.scoreBlue : state.scoreRed) + ' pt</span>' +
                '</div>' +
                grid +
                '<div style="display:flex;gap:5px;">' +
                    '<input id="c30-fab-in-' + team + '" class="c30-input" type="text" maxlength="10" value="' + hEsc(built) + '" placeholder="Componi parola..." style="flex:1;font-weight:900;text-transform:uppercase;letter-spacing:1.2px;" onkeydown="if(event.key===\'Enter\'){event.preventDefault();PARLA_C30.fabbricaSubmit(\'' + team + '\');}">' +
                    '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.fabbricaBackspace(\'' + team + '\')">⌫</button>' +
                    '<button type="button" class="c30-btn ' + (isBlu ? 'c30-btn-blu' : 'c30-btn-rossa') + ' c30-btn-sm" onclick="PARLA_C30.fabbricaSubmit(\'' + team + '\')">✓</button>' +
                '</div>' +
                '<div class="c30-mini-fb ' + fb.type + '" id="c30-fab-fb-' + team + '">' + hEsc(fb.text) + '</div>' +
                '<div class="c30-words-wrap">' + wHtml + '</div>' +
            '</div>';
        }

        return ctx.renderSheetHeader('Gioco 2 · Fabbrica di Parole', ctx.pageId) +
            '<p class="page-subheadline c30-sub">Componete insieme alla LIM più parole italiane possibili usando le 8 lettere (+1 Base · +2 da 5 lettere · +1 Stella d\'Oro ⭐)!</p>' +
            '<div class="c30-shell">' +
                '<div class="c30-top-bar" style="padding:5px 12px;">' +
                    '<span style="font-size:0.9rem;font-weight:900;color:#0f172a;">🔤 Set ' + (sIdx + 1) + '/' + FABBRICA_SETS.length + ' · Stella d\'Oro: <strong style="color:#b45309;">' + setObj.letters[setObj.goldIdx] + ' ⭐</strong></span>' +
                    '<div style="display:flex;align-items:center;gap:6px;">' +
                        '<span class="c30-timer-pill ' + timerCls + '" id="c30-fab-timer" style="font-size:1.05rem;">' + fabbricaRun.remaining + 's</span>' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.fabbricaToggleTimer()">' + (fabbricaRun.running ? '⏸' : '▶ Avvia') + '</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm c30-btn-amber" onclick="PARLA_C30.fabbricaNextSet()">⏭ Nuove Lettere</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.jumpTo(30001)">🏠</button>' +
                    '</div>' +
                '</div>' +
                '<div class="c30-split">' +
                    renderSideFabbrica('blu') +
                    renderSideFabbrica('rossa') +
                '</div>' +
            '</div>';
    }

    /* ----------------------------------------------------------------------
       9. SCHEDA 30005 — GIOCO 3 · COSTRUISCI LA FRASE (50/50 LIM SIMULTANEO)
       ---------------------------------------------------------------------- */
    function getFilteredDuels() {
        var out = [];
        for (var i = 0; i < FRASE_DUELS.length; i++) {
            if (state.fraseLevelFilter === 'all' || FRASE_DUELS[i].level === state.fraseLevelFilter) out.push(i);
        }
        return out.length ? out : [0];
    }

    function renderFrase30005(ctx) {
        var idxs = getFilteredDuels();
        var duel = FRASE_DUELS[idxs[state.fraseIdx % idxs.length]];
        var pts = (duel.level === 'sfida') ? 3 : 2;

        function renderSideFrase(team) {
            var isBlu = (team === 'blu');
            var data = isBlu ? duel.blu : duel.red;
            var placed = isBlu ? fraseRun.placedBlu : fraseRun.placedRed;
            var solved = isBlu ? fraseRun.solvedBlu : fraseRun.solvedRed;
            var fb = isBlu ? fraseRun.fbBlu : fraseRun.fbRed;

            var track = '';
            if (!placed.length) {
                track = '<span style="font-size:0.86rem;color:#64748b;font-weight:700;">Tocca i sintagmi sotto in ordine...</span>';
            } else {
                for (var p = 0; p < placed.length; p++) {
                    var ch = data.chunks[placed[p]];
                    track += '<button type="button" class="c30-synth-tile role-' + ch.r + '" onclick="PARLA_C30.fraseRemoveAt(\'' + team + '\',' + p + ')">' + hEsc(ch.t) + '</button>';
                }
            }
            var pool = '';
            for (var k = 0; k < data.order.length; k++) {
                var oIdx = data.order[k];
                var chunk = data.chunks[oIdx];
                var isP = placed.indexOf(oIdx) !== -1;
                pool += '<button type="button" class="c30-synth-tile role-' + chunk.r + (isP ? ' is-placed' : '') + '" onclick="PARLA_C30.frasePick(\'' + team + '\',' + oIdx + ')">' + hEsc(chunk.t) + '</button>';
            }

            return '<div class="c30-side ' + team + '">' +
                '<div class="c30-side-head">' +
                    '<strong style="font-size:1.04rem;color:' + (isBlu ? '#1e3a8a' : '#7f1d1d') + ';">' + (isBlu ? '🔵 ' + hEsc(state.teamBlueName) : '🔴 ' + hEsc(state.teamRedName)) + '</strong>' +
                    '<span style="background:' + (isBlu ? '#1d4ed8' : '#b91c1c') + ';color:#ffffff;padding:3px 11px;border-radius:999px;font-size:0.9rem;font-weight:900;">' + (isBlu ? state.scoreBlue : state.scoreRed) + ' pt</span>' +
                '</div>' +
                '<div class="c30-synth-track" id="c30-fr-track-' + team + '">' + track + '</div>' +
                '<div class="c30-synth-pool" id="c30-fr-pool-' + team + '">' + pool + '</div>' +
                '<div style="display:flex;justify-content:center;gap:6px;">' +
                    '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.fraseClear(\'' + team + '\')">↺ Svuota</button>' +
                    '<button type="button" class="c30-btn ' + (isBlu ? 'c30-btn-blu' : 'c30-btn-rossa') + ' c30-btn-sm" onclick="PARLA_C30.fraseCheck(\'' + team + '\')"' + (solved ? ' disabled' : '') + '>✓ Verifica (+' + pts + ')</button>' +
                '</div>' +
                '<div class="c30-mini-fb ' + fb.type + '" id="c30-fr-fb-' + team + '">' + hEsc(fb.text) + '</div>' +
            '</div>';
        }

        return ctx.renderSheetHeader('Gioco 3 · Costruisci la Frase', ctx.pageId) +
            '<p class="page-subheadline c30-sub">Sfida simultanea alla LIM: riordinate i sintagmi colorati a sinistra e a destra per comporre la frase esatta!</p>' +
            '<div class="c30-shell">' +
                '<div class="c30-top-bar" style="padding:5px 12px;">' +
                    '<span style="font-size:0.92rem;font-weight:900;color:#0f766e;">' + hEsc(duel.theme) + ' · ' + (duel.level === 'sfida' ? '⭐⭐ Sfida (+3 pt)' : '⭐ Base (+2 pt)') + '</span>' +
                    '<div style="display:flex;align-items:center;gap:6px;">' +
                        '<button type="button" class="c30-btn c30-btn-sm' + (state.fraseLevelFilter === 'all' ? ' c30-btn-primary' : '') + '" onclick="PARLA_C30.fraseSetFilter(\'all\')">Misto</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm' + (state.fraseLevelFilter === 'base' ? ' c30-btn-primary' : '') + '" onclick="PARLA_C30.fraseSetFilter(\'base\')">⭐ Base</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm' + (state.fraseLevelFilter === 'sfida' ? ' c30-btn-primary' : '') + '" onclick="PARLA_C30.fraseSetFilter(\'sfida\')">⭐⭐ Sfida</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm c30-btn-amber" onclick="PARLA_C30.fraseNext()">⏭ Prossime Frasi</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.jumpTo(30001)">🏠</button>' +
                    '</div>' +
                '</div>' +
                '<div class="c30-split">' +
                    renderSideFrase('blu') +
                    renderSideFrase('rossa') +
                '</div>' +
            '</div>';
    }

    /* ----------------------------------------------------------------------
       10. SCHEDA 30006 — GIOCO 4 · LAMPO VISIVO (50/50 LIM SIMULTANEO)
       ---------------------------------------------------------------------- */
    function renderLampo30006(ctx) {
        var idx = state.lampoIdx % LAMPO_ITEMS.length;
        var item = LAMPO_ITEMS[idx];
        var timerCls = lampoRun.remaining <= 5 ? 'danger' : (lampoRun.remaining <= 10 ? 'warn' : '');

        function renderSideLampo(team) {
            var isBlu = (team === 'blu');
            var picked = isBlu ? lampoRun.pickedBlu : lampoRun.pickedRed;
            var fb = isBlu ? lampoRun.fbBlu : lampoRun.fbRed;
            var content = '';

            if (item.type === 'intruso') {
                content = '<div class="c30-lampo-grid">';
                for (var c = 0; c < item.cards.length; c++) {
                    var card = item.cards[c];
                    var cls = 'c30-lampo-card';
                    if (picked !== null) {
                        if (picked === c && card.ok) cls += ' is-ok';
                        else if (picked === c && !card.ok) cls += ' is-ko';
                    }
                    content += '<button type="button" class="' + cls + '" onclick="PARLA_C30.lampoPick(\'' + team + '\',' + c + ')">' +
                        '<span style="font-size:2rem;line-height:1;">' + card.icon + '</span><span>' + hEsc(card.label) + '</span></button>';
                }
                content += '</div>';
            } else {
                var vCls = 'c30-lampo-card' + (picked === true ? (item.isTrue ? ' is-ok' : ' is-ko') : '');
                var fCls = 'c30-lampo-card' + (picked === false ? (!item.isTrue ? ' is-ok' : ' is-ko') : '');
                content = '<div class="c30-lampo-grid">' +
                    '<button type="button" class="' + vCls + '" style="min-height:126px;font-size:1.3rem;color:#14532d;" onclick="PARLA_C30.lampoPick(\'' + team + '\',true)">✓ VERO</button>' +
                    '<button type="button" class="' + fCls + '" style="min-height:126px;font-size:1.3rem;color:#7f1d1d;" onclick="PARLA_C30.lampoPick(\'' + team + '\',false)">✗ FALSO</button>' +
                '</div>';
            }

            return '<div class="c30-side ' + team + '">' +
                '<div class="c30-side-head">' +
                    '<strong style="font-size:1.04rem;color:' + (isBlu ? '#1e3a8a' : '#7f1d1d') + ';">' + (isBlu ? '🔵 ' + hEsc(state.teamBlueName) : '🔴 ' + hEsc(state.teamRedName)) + '</strong>' +
                    '<span style="background:' + (isBlu ? '#1d4ed8' : '#b91c1c') + ';color:#ffffff;padding:3px 11px;border-radius:999px;font-size:0.9rem;font-weight:900;">' + (isBlu ? state.scoreBlue : state.scoreRed) + ' pt</span>' +
                '</div>' +
                content +
                '<div class="c30-mini-fb ' + fb.type + '" id="c30-la-fb-' + team + '">' + hEsc(fb.text) + '</div>' +
            '</div>';
        }

        var bannerPrompt = item.type === 'intruso'
            ? ('🔍 ' + hEsc(item.prompt))
            : (item.icons + ' «' + hEsc(item.statement) + '»');

        return ctx.renderSheetHeader('Gioco 4 · Lampo Visivo', ctx.pageId) +
            '<p class="page-subheadline c30-sub">Chi tocca per primo la risposta esatta sul proprio lato della LIM conquista +2 punti!</p>' +
            '<div class="c30-shell">' +
                '<div class="c30-banner">' +
                    '<div class="c30-banner-title" id="c30-lampo-prompt" style="flex:1;min-width:240px;">' + (idx + 1) + '/' + LAMPO_ITEMS.length + ' · ' + bannerPrompt + '</div>' +
                    '<div style="display:flex;align-items:center;gap:6px;">' +
                        '<span class="c30-timer-pill ' + timerCls + '" id="c30-lampo-timer" style="font-size:1.05rem;">' + lampoRun.remaining + 's</span>' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.lampoToggleTimer()">' + (lampoRun.running ? '⏸' : '▶') + '</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm c30-btn-amber" onclick="PARLA_C30.lampoNext()">⏭ Prossima</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.jumpTo(30001)">🏠</button>' +
                    '</div>' +
                '</div>' +
                '<div class="c30-split">' +
                    renderSideLampo('blu') +
                    renderSideLampo('rossa') +
                '</div>' +
            '</div>';
    }

    /* ----------------------------------------------------------------------
       11. AZIONI INTERATTIVE ESPOSTE SU window.PARLA_C30
       ---------------------------------------------------------------------- */
    var API = {
        jumpTo: jumpTo,
        speakText: speakSafe,
        getState: function () { return state; },
        saveState: saveState,

        addScore: function (team, delta) {
            delta = parseInt(delta, 10) || 0;
            if (team === 'blu') state.scoreBlue = Math.max(0, state.scoreBlue + delta);
            else state.scoreRed = Math.max(0, state.scoreRed + delta);
            saveState();
            rerenderCurrentPage();
        },

        toggleLessonDone: function (n) {
            state.completedLessons = state.completedLessons || {};
            state.completedDates = state.completedDates || {};
            var next = !state.completedLessons[n];
            state.completedLessons[n] = next;
            if (next) state.completedDates[n] = todayShort();
            else delete state.completedDates[n];
            saveState();
            rerenderCurrentPage();
        },

        setLessonNote: function (n, text) {
            state.lessonNotes = state.lessonNotes || {};
            state.lessonNotes[n] = String(text || '').trim().slice(0, 60);
            saveState();
        },

        setCourseLabel: function (text) {
            var clean = String(text || '').trim().slice(0, 40);
            if (clean) { state.courseLabel = clean; saveState(); }
        },

        startNewCourse: function () {
            if (!confirmNewCoursePending) {
                confirmNewCoursePending = true;
                rerenderCurrentPage();
                return;
            }
            confirmNewCoursePending = false;
            stopAllTimers();
            state = defaultState();
            bombaRun = { duration: 45, remaining: 45, running: false, wordsBlue: [], wordsRed: [], pickedBlue: {}, pickedRed: {}, roundPtsBlue: 0, roundPtsRed: 0, msg: '' };
            fabbricaRun = { duration: 60, remaining: 60, running: false, usedTilesBlu: [], usedTilesRed: [], wordsBlu: [], wordsRed: [], usedWords: {}, fbBlu: { type: 'info', text: 'Tocca le lettere e premi ✓' }, fbRed: { type: 'info', text: 'Tocca le lettere e premi ✓' } };
            fraseRun = { placedBlu: [], placedRed: [], solvedBlu: false, solvedRed: false, fbBlu: { type: 'info', text: 'Tocca i sintagmi in ordine!' }, fbRed: { type: 'info', text: 'Tocca i sintagmi in ordine!' } };
            lampoRun = { duration: 20, remaining: 20, running: false, winner: null, pickedBlu: null, pickedRed: null, fbBlu: { type: 'info', text: 'Pronti a toccare!' }, fbRed: { type: 'info', text: 'Pronti a toccare!' } };
            saveState();
            rerenderCurrentPage();
        },

        /* --- GIOCO 1: BOMBA --- */
        bombaToggleTimer: function () {
            if (bombaRun.running) { stopTimer('bomba'); bombaRun.running = false; rerenderCurrentPage(); return; }
            if (bombaRun.remaining <= 0) bombaRun.remaining = bombaRun.duration;
            bombaRun.running = true;
            rerenderCurrentPage();
            stopTimer('bomba');
            timers.bomba = setInterval(function () {
                var el = document.getElementById('c30-bomba-timer');
                if (!el) { stopTimer('bomba'); bombaRun.running = false; return; }
                bombaRun.remaining = Math.max(0, bombaRun.remaining - 1);
                el.textContent = bombaRun.remaining + 's';
                el.className = 'c30-timer-pill' + (bombaRun.remaining <= 5 ? ' danger' : (bombaRun.remaining <= 15 ? ' warn' : ''));
                var bar = document.getElementById('c30-bomba-bar');
                if (bar) {
                    bar.style.width = Math.round((bombaRun.remaining / bombaRun.duration) * 100) + '%';
                    bar.style.background = bombaRun.remaining <= 5 ? '#dc2626' : (bombaRun.remaining <= 15 ? '#d97706' : '#0f766e');
                }
                if (bombaRun.remaining <= 0) {
                    stopTimer('bomba'); bombaRun.running = false; speakSafe('Tempo scaduto!'); rerenderCurrentPage();
                }
            }, 1000);
        },

        bombaTapTile: function (team, tileIdx) {
            var round = BOMBA_ROUNDS[state.bombaIdx % BOMBA_ROUNDS.length];
            var tiles = (team === 'blu') ? (round.bluTiles || []) : (round.redTiles || []);
            var picked = (team === 'blu') ? bombaRun.pickedBlue : bombaRun.pickedRed;
            var tile = tiles[tileIdx];
            if (!tile || picked[tileIdx]) return;
            if (tile.ok) {
                picked[tileIdx] = 'ok';
                if (team === 'blu') { bombaRun.roundPtsBlue += 1; state.scoreBlue += 1; }
                else { bombaRun.roundPtsRed += 1; state.scoreRed += 1; }
                speakSafe(tile.w);
                saveState();
            } else {
                picked[tileIdx] = 'ko';
                speakSafe('Fuori tema!');
            }
            rerenderCurrentPage();
        },

        bombaAddWord: function (team) {
            var inputId = (team === 'blu') ? 'c30-bomba-in-blu' : 'c30-bomba-in-rossa';
            var inp = document.getElementById(inputId);
            var raw = inp ? inp.value.trim() : '';
            if (!raw) return;
            var norm = raw.toLowerCase();
            var allUsed = bombaRun.wordsBlue.concat(bombaRun.wordsRed).map(function (w) { return w.toLowerCase(); });
            if (allUsed.indexOf(norm) !== -1) return;
            if (team === 'blu') { bombaRun.wordsBlue.push(raw); bombaRun.roundPtsBlue += 1; state.scoreBlue += 1; }
            else { bombaRun.wordsRed.push(raw); bombaRun.roundPtsRed += 1; state.scoreRed += 1; }
            saveState();
            rerenderCurrentPage();
            var nxt = document.getElementById(inputId);
            if (nxt) nxt.focus();
        },

        bombaRemove: function (team, idx) {
            if (team === 'blu' && bombaRun.wordsBlue[idx] != null) {
                bombaRun.wordsBlue.splice(idx, 1);
                bombaRun.roundPtsBlue = Math.max(0, bombaRun.roundPtsBlue - 1);
                state.scoreBlue = Math.max(0, state.scoreBlue - 1);
            } else if (team === 'rossa' && bombaRun.wordsRed[idx] != null) {
                bombaRun.wordsRed.splice(idx, 1);
                bombaRun.roundPtsRed = Math.max(0, bombaRun.roundPtsRed - 1);
                state.scoreRed = Math.max(0, state.scoreRed - 1);
            }
            saveState();
            rerenderCurrentPage();
        },

        bombaNextRound: function () {
            stopTimer('bomba');
            state.bombaIdx = (state.bombaIdx + 1) % BOMBA_ROUNDS.length;
            bombaRun.remaining = bombaRun.duration; bombaRun.running = false;
            bombaRun.wordsBlue = []; bombaRun.wordsRed = []; bombaRun.pickedBlue = {}; bombaRun.pickedRed = {};
            bombaRun.roundPtsBlue = 0; bombaRun.roundPtsRed = 0;
            saveState();
            rerenderCurrentPage();
        },

        /* --- GIOCO 2: FABBRICA 50/50 --- */
        fabbricaTapTile: function (team, tileIdx) {
            var arr = (team === 'blu') ? fabbricaRun.usedTilesBlu : fabbricaRun.usedTilesRed;
            var pos = arr.indexOf(tileIdx);
            if (pos !== -1) arr.splice(pos, 1);
            else arr.push(tileIdx);
            rerenderCurrentPage();
        },

        fabbricaBackspace: function (team) {
            var arr = (team === 'blu') ? fabbricaRun.usedTilesBlu : fabbricaRun.usedTilesRed;
            if (arr.length) { arr.pop(); rerenderCurrentPage(); }
            else {
                var inp = document.getElementById('c30-fab-in-' + team);
                if (inp && inp.value.length) inp.value = inp.value.slice(0, -1);
            }
        },

        fabbricaSubmit: function (team) {
            var inp = document.getElementById('c30-fab-in-' + team);
            var raw = (inp ? inp.value : '').trim().toUpperCase().replace(/[^A-ZÀÈÉÌÒÙ]/g, '');
            var clean = raw.replace(/[À]/g, 'A').replace(/[ÈÉ]/g, 'E').replace(/[Ì]/g, 'I').replace(/[Ò]/g, 'O').replace(/[Ù]/g, 'U');
            var setFb = function (type, text) { if (team === 'blu') fabbricaRun.fbBlu = { type: type, text: text }; else fabbricaRun.fbRed = { type: type, text: text }; };

            if (clean.length < 2) { setFb('ko', 'Almeno 2 lettere!'); rerenderCurrentPage(); return; }
            var setObj = FABBRICA_SETS[state.fabbricaIdx % FABBRICA_SETS.length];
            var avail = setObj.letters.slice();
            var usedGold = false;
            var goldLetter = setObj.letters[setObj.goldIdx];
            for (var i = 0; i < clean.length; i++) {
                var f = avail.indexOf(clean[i]);
                if (f === -1) { setFb('ko', 'Lettera «' + clean[i] + '» non disponibile!'); rerenderCurrentPage(); return; }
                avail.splice(f, 1);
                if (clean[i] === goldLetter) usedGold = true;
            }
            if (fabbricaRun.usedWords[clean]) { setFb('ko', '«' + clean + '» già usata!'); rerenderCurrentPage(); return; }
            var pts = (clean.length >= 5 ? 2 : 1) + (usedGold ? 1 : 0);
            fabbricaRun.usedWords[clean] = true;
            var entry = { word: clean, pts: pts, gold: usedGold };
            if (team === 'blu') { fabbricaRun.wordsBlu.push(entry); fabbricaRun.usedTilesBlu = []; state.scoreBlue += pts; }
            else { fabbricaRun.wordsRed.push(entry); fabbricaRun.usedTilesRed = []; state.scoreRed += pts; }
            setFb('ok', '✓ ' + clean + ' (+' + pts + (usedGold ? ' ⭐' : '') + ')');
            speakSafe(clean.toLowerCase());
            saveState();
            rerenderCurrentPage();
        },

        fabbricaToggleTimer: function () {
            if (fabbricaRun.running) { stopTimer('fabbrica'); fabbricaRun.running = false; rerenderCurrentPage(); return; }
            if (fabbricaRun.remaining <= 0) fabbricaRun.remaining = fabbricaRun.duration;
            fabbricaRun.running = true;
            rerenderCurrentPage();
            stopTimer('fabbrica');
            timers.fabbrica = setInterval(function () {
                var el = document.getElementById('c30-fab-timer');
                if (!el) { stopTimer('fabbrica'); fabbricaRun.running = false; return; }
                fabbricaRun.remaining = Math.max(0, fabbricaRun.remaining - 1);
                el.textContent = fabbricaRun.remaining + 's';
                if (fabbricaRun.remaining <= 0) { stopTimer('fabbrica'); fabbricaRun.running = false; speakSafe('Tempo scaduto!'); rerenderCurrentPage(); }
            }, 1000);
        },

        fabbricaNextSet: function () {
            stopTimer('fabbrica');
            state.fabbricaIdx = (state.fabbricaIdx + 1) % FABBRICA_SETS.length;
            fabbricaRun.remaining = fabbricaRun.duration; fabbricaRun.running = false;
            fabbricaRun.usedTilesBlu = []; fabbricaRun.usedTilesRed = [];
            fabbricaRun.wordsBlu = []; fabbricaRun.wordsRed = []; fabbricaRun.usedWords = {};
            fabbricaRun.fbBlu = { type: 'info', text: 'Tocca le lettere e premi ✓' };
            fabbricaRun.fbRed = { type: 'info', text: 'Tocca le lettere e premi ✓' };
            saveState();
            rerenderCurrentPage();
        },

        /* --- GIOCO 3: COSTRUISCI LA FRASE 50/50 --- */
        fraseSetFilter: function (lv) {
            state.fraseLevelFilter = (lv === 'base' || lv === 'sfida') ? lv : 'all';
            state.fraseIdx = 0;
            fraseRun = { placedBlu: [], placedRed: [], solvedBlu: false, solvedRed: false, fbBlu: { type: 'info', text: 'Tocca i sintagmi in ordine!' }, fbRed: { type: 'info', text: 'Tocca i sintagmi in ordine!' } };
            saveState();
            rerenderCurrentPage();
        },

        frasePick: function (team, oIdx) {
            if ((team === 'blu' && fraseRun.solvedBlu) || (team === 'rossa' && fraseRun.solvedRed)) return;
            var arr = (team === 'blu') ? fraseRun.placedBlu : fraseRun.placedRed;
            if (arr.indexOf(oIdx) === -1) { arr.push(oIdx); rerenderCurrentPage(); }
        },

        fraseRemoveAt: function (team, pos) {
            if ((team === 'blu' && fraseRun.solvedBlu) || (team === 'rossa' && fraseRun.solvedRed)) return;
            var arr = (team === 'blu') ? fraseRun.placedBlu : fraseRun.placedRed;
            arr.splice(pos, 1);
            rerenderCurrentPage();
        },

        fraseClear: function (team) {
            if (team === 'blu' && !fraseRun.solvedBlu) fraseRun.placedBlu = [];
            if (team === 'rossa' && !fraseRun.solvedRed) fraseRun.placedRed = [];
            rerenderCurrentPage();
        },

        fraseCheck: function (team) {
            var idxs = getFilteredDuels();
            var duel = FRASE_DUELS[idxs[state.fraseIdx % idxs.length]];
            var data = (team === 'blu') ? duel.blu : duel.red;
            var placed = (team === 'blu') ? fraseRun.placedBlu : fraseRun.placedRed;
            var setFb = function (type, text) { if (team === 'blu') fraseRun.fbBlu = { type: type, text: text }; else fraseRun.fbRed = { type: type, text: text }; };

            if (placed.length < data.chunks.length) { setFb('ko', 'Usa tutti i sintagmi!'); rerenderCurrentPage(); return; }
            var ok = true;
            for (var i = 0; i < data.chunks.length; i++) { if (placed[i] !== i) { ok = false; break; } }
            if (ok) {
                var pts = (duel.level === 'sfida') ? 3 : 2;
                if (team === 'blu') { fraseRun.solvedBlu = true; state.scoreBlue += pts; }
                else { fraseRun.solvedRed = true; state.scoreRed += pts; }
                var full = data.chunks.map(function (c) { return c.t; }).join(' ');
                setFb('ok', '🎉 Esatto! +' + pts + ' pt!');
                speakSafe(full);
                saveState();
            } else {
                setFb('ko', 'Riprova l\'ordine!');
                speakSafe('Riprova!');
            }
            rerenderCurrentPage();
        },

        fraseNext: function () {
            var idxs = getFilteredDuels();
            state.fraseIdx = (state.fraseIdx + 1) % idxs.length;
            fraseRun = { placedBlu: [], placedRed: [], solvedBlu: false, solvedRed: false, fbBlu: { type: 'info', text: 'Tocca i sintagmi in ordine!' }, fbRed: { type: 'info', text: 'Tocca i sintagmi in ordine!' } };
            saveState();
            rerenderCurrentPage();
        },

        /* --- GIOCO 4: LAMPO VISIVO 50/50 --- */
        lampoToggleTimer: function () {
            if (lampoRun.running) { stopTimer('lampo'); lampoRun.running = false; rerenderCurrentPage(); return; }
            if (lampoRun.remaining <= 0) lampoRun.remaining = lampoRun.duration;
            lampoRun.running = true;
            rerenderCurrentPage();
            stopTimer('lampo');
            timers.lampo = setInterval(function () {
                var el = document.getElementById('c30-lampo-timer');
                if (!el) { stopTimer('lampo'); lampoRun.running = false; return; }
                lampoRun.remaining = Math.max(0, lampoRun.remaining - 1);
                el.textContent = lampoRun.remaining + 's';
                if (lampoRun.remaining <= 0) { stopTimer('lampo'); lampoRun.running = false; speakSafe('Tempo scaduto!'); rerenderCurrentPage(); }
            }, 1000);
        },

        lampoPick: function (team, choice) {
            if (lampoRun.winner) return;
            var item = LAMPO_ITEMS[state.lampoIdx % LAMPO_ITEMS.length];
            var isOk = (item.type === 'intruso') ? !!(item.cards[choice] && item.cards[choice].ok) : (choice === item.isTrue);
            if (team === 'blu') lampoRun.pickedBlu = choice;
            else lampoRun.pickedRed = choice;

            if (isOk) {
                stopTimer('lampo');
                lampoRun.running = false;
                lampoRun.winner = team;
                if (team === 'blu') {
                    state.scoreBlue += 2;
                    lampoRun.fbBlu = { type: 'ok', text: '🎉 +2 pt! ' + item.explain };
                    lampoRun.fbRed = { type: 'info', text: 'Punto conquistato da ' + state.teamBlueName + '!' };
                } else {
                    state.scoreRed += 2;
                    lampoRun.fbRed = { type: 'ok', text: '🎉 +2 pt! ' + item.explain };
                    lampoRun.fbBlu = { type: 'info', text: 'Punto conquistato da ' + state.teamRedName + '!' };
                }
                speakSafe('Bravissimi!');
                saveState();
            } else {
                if (team === 'blu') lampoRun.fbBlu = { type: 'ko', text: '❌ Riprova o tocca all\'altra squadra!' };
                else lampoRun.fbRed = { type: 'ko', text: '❌ Riprova o tocca all\'altra squadra!' };
                speakSafe('Riprova!');
            }
            rerenderCurrentPage();
        },

        lampoNext: function () {
            stopTimer('lampo');
            state.lampoIdx = (state.lampoIdx + 1) % LAMPO_ITEMS.length;
            lampoRun = { duration: 20, remaining: 20, running: false, winner: null, pickedBlu: null, pickedRed: null, fbBlu: { type: 'info', text: 'Pronti a toccare!' }, fbRed: { type: 'info', text: 'Pronti a toccare!' } };
            saveState();
            rerenderCurrentPage();
        }
    };

    window.PARLA_C30 = API;

    /* ----------------------------------------------------------------------
       12. REGISTRAZIONE SCHEDE REGIA, REGISTRO & 4 GIOCHI (30001..30006)
       ---------------------------------------------------------------------- */
    window.PARLA_EXTRA_SHEETS[30001] = { unit: 0, unitName: 'Regia & Registro · 30 Ore', badge: 'CORSO 30 ORE', title: 'Corso in Classe · 30 Ore (Regia LIM)', label: 'Regia LIM · Corso 30 Ore', render: renderHub30001 };
    window.PARLA_EXTRA_SHEETS[30002] = { unit: 0, unitName: 'Regia & Registro · 30 Ore', badge: 'REGISTRO', title: 'Registro Docente · Corso 30 Ore', label: 'Registro Docente Stampabile', render: renderRegistro30002 };
    window.PARLA_EXTRA_SHEETS[30003] = { unit: 1, unitName: 'Giochi 50/50 LIM (5 min)', badge: 'GIOCO 1 · 50/50', title: 'Gioco 1 · Bomba di Parole', label: 'Gioco 1 · Bomba di Parole', render: renderBomba30003 };
    window.PARLA_EXTRA_SHEETS[30004] = { unit: 1, unitName: 'Giochi 50/50 LIM (5 min)', badge: 'GIOCO 2 · 50/50', title: 'Gioco 2 · Fabbrica di Parole', label: 'Gioco 2 · Fabbrica di Parole', render: renderFabbrica30004 };
    window.PARLA_EXTRA_SHEETS[30005] = { unit: 1, unitName: 'Giochi 50/50 LIM (5 min)', badge: 'GIOCO 3 · 50/50', title: 'Gioco 3 · Costruisci la Frase', label: 'Gioco 3 · Costruisci la Frase', render: renderFrase30005 };
    window.PARLA_EXTRA_SHEETS[30006] = { unit: 1, unitName: 'Giochi 50/50 LIM (5 min)', badge: 'GIOCO 4 · 50/50', title: 'Gioco 4 · Lampo Visivo', label: 'Gioco 4 · Lampo Visivo', render: renderLampo30006 };

    window.PARLA_EXTRA_INSERTS.corso_30h = window.PARLA_EXTRA_INSERTS.corso_30h || [];
    window.PARLA_EXTRA_INSERTS.corso_30h.push({
        after: 0,
        ids: [30001, 30002, 30003, 30004, 30005, 30006]
    });
})();
