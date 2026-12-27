/* ==========================================================================
   Parla con me — Sezione 7: Corso in Classe · 30 Ore (15 Lezioni × 90 min)
   Scuola Secondaria di I grado · Percorso Unico CAD (Livello Misto Pre-A1 / A1)
   Blocco 3: Hub & Regia LIM + Lezione 0 (Mappatura & Squadre) + 4 Motori Gioco
   ID Riservati: 30001..30099 (100% additivo, zero collisioni)
   Contenuti 100% originali — Zero dipendenze esterne.
   ========================================================================== */
(function () {
    'use strict';

    window.PARLA_EXTRA_SHEETS = window.PARLA_EXTRA_SHEETS || {};
    window.PARLA_EXTRA_INSERTS = window.PARLA_EXTRA_INSERTS || {};

    var STORAGE_KEY = 'parla_c30_state_v1';

    /* ----------------------------------------------------------------------
       1. STILI ISOLATI (.c30-*) — ZERO-SCROLL 1280×720 · WCAG AA · LIM 3m
       ---------------------------------------------------------------------- */
    function ensureCorso30hStyles() {
        if (typeof document === 'undefined' || document.getElementById('parla-corso30h-css')) return;
        var st = document.createElement('style');
        st.id = 'parla-corso30h-css';
        st.textContent = [
            '.c30-shell{width:100%;max-width:1100px;margin:0 auto;display:flex;flex-direction:column;gap:8px;box-sizing:border-box;flex:0 0 auto;color:#0f172a;}',
            '.c30-top-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:14px;padding:7px 12px;box-sizing:border-box;}',
            '.c30-score-pill{display:inline-flex;align-items:center;gap:8px;padding:5px 12px;border-radius:12px;font-weight:800;font-size:0.95rem;border:2px solid transparent;min-height:44px;box-sizing:border-box;}',
            '.c30-score-blu{background:#eff6ff;border-color:#1d4ed8;color:#1e3a8a;}',
            '.c30-score-rossa{background:#fef2f2;border-color:#b91c1c;color:#7f1d1d;}',
            '.c30-score-num{font-size:1.3rem;font-weight:900;min-width:26px;text-align:center;}',
            '.c30-nudge{width:30px;height:30px;border-radius:8px;border:1.5px solid currentColor;background:#ffffff;color:inherit;font-weight:900;font-size:0.95rem;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0;line-height:1;}',
            '.c30-nudge:hover{background:#f1f5f9;}',
            '.c30-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:6px 14px;border-radius:10px;border:1.5px solid #cbd5e1;background:#ffffff;color:#0f172a;font-weight:800;font-size:0.9rem;cursor:pointer;transition:transform 0.1s,background-color 0.12s,border-color 0.12s;box-sizing:border-box;white-space:nowrap;}',
            '.c30-btn:hover{background:#f1f5f9;border-color:#64748b;}',
            '.c30-btn:active{transform:scale(0.98);}',
            '.c30-btn-primary{background:#0f766e;border-color:#0f766e;color:#ffffff;}',
            '.c30-btn-primary:hover{background:#115e59;border-color:#115e59;}',
            '.c30-btn-blu{background:#1d4ed8;border-color:#1d4ed8;color:#ffffff;}',
            '.c30-btn-blu:hover{background:#1e40af;border-color:#1e40af;}',
            '.c30-btn-rossa{background:#b91c1c;border-color:#b91c1c;color:#ffffff;}',
            '.c30-btn-rossa:hover{background:#991b1b;border-color:#991b1b;}',
            '.c30-btn-amber{background:#b45309;border-color:#b45309;color:#ffffff;}',
            '.c30-btn-amber:hover{background:#92400e;border-color:#92400e;}',
            '.c30-btn-sm{min-height:38px;padding:4px 10px;font-size:0.84rem;}',
            '.c30-btn-active{outline:2.5px solid #0f172a;outline-offset:1px;}',
            '.c30-games-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;width:100%;}',
            '.c30-game-card{background:#ffffff;border:2px solid var(--c30-accent,#0f766e);border-radius:14px;padding:9px 11px;cursor:pointer;text-align:left;display:flex;flex-direction:column;justify-content:space-between;gap:4px;min-height:84px;box-sizing:border-box;transition:transform 0.12s,box-shadow 0.12s;}',
            '.c30-game-card:hover{transform:translateY(-2px);box-shadow:0 6px 14px rgba(15,23,42,0.1);}',
            '.c30-game-title{font-size:0.98rem;font-weight:800;color:#0f172a;margin:0;display:flex;align-items:center;gap:6px;}',
            '.c30-game-desc{font-size:0.78rem;color:#475569;line-height:1.25;margin:0;}',
            '.c30-modules-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;width:100%;}',
            '.c30-mod-card{background:#f8fafc;border:1.5px solid #cbd5e1;border-top:4px solid var(--c30-mod,#0f766e);border-radius:12px;padding:8px 10px;display:flex;flex-direction:column;gap:4px;box-sizing:border-box;text-align:left;}',
            '.c30-mod-head{font-size:0.8rem;font-weight:900;color:var(--c30-mod,#0f766e);text-transform:uppercase;letter-spacing:0.3px;margin:0 0 2px 0;}',
            '.c30-lez-row{display:flex;align-items:center;justify-content:space-between;gap:6px;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;padding:5px 7px;font-size:0.8rem;line-height:1.2;color:#1e293b;text-align:left;width:100%;box-sizing:border-box;}',
            '.c30-lez-row.is-ready{cursor:pointer;border-color:#94a3b8;font-weight:700;}',
            '.c30-lez-row.is-ready:hover{background:#f0fdfa;border-color:#0f766e;}',
            '.c30-lez-num{background:#e2e8f0;color:#0f172a;font-weight:900;font-size:0.74rem;padding:2px 6px;border-radius:6px;flex-shrink:0;}',
            '.c30-lez-tag{font-size:0.68rem;font-weight:800;color:#475569;background:#f1f5f9;padding:1px 6px;border-radius:999px;flex-shrink:0;}',
            '.c30-legend{font-size:0.8rem;color:#475569;background:#f0fdfa;border:1px solid #99f6e4;border-radius:10px;padding:5px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;}',
            '.c30-two-col{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:10px;width:100%;align-items:stretch;}',
            '.c30-panel{background:#ffffff;border:1.5px solid #cbd5e1;border-radius:14px;padding:10px 12px;box-sizing:border-box;display:flex;flex-direction:column;gap:8px;text-align:left;}',
            '.c30-panel-title{font-size:0.96rem;font-weight:800;color:#0f172a;margin:0;display:flex;align-items:center;justify-content:space-between;gap:6px;}',
            '.c30-input{min-height:44px;padding:6px 10px;border:1.5px solid #94a3b8;border-radius:10px;font-size:0.94rem;color:#0f172a;background:#ffffff;box-sizing:border-box;font-family:inherit;}',
            '.c30-input:focus{outline:none;border-color:#0f766e;box-shadow:0 0 0 2px rgba(15,118,110,0.2);}',
            '.c30-select{min-height:44px;padding:6px 8px;border:1.5px solid #94a3b8;border-radius:10px;font-size:0.88rem;color:#0f172a;background:#ffffff;font-family:inherit;font-weight:700;}',
            '.c30-teams-split{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%;}',
            '.c30-team-box{border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:8px;box-sizing:border-box;border:2px solid #cbd5e1;background:#ffffff;}',
            '.c30-team-box.blu{border-color:#1d4ed8;background:#f8fbff;}',
            '.c30-team-box.rossa{border-color:#b91c1c;background:#fffafa;}',
            '.c30-stu-list{display:flex;flex-direction:column;gap:5px;max-height:220px;overflow-y:auto;}',
            '.c30-stu-chip{display:flex;align-items:center;justify-content:space-between;gap:6px;background:#ffffff;border:1px solid #cbd5e1;border-radius:9px;padding:4px 8px;font-size:0.86rem;font-weight:700;}',
            '.c30-mini-act{min-width:30px;min-height:30px;border-radius:7px;border:1px solid #cbd5e1;background:#f8fafc;color:#0f172a;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0 5px;font-size:0.8rem;}',
            '.c30-mini-act:hover{background:#e2e8f0;}',
            '.c30-prompt-banner{background:linear-gradient(135deg,#0f766e,#0369a1);color:#ffffff;border-radius:14px;padding:9px 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;box-sizing:border-box;}',
            '.c30-prompt-text{font-size:1.22rem;font-weight:900;letter-spacing:0.2px;margin:0;line-height:1.2;}',
            '.c30-timer-pill{background:#ffffff;color:#0f172a;font-weight:900;font-size:1.3rem;padding:4px 14px;border-radius:10px;min-width:74px;text-align:center;border:2px solid #e2e8f0;}',
            '.c30-timer-pill.warn{background:#fef3c7;color:#92400e;border-color:#d97706;}',
            '.c30-timer-pill.danger{background:#fee2e2;color:#991b1b;border-color:#dc2626;}',
            '.c30-progress-wrap{width:100%;height:8px;background:#e2e8f0;border-radius:999px;overflow:hidden;}',
            '.c30-progress-bar{height:100%;background:#0f766e;transition:width 0.35s linear,background-color 0.25s;}',
            '.c30-words-wrap{display:flex;flex-wrap:wrap;gap:5px;align-content:flex-start;min-height:36px;max-height:66px;overflow-y:auto;padding:2px 2px;}',
            '.c30-bomba-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;width:100%;}',
            '.c30-bomba-tile{min-height:46px;padding:6px 8px;border-radius:11px;border:2px solid #cbd5e1;background:#ffffff;color:#0f172a;font-size:0.95rem;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:4px;text-align:center;line-height:1.15;transition:transform 0.1s,background-color 0.12s,border-color 0.12s;box-sizing:border-box;}',
            '.c30-bomba-tile:hover{border-color:#0f766e;background:#f0fdfa;transform:translateY(-1px);}',
            '.c30-bomba-tile.is-ok{background:#dcfce7;border-color:#15803d;color:#14532d;cursor:default;}',
            '.c30-bomba-tile.is-ko{background:#fee2e2;border-color:#b91c1c;color:#7f1d1d;opacity:0.78;cursor:default;}',
            '.c30-word-pill{display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:999px;font-size:0.9rem;font-weight:800;border:1.5px solid transparent;}',
            '.c30-word-pill.blu{background:#dbeafe;color:#1e3a8a;border-color:#93c5fd;}',
            '.c30-word-pill.rossa{background:#fee2e2;color:#7f1d1d;border-color:#fca5a5;}',
            '.c30-letter-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;width:100%;max-width:440px;margin:0 auto;}',
            '.c30-letter-tile{min-height:60px;border-radius:14px;border:2.5px solid #0f766e;background:#ffffff;color:#0f172a;font-size:1.75rem;font-weight:900;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;box-shadow:0 3px 0 #cbd5e1;transition:transform 0.1s,background-color 0.1s;}',
            '.c30-letter-tile:hover{background:#f0fdfa;transform:translateY(-1px);}',
            '.c30-letter-tile.golden{background:#fef3c7;border-color:#b45309;color:#78350f;box-shadow:0 3px 0 #d97706;}',
            '.c30-letter-tile.used{opacity:0.38;transform:scale(0.95);}',
            '.c30-gold-tag{font-size:0.65rem;font-weight:900;position:absolute;top:3px;right:5px;color:#92400e;}',
            '.c30-synth-track{min-height:64px;background:#f8fafc;border:2px dashed #64748b;border-radius:14px;padding:8px 10px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;box-sizing:border-box;}',
            '.c30-synth-pool{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;padding:6px 2px;}',
            '.c30-synth-tile{min-height:48px;padding:8px 16px;border-radius:12px;border:2px solid #0369a1;background:#ffffff;color:#0f172a;font-size:1.1rem;font-weight:800;cursor:pointer;box-shadow:0 3px 0 #cbd5e1;transition:transform 0.1s,background-color 0.12s;}',
            '.c30-synth-tile:hover{background:#e0f2fe;transform:translateY(-1px);}',
            '.c30-synth-tile.role-subj{border-color:#1d4ed8;background:#eff6ff;color:#1e3a8a;}',
            '.c30-synth-tile.role-verb{border-color:#047857;background:#ecfdf5;color:#065f46;}',
            '.c30-synth-tile.role-comp{border-color:#b45309;background:#fffbeb;color:#78350f;}',
            '.c30-synth-tile.is-placed{opacity:0.32;pointer-events:none;}',
            '.c30-lampo-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%;max-width:860px;margin:0 auto;}',
            '.c30-lampo-card{min-height:92px;border-radius:14px;border:2.5px solid #cbd5e1;background:#ffffff;padding:10px 14px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:14px;font-size:1.25rem;font-weight:800;color:#0f172a;transition:transform 0.1s,border-color 0.12s,background-color 0.12s;box-sizing:border-box;}',
            '.c30-lampo-card:hover{border-color:#0f766e;background:#f0fdfa;transform:translateY(-2px);}',
            '.c30-lampo-card.is-ok{border-color:#15803d;background:#dcfce7;color:#14532d;}',
            '.c30-lampo-card.is-ko{border-color:#b91c1c;background:#fee2e2;color:#7f1d1d;}',
            '.c30-vf-card{background:#f8fafc;border:2px solid #cbd5e1;border-radius:16px;padding:16px 20px;max-width:820px;width:100%;margin:0 auto;text-align:center;display:flex;flex-direction:column;align-items:center;gap:10px;box-sizing:border-box;}',
            '.c30-vf-btns{display:grid;grid-template-columns:repeat(2,minmax(0,220px));gap:14px;justify-content:center;width:100%;}',
            '.c30-feedback{min-height:38px;border-radius:10px;padding:7px 14px;font-size:0.96rem;font-weight:800;display:flex;align-items:center;justify-content:center;gap:8px;text-align:center;box-sizing:border-box;}',
            '.c30-feedback.ok{background:#dcfce7;color:#14532d;border:1.5px solid #15803d;}',
            '.c30-feedback.ko{background:#fee2e2;color:#7f1d1d;border:1.5px solid #b91c1c;}',
            '.c30-feedback.info{background:#f1f5f9;color:#334155;border:1.5px solid #cbd5e1;}',
            '.c30-nav-footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;padding-top:2px;}',
            '@media (max-width:960px){.c30-games-grid{grid-template-columns:repeat(2,minmax(0,1fr));}.c30-modules-grid{grid-template-columns:repeat(2,minmax(0,1fr));}.c30-two-col{grid-template-columns:1fr;}.c30-teams-split{grid-template-columns:1fr;}}',
            '@media (max-width:600px){.c30-games-grid{grid-template-columns:1fr;}.c30-modules-grid{grid-template-columns:1fr;}.c30-lampo-grid{grid-template-columns:1fr;}.c30-vf-btns{grid-template-columns:1fr;}.c30-letter-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;}.c30-letter-tile{min-height:52px;font-size:1.4rem;}}'
        ].join('\n');
        document.head.appendChild(st);
    }
    ensureCorso30hStyles();

    /* ----------------------------------------------------------------------
       2. STATO PERSISTENTE (localStorage) & HELPER SICURI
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

    function defaultState() {
        return {
            teamBlueName: 'Squadra Blu',
            teamRedName: 'Squadra Rossa',
            scoreBlue: 0,
            scoreRed: 0,
            activeTurn: 'blu',
            students: [],
            bombaIdx: 0,
            fabbricaIdx: 0,
            fraseIdx: 0,
            fraseLevelFilter: 'all',
            lampoIdx: 0,
            completedLessons: {},
            lastSaved: null
        };
    }

    var state = loadState();
    var confirmResetPending = false;
    var confirmClearStuPending = false;

    function loadState() {
        var base = defaultState();
        try {
            var raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return base;
            var parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== 'object') return base;
            for (var k in parsed) {
                if (Object.prototype.hasOwnProperty.call(base, k)) {
                    base[k] = parsed[k];
                }
            }
            if (!Array.isArray(base.students)) base.students = [];
            base.scoreBlue = parseInt(base.scoreBlue, 10) || 0;
            base.scoreRed = parseInt(base.scoreRed, 10) || 0;
            if (base.activeTurn !== 'blu' && base.activeTurn !== 'rossa') base.activeTurn = 'blu';
        } catch (e) {}
        return base;
    }

    function saveState() {
        state.lastSaved = new Date().toISOString();
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) {}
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
                sectionTotal: (typeof window.getSectionTotalPages === 'function') ? window.getSectionTotalPages('corso_30h') : 6,
                savedName: (localStorage.getItem('l2_student_name') || '').toUpperCase(),
                renderSheetHeader: window.renderSheetHeader
            });
            if (typeof window.applyDynamicHelpTranslations === 'function') {
                setTimeout(window.applyDynamicHelpTranslations, 10);
            }
            return;
        }
        if (typeof window.goToPage === 'function' && pid) {
            window.goToPage(pid);
        }
    }

    function jumpTo(pageId) {
        stopAllTimers();
        if (typeof window.goToPage === 'function') {
            window.goToPage(pageId);
        }
    }

    function speakSafe(text) {
        if (typeof window.speakWord === 'function' && text) {
            try { window.speakWord(text); } catch (e) {}
        }
    }

    /* ----------------------------------------------------------------------
       3. CONTENUTI ORIGINALI (100% RIELABORATI — SCUOLA SECONDARIA DI I GRADO)
       ---------------------------------------------------------------------- */
    var SYLLABUS_MODULES = [
        {
            mod: 1,
            title: 'Mod. 1 · Accoglienza & Identità',
            color: '#0284c7',
            lessons: [
                { n: 1, title: 'Saluti, nomi e alfabeto', pageId: 30011, block: 'Blocco 4' },
                { n: 2, title: 'Numeri, età e classe', pageId: 30012, block: 'Blocco 4' },
                { n: 3, title: 'Scuola Secondaria e orario', pageId: 30013, block: 'Blocco 4' },
                { n: 4, title: 'Famiglia e Paesi d\'origine', pageId: 30014, block: 'Blocco 4' }
            ]
        },
        {
            mod: 2,
            title: 'Mod. 2 · Vita Quotidiana',
            color: '#059669',
            lessons: [
                { n: 5, title: 'Giornata tipo e le ore', pageId: 30015, block: 'Blocco 4' },
                { n: 6, title: 'Cibo, mensa e gusti', pageId: 30016, block: 'Blocco 4' },
                { n: 7, title: 'Corpo, salute e vestiti', pageId: 30017, block: 'Blocco 4' },
                { n: 8, title: 'Casa, stanze e oggetti', pageId: 30018, block: 'Blocco 5' }
            ]
        },
        {
            mod: 3,
            title: 'Mod. 3 · Territorio & Città',
            color: '#d97706',
            lessons: [
                { n: 9, title: 'Sport, tempo libero e feste', pageId: 30019, block: 'Blocco 5' },
                { n: 10, title: 'Quartiere, mappa e percorsi', pageId: 30020, block: 'Blocco 5' },
                { n: 11, title: 'Negozi, spesa e dialoghi', pageId: 30021, block: 'Blocco 5' },
                { n: 12, title: 'Trasporti, meteo e stagioni', pageId: 30022, block: 'Blocco 5' }
            ]
        },
        {
            mod: 4,
            title: 'Mod. 4 · Studio & Traguardo',
            color: '#7c3aed',
            lessons: [
                { n: 13, title: 'Leggere e raccontare storie', pageId: 30023, block: 'Blocco 5' },
                { n: 14, title: 'Le parole dello studio', pageId: 30024, block: 'Blocco 5' },
                { n: 15, title: 'Torneo Finale & Portfolio', pageId: 30025, block: 'Blocco 5' }
            ]
        }
    ];

    /* GIOCO 1: 12 Temi Unici per Bomba di Parole (Tessere Touch Destra/Sinistra + Parole Libere) */
    var BOMBA_ROUNDS = [
        {
            icon: '🏫', topic: 'Oggetti e persone della scuola', hint: 'Tocca le parole del tema o aggiungi parole libere!',
            bluTiles: [{ w: 'Zaino', ok: true }, { w: 'Banana', ok: false }, { w: 'Quaderno', ok: true }, { w: 'Docente', ok: true }, { w: 'Divano', ok: false }, { w: 'Matita', ok: true }],
            redTiles: [{ w: 'Lavagna', ok: true }, { w: 'Nuvola', ok: false }, { w: 'Banco', ok: true }, { w: 'Diario', ok: true }, { w: 'Forchetta', ok: false }, { w: 'Astuccio', ok: true }]
        },
        {
            icon: '🍎', topic: 'Cibi, frutta e bevande', hint: 'Tocca le parole del tema o aggiungi parole libere!',
            bluTiles: [{ w: 'Mela', ok: true }, { w: 'Righello', ok: false }, { w: 'Pane', ok: true }, { w: 'Acqua', ok: true }, { w: 'Giacca', ok: false }, { w: 'Pasta', ok: true }],
            redTiles: [{ w: 'Arancia', ok: true }, { w: 'Sedia', ok: false }, { w: 'Latte', ok: true }, { w: 'Formaggio', ok: true }, { w: 'Autobus', ok: false }, { w: 'Zuppa', ok: true }]
        },
        {
            icon: '🔤', topic: 'Parole che iniziano con la lettera M', hint: 'Tocca solo parole con M o aggiungi parole libere!',
            bluTiles: [{ w: 'Mare', ok: true }, { w: 'Sole', ok: false }, { w: 'Mano', ok: true }, { w: 'Musica', ok: true }, { w: 'Cane', ok: false }, { w: 'Mela', ok: true }],
            redTiles: [{ w: 'Matita', ok: true }, { w: 'Treno', ok: false }, { w: 'Mensa', ok: true }, { w: 'Montagna', ok: true }, { w: 'Libro', ok: false }, { w: 'Mattina', ok: true }]
        },
        {
            icon: '🏠', topic: 'Stanze e oggetti della casa', hint: 'Tocca le parole del tema o aggiungi parole libere!',
            bluTiles: [{ w: 'Cucina', ok: true }, { w: 'Palestra', ok: false }, { w: 'Letto', ok: true }, { w: 'Finestra', ok: true }, { w: 'Cavallo', ok: false }, { w: 'Tavolo', ok: true }],
            redTiles: [{ w: 'Divano', ok: true }, { w: 'Semaforo', ok: false }, { w: 'Porta', ok: true }, { w: 'Lampada', ok: true }, { w: 'Mela', ok: false }, { w: 'Bagno', ok: true }]
        },
        {
            icon: '⚽', topic: 'Sport, giochi e azioni del corpo', hint: 'Tocca le parole del tema o aggiungi parole libere!',
            bluTiles: [{ w: 'Calcio', ok: true }, { w: 'Armadio', ok: false }, { w: 'Correre', ok: true }, { w: 'Nuoto', ok: true }, { w: 'Piatto', ok: false }, { w: 'Saltare', ok: true }],
            redTiles: [{ w: 'Pallavolo', ok: true }, { w: 'Gesso', ok: false }, { w: 'Basket', ok: true }, { w: 'Ciclismo', ok: true }, { w: 'Tende', ok: false }, { w: 'Danzare', ok: true }]
        },
        {
            icon: '🔤', topic: 'Parole che iniziano con la lettera S', hint: 'Tocca solo parole con S o aggiungi parole libere!',
            bluTiles: [{ w: 'Sole', ok: true }, { w: 'Pane', ok: false }, { w: 'Scuola', ok: true }, { w: 'Sedia', ok: true }, { w: 'Gatto', ok: false }, { w: 'Sport', ok: true }],
            redTiles: [{ w: 'Strada', ok: true }, { w: 'Fiore', ok: false }, { w: 'Scarpe', ok: true }, { w: 'Stelle', ok: true }, { w: 'Banco', ok: false }, { w: 'Storia', ok: true }]
        },
        {
            icon: '🚌', topic: 'Luoghi della città e trasporti', hint: 'Tocca le parole del tema o aggiungi parole libere!',
            bluTiles: [{ w: 'Autobus', ok: true }, { w: 'Cuscino', ok: false }, { w: 'Piazza', ok: true }, { w: 'Parco', ok: true }, { w: 'Fragola', ok: false }, { w: 'Treno', ok: true }],
            redTiles: [{ w: 'Stazione', ok: true }, { w: 'Gomma', ok: false }, { w: 'Bicicletta', ok: true }, { w: 'Biblioteca', ok: true }, { w: 'Cucchiaio', ok: false }, { w: 'Ponte', ok: true }]
        },
        {
            icon: '👕', topic: 'Vestiti, scarpe e accessori', hint: 'Tocca le parole del tema o aggiungi parole libere!',
            bluTiles: [{ w: 'Giacca', ok: true }, { w: 'Tavolo', ok: false }, { w: 'Scarpe', ok: true }, { w: 'Cappello', ok: true }, { w: 'Pesce', ok: false }, { w: 'Maglia', ok: true }],
            redTiles: [{ w: 'Sciarpa', ok: true }, { w: 'Orologio', ok: false }, { w: 'Pantaloni', ok: true }, { w: 'Felpa', ok: true }, { w: 'Palla', ok: false }, { w: 'Guanti', ok: true }]
        },
        {
            icon: '🔤', topic: 'Parole che iniziano con la lettera P', hint: 'Tocca solo parole con P o aggiungi parole libere!',
            bluTiles: [{ w: 'Pane', ok: true }, { w: 'Casa', ok: false }, { w: 'Porta', ok: true }, { w: 'Penna', ok: true }, { w: 'Mano', ok: false }, { w: 'Parco', ok: true }],
            redTiles: [{ w: 'Pallone', ok: true }, { w: 'Letto', ok: false }, { w: 'Piazza', ok: true }, { w: 'Piscina', ok: true }, { w: 'Zaino', ok: false }, { w: 'Pioggia', ok: true }]
        },
        {
            icon: '🦁', topic: 'Animali di terra, mare e cielo', hint: 'Tocca le parole del tema o aggiungi parole libere!',
            bluTiles: [{ w: 'Cane', ok: true }, { w: 'Albero', ok: false }, { w: 'Gatto', ok: true }, { w: 'Pesce', ok: true }, { w: 'Sedia', ok: false }, { w: 'Uccello', ok: true }],
            redTiles: [{ w: 'Cavallo', ok: true }, { w: 'Nuvola', ok: false }, { w: 'Delfino', ok: true }, { w: 'Farfalla', ok: true }, { w: 'Matita', ok: false }, { w: 'Leone', ok: true }]
        },
        {
            icon: '🌤️', topic: 'Colori, stagioni e meteo', hint: 'Tocca le parole del tema o aggiungi parole libere!',
            bluTiles: [{ w: 'Estate', ok: true }, { w: 'Forchetta', ok: false }, { w: 'Pioggia', ok: true }, { w: 'Azzurro', ok: true }, { w: 'Banco', ok: false }, { w: 'Vento', ok: true }],
            redTiles: [{ w: 'Inverno', ok: true }, { w: 'Zaino', ok: false }, { w: 'Neve', ok: true }, { w: 'Verde', ok: true }, { w: 'Pane', ok: false }, { w: 'Primavera', ok: true }]
        },
        {
            icon: '🔤', topic: 'Parole che iniziano con la lettera C', hint: 'Tocca solo parole con C o aggiungi parole libere!',
            bluTiles: [{ w: 'Casa', ok: true }, { w: 'Sole', ok: false }, { w: 'Classe', ok: true }, { w: 'Colore', ok: true }, { w: 'Mela', ok: false }, { w: 'Cuore', ok: true }],
            redTiles: [{ w: 'Cane', ok: true }, { w: 'Libro', ok: false }, { w: 'Cucina', ok: true }, { w: 'Compagno', ok: true }, { w: 'Treno', ok: false }, { w: 'Cielo', ok: true }]
        }
    ];

    /* GIOCO 2: 10 Set di 8 Lettere bilanciati per l'Italiano (con 1 Stella d'Oro) */
    var FABBRICA_SETS = [
        { letters: ['A', 'E', 'O', 'M', 'S', 'L', 'R', 'T'], goldIdx: 3, sample: 'MARE / SOLE / TELA' },
        { letters: ['A', 'I', 'O', 'P', 'N', 'C', 'R', 'L'], goldIdx: 5, sample: 'PANE / CANE / PIANO' },
        { letters: ['A', 'E', 'U', 'S', 'C', 'O', 'L', 'A'], goldIdx: 3, sample: 'SCUOLA / CASA / SOLE' },
        { letters: ['E', 'I', 'O', 'L', 'B', 'R', 'T', 'A'], goldIdx: 4, sample: 'LIBRO / ALBERO / ARTE' },
        { letters: ['A', 'I', 'O', 'M', 'C', 'N', 'T', 'E'], goldIdx: 6, sample: 'AMICO / NOTTE / MENTE' },
        { letters: ['A', 'E', 'O', 'P', 'R', 'T', 'S', 'I'], goldIdx: 3, sample: 'PORTA / SPORT / SERA' },
        { letters: ['A', 'E', 'I', 'F', 'R', 'M', 'G', 'L'], goldIdx: 3, sample: 'FIORE / MARE / FAME' },
        { letters: ['A', 'O', 'U', 'V', 'N', 'T', 'E', 'R'], goldIdx: 3, sample: 'VENTO / NUOVA / RANA' },
        { letters: ['A', 'E', 'I', 'D', 'C', 'S', 'N', 'O'], goldIdx: 4, sample: 'CANE / DISCO / NASO' },
        { letters: ['A', 'E', 'O', 'G', 'T', 'R', 'N', 'I'], goldIdx: 3, sample: 'GATTO / GIORNO / TRENO' }
    ];

    /* GIOCO 3: 12 Frasi Originali (6 Base ⭐ + 6 Sfida ⭐⭐) con sintagmi colorati */
    var FRASE_ITEMS = [
        {
            level: 'base', theme: '🏫 A scuola',
            chunks: [
                { t: 'La ragazza', r: 'subj' },
                { t: 'apre', r: 'verb' },
                { t: 'il quaderno blu', r: 'comp' },
                { t: 'sul banco.', r: 'comp' }
            ],
            order: [2, 0, 3, 1]
        },
        {
            level: 'base', theme: '🍽️ A merenda',
            chunks: [
                { t: 'Noi', r: 'subj' },
                { t: 'mangiamo', r: 'verb' },
                { t: 'una mela rossa', r: 'comp' },
                { t: 'in cortile.', r: 'comp' }
            ],
            order: [3, 1, 0, 2]
        },
        {
            level: 'sfida', theme: '🚌 Verso scuola',
            chunks: [
                { t: 'Ogni mattina', r: 'comp' },
                { t: 'Youssef e Marco', r: 'subj' },
                { t: 'prendono', r: 'verb' },
                { t: 'l\'autobus numero 4', r: 'comp' },
                { t: 'alle sette e mezza.', r: 'comp' }
            ],
            order: [2, 4, 1, 0, 3]
        },
        {
            level: 'base', theme: '⚽ Tempo libero',
            chunks: [
                { t: 'Gli amici', r: 'subj' },
                { t: 'giocano', r: 'verb' },
                { t: 'a pallavolo', r: 'comp' },
                { t: 'in palestra.', r: 'comp' }
            ],
            order: [1, 3, 0, 2]
        },
        {
            level: 'sfida', theme: '📚 In biblioteca',
            chunks: [
                { t: 'Nel pomeriggio', r: 'comp' },
                { t: 'la nostra classe', r: 'subj' },
                { t: 'sceglie', r: 'verb' },
                { t: 'due libri illustrati', r: 'comp' },
                { t: 'nella biblioteca scolastica.', r: 'comp' }
            ],
            order: [3, 0, 2, 4, 1]
        },
        {
            level: 'base', theme: '🏠 A casa',
            chunks: [
                { t: 'Mio fratello', r: 'subj' },
                { t: 'prepara', r: 'verb' },
                { t: 'lo zaino', r: 'comp' },
                { t: 'prima di cena.', r: 'comp' }
            ],
            order: [2, 3, 1, 0]
        },
        {
            level: 'sfida', theme: '🗺️ Nel quartiere',
            chunks: [
                { t: 'Dopo la lezione', r: 'comp' },
                { t: 'Amina', r: 'subj' },
                { t: 'compra', r: 'verb' },
                { t: 'il pane caldo', r: 'comp' },
                { t: 'dal fornaio vicino al parco.', r: 'comp' }
            ],
            order: [4, 2, 0, 1, 3]
        },
        {
            level: 'base', theme: '🌤️ Il meteo',
            chunks: [
                { t: 'Oggi', r: 'comp' },
                { t: 'il sole', r: 'subj' },
                { t: 'splende', r: 'verb' },
                { t: 'nel cielo azzurro.', r: 'comp' }
            ],
            order: [3, 2, 0, 1]
        },
        {
            level: 'sfida', theme: '🧪 Scienze',
            chunks: [
                { t: 'Nel laboratorio', r: 'comp' },
                { t: 'gli studenti', r: 'subj' },
                { t: 'osservano', r: 'verb' },
                { t: 'le foglie verdi', r: 'comp' },
                { t: 'con una lente grande.', r: 'comp' }
            ],
            order: [2, 0, 4, 1, 3]
        },
        {
            level: 'base', theme: '🎵 Musica',
            chunks: [
                { t: 'La professoressa', r: 'subj' },
                { t: 'suona', r: 'verb' },
                { t: 'una melodia allegra', r: 'comp' },
                { t: 'con la chitarra.', r: 'comp' }
            ],
            order: [1, 2, 0, 3]
        },
        {
            level: 'sfida', theme: '🎉 Festa di classe',
            chunks: [
                { t: 'Venerdì prossimo', r: 'comp' },
                { t: 'tutti i ragazzi', r: 'subj' },
                { t: 'portano', r: 'verb' },
                { t: 'un piatto tipico', r: 'comp' },
                { t: 'del proprio Paese.', r: 'comp' }
            ],
            order: [3, 1, 4, 0, 2]
        },
        {
            level: 'sfida', theme: '📖 Studio guidato',
            chunks: [
                { t: 'Prima della verifica', r: 'comp' },
                { t: 'noi', r: 'subj' },
                { t: 'sottolineiamo', r: 'verb' },
                { t: 'le parole chiave', r: 'comp' },
                { t: 'sul foglio di storia.', r: 'comp' }
            ],
            order: [4, 0, 3, 2, 1]
        }
    ];

    /* GIOCO 4: 12 Sfide Visive (6 Trova l'Intruso + 6 Vero/Falso Lampo) */
    var LAMPO_ITEMS = [
        {
            type: 'intruso',
            prompt: 'Trova l\'INTRUSO tra gli oggetti scolastici!',
            cards: [
                { icon: '✏️', label: 'Matita' },
                { icon: '📓', label: 'Quaderno' },
                { icon: '🍌', label: 'Banana', ok: true },
                { icon: '🎒', label: 'Zaino' }
            ],
            explain: 'La banana è un frutto! Matita, quaderno e zaino sono oggetti scolastici.'
        },
        {
            type: 'vf',
            icons: '🏥 🩺 👨‍⚕️',
            statement: 'Il medico lavora in ospedale e aiuta le persone che non stanno bene.',
            isTrue: true,
            explain: 'VERO! Il medico visita e cura i pazienti in ospedale o in ambulatorio.'
        },
        {
            type: 'intruso',
            prompt: 'Trova l\'INTRUSO tra i mezzi di trasporto!',
            cards: [
                { icon: '🚌', label: 'Autobus' },
                { icon: '🚲', label: 'Bicicletta' },
                { icon: '🚂', label: 'Treno' },
                { icon: '🛋️', label: 'Divano', ok: true }
            ],
            explain: 'Il divano è un mobile della casa, non un mezzo di trasporto!'
        },
        {
            type: 'vf',
            icons: '❄️ ☃️ 🧣',
            statement: 'In agosto in Italia fa molto freddo e nevica sulle spiagge.',
            isTrue: false,
            explain: 'FALSO! Agosto è piena estate in Italia: fa caldo e si va al mare o in montagna.'
        },
        {
            type: 'intruso',
            prompt: 'Trova l\'INTRUSO tra i cibi e le bevande!',
            cards: [
                { icon: '🥖', label: 'Pane' },
                { icon: '🧀', label: 'Formaggio' },
                { icon: '📏', label: 'Righello', ok: true },
                { icon: '💧', label: 'Acqua' }
            ],
            explain: 'Il righello serve per disegnare e misurare, non si mangia!'
        },
        {
            type: 'vf',
            icons: '📚 🤫 🏫',
            statement: 'In biblioteca si legge e si prendono libri in prestito parlando a bassa voce.',
            isTrue: true,
            explain: 'VERO! La biblioteca è un luogo tranquillo per leggere, studiare e prendere libri.'
        },
        {
            type: 'intruso',
            prompt: 'Trova l\'INTRUSO tra gli animali!',
            cards: [
                { icon: '🐶', label: 'Cane' },
                { icon: '🐦', label: 'Uccello' },
                { icon: '🐠', label: 'Pesce' },
                { icon: '🌳', label: 'Albero', ok: true }
            ],
            explain: 'L\'albero è una pianta! Cane, uccello e pesce sono animali.'
        },
        {
            type: 'vf',
            icons: '🌅 🥣 🕗',
            statement: 'La colazione è il pasto che facciamo la sera prima di dormire.',
            isTrue: false,
            explain: 'FALSO! La colazione si fa al mattino; la sera si fa la cena.'
        },
        {
            type: 'intruso',
            prompt: 'Trova l\'INTRUSO tra i vestiti!',
            cards: [
                { icon: '🧥', label: 'Giacca' },
                { icon: '👟', label: 'Scarpe' },
                { icon: '🕒', label: 'Orologio a muro', ok: true },
                { icon: '🧢', label: 'Cappello' }
            ],
            explain: 'L\'orologio a muro sta appeso in classe o in casa, non si indossa!'
        },
        {
            type: 'vf',
            icons: '🚦 🚶 🦓',
            statement: 'Per attraversare la strada in sicurezza si usano le strisce pedonali.',
            isTrue: true,
            explain: 'VERO! Le strisce pedonali e il semaforo verde proteggono chi cammina a piedi.'
        },
        {
            type: 'intruso',
            prompt: 'Trova l\'INTRUSO tra gli sport!',
            cards: [
                { icon: '⚽', label: 'Calcio' },
                { icon: '🏀', label: 'Pallacanestro' },
                { icon: '🏊', label: 'Nuoto' },
                { icon: '🍳', label: 'Padella', ok: true }
            ],
            explain: 'La padella serve per cucinare! Calcio, pallacanestro e nuoto sono sport.'
        },
        {
            type: 'vf',
            icons: '📅 7️⃣ 🗓️',
            statement: 'Una settimana è composta da sette giorni, da lunedì a domenica.',
            isTrue: true,
            explain: 'VERO! Lunedì, martedì, mercoledì, giovedì, venerdì, sabato e domenica.'
        }
    ];

    /* ----------------------------------------------------------------------
       4. STATI RUNTIME DEI 4 GIOCHI & TIMER PULITI
       ---------------------------------------------------------------------- */
    var timers = { bomba: null, fabbrica: null, lampo: null };

    function stopTimer(key) {
        if (timers[key]) {
            clearInterval(timers[key]);
            timers[key] = null;
        }
    }

    function stopAllTimers() {
        stopTimer('bomba');
        stopTimer('fabbrica');
        stopTimer('lampo');
    }

    var bombaRun = {
        duration: 45,
        remaining: 45,
        running: false,
        wordsBlue: [],
        wordsRed: [],
        pickedBlue: {},
        pickedRed: {},
        roundPtsBlue: 0,
        roundPtsRed: 0,
        msg: 'Pronti! Tocca le parole giuste alla LIM oppure scrivi altre parole libere.'
    };

    var fabbricaRun = {
        duration: 60,
        remaining: 60,
        running: false,
        usedTileIdxs: [],
        wordsBlue: [],
        wordsRed: [],
        usedWords: {},
        feedback: { type: 'info', text: 'Tocca le lettere o scrivi una parola italiana. 2–4 lettere = +1 pt · 5+ lettere = +2 pt · ⭐ = +1 bonus!' }
    };

    var fraseRun = {
        placedIndices: [],
        solved: false,
        feedback: { type: 'info', text: 'Tocca i sintagmi nell\'ordine giusto per costruire la frase completa!' }
    };

    var lampoRun = {
        duration: 20,
        remaining: 20,
        running: false,
        answered: false,
        pickedIdx: -1,
        pickedVf: null,
        feedback: { type: 'info', text: 'Osserva bene e rispondi entro il tempo per conquistare +2 pt!' }
    };

    /* ----------------------------------------------------------------------
       5. COMPONENTI COMUNI (Scoreboard, Footer di navigazione rapida)
       ---------------------------------------------------------------------- */
    function renderCompactNavFooter(activeId) {
        var links = [
            { id: 30001, label: '🏠 Regia 30 Ore' },
            { id: 30002, label: '📋 Lez. 0 Squadre' },
            { id: 30003, label: '💣 Bomba' },
            { id: 30004, label: '🔤 Fabbrica' },
            { id: 30005, label: '🧩 Frase' },
            { id: 30006, label: '🎯 Lampo' }
        ];
        var html = '<div class="c30-nav-footer">';
        for (var i = 0; i < links.length; i++) {
            var l = links[i];
            var activeCls = (l.id === activeId) ? ' c30-btn-primary' : '';
            html += '<button type="button" class="c30-btn c30-btn-sm' + activeCls + '" onclick="PARLA_C30.jumpTo(' + l.id + ')">' + l.label + '</button>';
        }
        html += '</div>';
        return html;
    }

    function renderMiniScoreBadges(allowNudge) {
        var bNudge = allowNudge ?
            '<button type="button" class="c30-nudge" aria-label="Togli 1 punto Squadra Blu" onclick="PARLA_C30.addScore(\'blu\', -1)">−</button>' +
            '<button type="button" class="c30-nudge" aria-label="Aggiungi 1 punto Squadra Blu" onclick="PARLA_C30.addScore(\'blu\', 1)">+</button>' : '';
        var rNudge = allowNudge ?
            '<button type="button" class="c30-nudge" aria-label="Togli 1 punto Squadra Rossa" onclick="PARLA_C30.addScore(\'rossa\', -1)">−</button>' +
            '<button type="button" class="c30-nudge" aria-label="Aggiungi 1 punto Squadra Rossa" onclick="PARLA_C30.addScore(\'rossa\', 1)">+</button>' : '';
        return {
            blu: '<div class="c30-score-pill c30-score-blu" data-team-score="blu">' +
                    '<span>🔵 ' + hEsc(state.teamBlueName) + '</span>' +
                    '<span class="c30-score-num" id="c30-global-blu">' + state.scoreBlue + '</span>' +
                    bNudge +
                 '</div>',
            rossa: '<div class="c30-score-pill c30-score-rossa" data-team-score="rossa">' +
                    '<span>🔴 ' + hEsc(state.teamRedName) + '</span>' +
                    '<span class="c30-score-num" id="c30-global-rossa">' + state.scoreRed + '</span>' +
                    rNudge +
                 '</div>'
        };
    }

    /* ----------------------------------------------------------------------
       6. SCHEDA 30001 — HUB & REGIA LIM · CORSO 30 ORE
       ---------------------------------------------------------------------- */
    function renderHub30001(ctx) {
        var scores = renderMiniScoreBadges(true);
        var bluCount = 0, redCount = 0;
        for (var i = 0; i < state.students.length; i++) {
            if (state.students[i].team === 'blu') bluCount++;
            else if (state.students[i].team === 'rossa') redCount++;
        }
        var resetLabel = confirmResetPending ? '⚠️ Conferma Azzera?' : '↺ Azzera Punti';
        var resetCls = confirmResetPending ? 'c30-btn c30-btn-sm c30-btn-rossa' : 'c30-btn c30-btn-sm';

        var gamesHtml =
            '<div class="c30-games-grid">' +
                '<button type="button" class="c30-game-card" style="--c30-accent:#dc2626;" onclick="PARLA_C30.jumpTo(30003)">' +
                    '<div class="c30-game-title">💣 Bomba di Parole</div>' +
                    '<p class="c30-game-desc">Destra vs Sinistra a tempo · 12 temi lessicali e iniziali.</p>' +
                '</button>' +
                '<button type="button" class="c30-game-card" style="--c30-accent:#d97706;" onclick="PARLA_C30.jumpTo(30004)">' +
                    '<div class="c30-game-title">🔤 Fabbrica di Parole</div>' +
                    '<p class="c30-game-desc">8 lettere LIM + Stella d\'Oro · +1 Base / +2 Sfida.</p>' +
                '</button>' +
                '<button type="button" class="c30-game-card" style="--c30-accent:#0284c7;" onclick="PARLA_C30.jumpTo(30005)">' +
                    '<div class="c30-game-title">🧩 Costruisci la Frase</div>' +
                    '<p class="c30-game-desc">Riordino sintagmi a turni · Base ⭐ e Sfida ⭐⭐.</p>' +
                '</button>' +
                '<button type="button" class="c30-game-card" style="--c30-accent:#7c3aed;" onclick="PARLA_C30.jumpTo(30006)">' +
                    '<div class="c30-game-title">🎯 Lampo Visivo</div>' +
                    '<p class="c30-game-desc">Trova l\'Intruso &amp; Vero/Falso rapido con timer.</p>' +
                '</button>' +
            '</div>';

        var modsHtml = '<div class="c30-modules-grid">';
        for (var m = 0; m < SYLLABUS_MODULES.length; m++) {
            var mod = SYLLABUS_MODULES[m];
            modsHtml += '<div class="c30-mod-card" style="--c30-mod:' + mod.color + ';">';
            modsHtml += '<div class="c30-mod-head">' + hEsc(mod.title) + '</div>';
            for (var l = 0; l < mod.lessons.length; l++) {
                var lez = mod.lessons[l];
                var isReady = !!(window.PARLA_EXTRA_SHEETS && window.PARLA_EXTRA_SHEETS[lez.pageId]);
                var isDone = !!(state.completedLessons && state.completedLessons[lez.n]);
                var tagTxt = isDone ? '✓ Fatta' : (isReady ? 'Apri →' : lez.block);
                if (isReady) {
                    modsHtml += '<button type="button" class="c30-lez-row is-ready" onclick="PARLA_C30.jumpTo(' + lez.pageId + ')">' +
                        '<span class="c30-lez-num">L' + lez.n + '</span>' +
                        '<span style="flex:1;">' + hEsc(lez.title) + '</span>' +
                        '<span class="c30-lez-tag" style="background:#ccfbf1;color:#0f766e;">' + tagTxt + '</span>' +
                    '</button>';
                } else {
                    modsHtml += '<div class="c30-lez-row">' +
                        '<span class="c30-lez-num">L' + lez.n + '</span>' +
                        '<span style="flex:1;">' + hEsc(lez.title) + '</span>' +
                        '<span class="c30-lez-tag">' + tagTxt + '</span>' +
                    '</div>';
                }
            }
            modsHtml += '</div>';
        }
        modsHtml += '</div>';

        var savedNote = state.lastSaved ? '💾 Sessione salvata in locale' : '💾 Auto-salvataggio attivo';
        var teamInfo = (bluCount + redCount > 0) ? (' · Classe: ' + bluCount + ' Blu / ' + redCount + ' Rossa') : '';

        return ctx.renderSheetHeader('Corso in Classe · 30 Ore (Regia LIM)', ctx.pageId) +
            '<div class="c30-shell">' +
                '<div class="c30-top-bar">' +
                    scores.blu +
                    '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;">' +
                        '<button type="button" class="c30-btn c30-btn-primary" onclick="PARLA_C30.jumpTo(30003)">⚡ Solo Giochi (5 min)</button>' +
                        '<button type="button" class="c30-btn" onclick="PARLA_C30.jumpTo(30002)">📋 Lezione 0 · Squadre</button>' +
                        '<button type="button" class="' + resetCls + '" onclick="PARLA_C30.resetScores()">' + resetLabel + '</button>' +
                    '</div>' +
                    scores.rossa +
                '</div>' +
                gamesHtml +
                modsHtml +
                '<div class="c30-legend">' +
                    '<span><strong>🏫 Scuola Secondaria di I grado · Percorso Unico CAD (Livello Misto):</strong> 15 lezioni × 90 min · Doppio binario <strong>Base ⭐ (Pre-A1)</strong> e <strong>Sfida ⭐⭐ (A1)</strong>.</span>' +
                    '<span style="font-weight:700;color:#0f766e;">' + savedNote + hEsc(teamInfo) + '</span>' +
                '</div>' +
            '</div>';
    }

    /* ----------------------------------------------------------------------
       7. SCHEDA 30002 — LEZIONE 0 · SCHEDA DOCENTE (MAPPATURA & SQUADRE)
       ---------------------------------------------------------------------- */
    function renderLezione0_30002(ctx) {
        var bluList = [], redList = [], unassigned = [];
        for (var i = 0; i < state.students.length; i++) {
            var s = state.students[i];
            if (s.team === 'blu') bluList.push(s);
            else if (s.team === 'rossa') redList.push(s);
            else unassigned.push(s);
        }

        function stuRowsHtml(arr) {
            if (!arr.length) {
                return '<div style="font-size:0.84rem;color:#475569;padding:10px 6px;text-align:center;">Nessuno studente assegnato.</div>';
            }
            var out = '';
            for (var j = 0; j < arr.length; j++) {
                var st = arr[j];
                var lvBadge = st.level === 'sfida'
                    ? '<span style="background:#fef3c7;color:#92400e;padding:1px 6px;border-radius:6px;font-size:0.74rem;font-weight:800;">⭐⭐ Sfida</span>'
                    : '<span style="background:#e0f2fe;color:#0369a1;padding:1px 6px;border-radius:6px;font-size:0.74rem;font-weight:800;">⭐ Base</span>';
                var litBadge = st.lit === 'no'
                    ? '<span style="background:#f3e8ff;color:#6b21a8;padding:1px 5px;border-radius:6px;font-size:0.72rem;font-weight:800;">L1 No</span>'
                    : '<span style="background:#f1f5f9;color:#475569;padding:1px 5px;border-radius:6px;font-size:0.72rem;font-weight:700;">L1 Sì</span>';
                out += '<div class="c30-stu-chip">' +
                    '<span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + hEsc(st.name) + '</span>' +
                    lvBadge + litBadge +
                    '<button type="button" class="c30-mini-act" title="Cambia squadra" onclick="PARLA_C30.swapStudent(\'' + jsEsc(st.id) + '\')">⇄</button>' +
                    '<button type="button" class="c30-mini-act" title="Rimuovi" onclick="PARLA_C30.removeStudent(\'' + jsEsc(st.id) + '\')">×</button>' +
                '</div>';
            }
            return out;
        }

        var clearLbl = confirmClearStuPending ? '⚠️ Conferma Svuota?' : '🗑️ Svuota';
        var clearCls = confirmClearStuPending ? 'c30-btn c30-btn-sm c30-btn-rossa' : 'c30-btn c30-btn-sm';

        return ctx.renderSheetHeader('Lezione 0 · Mappatura d\'Ingresso & Squadre Equilibrate', ctx.pageId) +
            '<div class="c30-shell">' +
                '<div class="c30-two-col">' +
                    '<div class="c30-panel">' +
                        '<h3 class="c30-panel-title"><span>👤 Aggiungi Studente (Livello Misto)</span><span style="font-size:0.78rem;color:#475569;">Tot: ' + state.students.length + '</span></h3>' +
                        '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
                            '<input id="c30-stu-name" class="c30-input" type="text" maxlength="24" placeholder="Nome o iniziali (es. Amina)" style="flex:1;min-width:160px;" onkeydown="if(event.key===\'Enter\'){event.preventDefault();PARLA_C30.addStudent();}">' +
                            '<button type="button" class="c30-btn c30-btn-primary" onclick="PARLA_C30.addStudent()">+ Aggiungi</button>' +
                        '</div>' +
                        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">' +
                            '<select id="c30-stu-level" class="c30-select" aria-label="Livello iniziale">' +
                                '<option value="base">⭐ Base (Pre-A1)</option>' +
                                '<option value="sfida">⭐⭐ Sfida (A1)</option>' +
                            '</select>' +
                            '<select id="c30-stu-lit" class="c30-select" aria-label="Alfabetizzazione nella lingua d\'origine">' +
                                '<option value="si">Alfabetizzato L1: Sì</option>' +
                                '<option value="no">Alfabetizzato L1: No</option>' +
                            '</select>' +
                        '</div>' +
                        '<div style="display:flex;flex-direction:column;gap:6px;padding-top:2px;">' +
                            '<button type="button" class="c30-btn c30-btn-primary" style="width:100%;" onclick="PARLA_C30.balanceTeams()">⚖️ Forma 2 Squadre Equilibrate</button>' +
                            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">' +
                                '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.loadDemoClass()">👥 Classe Esempio</button>' +
                                '<button type="button" class="' + clearCls + '" onclick="PARLA_C30.clearStudents()">' + clearLbl + '</button>' +
                            '</div>' +
                        '</div>' +
                        '<div style="border-top:1px solid #e2e8f0;padding-top:7px;display:grid;grid-template-columns:1fr 1fr;gap:6px;">' +
                            '<label style="font-size:0.78rem;font-weight:800;color:#1e3a8a;display:flex;flex-direction:column;gap:3px;">Nome Squadra Blu' +
                                '<input class="c30-input" style="min-height:38px;font-size:0.86rem;" type="text" maxlength="20" value="' + hEsc(state.teamBlueName) + '" onchange="PARLA_C30.renameTeam(\'blu\', this.value)">' +
                            '</label>' +
                            '<label style="font-size:0.78rem;font-weight:800;color:#7f1d1d;display:flex;flex-direction:column;gap:3px;">Nome Squadra Rossa' +
                                '<input class="c30-input" style="min-height:38px;font-size:0.86rem;" type="text" maxlength="20" value="' + hEsc(state.teamRedName) + '" onchange="PARLA_C30.renameTeam(\'rossa\', this.value)">' +
                            '</label>' +
                        '</div>' +
                        '<div style="background:#f0fdfa;border:1px solid #99f6e4;border-radius:10px;padding:7px 10px;font-size:0.8rem;color:#134e4a;line-height:1.3;">' +
                            '<strong>🔎 Osservazione rapida d\'ingresso (10 min):</strong><br>' +
                            '1) Comprende saluti e nome? &nbsp;2) Riconosce vocali/lettere? &nbsp;3) Segue brevi consegne scritte?' +
                        '</div>' +
                    '</div>' +
                    '<div class="c30-panel">' +
                        '<div class="c30-teams-split" style="flex:1;">' +
                            '<div class="c30-team-box blu">' +
                                '<div style="display:flex;align-items:center;justify-content:space-between;font-weight:900;color:#1e3a8a;font-size:0.96rem;">' +
                                    '<span>🔵 ' + hEsc(state.teamBlueName) + '</span>' +
                                    '<span style="background:#dbeafe;padding:2px 8px;border-radius:999px;font-size:0.8rem;">' + bluList.length + '</span>' +
                                '</div>' +
                                '<div class="c30-stu-list">' + stuRowsHtml(bluList) + '</div>' +
                            '</div>' +
                            '<div class="c30-team-box rossa">' +
                                '<div style="display:flex;align-items:center;justify-content:space-between;font-weight:900;color:#7f1d1d;font-size:0.96rem;">' +
                                    '<span>🔴 ' + hEsc(state.teamRedName) + '</span>' +
                                    '<span style="background:#fee2e2;padding:2px 8px;border-radius:999px;font-size:0.8rem;">' + redList.length + '</span>' +
                                '</div>' +
                                '<div class="c30-stu-list">' + stuRowsHtml(redList) + '</div>' +
                            '</div>' +
                        '</div>' +
                        (unassigned.length ? '<div style="font-size:0.8rem;color:#92400e;background:#fef3c7;border:1px solid #f59e0b;border-radius:9px;padding:5px 10px;font-weight:700;">⏳ ' + unassigned.length + ' studenti in attesa: premi «Forma 2 Squadre Equilibrate»!</div>' : '') +
                        '<div style="display:flex;justify-content:flex-end;gap:8px;">' +
                            '<button type="button" class="c30-btn c30-btn-primary" onclick="PARLA_C30.jumpTo(30003)">▶ Inizia col Gioco 1 · Bomba di Parole</button>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
                renderCompactNavFooter(30002) +
            '</div>';
    }

    /* ----------------------------------------------------------------------
       8. SCHEDA 30003 — GIOCO 1 · BOMBA DI PAROLE (DESTRA VS SINISTRA)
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
            if (!list.length) {
                return '<span style="font-size:0.8rem;color:#475569;">Parole libere aggiunte: nessuna ancora.</span>';
            }
            var out = '';
            for (var i = 0; i < list.length; i++) {
                out += '<span class="c30-word-pill ' + team + '">' +
                    hEsc(list[i]) +
                    '<button type="button" style="border:none;background:none;color:inherit;font-weight:900;cursor:pointer;padding:0 2px;font-size:0.9rem;" aria-label="Rimuovi" onclick="PARLA_C30.bombaRemove(\'' + team + '\',' + i + ')">×</button>' +
                '</span>';
            }
            return out;
        }

        return ctx.renderSheetHeader('Gioco 1 · Bomba di Parole (Destra vs Sinistra)', ctx.pageId) +
            '<div class="c30-shell">' +
                '<div class="c30-prompt-banner">' +
                    '<div style="display:flex;align-items:center;gap:10px;flex:1;min-width:240px;">' +
                        '<span style="font-size:1.8rem;line-height:1;">' + round.icon + '</span>' +
                        '<div>' +
                            '<div style="font-size:0.74rem;font-weight:800;opacity:0.92;text-transform:uppercase;">Round ' + (rIdx + 1) + '/' + BOMBA_ROUNDS.length + ' · ' + hEsc(round.hint) + '</div>' +
                            '<div class="c30-prompt-text" id="c30-bomba-topic">' + hEsc(round.topic) + '</div>' +
                        '</div>' +
                    '</div>' +
                    '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">' +
                        '<span class="c30-timer-pill ' + timerCls + '" id="c30-bomba-timer">' + bombaRun.remaining + 's</span>' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.bombaToggleTimer()">' + (bombaRun.running ? '⏸ Pausa' : '▶ Avvia') + '</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.bombaSetDuration(30)">30s</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.bombaSetDuration(45)">45s</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.bombaSetDuration(60)">60s</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.speakText(\'' + jsEsc(round.topic) + '\')">🔊</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm c30-btn-amber" onclick="PARLA_C30.bombaNextRound()">⏭ Nuovo Tema</button>' +
                    '</div>' +
                '</div>' +
                '<div class="c30-progress-wrap"><div class="c30-progress-bar" id="c30-bomba-bar" style="width:' + pct + '%;background:' + barColor + ';"></div></div>' +
                '<div class="c30-teams-split">' +
                    '<div class="c30-team-box blu">' +
                        '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">' +
                            '<strong style="font-size:1.02rem;color:#1e3a8a;">🔵 ' + hEsc(state.teamBlueName) + '</strong>' +
                            '<div style="display:flex;gap:6px;align-items:center;">' +
                                '<span style="background:#dbeafe;color:#1e3a8a;padding:3px 9px;border-radius:999px;font-size:0.82rem;font-weight:800;">Round: +' + bombaRun.roundPtsBlue + '</span>' +
                                '<span style="background:#1d4ed8;color:#ffffff;padding:3px 10px;border-radius:999px;font-size:0.86rem;font-weight:900;" id="c30-bomba-tot-blu">Tot: ' + state.scoreBlue + '</span>' +
                            '</div>' +
                        '</div>' +
                        tilesHtml(round.bluTiles || [], bombaRun.pickedBlue, 'blu') +
                        '<div style="display:flex;gap:6px;">' +
                            '<input id="c30-bomba-in-blu" class="c30-input" type="text" maxlength="28" placeholder="Altra parola libera..." style="flex:1;min-width:110px;" onkeydown="if(event.key===\'Enter\'){event.preventDefault();PARLA_C30.bombaAddWord(\'blu\');}">' +
                            '<button type="button" class="c30-btn c30-btn-blu" onclick="PARLA_C30.bombaAddWord(\'blu\')">+ Parola</button>' +
                        '</div>' +
                        '<div class="c30-words-wrap">' + pillsHtml(bombaRun.wordsBlue, 'blu') + '</div>' +
                    '</div>' +
                    '<div class="c30-team-box rossa">' +
                        '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">' +
                            '<strong style="font-size:1.02rem;color:#7f1d1d;">🔴 ' + hEsc(state.teamRedName) + '</strong>' +
                            '<div style="display:flex;gap:6px;align-items:center;">' +
                                '<span style="background:#fee2e2;color:#7f1d1d;padding:3px 9px;border-radius:999px;font-size:0.82rem;font-weight:800;">Round: +' + bombaRun.roundPtsRed + '</span>' +
                                '<span style="background:#b91c1c;color:#ffffff;padding:3px 10px;border-radius:999px;font-size:0.86rem;font-weight:900;" id="c30-bomba-tot-rossa">Tot: ' + state.scoreRed + '</span>' +
                            '</div>' +
                        '</div>' +
                        tilesHtml(round.redTiles || [], bombaRun.pickedRed, 'rossa') +
                        '<div style="display:flex;gap:6px;">' +
                            '<input id="c30-bomba-in-rossa" class="c30-input" type="text" maxlength="28" placeholder="Altra parola libera..." style="flex:1;min-width:110px;" onkeydown="if(event.key===\'Enter\'){event.preventDefault();PARLA_C30.bombaAddWord(\'rossa\');}">' +
                            '<button type="button" class="c30-btn c30-btn-rossa" onclick="PARLA_C30.bombaAddWord(\'rossa\')">+ Parola</button>' +
                        '</div>' +
                        '<div class="c30-words-wrap">' + pillsHtml(bombaRun.wordsRed, 'rossa') + '</div>' +
                    '</div>' +
                '</div>' +
                '<div class="c30-feedback info" id="c30-bomba-msg">' + hEsc(bombaRun.msg) + '</div>' +
                renderCompactNavFooter(30003) +
            '</div>';
    }

    /* ----------------------------------------------------------------------
       9. SCHEDA 30004 — GIOCO 2 · FABBRICA DI PAROLE (8 LETTERE + STELLA D'ORO)
       ---------------------------------------------------------------------- */
    function renderFabbrica30004(ctx) {
        var sIdx = state.fabbricaIdx % FABBRICA_SETS.length;
        var setObj = FABBRICA_SETS[sIdx];
        var timerCls = fabbricaRun.remaining <= 10 ? 'danger' : (fabbricaRun.remaining <= 20 ? 'warn' : '');
        var builtWord = '';
        for (var u = 0; u < fabbricaRun.usedTileIdxs.length; u++) {
            builtWord += setObj.letters[fabbricaRun.usedTileIdxs[u]] || '';
        }

        var tilesHtml = '<div class="c30-letter-grid">';
        for (var i = 0; i < setObj.letters.length; i++) {
            var isGold = (i === setObj.goldIdx);
            var isUsed = fabbricaRun.usedTileIdxs.indexOf(i) !== -1;
            var cls = 'c30-letter-tile' + (isGold ? ' golden' : '') + (isUsed ? ' used' : '');
            tilesHtml += '<button type="button" class="' + cls + '" onclick="PARLA_C30.fabbricaTapTile(' + i + ')">' +
                (isGold ? '<span class="c30-gold-tag">⭐+1</span>' : '') +
                '<span>' + setObj.letters[i] + '</span>' +
            '</button>';
        }
        tilesHtml += '</div>';

        function wordListHtml(arr, cls) {
            if (!arr.length) return '<span style="font-size:0.82rem;color:#475569;">Ancora nessuna parola.</span>';
            var out = '';
            for (var k = 0; k < arr.length; k++) {
                out += '<span class="c30-word-pill ' + cls + '">' + hEsc(arr[k].word) + ' <strong>+' + arr[k].pts + (arr[k].gold ? '⭐' : '') + '</strong></span>';
            }
            return out;
        }

        var bluActive = (state.activeTurn === 'blu');

        return ctx.renderSheetHeader('Gioco 2 · Fabbrica di Parole (Lettere in Gioco)', ctx.pageId) +
            '<div class="c30-shell">' +
                '<div class="c30-top-bar">' +
                    '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
                        '<button type="button" class="c30-btn c30-btn-blu' + (bluActive ? ' c30-btn-active' : '') + '" onclick="PARLA_C30.setTurn(\'blu\')">🔵 ' + hEsc(state.teamBlueName) + ': <span id="c30-fab-blu">' + state.scoreBlue + '</span></button>' +
                        '<button type="button" class="c30-btn c30-btn-rossa' + (!bluActive ? ' c30-btn-active' : '') + '" onclick="PARLA_C30.setTurn(\'rossa\')">🔴 ' + hEsc(state.teamRedName) + ': <span id="c30-fab-rossa">' + state.scoreRed + '</span></button>' +
                    '</div>' +
                    '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
                        '<span style="font-size:0.82rem;font-weight:800;color:#475569;">Set ' + (sIdx + 1) + '/' + FABBRICA_SETS.length + '</span>' +
                        '<span class="c30-timer-pill ' + timerCls + '" id="c30-fab-timer" style="font-size:1.1rem;min-width:60px;">' + fabbricaRun.remaining + 's</span>' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.fabbricaToggleTimer()">' + (fabbricaRun.running ? '⏸ Pausa' : '▶ Avvia') + '</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.fabbricaHint()">💡 Esempio</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm c30-btn-amber" onclick="PARLA_C30.fabbricaNextSet()">⏭ Nuove Lettere</button>' +
                    '</div>' +
                '</div>' +
                '<div class="c30-two-col">' +
                    '<div class="c30-panel" style="align-items:center;">' +
                        tilesHtml +
                        '<div style="display:flex;gap:6px;width:100%;max-width:440px;margin-top:4px;">' +
                            '<input id="c30-fab-input" class="c30-input" type="text" maxlength="12" value="' + hEsc(builtWord) + '" placeholder="Componi o scrivi..." style="flex:1;text-transform:uppercase;font-weight:900;font-size:1.1rem;letter-spacing:1.5px;" onkeydown="if(event.key===\'Enter\'){event.preventDefault();PARLA_C30.fabbricaSubmit();}">' +
                            '<button type="button" class="c30-btn" onclick="PARLA_C30.fabbricaBackspace()" aria-label="Cancella ultima lettera">⌫</button>' +
                            '<button type="button" class="c30-btn c30-btn-primary" onclick="PARLA_C30.fabbricaSubmit()">✓ Invia</button>' +
                        '</div>' +
                        '<div class="c30-feedback ' + fabbricaRun.feedback.type + '" id="c30-fab-fb" style="width:100%;">' + hEsc(fabbricaRun.feedback.text) + '</div>' +
                    '</div>' +
                    '<div class="c30-panel">' +
                        '<div style="font-size:0.8rem;font-weight:800;color:#475569;background:#f8fafc;border:1px solid #e2e8f0;border-radius:9px;padding:5px 10px;">' +
                            '⭐ 2–4 lettere = <strong>+1 pt</strong> &nbsp;·&nbsp; ⭐⭐ 5+ lettere = <strong>+2 pt</strong> &nbsp;·&nbsp; Lettera d\'Oro (' + setObj.letters[setObj.goldIdx] + ') = <strong>+1 bonus</strong>' +
                        '</div>' +
                        '<div class="c30-team-box blu" style="padding:8px 10px;flex:1;">' +
                            '<div style="font-size:0.86rem;font-weight:900;color:#1e3a8a;">🔵 Parole ' + hEsc(state.teamBlueName) + ' (' + fabbricaRun.wordsBlue.length + ')</div>' +
                            '<div style="display:flex;flex-wrap:wrap;gap:5px;max-height:85px;overflow-y:auto;">' + wordListHtml(fabbricaRun.wordsBlue, 'blu') + '</div>' +
                        '</div>' +
                        '<div class="c30-team-box rossa" style="padding:8px 10px;flex:1;">' +
                            '<div style="font-size:0.86rem;font-weight:900;color:#7f1d1d;">🔴 Parole ' + hEsc(state.teamRedName) + ' (' + fabbricaRun.wordsRed.length + ')</div>' +
                            '<div style="display:flex;flex-wrap:wrap;gap:5px;max-height:85px;overflow-y:auto;">' + wordListHtml(fabbricaRun.wordsRed, 'rossa') + '</div>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
                renderCompactNavFooter(30004) +
            '</div>';
    }

    /* ----------------------------------------------------------------------
       10. SCHEDA 30005 — GIOCO 3 · COSTRUISCI LA FRASE (RIORDINO SINTAGMI)
       ---------------------------------------------------------------------- */
    function getFilteredFraseIndices() {
        var out = [];
        for (var i = 0; i < FRASE_ITEMS.length; i++) {
            if (state.fraseLevelFilter === 'all' || FRASE_ITEMS[i].level === state.fraseLevelFilter) {
                out.push(i);
            }
        }
        return out.length ? out : [0];
    }

    function renderFrase30005(ctx) {
        var validIdxs = getFilteredFraseIndices();
        var itemIdx = validIdxs[state.fraseIdx % validIdxs.length];
        var item = FRASE_ITEMS[itemIdx];
        var isSfida = (item.level === 'sfida');
        var pts = isSfida ? 3 : 2;
        var bluActive = (state.activeTurn === 'blu');
        var turnName = bluActive ? state.teamBlueName : state.teamRedName;

        var trackHtml = '';
        if (!fraseRun.placedIndices.length) {
            trackHtml = '<span style="font-size:0.96rem;color:#475569;font-weight:700;">Tocca i tasselli colorati qui sotto per comporre la frase nell\'ordine giusto...</span>';
        } else {
            for (var p = 0; p < fraseRun.placedIndices.length; p++) {
                var cIdx = fraseRun.placedIndices[p];
                var ch = item.chunks[cIdx];
                trackHtml += '<button type="button" class="c30-synth-tile role-' + ch.r + '" onclick="PARLA_C30.fraseRemoveAt(' + p + ')" title="Tocca per rimuovere">' + hEsc(ch.t) + '</button>';
            }
        }

        var poolHtml = '';
        for (var k = 0; k < item.order.length; k++) {
            var origIdx = item.order[k];
            var chunk = item.chunks[origIdx];
            var placed = fraseRun.placedIndices.indexOf(origIdx) !== -1;
            poolHtml += '<button type="button" class="c30-synth-tile role-' + chunk.r + (placed ? ' is-placed' : '') + '" onclick="PARLA_C30.frasePick(' + origIdx + ')">' + hEsc(chunk.t) + '</button>';
        }

        return ctx.renderSheetHeader('Gioco 3 · Costruisci la Frase (Riordino Sintagmi)', ctx.pageId) +
            '<div class="c30-shell">' +
                '<div class="c30-top-bar">' +
                    '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
                        '<button type="button" class="c30-btn c30-btn-blu' + (bluActive ? ' c30-btn-active' : '') + '" onclick="PARLA_C30.setTurn(\'blu\')">🔵 ' + hEsc(state.teamBlueName) + ': <span id="c30-fr-blu">' + state.scoreBlue + '</span></button>' +
                        '<button type="button" class="c30-btn c30-btn-rossa' + (!bluActive ? ' c30-btn-active' : '') + '" onclick="PARLA_C30.setTurn(\'rossa\')">🔴 ' + hEsc(state.teamRedName) + ': <span id="c30-fr-rossa">' + state.scoreRed + '</span></button>' +
                    '</div>' +
                    '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
                        '<button type="button" class="c30-btn c30-btn-sm' + (state.fraseLevelFilter === 'all' ? ' c30-btn-primary' : '') + '" onclick="PARLA_C30.fraseSetFilter(\'all\')">Misto</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm' + (state.fraseLevelFilter === 'base' ? ' c30-btn-primary' : '') + '" onclick="PARLA_C30.fraseSetFilter(\'base\')">⭐ Base</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm' + (state.fraseLevelFilter === 'sfida' ? ' c30-btn-primary' : '') + '" onclick="PARLA_C30.fraseSetFilter(\'sfida\')">⭐⭐ Sfida</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm c30-btn-amber" onclick="PARLA_C30.fraseNext(false)">⏭ Salta</button>' +
                    '</div>' +
                '</div>' +
                '<div class="c30-panel" style="gap:12px;padding:14px 16px;">' +
                    '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">' +
                        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
                            '<span style="background:#0f766e;color:#ffffff;padding:4px 12px;border-radius:999px;font-weight:800;font-size:0.88rem;">' + hEsc(item.theme) + '</span>' +
                            '<span style="background:' + (isSfida ? '#fef3c7;color:#92400e' : '#e0f2fe;color:#0369a1') + ';padding:4px 12px;border-radius:999px;font-weight:800;font-size:0.86rem;">' + (isSfida ? '⭐⭐ Sfida · +3 pt' : '⭐ Base · +2 pt') + '</span>' +
                            '<span style="font-size:0.84rem;font-weight:800;color:#475569;" id="c30-frase-counter">Frase ' + ((state.fraseIdx % validIdxs.length) + 1) + '/' + validIdxs.length + '</span>' +
                        '</div>' +
                        '<span style="font-size:0.9rem;font-weight:900;color:' + (bluActive ? '#1d4ed8' : '#b91c1c') + ';">Turno attivo: ' + hEsc(turnName) + ' (+' + pts + ' pt)</span>' +
                    '</div>' +
                    '<div class="c30-synth-track" id="c30-frase-track">' + trackHtml + '</div>' +
                    '<div class="c30-synth-pool" id="c30-frase-pool">' + poolHtml + '</div>' +
                    '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;">' +
                        '<button type="button" class="c30-btn" onclick="PARLA_C30.fraseClear()">↺ Svuota</button>' +
                        '<button type="button" class="c30-btn c30-btn-primary" onclick="PARLA_C30.fraseCheck()"' + (fraseRun.solved ? ' disabled' : '') + '>✓ Verifica Frase</button>' +
                        '<button type="button" class="c30-btn" onclick="PARLA_C30.fraseSpeak()">🔊 Ascolta Frase</button>' +
                        (fraseRun.solved ? '<button type="button" class="c30-btn c30-btn-amber" onclick="PARLA_C30.fraseNext(true)">▶ Prossimo Turno →</button>' : '') +
                    '</div>' +
                    '<div class="c30-feedback ' + fraseRun.feedback.type + '" id="c30-frase-fb">' + hEsc(fraseRun.feedback.text) + '</div>' +
                    '<div style="display:flex;justify-content:center;gap:14px;font-size:0.78rem;font-weight:700;color:#475569;flex-wrap:wrap;">' +
                        '<span style="color:#1e3a8a;">■ Chi fa l\'azione</span>' +
                        '<span style="color:#065f46;">■ Azione (verbo)</span>' +
                        '<span style="color:#78350f;">■ Cosa / Dove / Quando</span>' +
                    '</div>' +
                '</div>' +
                renderCompactNavFooter(30005) +
            '</div>';
    }

    /* ----------------------------------------------------------------------
       11. SCHEDA 30006 — GIOCO 4 · LAMPO VISIVO (INTRUSO & VERO/FALSO)
       ---------------------------------------------------------------------- */
    function renderLampo30006(ctx) {
        var idx = state.lampoIdx % LAMPO_ITEMS.length;
        var item = LAMPO_ITEMS[idx];
        var bluActive = (state.activeTurn === 'blu');
        var turnName = bluActive ? state.teamBlueName : state.teamRedName;
        var timerCls = lampoRun.remaining <= 5 ? 'danger' : (lampoRun.remaining <= 10 ? 'warn' : '');

        var stageHtml = '';
        if (item.type === 'intruso') {
            stageHtml += '<div style="text-align:center;font-size:1.18rem;font-weight:900;color:#0f172a;margin:2px 0 4px 0;" id="c30-lampo-prompt">🔍 ' + hEsc(item.prompt) + '</div>';
            stageHtml += '<div class="c30-lampo-grid">';
            for (var c = 0; c < item.cards.length; c++) {
                var card = item.cards[c];
                var cls = 'c30-lampo-card';
                if (lampoRun.answered) {
                    if (card.ok) cls += ' is-ok';
                    else if (lampoRun.pickedIdx === c) cls += ' is-ko';
                }
                stageHtml += '<button type="button" class="' + cls + '" onclick="PARLA_C30.lampoPickIntruso(' + c + ')">' +
                    '<span style="font-size:2.4rem;line-height:1;">' + card.icon + '</span>' +
                    '<span>' + hEsc(card.label) + '</span>' +
                '</button>';
            }
            stageHtml += '</div>';
        } else {
            var vCls = 'c30-btn' + (lampoRun.answered && item.isTrue ? ' c30-btn-primary' : (lampoRun.answered && lampoRun.pickedVf === true && !item.isTrue ? ' c30-btn-rossa' : ''));
            var fCls = 'c30-btn' + (lampoRun.answered && !item.isTrue ? ' c30-btn-primary' : (lampoRun.answered && lampoRun.pickedVf === false && item.isTrue ? ' c30-btn-rossa' : ''));
            stageHtml += '<div class="c30-vf-card">' +
                '<div style="font-size:2.5rem;letter-spacing:8px;line-height:1.1;">' + item.icons + '</div>' +
                '<div style="font-size:1.22rem;font-weight:800;color:#0f172a;line-height:1.35;" id="c30-lampo-prompt">«' + hEsc(item.statement) + '»</div>' +
                '<div class="c30-vf-btns">' +
                    '<button type="button" class="' + vCls + '" style="min-height:54px;font-size:1.1rem;border-color:#15803d;color:' + (vCls.indexOf('primary') !== -1 || vCls.indexOf('rossa') !== -1 ? '#ffffff' : '#14532d') + ';" onclick="PARLA_C30.lampoPickVf(true)">✓ VERO</button>' +
                    '<button type="button" class="' + fCls + '" style="min-height:54px;font-size:1.1rem;border-color:#b91c1c;color:' + (fCls.indexOf('primary') !== -1 || fCls.indexOf('rossa') !== -1 ? '#ffffff' : '#7f1d1d') + ';" onclick="PARLA_C30.lampoPickVf(false)">✗ FALSO</button>' +
                '</div>' +
            '</div>';
        }

        return ctx.renderSheetHeader('Gioco 4 · Lampo Visivo (Intruso & Vero/Falso)', ctx.pageId) +
            '<div class="c30-shell">' +
                '<div class="c30-top-bar">' +
                    '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
                        '<button type="button" class="c30-btn c30-btn-blu' + (bluActive ? ' c30-btn-active' : '') + '" onclick="PARLA_C30.setTurn(\'blu\')">🔵 ' + hEsc(state.teamBlueName) + ': <span id="c30-la-blu">' + state.scoreBlue + '</span></button>' +
                        '<button type="button" class="c30-btn c30-btn-rossa' + (!bluActive ? ' c30-btn-active' : '') + '" onclick="PARLA_C30.setTurn(\'rossa\')">🔴 ' + hEsc(state.teamRedName) + ': <span id="c30-la-rossa">' + state.scoreRed + '</span></button>' +
                    '</div>' +
                    '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
                        '<span style="font-size:0.84rem;font-weight:800;color:#475569;">Sfida ' + (idx + 1) + '/' + LAMPO_ITEMS.length + ' · Turno: <strong style="color:' + (bluActive ? '#1d4ed8' : '#b91c1c') + ';">' + hEsc(turnName) + '</strong></span>' +
                        '<span class="c30-timer-pill ' + timerCls + '" id="c30-lampo-timer" style="font-size:1.1rem;min-width:58px;">' + lampoRun.remaining + 's</span>' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.lampoToggleTimer()">' + (lampoRun.running ? '⏸' : '▶ Timer') + '</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm c30-btn-amber" onclick="PARLA_C30.lampoNext(true)">▶ Prossima</button>' +
                    '</div>' +
                '</div>' +
                '<div class="c30-panel" style="gap:10px;padding:12px 16px;">' +
                    stageHtml +
                    '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;">' +
                        '<div class="c30-feedback ' + lampoRun.feedback.type + '" id="c30-lampo-fb" style="flex:1;min-width:260px;">' + hEsc(lampoRun.feedback.text) + '</div>' +
                        (lampoRun.answered ? '<button type="button" class="c30-btn c30-btn-primary" onclick="PARLA_C30.lampoNext(true)">▶ Prossimo Turno →</button>' : '') +
                    '</div>' +
                '</div>' +
                renderCompactNavFooter(30006) +
            '</div>';
    }

    /* ----------------------------------------------------------------------
       12. AZIONI INTERATTIVE ESPOSTE SU window.PARLA_C30
       ---------------------------------------------------------------------- */
    var API = {
        jumpTo: jumpTo,
        speakText: speakSafe,
        getState: function () { return state; },

        addScore: function (team, delta) {
            delta = parseInt(delta, 10) || 0;
            if (team === 'blu') state.scoreBlue = Math.max(0, state.scoreBlue + delta);
            else state.scoreRed = Math.max(0, state.scoreRed + delta);
            confirmResetPending = false;
            saveState();
            rerenderCurrentPage();
        },

        resetScores: function () {
            if (!confirmResetPending) {
                confirmResetPending = true;
                rerenderCurrentPage();
                return;
            }
            confirmResetPending = false;
            state.scoreBlue = 0;
            state.scoreRed = 0;
            bombaRun.roundPtsBlue = 0;
            bombaRun.roundPtsRed = 0;
            bombaRun.wordsBlue = [];
            bombaRun.wordsRed = [];
            bombaRun.pickedBlue = {};
            bombaRun.pickedRed = {};
            fabbricaRun.wordsBlue = [];
            fabbricaRun.wordsRed = [];
            fabbricaRun.usedWords = {};
            saveState();
            rerenderCurrentPage();
        },

        setTurn: function (team) {
            state.activeTurn = (team === 'rossa') ? 'rossa' : 'blu';
            saveState();
            rerenderCurrentPage();
        },

        /* --- LEZIONE 0: SQUADRE EQUILIBRATE --- */
        addStudent: function () {
            var nameEl = document.getElementById('c30-stu-name');
            var lvEl = document.getElementById('c30-stu-level');
            var litEl = document.getElementById('c30-stu-lit');
            var name = nameEl ? nameEl.value.trim() : '';
            if (!name) return;
            state.students.push({
                id: 's_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
                name: name.slice(0, 24),
                level: (lvEl && lvEl.value === 'sfida') ? 'sfida' : 'base',
                lit: (litEl && litEl.value === 'no') ? 'no' : 'si',
                team: ''
            });
            confirmClearStuPending = false;
            saveState();
            rerenderCurrentPage();
        },

        loadDemoClass: function () {
            state.students = [
                { id: 'd1', name: 'Amina', level: 'sfida', lit: 'si', team: '' },
                { id: 'd2', name: 'Youssef', level: 'base', lit: 'si', team: '' },
                { id: 'd3', name: 'Sofia', level: 'sfida', lit: 'si', team: '' },
                { id: 'd4', name: 'Karim', level: 'base', lit: 'no', team: '' },
                { id: 'd5', name: 'Lin', level: 'sfida', lit: 'si', team: '' },
                { id: 'd6', name: 'Mateo', level: 'base', lit: 'no', team: '' }
            ];
            confirmClearStuPending = false;
            API.balanceTeams();
        },

        balanceTeams: function () {
            var arr = state.students.slice();
            arr.sort(function (a, b) {
                var wa = (a.level === 'sfida' ? 2 : 0) + (a.lit === 'si' ? 1 : 0);
                var wb = (b.level === 'sfida' ? 2 : 0) + (b.lit === 'si' ? 1 : 0);
                return wb - wa;
            });
            for (var i = 0; i < arr.length; i++) {
                var pair = Math.floor(i / 2);
                var pos = i % 2;
                var team = (pair % 2 === 0) ? (pos === 0 ? 'blu' : 'rossa') : (pos === 0 ? 'rossa' : 'blu');
                arr[i].team = team;
            }
            state.students = arr;
            saveState();
            rerenderCurrentPage();
        },

        swapStudent: function (id) {
            for (var i = 0; i < state.students.length; i++) {
                if (state.students[i].id === id) {
                    state.students[i].team = (state.students[i].team === 'blu') ? 'rossa' : 'blu';
                    break;
                }
            }
            saveState();
            rerenderCurrentPage();
        },

        removeStudent: function (id) {
            state.students = state.students.filter(function (s) { return s.id !== id; });
            saveState();
            rerenderCurrentPage();
        },

        clearStudents: function () {
            if (!confirmClearStuPending) {
                confirmClearStuPending = true;
                rerenderCurrentPage();
                return;
            }
            confirmClearStuPending = false;
            state.students = [];
            saveState();
            rerenderCurrentPage();
        },

        renameTeam: function (team, val) {
            var clean = String(val || '').trim().slice(0, 20);
            if (!clean) return;
            if (team === 'blu') state.teamBlueName = clean;
            else state.teamRedName = clean;
            saveState();
            rerenderCurrentPage();
        },

        /* --- GIOCO 1: BOMBA DI PAROLE --- */
        bombaSetDuration: function (sec) {
            stopTimer('bomba');
            bombaRun.duration = sec;
            bombaRun.remaining = sec;
            bombaRun.running = false;
            bombaRun.msg = 'Timer impostato su ' + sec + ' secondi. Premi Avvia!';
            rerenderCurrentPage();
        },

        bombaToggleTimer: function () {
            if (bombaRun.running) {
                stopTimer('bomba');
                bombaRun.running = false;
                bombaRun.msg = 'Timer in pausa.';
                rerenderCurrentPage();
                return;
            }
            if (bombaRun.remaining <= 0) bombaRun.remaining = bombaRun.duration;
            bombaRun.running = true;
            bombaRun.msg = '💣 Bomba attiva! Inserite più parole possibili!';
            rerenderCurrentPage();
            stopTimer('bomba');
            timers.bomba = setInterval(function () {
                var el = document.getElementById('c30-bomba-timer');
                if (!el) {
                    stopTimer('bomba');
                    bombaRun.running = false;
                    return;
                }
                bombaRun.remaining = Math.max(0, bombaRun.remaining - 1);
                el.textContent = bombaRun.remaining + 's';
                el.className = 'c30-timer-pill' + (bombaRun.remaining <= 5 ? ' danger' : (bombaRun.remaining <= 15 ? ' warn' : ''));
                var bar = document.getElementById('c30-bomba-bar');
                if (bar) {
                    bar.style.width = Math.round((bombaRun.remaining / bombaRun.duration) * 100) + '%';
                    bar.style.background = bombaRun.remaining <= 5 ? '#dc2626' : (bombaRun.remaining <= 15 ? '#d97706' : '#0f766e');
                }
                if (bombaRun.remaining <= 0) {
                    stopTimer('bomba');
                    bombaRun.running = false;
                    var winTxt = bombaRun.roundPtsBlue > bombaRun.roundPtsRed
                        ? ('Vince il round ' + state.teamBlueName + '!')
                        : (bombaRun.roundPtsRed > bombaRun.roundPtsBlue ? ('Vince il round ' + state.teamRedName + '!') : 'Pareggio in questo round!');
                    bombaRun.msg = '💥 TEMPO SCADUTO! ' + winTxt + ' Premi «Nuovo Tema» per il round successivo.';
                    speakSafe('Tempo scaduto!');
                    rerenderCurrentPage();
                }
            }, 1000);
        },

        bombaAddWord: function (team) {
            var inputId = (team === 'blu') ? 'c30-bomba-in-blu' : 'c30-bomba-in-rossa';
            var inp = document.getElementById(inputId);
            var raw = inp ? inp.value.trim() : '';
            if (!raw) return;
            var norm = raw.toLowerCase();
            var allUsed = bombaRun.wordsBlue.concat(bombaRun.wordsRed).map(function (w) { return w.toLowerCase(); });
            if (allUsed.indexOf(norm) !== -1) {
                bombaRun.msg = '⚠️ «' + raw + '» è già stata usata in questo round! Provane un\'altra.';
                rerenderCurrentPage();
                return;
            }
            if (team === 'blu') {
                bombaRun.wordsBlue.push(raw);
                bombaRun.roundPtsBlue += 1;
                state.scoreBlue += 1;
                bombaRun.msg = '🔵 +1 pt a ' + state.teamBlueName + ' per «' + raw + '»!';
            } else {
                bombaRun.wordsRed.push(raw);
                bombaRun.roundPtsRed += 1;
                state.scoreRed += 1;
                bombaRun.msg = '🔴 +1 pt a ' + state.teamRedName + ' per «' + raw + '»!';
            }
            saveState();
            rerenderCurrentPage();
            var nextInp = document.getElementById(inputId);
            if (nextInp) nextInp.focus();
        },

        bombaTapTile: function (team, tileIdx) {
            var round = BOMBA_ROUNDS[state.bombaIdx % BOMBA_ROUNDS.length];
            var tiles = (team === 'blu') ? (round.bluTiles || []) : (round.redTiles || []);
            var picked = (team === 'blu') ? bombaRun.pickedBlue : bombaRun.pickedRed;
            var tile = tiles[tileIdx];
            if (!tile || picked[tileIdx]) return;
            if (tile.ok) {
                picked[tileIdx] = 'ok';
                if (team === 'blu') {
                    bombaRun.roundPtsBlue += 1;
                    state.scoreBlue += 1;
                    bombaRun.msg = '🔵 +1 pt a ' + state.teamBlueName + ' per «' + tile.w + '»!';
                } else {
                    bombaRun.roundPtsRed += 1;
                    state.scoreRed += 1;
                    bombaRun.msg = '🔴 +1 pt a ' + state.teamRedName + ' per «' + tile.w + '»!';
                }
                speakSafe(tile.w);
                saveState();
            } else {
                picked[tileIdx] = 'ko';
                bombaRun.msg = '❌ «' + tile.w + '» è fuori tema! Prova un\'altra tessera o scrivi una parola libera.';
                speakSafe('Fuori tema!');
            }
            rerenderCurrentPage();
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
            bombaRun.remaining = bombaRun.duration;
            bombaRun.running = false;
            bombaRun.wordsBlue = [];
            bombaRun.wordsRed = [];
            bombaRun.pickedBlue = {};
            bombaRun.pickedRed = {};
            bombaRun.roundPtsBlue = 0;
            bombaRun.roundPtsRed = 0;
            bombaRun.msg = 'Nuovo tema pronto! Tocca le parole giuste alla LIM o scrivi altre parole libere.';
            saveState();
            rerenderCurrentPage();
        },

        /* --- GIOCO 2: FABBRICA DI PAROLE --- */
        fabbricaTapTile: function (tileIdx) {
            var pos = fabbricaRun.usedTileIdxs.indexOf(tileIdx);
            if (pos !== -1) {
                fabbricaRun.usedTileIdxs.splice(pos, 1);
            } else {
                fabbricaRun.usedTileIdxs.push(tileIdx);
            }
            rerenderCurrentPage();
        },

        fabbricaBackspace: function () {
            if (fabbricaRun.usedTileIdxs.length) {
                fabbricaRun.usedTileIdxs.pop();
                rerenderCurrentPage();
            } else {
                var inp = document.getElementById('c30-fab-input');
                if (inp && inp.value.length) inp.value = inp.value.slice(0, -1);
            }
        },

        fabbricaHint: function () {
            var setObj = FABBRICA_SETS[state.fabbricaIdx % FABBRICA_SETS.length];
            fabbricaRun.feedback = { type: 'info', text: '💡 Idee di esempio (senza punti): ' + setObj.sample };
            rerenderCurrentPage();
        },

        fabbricaSubmit: function () {
            var inp = document.getElementById('c30-fab-input');
            var raw = (inp ? inp.value : '').trim().toUpperCase().replace(/[^A-ZÀÈÉÌÒÙ]/g, '');
            var clean = raw.replace(/[À]/g, 'A').replace(/[ÈÉ]/g, 'E').replace(/[Ì]/g, 'I').replace(/[Ò]/g, 'O').replace(/[Ù]/g, 'U');
            if (clean.length < 2) {
                fabbricaRun.feedback = { type: 'ko', text: 'Scrivi almeno 2 lettere usando il set disponibile!' };
                rerenderCurrentPage();
                return;
            }
            var setObj = FABBRICA_SETS[state.fabbricaIdx % FABBRICA_SETS.length];
            var avail = setObj.letters.slice();
            var usedGold = false;
            var goldLetter = setObj.letters[setObj.goldIdx];
            for (var i = 0; i < clean.length; i++) {
                var ch = clean[i];
                var found = avail.indexOf(ch);
                if (found === -1) {
                    fabbricaRun.feedback = { type: 'ko', text: 'La lettera «' + ch + '» non è disponibile nel set (o è già esaurita)!' };
                    rerenderCurrentPage();
                    return;
                }
                avail.splice(found, 1);
                if (ch === goldLetter) usedGold = true;
            }
            if (fabbricaRun.usedWords[clean]) {
                fabbricaRun.feedback = { type: 'ko', text: '«' + clean + '» è già stata registrata in questo round!' };
                rerenderCurrentPage();
                return;
            }
            var basePts = clean.length >= 5 ? 2 : 1;
            var totalPts = basePts + (usedGold ? 1 : 0);
            fabbricaRun.usedWords[clean] = true;
            var entry = { word: clean, pts: totalPts, gold: usedGold };
            if (state.activeTurn === 'blu') {
                fabbricaRun.wordsBlue.push(entry);
                state.scoreBlue += totalPts;
                fabbricaRun.feedback = { type: 'ok', text: '🔵 Bravissimi! «' + clean + '» vale +' + totalPts + ' pt per ' + state.teamBlueName + (usedGold ? ' (con Stella d\'Oro ⭐)!' : '!') };
            } else {
                fabbricaRun.wordsRed.push(entry);
                state.scoreRed += totalPts;
                fabbricaRun.feedback = { type: 'ok', text: '🔴 Bravissimi! «' + clean + '» vale +' + totalPts + ' pt per ' + state.teamRedName + (usedGold ? ' (con Stella d\'Oro ⭐)!' : '!') };
            }
            fabbricaRun.usedTileIdxs = [];
            speakSafe(clean.toLowerCase());
            saveState();
            rerenderCurrentPage();
        },

        fabbricaToggleTimer: function () {
            if (fabbricaRun.running) {
                stopTimer('fabbrica');
                fabbricaRun.running = false;
                rerenderCurrentPage();
                return;
            }
            if (fabbricaRun.remaining <= 0) fabbricaRun.remaining = fabbricaRun.duration;
            fabbricaRun.running = true;
            rerenderCurrentPage();
            stopTimer('fabbrica');
            timers.fabbrica = setInterval(function () {
                var el = document.getElementById('c30-fab-timer');
                if (!el) {
                    stopTimer('fabbrica');
                    fabbricaRun.running = false;
                    return;
                }
                fabbricaRun.remaining = Math.max(0, fabbricaRun.remaining - 1);
                el.textContent = fabbricaRun.remaining + 's';
                el.className = 'c30-timer-pill' + (fabbricaRun.remaining <= 10 ? ' danger' : (fabbricaRun.remaining <= 20 ? ' warn' : ''));
                if (fabbricaRun.remaining <= 0) {
                    stopTimer('fabbrica');
                    fabbricaRun.running = false;
                    fabbricaRun.feedback = { type: 'info', text: '⏱️ Tempo scaduto! Cambia turno o premi «Nuove Lettere».' };
                    speakSafe('Tempo scaduto!');
                    rerenderCurrentPage();
                }
            }, 1000);
        },

        fabbricaNextSet: function () {
            stopTimer('fabbrica');
            state.fabbricaIdx = (state.fabbricaIdx + 1) % FABBRICA_SETS.length;
            state.activeTurn = (state.activeTurn === 'blu') ? 'rossa' : 'blu';
            fabbricaRun.remaining = fabbricaRun.duration;
            fabbricaRun.running = false;
            fabbricaRun.usedTileIdxs = [];
            fabbricaRun.wordsBlue = [];
            fabbricaRun.wordsRed = [];
            fabbricaRun.usedWords = {};
            fabbricaRun.feedback = { type: 'info', text: 'Nuovo set di 8 lettere! Tocca le lettere o digita per creare parole.' };
            saveState();
            rerenderCurrentPage();
        },

        /* --- GIOCO 3: COSTRUISCI LA FRASE --- */
        fraseSetFilter: function (lv) {
            state.fraseLevelFilter = (lv === 'base' || lv === 'sfida') ? lv : 'all';
            state.fraseIdx = 0;
            fraseRun.placedIndices = [];
            fraseRun.solved = false;
            fraseRun.feedback = { type: 'info', text: 'Filtro aggiornato! Riordina i sintagmi per costruire la frase.' };
            saveState();
            rerenderCurrentPage();
        },

        frasePick: function (origIdx) {
            if (fraseRun.solved) return;
            if (fraseRun.placedIndices.indexOf(origIdx) === -1) {
                fraseRun.placedIndices.push(origIdx);
                rerenderCurrentPage();
            }
        },

        fraseRemoveAt: function (pos) {
            if (fraseRun.solved) return;
            fraseRun.placedIndices.splice(pos, 1);
            rerenderCurrentPage();
        },

        fraseClear: function () {
            if (fraseRun.solved) return;
            fraseRun.placedIndices = [];
            fraseRun.feedback = { type: 'info', text: 'Traccia svuotata. Riprova a comporre la frase!' };
            rerenderCurrentPage();
        },

        fraseSpeak: function () {
            var validIdxs = getFilteredFraseIndices();
            var item = FRASE_ITEMS[validIdxs[state.fraseIdx % validIdxs.length]];
            var full = item.chunks.map(function (c) { return c.t; }).join(' ');
            speakSafe(full);
        },

        fraseCheck: function () {
            var validIdxs = getFilteredFraseIndices();
            var item = FRASE_ITEMS[validIdxs[state.fraseIdx % validIdxs.length]];
            if (fraseRun.placedIndices.length < item.chunks.length) {
                fraseRun.feedback = { type: 'ko', text: 'Usa tutti i sintagmi prima di verificare la frase!' };
                rerenderCurrentPage();
                return;
            }
            var ok = true;
            for (var i = 0; i < item.chunks.length; i++) {
                if (fraseRun.placedIndices[i] !== i) {
                    ok = false;
                    break;
                }
            }
            if (ok) {
                var pts = (item.level === 'sfida') ? 3 : 2;
                var teamName = (state.activeTurn === 'blu') ? state.teamBlueName : state.teamRedName;
                if (state.activeTurn === 'blu') state.scoreBlue += pts;
                else state.scoreRed += pts;
                fraseRun.solved = true;
                var fullSentence = item.chunks.map(function (c) { return c.t; }).join(' ');
                fraseRun.feedback = { type: 'ok', text: '🎉 Esatto! +' + pts + ' pt a ' + teamName + '! «' + fullSentence + '»' };
                speakSafe(fullSentence);
                saveState();
            } else {
                fraseRun.feedback = { type: 'ko', text: 'Quasi! Controlla bene chi fa l\'azione e l\'ordine delle parole, poi riprova.' };
                speakSafe('Riprova!');
            }
            rerenderCurrentPage();
        },

        fraseNext: function (switchTeam) {
            var validIdxs = getFilteredFraseIndices();
            state.fraseIdx = (state.fraseIdx + 1) % validIdxs.length;
            if (switchTeam) {
                state.activeTurn = (state.activeTurn === 'blu') ? 'rossa' : 'blu';
            }
            fraseRun.placedIndices = [];
            fraseRun.solved = false;
            fraseRun.feedback = { type: 'info', text: 'Nuova frase pronta! Tocca i sintagmi nell\'ordine giusto.' };
            saveState();
            rerenderCurrentPage();
        },

        /* --- GIOCO 4: LAMPO VISIVO --- */
        lampoToggleTimer: function () {
            if (lampoRun.running) {
                stopTimer('lampo');
                lampoRun.running = false;
                rerenderCurrentPage();
                return;
            }
            if (lampoRun.remaining <= 0) lampoRun.remaining = lampoRun.duration;
            lampoRun.running = true;
            rerenderCurrentPage();
            stopTimer('lampo');
            timers.lampo = setInterval(function () {
                var el = document.getElementById('c30-lampo-timer');
                if (!el) {
                    stopTimer('lampo');
                    lampoRun.running = false;
                    return;
                }
                lampoRun.remaining = Math.max(0, lampoRun.remaining - 1);
                el.textContent = lampoRun.remaining + 's';
                el.className = 'c30-timer-pill' + (lampoRun.remaining <= 5 ? ' danger' : (lampoRun.remaining <= 10 ? ' warn' : ''));
                if (lampoRun.remaining <= 0) {
                    stopTimer('lampo');
                    lampoRun.running = false;
                    lampoRun.feedback = { type: 'ko', text: '⏱️ Tempo scaduto! Passa la mano all\'altra squadra o vai alla sfida successiva.' };
                    speakSafe('Tempo scaduto!');
                    rerenderCurrentPage();
                }
            }, 1000);
        },

        lampoPickIntruso: function (cardIdx) {
            if (lampoRun.answered) return;
            var item = LAMPO_ITEMS[state.lampoIdx % LAMPO_ITEMS.length];
            var card = item.cards[cardIdx];
            if (!card) return;
            stopTimer('lampo');
            lampoRun.running = false;
            lampoRun.answered = true;
            lampoRun.pickedIdx = cardIdx;
            var teamName = (state.activeTurn === 'blu') ? state.teamBlueName : state.teamRedName;
            if (card.ok) {
                if (state.activeTurn === 'blu') state.scoreBlue += 2;
                else state.scoreRed += 2;
                lampoRun.feedback = { type: 'ok', text: '🎉 Esatto! +2 pt a ' + teamName + '! ' + item.explain };
                speakSafe('Bravissimi! ' + card.label);
                saveState();
            } else {
                lampoRun.feedback = { type: 'ko', text: '❌ Non è l\'intruso! ' + item.explain };
                speakSafe('Non è l\'intruso!');
            }
            rerenderCurrentPage();
        },

        lampoPickVf: function (ansBool) {
            if (lampoRun.answered) return;
            var item = LAMPO_ITEMS[state.lampoIdx % LAMPO_ITEMS.length];
            stopTimer('lampo');
            lampoRun.running = false;
            lampoRun.answered = true;
            lampoRun.pickedVf = ansBool;
            var teamName = (state.activeTurn === 'blu') ? state.teamBlueName : state.teamRedName;
            if (ansBool === item.isTrue) {
                if (state.activeTurn === 'blu') state.scoreBlue += 2;
                else state.scoreRed += 2;
                lampoRun.feedback = { type: 'ok', text: '🎉 Risposta esatta! +2 pt a ' + teamName + '! ' + item.explain };
                speakSafe('Bravissimi!');
                saveState();
            } else {
                lampoRun.feedback = { type: 'ko', text: '❌ Peccato! ' + item.explain };
                speakSafe('Peccato!');
            }
            rerenderCurrentPage();
        },

        lampoNext: function (switchTeam) {
            stopTimer('lampo');
            state.lampoIdx = (state.lampoIdx + 1) % LAMPO_ITEMS.length;
            if (switchTeam) {
                state.activeTurn = (state.activeTurn === 'blu') ? 'rossa' : 'blu';
            }
            lampoRun.remaining = lampoRun.duration;
            lampoRun.running = false;
            lampoRun.answered = false;
            lampoRun.pickedIdx = -1;
            lampoRun.pickedVf = null;
            lampoRun.feedback = { type: 'info', text: 'Nuova sfida visiva pronta! Osserva bene e rispondi per +2 pt.' };
            saveState();
            rerenderCurrentPage();
        }
    };

    window.PARLA_C30 = API;

    /* ----------------------------------------------------------------------
       13. REGISTRAZIONE SCHEDE NELLA SEZIONE 7 ('corso_30h')
       ---------------------------------------------------------------------- */
    window.PARLA_EXTRA_SHEETS[30001] = {
        unit: 0,
        unitName: 'Regia LIM · Corso 30 Ore',
        badge: 'CORSO 30 ORE',
        title: 'Corso in Classe · 30 Ore (Regia LIM)',
        label: 'Hub & Regia LIM · 30 Ore',
        render: renderHub30001
    };

    window.PARLA_EXTRA_SHEETS[30002] = {
        unit: 0,
        unitName: 'Regia LIM · Corso 30 Ore',
        badge: 'LEZIONE 0',
        title: 'Lezione 0 · Mappatura & Squadre',
        label: 'Lezione 0 · Scheda Docente & Squadre',
        render: renderLezione0_30002
    };

    window.PARLA_EXTRA_SHEETS[30003] = {
        unit: 1,
        unitName: 'Giochi di Attivazione (5 min)',
        badge: 'GIOCO 1 · 5 MIN',
        title: 'Bomba di Parole (Destra vs Sinistra)',
        label: 'Gioco 1 · Bomba di Parole',
        render: renderBomba30003
    };

    window.PARLA_EXTRA_SHEETS[30004] = {
        unit: 1,
        unitName: 'Giochi di Attivazione (5 min)',
        badge: 'GIOCO 2 · 5 MIN',
        title: 'Fabbrica di Parole (8 Lettere)',
        label: 'Gioco 2 · Fabbrica di Parole',
        render: renderFabbrica30004
    };

    window.PARLA_EXTRA_SHEETS[30005] = {
        unit: 1,
        unitName: 'Giochi di Attivazione (5 min)',
        badge: 'GIOCO 3 · 5 MIN',
        title: 'Costruisci la Frase (Sintagmi)',
        label: 'Gioco 3 · Costruisci la Frase',
        render: renderFrase30005
    };

    window.PARLA_EXTRA_SHEETS[30006] = {
        unit: 1,
        unitName: 'Giochi di Attivazione (5 min)',
        badge: 'GIOCO 4 · 5 MIN',
        title: 'Lampo Visivo (Intruso & Vero/Falso)',
        label: 'Gioco 4 · Lampo Visivo',
        render: renderLampo30006
    };

    window.PARLA_EXTRA_INSERTS.corso_30h = window.PARLA_EXTRA_INSERTS.corso_30h || [];
    window.PARLA_EXTRA_INSERTS.corso_30h.push({
        after: 0,
        ids: [30001, 30002, 30003, 30004, 30005, 30006]
    });
})();
