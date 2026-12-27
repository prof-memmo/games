/* ==========================================================================
   Parla con me — Corso in Classe · 30 Ore (15 Lezioni × 90 min)
   Scuola Secondaria di I grado · Percorso Unico CAD (Base ⭐ / Sfida ⭐⭐)
   Blocco 4: Motore Lezioni Guidate (4 Fasi Zero-Scroll) + Lezioni 1–7
   ID Riservati: 30011..30017 (Blocco 4) · 30018..30025 (Blocco 5)
   Contenuti 100% originali — Zero dipendenze esterne.
   ========================================================================== */
(function () {
    'use strict';

    window.PARLA_EXTRA_SHEETS = window.PARLA_EXTRA_SHEETS || {};
    window.PARLA_EXTRA_INSERTS = window.PARLA_EXTRA_INSERTS || {};

    /* ----------------------------------------------------------------------
       1. STILI ISOLATI (.c30l-*) — ZERO-SCROLL 1280×720 · WCAG AA · LIM 3m
       ---------------------------------------------------------------------- */
    function ensureLessonStyles() {
        if (typeof document === 'undefined' || document.getElementById('parla-corso30h-lez-css')) return;
        var st = document.createElement('style');
        st.id = 'parla-corso30h-lez-css';
        st.textContent = [
            '.c30l-sub{margin:0 auto 6px auto !important;max-width:1180px !important;font-size:1rem;line-height:1.25;color:#334155;font-weight:700;flex-shrink:0;}',
            '.c30l-shell{width:100%;max-width:1180px;margin:0 auto;display:flex;flex-direction:column;gap:10px;box-sizing:border-box;flex:1 0 auto;justify-content:space-between;color:#0f172a;}',
            '.c30l-card{background:#ffffff;border:1.5px solid #cbd5e1;border-radius:15px;padding:12px 16px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;gap:10px;text-align:left;flex:1;}',
            '.c30l-starters-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;width:100%;}',
            '.c30l-vocab-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;width:100%;}',
            '.c30l-vocab-grid.v8{grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;}',
            '.c30l-vocab-grid.v8 .c30l-vocab-item{padding:8px 10px;min-height:60px;gap:8px;}',
            '.c30l-vocab-grid.v8 .c30l-vocab-ico{font-size:1.6rem;}',
            '.c30l-vocab-grid.v8 .c30l-vocab-word{font-size:0.96rem;}',
            '.c30l-vocab-grid.v8 .c30l-vocab-sub{font-size:0.8rem;}',
            '.c30l-vocab-item{background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:13px;padding:10px 12px;cursor:pointer;display:flex;align-items:center;gap:10px;text-align:left;min-height:68px;box-sizing:border-box;transition:border-color 0.12s,background-color 0.12s,transform 0.1s;}',
            '.c30l-vocab-item:hover{border-color:#0f766e;background:#f0fdfa;transform:translateY(-1px);}',
            '.c30l-vocab-ico{font-size:1.9rem;line-height:1;flex-shrink:0;}',
            '.c30l-vocab-word{font-size:1.06rem;font-weight:900;color:#0f172a;line-height:1.2;}',
            '.c30l-vocab-sub{font-size:0.86rem;color:#475569;font-weight:600;line-height:1.22;}',
            '.c30l-two-col{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;width:100%;flex:1;align-items:stretch;}',
            '.c30l-dial-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:100%;}',
            '.c30l-dial-list.d6 .c30l-dial-line{padding:7px 11px;font-size:0.92rem;line-height:1.25;}',
            '.c30l-dial-line{background:#f8fafc;border:1.5px solid #cbd5e1;border-left:5px solid #0284c7;border-radius:11px;padding:10px 13px;cursor:pointer;display:flex;align-items:flex-start;gap:8px;font-size:1rem;color:#0f172a;line-height:1.32;transition:background-color 0.12s;}',
            '.c30l-dial-line:hover{background:#e0f2fe;}',
            '.c30l-dial-line.alt{border-left-color:#0f766e;}',
            '.c30l-track{border-radius:15px;padding:10px 13px;border:2.5px solid #cbd5e1;background:#ffffff;display:flex;flex-direction:column;justify-content:space-between;gap:8px;box-sizing:border-box;text-align:left;}',
            '.c30l-track.base{border-color:#0284c7;background:#f8fbff;}',
            '.c30l-track.sfida{border-color:#d97706;background:#fffdf5;}',
            '.c30l-track-head{display:flex;align-items:center;justify-content:space-between;gap:6px;font-weight:900;font-size:1.02rem;}',
            '.c30l-qbox{background:#ffffff;border:1.5px solid #e2e8f0;border-radius:12px;padding:9px 12px;display:flex;flex-direction:column;justify-content:space-between;gap:7px;flex:1;}',
            '.c30l-qprompt{font-size:0.96rem;font-weight:800;color:#0f172a;line-height:1.26;}',
            '.c30l-qopts{display:flex;flex-wrap:wrap;gap:7px;}',
            '.c30l-qbtn{min-height:42px;padding:6px 11px;border-radius:10px;border:1.5px solid #94a3b8;background:#f8fafc;color:#0f172a;font-weight:800;font-size:0.92rem;cursor:pointer;flex:1;min-width:105px;text-align:center;line-height:1.2;transition:background-color 0.12s,border-color 0.12s;}',
            '.c30l-qbtn:hover{background:#e0f2fe;border-color:#0284c7;}',
            '.c30l-qbtn.is-ok{background:#dcfce7;border-color:#15803d;color:#14532d;}',
            '.c30l-qbtn.is-ko{background:#fee2e2;border-color:#b91c1c;color:#7f1d1d;}',
            '.c30l-qfb{font-size:0.84rem;font-weight:800;line-height:1.2;}',
            '.c30l-wb-note{font-size:0.86rem;color:#334155;background:#f1f5f9;border-radius:10px;padding:7px 11px;line-height:1.28;}',
            '.c30l-rp-card{background:#f8fafc;border:2px solid #0284c7;border-radius:15px;padding:10px 14px;display:flex;flex-direction:column;gap:8px;text-align:left;box-sizing:border-box;}',
            '.c30l-rp-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%;}',
            '.c30l-rp-col{background:#ffffff;border:1.5px solid #cbd5e1;border-radius:12px;padding:8px 11px;display:flex;flex-direction:column;gap:6px;}',
            '.c30l-rp-col.a{border-color:#1d4ed8;background:#f8fbff;}',
            '.c30l-rp-col.b{border-color:#b91c1c;background:#fffafa;}',
            '.c30l-rp-turn{background:#ffffff;border:1px solid #cbd5e1;border-radius:9px;padding:6px 10px;font-size:0.92rem;font-weight:700;color:#0f172a;cursor:pointer;display:flex;align-items:flex-start;gap:7px;line-height:1.26;transition:background-color 0.12s;}',
            '.c30l-rp-turn:hover{background:#e0f2fe;}',
            '.c30l-ic-box{background:#fffbeb;border:2px solid #d97706;border-left:6px solid #b45309;border-radius:15px;padding:12px 16px;display:flex;flex-direction:column;justify-content:center;gap:8px;text-align:left;flex:1;}',
            '.c30l-ic-badge{display:inline-flex;align-items:center;gap:6px;background:#b45309;color:#ffffff;font-size:0.82rem;font-weight:900;padding:4px 12px;border-radius:999px;text-transform:uppercase;width:fit-content;}',
            '.c30l-ic-q{font-size:1.1rem;font-weight:800;color:#78350f;line-height:1.3;flex:0 0 auto !important;}',
            '.c30l-ic-starters{display:flex;flex-wrap:wrap;gap:8px;}',
            '.c30l-ic-chip{background:#ffffff;border:1.5px solid #f59e0b;border-radius:11px;padding:8px 13px;font-size:0.95rem;font-weight:700;color:#1e293b;cursor:pointer;display:inline-flex;align-items:center;gap:8px;min-height:42px;}',
            '.c30l-ic-chip:hover{background:#fef3c7;border-color:#b45309;}',
            '.c30l-exit-box{background:#f0fdfa;border:2px solid #0f766e;border-radius:14px;padding:9px 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;text-align:left;}',
            '.c30l-scene-row{display:flex;align-items:center;gap:14px;width:100%;}',
            '.c30l-scene-img{width:270px;height:160px;object-fit:cover;border-radius:13px;border:2px solid #cbd5e1;background:#ffffff;flex-shrink:0;box-shadow:0 4px 12px rgba(15,23,42,0.08);}',
            '.c30l-map-wrap{display:grid;grid-template-columns:1.25fr 1fr;gap:14px;width:100%;flex:1;align-items:stretch;}',
            '.c30l-map-svg{width:100%;height:260px;border-radius:13px;border:2px solid #cbd5e1;background:#f8fafc;display:block;}',
            '.c30l-map-node{cursor:pointer;transition:opacity 0.12s;}',
            '.c30l-map-node:hover{opacity:0.86;}',
            '.c30l-port-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:100%;flex:1;}',
            '.c30l-port-item{background:#ffffff;border:1.5px solid #cbd5e1;border-radius:11px;padding:9px 13px;display:flex;align-items:center;gap:9px;cursor:pointer;font-size:0.96rem;font-weight:700;color:#0f172a;text-align:left;min-height:50px;box-sizing:border-box;}',
            '.c30l-port-item.checked{background:#dcfce7;border-color:#15803d;color:#14532d;}',
            '.c30l-launch-card{background:linear-gradient(180deg,#f8fafc 0%,#f0fdfa 100%);border:2.5px solid #0f766e;border-radius:20px;padding:22px 26px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;flex:1;box-sizing:border-box;}',
            '.c30l-launch-ico{font-size:3.2rem;line-height:1;}',
            '.c30l-launch-title{font-size:1.65rem;font-weight:900;color:#0f172a;margin:0;line-height:1.2;}',
            '.c30l-launch-sub{font-size:1.04rem;color:#334155;font-weight:700;max-width:1060px;line-height:1.3;margin:0;}',
            '.c30l-dur-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;}',
            '.c30l-dur-pill{min-height:42px;padding:6px 16px;border-radius:999px;border:2px solid #cbd5e1;background:#ffffff;color:#0f172a;font-size:0.98rem;font-weight:900;cursor:pointer;}',
            '.c30l-dur-pill.active{background:#0f766e;border-color:#0f766e;color:#ffffff;}',
            '.c30l-launch-btn{min-height:66px;padding:12px 38px;border-radius:18px;border:none;background:linear-gradient(135deg,#0f766e,#0369a1);color:#ffffff;font-size:1.45rem;font-weight:900;cursor:pointer;display:inline-flex;align-items:center;gap:10px;box-shadow:0 8px 20px rgba(15,118,110,0.28);transition:transform 0.12s,box-shadow 0.12s;}',
            '.c30l-launch-btn:hover{transform:translateY(-2px);box-shadow:0 12px 24px rgba(15,118,110,0.34);}',
            '.c30l-launch-btn:active{transform:scale(0.98);}',
            '.c30l-expired-banner{background:#fef2f2;border:2.5px solid #dc2626;border-radius:13px;padding:8px 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;color:#7f1d1d;font-weight:900;font-size:1.02rem;box-sizing:border-box;}',
            '.c30l-side-locked{opacity:0.78;}',
            '.c30l-side-locked button,.c30l-side-locked input{pointer-events:none;}',
            '.c30l-shell:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-launch-card{padding:12px 16px;gap:8px;}',
            '.c30l-shell:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-launch-ico{font-size:2.2rem;}',
            '.c30l-shell:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-launch-title{font-size:1.25rem;}',
            '.c30l-shell:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-launch-sub{font-size:0.9rem;}',
            '.c30l-shell:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-launch-btn{min-height:50px;padding:8px 26px;font-size:1.15rem;}',
            '#sheet-body-content:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-shell{gap:5px;flex:0 0 auto;}',
            '#sheet-body-content:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-scene-img{width:170px;height:102px;}',
            '#sheet-body-content:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-map-svg{height:180px;}',
            '#sheet-body-content:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-card{padding:5px 10px !important;gap:4px !important;}',
            '#sheet-body-content:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-vocab-grid.v8{gap:5px;}',
            '#sheet-body-content:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-vocab-item{padding:5px 7px;min-height:42px;gap:6px;}',
            '#sheet-body-content:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-vocab-ico{font-size:1.2rem;}',
            '#sheet-body-content:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-vocab-word{font-size:0.84rem;}',
            '#sheet-body-content:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-vocab-sub{font-size:0.72rem;}',
            '#sheet-body-content:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-dial-list{gap:5px;}',
            '#sheet-body-content:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-dial-line{padding:4px 8px;font-size:0.8rem;line-height:1.18;}',
            '#sheet-body-content:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-track{padding:6px 9px;gap:5px;}',
            '#sheet-body-content:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-qbox{padding:5px 8px;gap:4px;}',
            '#sheet-body-content:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-qprompt{font-size:0.8rem;line-height:1.18;}',
            '#sheet-body-content:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-qbtn{min-height:32px;padding:3px 7px;font-size:0.78rem;min-width:80px;}',
            '#sheet-body-content:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-wb-note{padding:4px 8px;font-size:0.76rem;line-height:1.18;}',
            '#sheet-body-content:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-rp-card{padding:6px 10px;gap:5px;}',
            '#sheet-body-content:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-rp-col{padding:5px 8px;gap:4px;}',
            '#sheet-body-content:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-rp-turn{padding:4px 7px;font-size:0.78rem;line-height:1.18;}',
            '#sheet-body-content:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-ic-box{padding:8px 12px;gap:5px;}',
            '#sheet-body-content:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-ic-q{font-size:0.88rem;line-height:1.2;}',
            '#sheet-body-content:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-ic-chip{padding:4px 9px;font-size:0.8rem;min-height:32px;}',
            '#sheet-body-content:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-exit-box{padding:6px 10px;}',
            '#sheet-body-content:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-port-grid{gap:4px;}',
            '#sheet-body-content:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-port-item{padding:4px 8px;min-height:30px;font-size:0.78rem;line-height:1.15;}',
            '#sheet-body-content:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-shell .l2-block-trans,#sheet-body-content:has(.l2-block-trans,.l2-word-trans-pill,.subheadline-trans-pill,[dir="rtl"]) .c30l-shell .l2-word-trans-pill{font-size:0.7rem !important;padding:1px 5px !important;margin-top:1px !important;}',
            '@media (max-width:960px){.c30l-shell{flex:0 0 auto;}.c30l-starters-grid{grid-template-columns:repeat(2,minmax(0,1fr));}.c30l-vocab-grid,.c30l-vocab-grid.v8{grid-template-columns:repeat(2,minmax(0,1fr));}.c30l-two-col,.c30l-rp-grid{grid-template-columns:1fr;}.c30l-dial-list{grid-template-columns:1fr;}.c30l-scene-row{flex-direction:column;align-items:stretch;}.c30l-scene-img{width:100%;height:150px;}.c30l-map-wrap{grid-template-columns:1fr;}.c30l-port-grid{grid-template-columns:1fr;}}',
            '@media (max-width:600px){.c30l-starters-grid{grid-template-columns:1fr;}.c30l-vocab-grid,.c30l-vocab-grid.v8{grid-template-columns:1fr;}}'
        ].join('\n');
        document.head.appendChild(st);
    }
    ensureLessonStyles();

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

    function getCoreState() {
        if (window.PARLA_C30 && typeof window.PARLA_C30.getState === 'function') {
            return window.PARLA_C30.getState();
        }
        return { teamBlueName: 'Squadra Blu', teamRedName: 'Squadra Rossa', scoreBlue: 0, scoreRed: 0, completedLessons: {} };
    }

    function saveCoreState() {
        try {
            var st = getCoreState();
            st.lastSaved = new Date().toISOString();
            localStorage.setItem('parla_c30_state_v1', JSON.stringify(st));
        } catch (e) {}
    }

    /* Stato runtime: fase attiva per ogni lezione (0..3) e risposte quiz */
    var activePhases = {};
    var quizFeedback = {};

    /* ----------------------------------------------------------------------
       2. DATASET ORIGINALE — BLOCCO 4: LEZIONI 1–7 (90 MIN CIASCUNA)
       Scuola Secondaria di I grado · Livello Misto CAD (Base ⭐ / Sfida ⭐⭐)
       ---------------------------------------------------------------------- */
    var LESSONS = [
        {
            n: 1,
            pageId: 30011,
            mod: 1,
            modName: 'Mod. 1 · Accoglienza & Identità',
            title: 'Saluti, nomi e alfabeto in classe',
            goal: 'Presentarsi, salutare docenti e compagni, fare lo spelling del proprio nome.',
            gameId: 30003,
            gameLabel: '💣 Apri Bomba di Parole (Saluti e Classe)',
            quadernoPage: 1004,
            quadernoLabel: '📘 Scheda Q1 · Presentarsi',
            warmupPrompt: 'In cerchio (15 min): ogni studente dice il proprio nome con un gesto; poi 2 round rapidi alla LIM di Bomba di Parole su oggetti della classe e parole con la lettera M.',
            warmupStarters: [
                { icon: '👋', word: 'Ciao! Io sono...', sub: 'Saluto tra compagni', speak: 'Ciao! Io sono Nadia.' },
                { icon: '🧑‍🏫', word: 'Buongiorno, prof!', sub: 'Saluto al docente', speak: 'Buongiorno, prof!' },
                { icon: '🤝', word: 'Piacere di conoscerti', sub: 'Prima presentazione', speak: 'Piacere di conoscerti!' },
                { icon: '🔤', word: 'Si scrive così...', sub: 'Spelling del nome', speak: 'Il mio nome si scrive così.' }
            ],
            vocab: [
                { icon: '👋', word: 'Buongiorno / Ciao', sub: 'Saluto formale e informale', speak: 'Buongiorno! Ciao!' },
                { icon: '🙋', word: 'Mi chiamo...', sub: 'Dire il proprio nome', speak: 'Mi chiamo Matteo.' },
                { icon: '🌍', word: 'Vengo da...', sub: 'Dire il Paese d\'origine', speak: 'Vengo dal Marocco.' },
                { icon: '🔤', word: 'Vocali A E I O U', sub: 'I 5 suoni chiave', speak: 'Le vocali sono: A, E, I, O, U.' },
                { icon: '🤝', word: 'Piacere!', sub: 'Risposta gentile', speak: 'Piacere!' },
                { icon: '👋', word: 'Arrivederci / A domani', sub: 'Saluto finale', speak: 'Arrivederci! A domani!' }
            ],
            dialogueTitle: '💬 Primo giorno in classe (Scuola Secondaria di I grado)',
            dialogue: [
                { who: 'Docente', text: 'Buongiorno ragazzi! Benvenuti nel nostro laboratorio di italiano.' },
                { who: 'Nadia', text: 'Buongiorno, professoressa! Mi chiamo Nadia e vengo dalla Tunisia.' },
                { who: 'Matteo', text: 'Ciao Nadia, piacere! Io sono Matteo, abito vicino alla scuola.' },
                { who: 'Nadia', text: 'Piacere Matteo! Puoi ripetere il tuo nome lentamente, per favore?' }
            ],
            baseQuiz: [
                {
                    prompt: 'Entri in aula alle 8:00 e incontri il docente. Quale saluto usi?',
                    opts: [
                        { label: 'Buongiorno, prof!', ok: true, msg: 'Esatto! Con i docenti si usa Buongiorno!' },
                        { label: 'Buonanotte!', ok: false, msg: 'Buonanotte si dice prima di dormire: al mattino si dice Buongiorno!' }
                    ]
                },
                {
                    prompt: 'Qualcuno ti chiede: «Come ti chiami?». Come rispondi?',
                    opts: [
                        { label: 'Mi chiamo...', ok: true, msg: 'Bravissimo! Mi chiamo serve per dire il nome!' },
                        { label: 'A domani!', ok: false, msg: 'A domani è un saluto finale: per il nome si dice Mi chiamo!' }
                    ]
                }
            ],
            baseWorkbook: 'Sul quaderno: scrivi il tuo nome in stampato maiuscolo, cerchia le vocali in rosso e presenta il tuo compagno di banco a voce.',
            sfidaQuiz: [
                {
                    prompt: 'Non hai capito bene una parola nuova del compagno. Cosa dici?',
                    opts: [
                        { label: 'Puoi ripetere più piano, per favore?', ok: true, msg: 'Perfetto! Frase utilissima e gentile!' },
                        { label: 'Arrivederci a tutti!', ok: false, msg: 'Per chiedere aiuto si dice: Puoi ripetere più piano, per favore?' }
                    ]
                },
                {
                    prompt: 'Quale frase presenta correttamente un compagno alla classe?',
                    opts: [
                        { label: 'Lui si chiama Karim e viene dall\'Egitto.', ok: true, msg: 'Esatto! Verbo alla 3ª persona singolare corretto!' },
                        { label: 'Lui mi chiamo Karim e vengo Egitto.', ok: false, msg: 'Con "Lui" si usa "si chiama" e "viene dall\'Egitto"!' }
                    ]
                }
            ],
            sfidaWorkbook: 'A coppie: preparate un mini-dialogo di 4 battute (saluto, nome, provenienza, lingua parlata) e leggetelo alla classe.',
            icPrompt: 'Come si saluta un amico e come si saluta un adulto nel tuo Paese d\'origine? Racconta anche cosa significa il tuo nome!',
            icStarters: [
                { text: 'Nel mio Paese per salutare diciamo "..."', speak: 'Nel mio Paese per salutare diciamo ciao.' },
                { text: 'Il mio nome nella mia lingua significa "..."', speak: 'Il mio nome nella mia lingua ha un significato speciale.' }
            ],
            exitChallenge: 'Sfida lampo di chiusura (+2 pt): 1 volontario per squadra si presenta in 3 frasi senza leggere (nome, Paese, saluto al prof)!'
        },
        {
            n: 2,
            pageId: 30012,
            mod: 1,
            modName: 'Mod. 1 · Accoglienza & Identità',
            title: 'Numeri, età, data e classe',
            goal: 'Usare i numeri da 0 a 100, dire età e data di nascita, leggere classe e piano.',
            gameId: 30004,
            gameLabel: '🔤 Apri Fabbrica di Parole (Lettere & Numeri)',
            quadernoPage: 1005,
            quadernoLabel: '📘 Scheda Q1 · Numeri e Contare',
            warmupPrompt: 'Catena numerica in piedi (15 min): si conta da 1 a 30 battendo le mani sui multipli di 5; poi 1 manche alla LIM di Fabbrica di Parole per scaldare la lettura.',
            warmupStarters: [
                { icon: '🎂', word: 'Quanti anni hai?', sub: 'Chiedere l\'età', speak: 'Quanti anni hai? Ho dodici anni.' },
                { icon: '📅', word: 'Oggi è il...', sub: 'Dire la data', speak: 'Oggi è lunedì dodici ottobre.' },
                { icon: '🏫', word: 'Faccio la seconda', sub: 'Indicare la classe', speak: 'Frequento la classe seconda.' },
                { icon: '🔢', word: 'Dieci, venti, trenta', sub: 'Le decine', speak: 'Dieci, venti, trenta, quaranta, cinquanta.' }
            ],
            vocab: [
                { icon: '🎂', word: 'Undici · Dodici · Tredici', sub: 'Età tipica (11–13)', speak: 'Undici, dodici, tredici, quattordici.' },
                { icon: '🔢', word: 'Venti · Cinquanta · Cento', sub: 'Decine principali', speak: 'Venti, cinquanta, cento.' },
                { icon: '📅', word: 'La data di oggi', sub: 'Giorno, numero, mese', speak: 'La data di oggi è scritta alla lavagna.' },
                { icon: '🏫', word: 'Prima · Seconda · Terza', sub: 'Classi della Secondaria', speak: 'Classe prima, classe seconda, classe terza.' },
                { icon: '🏢', word: 'Primo / Secondo piano', sub: 'Orientarsi a scuola', speak: 'La nostra aula è al primo piano.' },
                { icon: '🎉', word: 'Il mio compleanno', sub: 'Giorno e mese', speak: 'Il mio compleanno è in primavera.' }
            ],
            dialogueTitle: '💬 Iscrizione al torneo di classe',
            dialogue: [
                { who: 'Prof', text: 'Ragazzi, raccogliamo i dati per le squadre del torneo scolastico.' },
                { who: 'Omar', text: 'Io sono Omar, ho tredici anni e frequento la seconda B.' },
                { who: 'Elena', text: 'Io ho dodici anni, compio gli anni il quindici maggio.' },
                { who: 'Prof', text: 'Perfetto! Scrivete la data di oggi in alto sul foglio: aula 14, primo piano.' }
            ],
            baseQuiz: [
                {
                    prompt: 'Quale numero corrisponde alla parola «QUINDICI»?',
                    opts: [
                        { label: '15', ok: true, msg: 'Esatto! Quindici è il numero 15!' },
                        { label: '50', ok: false, msg: '50 si dice cinquanta: quindici è 15!' },
                        { label: '5', ok: false, msg: '5 si dice cinque: quindici è 15!' }
                    ]
                },
                {
                    prompt: 'Completa correttamente la frase sull\'età: «Io ___ dodici anni.»',
                    opts: [
                        { label: 'HO', ok: true, msg: 'Bravissimo! In italiano per l\'età si usa il verbo AVERE: io ho!' },
                        { label: 'SONO', ok: false, msg: 'Attenzione: in italiano l\'età si dice con HO (avere), non SONO!' }
                    ]
                }
            ],
            baseWorkbook: 'Sul quaderno: scrivi la data di oggi in lettere, la tua età e i numeri da 10 a 100 di dieci in dieci.',
            sfidaQuiz: [
                {
                    prompt: 'In classe ci sono 12 ragazze e 11 ragazzi. Quanti studenti ci sono in totale?',
                    opts: [
                        { label: 'Ventitré (23)', ok: true, msg: 'Perfetto! 12 + 11 fa ventitré!' },
                        { label: 'Trentadue (32)', ok: false, msg: 'Rifai il conto: 12 + 11 = ventitré!' }
                    ]
                },
                {
                    prompt: 'Come si legge correttamente la data «03/11» in italiano?',
                    opts: [
                        { label: 'Il tre novembre', ok: true, msg: 'Esatto! In italiano viene prima il giorno e poi il mese!' },
                        { label: 'L\'undici marzo', ok: false, msg: 'Ricorda: in Italia il formato è Giorno/Mese, quindi 3 novembre!' }
                    ]
                }
            ],
            sfidaWorkbook: 'Intervista 3 compagni: annota nome, classe, età e giorno del compleanno, poi costruisci la linea dei compleanni della classe.',
            icPrompt: 'Come si festeggia il compleanno nel tuo Paese d\'origine? C\'è un numero portafortuna o una canzone speciale?',
            icStarters: [
                { text: 'Nel mio Paese per il compleanno noi...', speak: 'Nel mio Paese per il compleanno facciamo festa con dolci e famiglia.' },
                { text: 'Il mio compleanno è il ... e mi piace...', speak: 'Il mio compleanno è un giorno speciale per me.' }
            ],
            exitChallenge: 'Sfida lampo (+2 pt): il prof detta 3 numeri (es. 17, 42, 89) e le due squadre li scrivono in cifre e parole alla lavagna!'
        },
        {
            n: 3,
            pageId: 30013,
            mod: 1,
            modName: 'Mod. 1 · Accoglienza & Identità',
            title: 'La Scuola Secondaria di I grado e l\'orario',
            goal: 'Riconoscere gli ambienti scolastici, le materie, le 10 parole-consegna e l\'orario settimanale.',
            gameId: 30006,
            gameLabel: '🎯 Apri Lampo Visivo (Oggetti & Scuola)',
            quadernoPage: 1104,
            quadernoLabel: '📘 Scheda Q1 · Le 10 Parole-Consegna',
            warmupPrompt: 'Caccia all\'oggetto in aula (15 min): il prof nomina 5 oggetti o azioni («tocca il diario!», «apri l\'astuccio!»); poi 4 sfide rapide di Lampo Visivo alla LIM.',
            warmupStarters: [
                { icon: '📋', word: 'Osserva e leggi', sub: 'Prime due consegne', speak: 'Osserva bene la pagina e leggi la consegna.' },
                { icon: '✏️', word: 'Sottolinea e completa', sub: 'Azioni sul foglio', speak: 'Sottolinea le parole importanti e completa la frase.' },
                { icon: '⏰', word: 'Alla seconda ora...', sub: 'Leggere l\'orario', speak: 'Alla seconda ora abbiamo matematica.' },
                { icon: '🙋', word: 'Posso andare in bagno?', sub: 'Chiedere il permesso', speak: 'Prof, posso andare in bagno, per favore?' }
            ],
            vocab: [
                { icon: '🎒', word: 'Zaino, diario, astuccio', sub: 'Corredo di classe', speak: 'Zaino, diario, astuccio.' },
                { icon: '📚', word: 'Italiano · Storia · Scienze', sub: 'Materie scolastiche', speak: 'Italiano, matematica, storia, geografia, scienze.' },
                { icon: '⏰', word: 'Orario delle lezioni', sub: 'Ore e giorni', speak: 'Controlliamo l\'orario delle lezioni.' },
                { icon: '🔔', word: 'Intervallo / Ricreazione', sub: 'Pausa del mattino', speak: 'Alle dieci e cinquanta suona la ricreazione.' },
                { icon: '🏛️', word: 'Palestra · Biblioteca · Mensa', sub: 'Spazi della scuola', speak: 'Palestra, biblioteca, laboratorio, mensa.' },
                { icon: '📝', word: 'Verifica e compiti', sub: 'Lavoro a casa e in aula', speak: 'Scrivi i compiti sul diario per venerdì.' }
            ],
            dialogueTitle: '💬 Controlliamo l\'orario di domani',
            dialogue: [
                { who: 'Sara', text: 'Ciao Lin! Che materie abbiamo domani alle prime due ore?' },
                { who: 'Lin', text: 'Guardo il diario: alla prima ora abbiamo arte, poi geografia.' },
                { who: 'Sara', text: 'E dopo la ricreazione andiamo in palestra per educazione fisica?' },
                { who: 'Lin', text: 'Sì! Ricordati le scarpe da ginnastica e la borraccia dell\'acqua!' }
            ],
            baseQuiz: [
                {
                    prompt: 'Dove si fanno ginnastica, pallavolo e giochi di movimento a scuola?',
                    opts: [
                        { label: 'In palestra', ok: true, msg: 'Esatto! In palestra si fa educazione fisica!' },
                        { label: 'In segreteria', ok: false, msg: 'La segreteria è l\'ufficio documenti: lo sport si fa in palestra!' }
                    ]
                },
                {
                    prompt: 'Quando suona la campanella della ricreazione, cosa fanno gli studenti?',
                    opts: [
                        { label: 'Fanno merenda e una breve pausa', ok: true, msg: 'Bravissimo! La ricreazione è la pausa del mattino!' },
                        { label: 'Tornano subito a dormire', ok: false, msg: 'A scuola durante la ricreazione si fa una pausa e merenda!' }
                    ]
                }
            ],
            baseWorkbook: 'Sul quaderno: disegna la tabella del tuo orario di lunedì e martedì e colora la tua materia preferita.',
            sfidaQuiz: [
                {
                    prompt: 'Un avviso della scuola dice: «Venerdì le lezioni terminano alle 12:00». Cosa significa?',
                    opts: [
                        { label: 'Venerdì si esce da scuola alle 12:00', ok: true, msg: 'Perfetto! "Terminano" significa finiscono!' },
                        { label: 'Venerdì la scuola inizia alle 12:00', ok: false, msg: 'Attenzione: terminare significa finire, non iniziare!' }
                    ]
                },
                {
                    prompt: 'Quale frase usi in modo corretto per chiedere un chiarimento al docente?',
                    opts: [
                        { label: 'Scusi prof, può spiegare di nuovo la consegna?', ok: true, msg: 'Ottimo! Richiesta chiara, cortese e precisa!' },
                        { label: 'Non capisco niente, basta!', ok: false, msg: 'Chiedere aiuto con cortesia ti fa imparare subito meglio!' }
                    ]
                }
            ],
            sfidaWorkbook: 'Scrivi 4 frasi sulla tua settimana alla Scuola Secondaria di I grado: materia preferita, spazio che ti piace di più e giorno più impegnativo.',
            icPrompt: 'Com\'era la scuola nel tuo Paese d\'origine? A che ora iniziavano le lezioni, c\'era la divisa e quali materie ti piacevano?',
            icStarters: [
                { text: 'Nel mio Paese la scuola iniziava alle ... e finiva alle ...', speak: 'Nel mio Paese la scuola iniziava al mattino presto.' },
                { text: 'La materia che preferivo era ... perché...', speak: 'La materia che preferivo era molto interessante.' }
            ],
            exitChallenge: 'Sfida lampo (+2 pt): ogni squadra mima 2 parole-consegna (es. SOTTOLINEA, COLLEGA) e l\'altra squadra le indovina in 10 secondi!'
        },
        {
            n: 4,
            pageId: 30014,
            mod: 1,
            modName: 'Mod. 1 · Accoglienza & Identità',
            title: 'Famiglia, amici e Paesi d\'origine',
            goal: 'Descrivere i familiari e gli amici, usare possessivi di base (mio/mia) e parlare delle lingue conosciute.',
            gameId: 30005,
            gameLabel: '🧩 Apri Costruisci la Frase (Famiglia & Amici)',
            quadernoPage: 1021,
            quadernoLabel: '📘 Scheda Q1 · La Famiglia',
            warmupPrompt: 'Mappa delle lingue in classe (15 min): scriviamo alla lavagna tutte le lingue parlate dal gruppo; poi 2 turni di Costruisci la Frase a squadre.',
            warmupStarters: [
                { icon: '👨‍👩‍👧', word: 'La mia famiglia', sub: 'Genitori e figli', speak: 'La mia famiglia è molto unita.' },
                { icon: '👦', word: 'Mio fratello / Mia sorella', sub: 'Possessivi base', speak: 'Mio fratello ha nove anni, mia sorella quattordici.' },
                { icon: '🗣️', word: 'Parlo due lingue', sub: 'Plurilinguismo', speak: 'A casa parlo due lingue.' },
                { icon: '🤝', word: 'Il mio migliore amico', sub: 'Amicizia', speak: 'Il mio migliore amico gioca a calcio con me.' }
            ],
            vocab: [
                { icon: '👩', word: 'Mamma e papà (genitori)', sub: 'Nucleo familiare', speak: 'Mamma, papà, genitori.' },
                { icon: '👧', word: 'Sorella e fratello', sub: 'Singolare / plurale', speak: 'Sorella, fratello, sorelle, fratelli.' },
                { icon: '👴', word: 'Nonno e nonna', sub: 'I nonni', speak: 'Il nonno e la nonna.' },
                { icon: '🧑', word: 'Zio, zia e cugini', sub: 'Parenti', speak: 'Lo zio, la zia, i cugini.' },
                { icon: '🗣️', word: 'Lingua madre', sub: 'Ricchezza personale', speak: 'La mia lingua madre è un tesoro.' },
                { icon: '😊', word: 'Simpatico · Gentile · Allegra', sub: 'Aggettivi per descrivere', speak: 'Simpatico, gentile, allegra, paziente.' }
            ],
            dialogueTitle: '💬 Guardiamo le foto di famiglia',
            dialogue: [
                { who: 'Amina', text: 'Guarda, questa è la mia famiglia: ci sono i miei genitori e i miei due fratelli.' },
                { who: 'Luca', text: 'Che bella foto! Quanti anni ha tuo fratello piccolo?' },
                { who: 'Amina', text: 'Ha otto anni, è molto vivace e gli piace disegnare animali.' },
                { who: 'Luca', text: 'Anche mia sorella ama disegnare! A casa parlate arabo e italiano?' }
            ],
            baseQuiz: [
                {
                    prompt: 'Scegli il possessivo giusto: «___ sorella si chiama Sofia.»',
                    opts: [
                        { label: 'MIA', ok: true, msg: 'Esatto! Sorella è femminile singolare: MIA sorella!' },
                        { label: 'MIO', ok: false, msg: 'Mio è maschile (mio fratello): con sorella si usa MIA!' }
                    ]
                },
                {
                    prompt: 'Chi sono la mamma e il papà di tua mamma?',
                    opts: [
                        { label: 'I miei nonni', ok: true, msg: 'Bravissimo! I genitori dei genitori sono i nonni!' },
                        { label: 'I miei cugini', ok: false, msg: 'I cugini sono i figli degli zii: i genitori di mamma sono i nonni!' }
                    ]
                }
            ],
            baseWorkbook: 'Disegna un piccolo albero genealogico con 4–5 persone della tua famiglia e scrivi il nome e il grado di parentela.',
            sfidaQuiz: [
                {
                    prompt: 'Completa con l\'accordo corretto: «La mia amica Elena è molto ___ e ___.»',
                    opts: [
                        { label: 'gentile e allegra', ok: true, msg: 'Perfetto! "Allegra" concorda al femminile con Elena!' },
                        { label: 'gentile e allegro', ok: false, msg: 'Elena è femminile, quindi serve "allegra" con la A!' }
                    ]
                },
                {
                    prompt: 'Quale frase usa correttamente il plurale dei possessivi?',
                    opts: [
                        { label: 'I miei genitori lavorano in città.', ok: true, msg: 'Esatto! Con "genitori" (maschile plurale) si usa "I miei"!' },
                        { label: 'Mio genitori lavorano in città.', ok: false, msg: 'Al plurale serve l\'articolo e il plurale: "I miei genitori"!' }
                    ]
                }
            ],
            sfidaWorkbook: 'Scrivi 5 righe per descrivere una persona speciale della tua famiglia o un amico (nome, età, carattere, cosa fate insieme).',
            icPrompt: 'Nel tuo Paese d\'origine chi vive vicino o insieme alla famiglia? Quali lingue parli in casa e con i tuoi parenti?',
            icStarters: [
                { text: 'Nella mia famiglia siamo in ... persone e a casa parliamo...', speak: 'Nella mia famiglia siamo in quattro e parliamo due lingue.' },
                { text: 'Con i miei parenti ci piace ritrovarci per...', speak: 'Con i miei parenti ci piace ritrovarci e cucinare insieme.' }
            ],
            exitChallenge: 'Sfida lampo (+2 pt): «Indovina chi è!» — una squadra descrive un parente («è il figlio di mio zio») e l\'altra risponde in 5 secondi!'
        },
        {
            n: 5,
            pageId: 30015,
            mod: 2,
            modName: 'Mod. 2 · Vita Quotidiana',
            title: 'La giornata tipo, le ore e i giorni',
            goal: 'Raccontare le azioni quotidiane con l\'ora esatta e i connettivi temporali (prima, poi, infine).',
            gameId: 30005,
            gameLabel: '🧩 Apri Costruisci la Frase (Azioni & Orari)',
            quadernoPage: 1035,
            quadernoLabel: '📘 Scheda Q1 · La Mia Giornata',
            warmupPrompt: 'Orologio umano (15 min): il prof dice un\'ora («Sono le 7:30!») e i ragazzi mimano l\'azione che fanno a quell\'ora; poi 2 turni di Costruisci la Frase.',
            warmupStarters: [
                { icon: '🕖', word: 'Alle sette e mezza', sub: 'Dire l\'ora', speak: 'Mi sveglio alle sette e mezza.' },
                { icon: '🌅', word: 'Al mattino · Di pomeriggio', sub: 'Parti del giorno', speak: 'Al mattino studio, di pomeriggio gioco.' },
                { icon: '➡️', word: 'Prima... poi... infine...', sub: 'Connettivi di ordine', speak: 'Prima pranzo, poi faccio i compiti, infine esco con gli amici.' },
                { icon: '📅', word: 'Dal lunedì al venerdì', sub: 'Giorni della settimana', speak: 'Vado a scuola dal lunedì al venerdì.' }
            ],
            vocab: [
                { icon: '⏰', word: 'Svegliarsi / Alzarsi', sub: 'Inizio giornata', speak: 'Mi sveglio alle sette.' },
                { icon: '🥣', word: 'Fare colazione', sub: 'Primo pasto', speak: 'Faccio colazione con latte e biscotti.' },
                { icon: '🚌', word: 'Prendere l\'autobus', sub: 'Andare a scuola', speak: 'Prendo l\'autobus alle sette e quarantacinque.' },
                { icon: '🍽️', word: 'Pranzare / Cenare', sub: 'Pasti del giorno', speak: 'Pranzo alle due e ceno alle otto.' },
                { icon: '📖', word: 'Studiare / Fare i compiti', sub: 'Pomeriggio', speak: 'Nel pomeriggio faccio i compiti.' },
                { icon: '🌙', word: 'Andare a dormire', sub: 'Sera', speak: 'Vado a dormire alle dieci di sera.' }
            ],
            dialogueTitle: '💬 Com\'è la tua giornata di scuola?',
            dialogue: [
                { who: 'Marco', text: 'A che ora ti svegli la mattina per venire a scuola, Youssef?' },
                { who: 'Youssef', text: 'Mi sveglio alle sette, faccio colazione e esco di casa alle sette e mezza.' },
                { who: 'Marco', text: 'E nel pomeriggio cosa fai di solito dopo pranzo?' },
                { who: 'Youssef', text: 'Prima riposo mezz\'ora, poi faccio i compiti e alle cinque vado ad allenamento.' }
            ],
            baseQuiz: [
                {
                    prompt: 'Sono le 13:30 e mangi pasta e insalata con la famiglia. Quale azione fai?',
                    opts: [
                        { label: 'Pranzo', ok: true, msg: 'Esatto! Il pasto di metà giornata è il PRANZO!' },
                        { label: 'Faccio colazione', ok: false, msg: 'La colazione si fa al mattino appena svegli: alle 13:30 si pranza!' }
                    ]
                },
                {
                    prompt: 'Quale giorno viene subito DOPO mercoledì?',
                    opts: [
                        { label: 'Giovedì', ok: true, msg: 'Bravissimo! Lunedì, martedì, mercoledì, GIOVEDÌ!' },
                        { label: 'Martedì', ok: false, msg: 'Martedì viene prima di mercoledì: dopo viene giovedì!' }
                    ]
                }
            ],
            baseWorkbook: 'Disegna 4 orologi sul quaderno (mattina, scuola, pomeriggio, sera) e scrivi sotto 1 frase semplice per ogni momento.',
            sfidaQuiz: [
                {
                    prompt: 'Metti in ordine logico le 3 azioni usando i connettivi: svegliarsi · fare colazione · uscire.',
                    opts: [
                        { label: 'Prima mi sveglio, poi faccio colazione, infine esco.', ok: true, msg: 'Perfetto! Sequenza temporale chiarissima!' },
                        { label: 'Prima esco, poi mi sveglio, infine faccio colazione.', ok: false, msg: 'Controlla l\'ordine: prima ci si sveglia, poi colazione, infine si esce!' }
                    ]
                },
                {
                    prompt: 'Come si dice in italiano l\'orario «08:15»?',
                    opts: [
                        { label: 'Le otto e un quarto', ok: true, msg: 'Esatto! 15 minuti corrispondono a "un quarto"!' },
                        { label: 'Le otto e mezza', ok: false, msg: 'Le otto e mezza sono le 08:30: le 08:15 sono le otto e un quarto!' }
                    ]
                }
            ],
            sfidaWorkbook: 'Scrivi un breve diario della tua giornata tipo (6 frasi) usando almeno 3 orari precisi e i connettivi prima, poi, dopo, infine.',
            icPrompt: 'Come si svolgeva la tua giornata prima di arrivare in Italia? A che ora si pranzava o cenava nel tuo Paese?',
            icStarters: [
                { text: 'Nel mio Paese la mia giornata iniziava alle...', speak: 'Nel mio Paese la mia giornata iniziava presto la mattina.' },
                { text: 'Una bella abitudine che voglio portare anche qui è...', speak: 'Una bella abitudine che porto con me è stare insieme la sera.' }
            ],
            exitChallenge: 'Sfida lampo (+2 pt): «Giornata lampo» — una squadra dice 3 azioni in ordine cronologico con le ore giuste senza esitazioni!'
        },
        {
            n: 6,
            pageId: 30016,
            mod: 2,
            modName: 'Mod. 2 · Vita Quotidiana',
            title: 'Cibo, mensa scolastica e gusti',
            goal: 'Nominare cibi e bevande, esprimere preferenze (mi piace / non mi piace) e ordinare in mensa o al bar.',
            gameId: 30003,
            gameLabel: '💣 Apri Bomba di Parole (Cibi e Bevande)',
            quadernoPage: 1027,
            quadernoLabel: '📘 Scheda Q1 · Cibo e Mensa',
            warmupPrompt: 'Bomba golosa (15 min): 2 round di Bomba di Parole alla LIM su «Frutta e verdura» e «Cibi della colazione e del pranzo», segnando i punti in classifica!',
            warmupStarters: [
                { icon: '😋', word: 'Mi piace / Mi piacciono', sub: 'Esprimere gusti', speak: 'Mi piace la pasta, mi piacciono le fragole.' },
                { icon: '🙋', word: 'Vorrei un panino, per favore', sub: 'Chiedere con cortesia', speak: 'Vorrei un panino e una bottiglia d\'acqua, per favore.' },
                { icon: '🥗', word: 'Primo, secondo, contorno', sub: 'Il menu italiano', speak: 'Oggi in mensa c\'è pasta al pomodoro e insalata.' },
                { icon: '⚠️', word: 'Non mangio...', sub: 'Scelte e allergie', speak: 'Sono allergico alle noci.' }
            ],
            vocab: [
                { icon: '🥐', word: 'Pane, latte, cereali', sub: 'Colazione', speak: 'Pane, latte, tè, cereali.' },
                { icon: '🍝', word: 'Pasta, riso, zuppa', sub: 'Primi piatti', speak: 'Pasta, riso, zuppa di verdure.' },
                { icon: '🍗', word: 'Pollo, pesce, legumi, uova', sub: 'Secondi piatti', speak: 'Pollo, pesce, fagioli, lenticchie, uova.' },
                { icon: '🍎', word: 'Mela, arancia, insalata', sub: 'Frutta e verdura', speak: 'Mela, banana, arancia, pomodori, insalata.' },
                { icon: '💧', word: 'Acqua, succo, tè', sub: 'Bevande', speak: 'Acqua naturale, succo di frutta, tè.' },
                { icon: '🍽️', word: 'Piatto, bicchiere, forchetta', sub: 'A tavola', speak: 'Piatto, bicchiere, forchetta, cucchiaio.' }
            ],
            dialogueTitle: '💬 A pranzo in mensa',
            dialogue: [
                { who: 'Cuoca', text: 'Ciao ragazzi! Oggi come primo abbiamo pasta al pomodoro o riso in bianco.' },
                { who: 'Karim', text: 'Buongiorno! Per me la pasta al pomodoro, per favore. Mi piace tantissimo!' },
                { who: 'Sofia', text: 'Io preferisco il riso con le verdure e una mela. Posso avere un po\' d\'acqua?' },
                { who: 'Cuoca', text: 'Certo! Ecco il vassoio. Buon appetito a tutti!' }
            ],
            baseQuiz: [
                {
                    prompt: 'Vuoi chiedere una bottiglia d\'acqua in modo educato. Cosa dici?',
                    opts: [
                        { label: 'Vorrei dell\'acqua, per favore.', ok: true, msg: 'Esatto! "Vorrei ... per favore" è la formula gentile perfetta!' },
                        { label: 'Dammi acqua subito!', ok: false, msg: 'Usiamo sempre una formula cortese: Vorrei dell\'acqua, per favore!' }
                    ]
                },
                {
                    prompt: 'Quale di questi è un FRUTTO?',
                    opts: [
                        { label: 'L\'arancia', ok: true, msg: 'Bravissimo! L\'arancia è un frutto ricco di vitamine!' },
                        { label: 'La forchetta', ok: false, msg: 'La forchetta è una posata da tavola, non un frutto!' }
                    ]
                }
            ],
            baseWorkbook: 'Disegna il tuo vassoio ideale di mensa (primo, secondo, contorno, frutta) e scrivi il nome di ogni alimento in italiano.',
            sfidaQuiz: [
                {
                    prompt: 'Scegli la forma corretta tra «mi piace» (singolare) e «mi piacciono» (plurale): «___ molto le mele rosse.»',
                    opts: [
                        { label: 'Mi piacciono', ok: true, msg: 'Perfetto! "Le mele" è plurale, quindi si usa MI PIACCIONO!' },
                        { label: 'Mi piace', ok: false, msg: 'Con il plurale (le mele) serve MI PIACCIONO!' }
                    ]
                },
                {
                    prompt: 'Uno studente non può mangiare frutta a guscio per motivi di salute. Come lo spiega in mensa?',
                    opts: [
                        { label: 'Sono allergico alle noci e alle mandorle.', ok: true, msg: 'Ottimo! Comunicare chiaramente le allergie è fondamentale!' },
                        { label: 'Ho tanta fame di noci!', ok: false, msg: 'Se un cibo fa male alla salute si dice: Sono allergico a...' }
                    ]
                }
            ],
            sfidaWorkbook: 'Scrivi la ricetta breve (ingredienti + 3 passaggi) di una merenda o di un piatto semplice che sai preparare.',
            icPrompt: 'Qual è il piatto tipico del tuo Paese che ami di più? Quali ingredienti contiene e quando lo mangiate in famiglia?',
            icStarters: [
                { text: 'Il piatto tipico del mio Paese che preferisco è...', speak: 'Il piatto tipico del mio Paese che preferisco è delizioso.' },
                { text: 'Si prepara con ... e si mangia spesso...', speak: 'Si prepara con riso, spezie e verdure e si mangia in famiglia.' }
            ],
            exitChallenge: 'Sfida lampo (+2 pt): «Menu a squadre» — in 30 secondi ogni squadra propone un menu equilibrato (colazione, pranzo, merenda) senza ripetere cibi!'
        },
        {
            n: 7,
            pageId: 30017,
            mod: 2,
            modName: 'Mod. 2 · Vita Quotidiana',
            title: 'Corpo, salute, stagioni e vestiti',
            goal: 'Nominare le parti del corpo, spiegare un malessere al docente e scegliere l\'abbigliamento adatto alla stagione.',
            gameId: 30006,
            gameLabel: '🎯 Apri Lampo Visivo (Vestiti & Stagioni)',
            quadernoPage: 1030,
            quadernoLabel: '📘 Scheda Q1 · Vestiti e Abbigliamento',
            warmupPrompt: '«Il prof dice...» (15 min): gioco motorio sulle parti del corpo («tocca le spalle, la testa, le ginocchia!»); poi 4 turni di Lampo Visivo su vestiti e stagioni.',
            warmupStarters: [
                { icon: '🤕', word: 'Ho mal di testa / pancia', sub: 'Dire dove fa male', speak: 'Prof, oggi ho un po\' di mal di testa.' },
                { icon: '🧥', word: 'Metto la giacca', sub: 'Vestirsi per il freddo', speak: 'Quando fa freddo metto la giacca e la sciarpa.' },
                { icon: '☀️', word: 'Fa caldo / Fa freddo', sub: 'Parlare del clima', speak: 'In estate fa caldo, in inverno fa freddo.' },
                { icon: '💚', word: 'Oggi sto bene!', sub: 'Esprimere salute', speak: 'Grazie, oggi sto molto bene!' }
            ],
            vocab: [
                { icon: '🧠', word: 'Testa, gola, pancia, mano', sub: 'Parti del corpo', speak: 'Testa, occhi, gola, pancia, braccio, mano, gamba.' },
                { icon: '🤒', word: 'Febbre · Raffreddore · Tosse', sub: 'Salute a scuola', speak: 'Febbre, raffreddore, tosse, mal di gola.' },
                { icon: '🧥', word: 'Giacca, maglione, sciarpa', sub: 'Abbigliamento inverno', speak: 'Giacca, maglione, sciarpa, cappello.' },
                { icon: '👕', word: 'Maglietta, pantaloncini', sub: 'Abbigliamento estate', speak: 'Maglietta, pantaloncini, sandali.' },
                { icon: '👟', word: 'Scarpe da ginnastica', sub: 'Per palestra e gite', speak: 'Scarpe da ginnastica e tuta.' },
                { icon: '🍂', word: 'Primavera · Estate · Autunno · Inverno', sub: 'Le 4 stagioni', speak: 'Primavera, estate, autunno, inverno.' }
            ],
            dialogueTitle: '💬 Prepararsi per la gita scolastica',
            dialogue: [
                { who: 'Docente', text: 'Ragazzi, giovedì andiamo in gita al parco naturale! Controllate il meteo.' },
                { who: 'Mateo', text: 'Prof, se piove dobbiamo portare l\'impermeabile e le scarpe comode?' },
                { who: 'Docente', text: 'Esatto Mateo: vestitevi a strati, con maglietta, felpa e giacca leggera.' },
                { who: 'Amina', text: 'E se qualcuno ha mal di pancia o si sente stanco, ci fermiamo subito!' }
            ],
            baseQuiz: [
                {
                    prompt: 'Fuori nevica e fa molto freddo. Cosa indossi prima di uscire?',
                    opts: [
                        { label: 'Giacca pesante e sciarpa', ok: true, msg: 'Esatto! Con il freddo servono giacca pesante e sciarpa!' },
                        { label: 'Costume da bagno e infradito', ok: false, msg: 'Il costume si usa in estate al mare, non con la neve!' }
                    ]
                },
                {
                    prompt: 'Senti dolore alla testa durante la lezione. Come avvisi il docente?',
                    opts: [
                        { label: 'Prof, ho mal di testa.', ok: true, msg: 'Bravissimo! Frase chiara e immediata per chiedere aiuto!' },
                        { label: 'Prof, ho mal di zaino.', ok: false, msg: 'Si indica la parte del corpo: ho mal di testa!' }
                    ]
                }
            ],
            baseWorkbook: 'Dividi la pagina in due colonne (Inverno / Estate) e disegna o scrivi 4 vestiti adatti per ciascuna stagione.',
            sfidaQuiz: [
                {
                    prompt: 'Cosa significa il consiglio «Vestitevi a strati» prima di una gita primaverile?',
                    opts: [
                        { label: 'Indossare maglietta, felpa e giacca per potersi adattare al clima', ok: true, msg: 'Perfetto! A strati puoi togliere o mettere la felpa se cambia il tempo!' },
                        { label: 'Portare solo un paio di scarpe eleganti', ok: false, msg: 'Vestirsi a strati vuol dire mettere capi leggeri uno sopra l\'altro!' }
                    ]
                },
                {
                    prompt: 'Quale consiglio è giusto per un compagno che ha la febbre alta?',
                    opts: [
                        { label: 'Riposare a casa, bere acqua e sentire il medico', ok: true, msg: 'Esatto! Con la febbre si resta a casa a riposo!' },
                        { label: 'Correre sotto la pioggia senza giacca', ok: false, msg: 'Con la febbre bisogna riposare al caldo e farsi visitare dal medico!' }
                    ]
                }
            ],
            sfidaWorkbook: 'Prepara la lista di 6 oggetti e vestiti per lo zaino della gita di classe, spiegando a cosa serve ciascuno.',
            icPrompt: 'Com\'è il clima nel tuo Paese d\'origine durante l\'anno? Esiste un abito tradizionale che si indossa nelle feste?',
            icStarters: [
                { text: 'Nel mio Paese il clima è spesso ... e indossiamo...', speak: 'Nel mio Paese fa spesso caldo e indossiamo abiti leggeri.' },
                { text: 'Nelle feste tradizionali nel mio Paese si porta...', speak: 'Nelle feste tradizionali nel mio Paese indossiamo abiti colorati.' }
            ],
            exitChallenge: 'Sfida lampo (+2 pt): «Valigia della gita» — una squadra nomina una stagione, l\'altra elenca 4 vestiti giusti in 15 secondi!'
        },
        {
            n: 8,
            pageId: 30018,
            mod: 2,
            modName: 'Mod. 2 · Vita Quotidiana',
            title: 'La casa, le stanze e gli oggetti',
            goal: 'Nominare le stanze e i mobili principali, usare «c\'è / ci sono» e descrivere dove si trovano gli oggetti.',
            heroImage: 'assets/parla-con-me/casa_stanze_linea_chiara.jpg',
            heroAlt: 'Illustrazione Linea Chiara delle stanze della casa',
            gameId: 30003,
            gameLabel: '💣 Apri Bomba di Parole (Stanze e Casa)',
            quadernoPage: 1049,
            quadernoLabel: '📙 Scheda Q2 · La Casa & C\'è / Ci sono',
            warmupPrompt: 'Osserva la casa illustrata (15 min): indica una stanza alla LIM e chiedi alla classe cosa c\'è dentro; poi 2 round di Bomba di Parole sulle stanze e gli oggetti domestici.',
            warmupStarters: [
                { icon: '🛋️', word: 'In salotto c\'è...', sub: 'Singolare (c\'è)', speak: 'In salotto c\'è un divano comodo.' },
                { icon: '🪑', word: 'In cucina ci sono...', sub: 'Plurale (ci sono)', speak: 'In cucina ci sono quattro sedie.' },
                { icon: '📍', word: 'Sopra · Sotto · Vicino', sub: 'Indicare la posizione', speak: 'La lampada è sopra la scrivania.' },
                { icon: '🛏️', word: 'La mia stanza preferita', sub: 'Descrivere la casa', speak: 'La mia stanza preferita è la camera da letto.' }
            ],
            vocab: [
                { icon: '🍳', word: 'Cucina · Tavolo · Frigorifero', sub: 'Dove si cucina', speak: 'Cucina, tavolo, frigorifero, fornelli.' },
                { icon: '🛋️', word: 'Salotto · Divano · Libreria', sub: 'Relax in famiglia', speak: 'Salotto, divano, lampada, libreria.' },
                { icon: '🛏️', word: 'Camera · Letto · Scrivania', sub: 'Dormire e studiare', speak: 'Camera da letto, letto, armadio, scrivania.' },
                { icon: '🚿', word: 'Bagno · Doccia · Lavandino', sub: 'Cura personale', speak: 'Bagno, doccia, specchio, lavandino.' },
                { icon: '🪟', word: 'Finestra · Balcone · Porta', sub: 'Spazi e luce', speak: 'Finestra, balcone, porta d\'ingresso.' },
                { icon: '📍', word: 'Dentro · Fuori · Accanto', sub: 'Preposizioni di luogo', speak: 'Dentro, fuori, sopra, sotto, accanto.' }
            ],
            dialogueTitle: '💬 Descrivo la mia casa a un compagno',
            dialogue: [
                { who: 'Elena', text: 'Dove abiti Karim? È grande la tua casa nuova?' },
                { who: 'Karim', text: 'Abito al terzo piano vicino al parco: c\'è una cucina luminosa e un bel balcone.' },
                { who: 'Elena', text: 'Hai una scrivania in camera per fare i compiti?' },
                { who: 'Karim', text: 'Sì! Sotto la finestra c\'è la mia scrivania e accanto ci sono i miei libri.' }
            ],
            baseQuiz: [
                {
                    prompt: 'Completa scegliendo tra «c\'è» (1 oggetto) e «ci sono» (tanti oggetti): «In camera ___ un letto grande.»',
                    opts: [
                        { label: 'C\'È', ok: true, msg: 'Esatto! Un letto è singolare, quindi si usa C\'È!' },
                        { label: 'CI SONO', ok: false, msg: 'Ci sono si usa al plurale (due letti): con un letto si usa C\'È!' }
                    ]
                },
                {
                    prompt: 'In quale stanza della casa si prepara la cena?',
                    opts: [
                        { label: 'In cucina', ok: true, msg: 'Bravissimo! La cena si prepara in cucina!' },
                        { label: 'In bagno', ok: false, msg: 'In bagno ci si lava: si cucina in cucina!' }
                    ]
                }
            ],
            baseWorkbook: 'Disegna la pianta semplice di 4 stanze della tua casa (o della casa dei sogni) e scrivi 2 oggetti per ogni stanza.',
            sfidaQuiz: [
                {
                    prompt: 'Completa correttamente al plurale: «Nel nostro salotto ___ due poltrone e molte piante.»',
                    opts: [
                        { label: 'ci sono', ok: true, msg: 'Perfetto! Con più elementi si usa CI SONO!' },
                        { label: 'c\'è', ok: false, msg: 'Due poltrone è plurale: serve CI SONO!' }
                    ]
                },
                {
                    prompt: 'Il libro è appoggiato sul piano della scrivania. Quale frase è esatta?',
                    opts: [
                        { label: 'Il libro è sopra la scrivania.', ok: true, msg: 'Ottimo! "Sopra" indica la posizione sul piano!' },
                        { label: 'Il libro è dentro il frigorifero.', ok: false, msg: 'Sulla scrivania si dice "sopra la scrivania"!' }
                    ]
                }
            ],
            sfidaWorkbook: 'Descrivi la tua stanza ideale in 5 frasi usando almeno due volte «c\'è», due volte «ci sono» e tre parole di posizione.',
            icPrompt: 'Com\'erano le case nel tuo Paese d\'origine? C\'era un cortile, una terrazza o un oggetto speciale a cui sei legato?',
            icStarters: [
                { text: 'Nel mio Paese le case spesso hanno...', speak: 'Nel mio Paese le case spesso hanno un bel cortile o una terrazza.' },
                { text: 'Nella mia stanza non può mai mancare...', speak: 'Nella mia stanza non può mai mancare un oggetto della mia famiglia.' }
            ],
            exitChallenge: 'Sfida lampo (+2 pt): «Caccia all\'oggetto in casa» — una squadra dice una stanza, l\'altra elenca 4 mobili/oggetti in 15 secondi!'
        },
        {
            n: 9,
            pageId: 30019,
            mod: 3,
            modName: 'Mod. 3 · Territorio & Città',
            title: 'Tempo libero, sport e feste dell\'anno',
            goal: 'Parlare di hobby, sport e musica, fare inviti gentili e raccontare le festività dell\'anno.',
            gameId: 30004,
            gameLabel: '🔤 Apri Fabbrica di Parole (Sport & Feste)',
            quadernoPage: 1089,
            quadernoLabel: '📙 Scheda Q2 · Sport, Musica & Feste',
            warmupPrompt: 'Statua dello sport (15 min): a turno uno studente mima uno sport o un hobby e le due squadre indovinano il verbo; poi 1 manche di Fabbrica di Parole alla LIM.',
            warmupStarters: [
                { icon: '⚽', word: 'Nel tempo libero gioco a...', sub: 'Sport di squadra', speak: 'Nel tempo libero gioco a pallavolo.' },
                { icon: '🎵', word: 'Mi piace ascoltare musica', sub: 'Passioni e hobby', speak: 'Mi piace ascoltare musica e disegnare.' },
                { icon: '📩', word: 'Ti va di venire al parco?', sub: 'Fare un invito', speak: 'Sabato ti va di venire al parco con noi?' },
                { icon: '🎉', word: 'Tanti auguri! / Buona festa!', sub: 'Auguri festivi', speak: 'Tanti auguri e buona festa!' }
            ],
            vocab: [
                { icon: '⚽', word: 'Calcio · Pallavolo · Basket', sub: 'Sport di squadra', speak: 'Calcio, pallavolo, pallacanestro.' },
                { icon: '🏊', word: 'Nuoto · Bici · Corsa', sub: 'Sport individuali', speak: 'Nuoto, ciclismo, corsa, pattinaggio.' },
                { icon: '🎸', word: 'Musica · Disegno · Lettura', sub: 'Hobby creativi', speak: 'Ascoltare musica, suonare, disegnare, leggere.' },
                { icon: '🎬', word: 'Cinema · Parco · Biblioteca', sub: 'Luoghi del tempo libero', speak: 'Andare al cinema, al parco o in biblioteca.' },
                { icon: '🎉', word: 'Capodanno · Primavera · Feste', sub: 'Ricorrenze dell\'anno', speak: 'Capodanno, feste di primavera, feste di fine anno.' },
                { icon: '🤝', word: 'Volentieri! / Mi dispiace...', sub: 'Accettare o rifiutare', speak: 'Sì, volentieri! Mi dispiace, oggi non posso.' }
            ],
            dialogueTitle: '💬 Ci vediamo sabato pomeriggio?',
            dialogue: [
                { who: 'Luca', text: 'Ciao Nadia! Sabato pomeriggio ti va di giocare a pallavolo al parco?' },
                { who: 'Nadia', text: 'Sì, volentieri! A che ora vi trovate davanti al cancello?' },
                { who: 'Luca', text: 'Alle quattro! Viene anche Youssef con il pallone nuovo.' },
                { who: 'Nadia', text: 'Perfetto, porto la bottiglia d\'acqua e poi facciamo merenda insieme!' }
            ],
            baseQuiz: [
                {
                    prompt: 'Un compagno ti invita al parco sabato e tu vuoi andare. Come rispondi?',
                    opts: [
                        { label: 'Sì, volentieri!', ok: true, msg: 'Esatto! "Sì, volentieri!" è la risposta cordiale perfetta!' },
                        { label: 'Buon compleanno!', ok: false, msg: 'Per accettare un invito si dice "Sì, volentieri!"!' }
                    ]
                },
                {
                    prompt: 'Quale verbo si usa con gli sport come calcio, pallavolo e basket?',
                    opts: [
                        { label: 'GIOCARE A (gioco a calcio)', ok: true, msg: 'Bravissimo! Con gli sport con la palla si usa GIOCARE A!' },
                        { label: 'MANGIARE A', ok: false, msg: 'Con gli sport di squadra si usa GIOCARE A!' }
                    ]
                }
            ],
            baseWorkbook: 'Scrivi 3 cose che ami fare nel tempo libero («Mi piace...») e 1 cosa che non ami fare («Non mi piace...»).',
            sfidaQuiz: [
                {
                    prompt: 'Non puoi partecipare a una festa sabato perché hai un impegno in famiglia. Come rifiuti gentilmente?',
                    opts: [
                        { label: 'Grazie dell\'invito, mi dispiace ma sabato non posso!', ok: true, msg: 'Perfetto! Ringrazi e spieghi con gentilezza!' },
                        { label: 'Non vengo, ciao.', ok: false, msg: 'Meglio usare sempre una formula gentile: Grazie, mi dispiace ma non posso!' }
                    ]
                },
                {
                    prompt: 'Quale frase è grammaticalmente corretta per parlare di un hobby abituale?',
                    opts: [
                        { label: 'Ogni martedì vado in piscina con mia sorella.', ok: true, msg: 'Ottimo! "Vado in piscina" è perfetto!' },
                        { label: 'Ogni martedì vado a piscina con mia sorella.', ok: false, msg: 'Con "piscina" si usa la preposizione IN: vado IN piscina!' }
                    ]
                }
            ],
            sfidaWorkbook: 'Scrivi un breve messaggio d\'invito (4 righe) per un pomeriggio di sport o musica di classe: giorno, ora, luogo e cosa portare.',
            icPrompt: 'Qual è la festa più importante nel tuo Paese d\'origine? Quale sport o gioco amavi fare con gli amici?',
            icStarters: [
                { text: 'Nel mio Paese la festa più bella è ... e festeggiamo con...', speak: 'Nel mio Paese la festa più bella si festeggia con musica e dolci.' },
                { text: 'Con i miei amici nel tempo libero giocavo spesso a...', speak: 'Con i miei amici nel tempo libero giocavo spesso all\'aperto.' }
            ],
            exitChallenge: 'Sfida lampo (+2 pt): «Invito lampo» — 2 studenti per squadra improvvisano un mini-invito di 3 battute (invito, ora/luogo, risposta)!'
        },
        {
            n: 10,
            pageId: 30020,
            mod: 3,
            modName: 'Mod. 3 · Territorio & Città',
            title: 'Il quartiere, la mappa e i percorsi',
            goal: 'Orientarsi sulla mappa del quartiere, nominare i servizi pubblici e dare/capire indicazioni stradali.',
            heroImage: 'assets/parla-con-me/quartiere_linea_chiara.jpg',
            heroAlt: 'Illustrazione Linea Chiara del quartiere con negozi e ragazzi',
            interactiveMap: true,
            gameId: 30005,
            gameLabel: '🧩 Apri Costruisci la Frase (Nel Quartiere)',
            quadernoPage: 1065,
            quadernoLabel: '📙 Scheda Q2 · Indicazioni Stradali',
            warmupPrompt: 'Robot in aula (15 min): uno studente guida un compagno bendato (o con il dito sulla LIM) dicendo «vai dritto, gira a destra, gira a sinistra, fermati!»; poi 2 turni di Costruisci la Frase.',
            warmupStarters: [
                { icon: '⬆️', word: 'Vai sempre dritto', sub: 'Proseguire', speak: 'Vai sempre dritto fino alla piazza.' },
                { icon: '↪️', word: 'Gira a destra / sinistra', sub: 'Cambiare strada', speak: 'Al semaforo gira a destra, poi gira a sinistra.' },
                { icon: '🦓', word: 'Attraversa sulle strisce', sub: 'Sicurezza stradale', speak: 'Attraversa la strada sulle strisce pedonali.' },
                { icon: '🗺️', word: 'Scusi, dov\'è la biblioteca?', sub: 'Chiedere strada', speak: 'Scusi, dov\'è la biblioteca comunale?' }
            ],
            vocab: [
                { icon: '🏫', word: 'Scuola', sub: 'Punto di partenza', speak: 'La scuola è su Via Roma.' },
                { icon: '📚', word: 'Biblioteca', sub: 'Di fronte al parco', speak: 'La biblioteca è a destra della piazza.' },
                { icon: '🌳', word: 'Parco pubblico', sub: 'Area verde', speak: 'Il parco è dietro la scuola.' },
                { icon: '🥐', word: 'Fornaio / Panificio', sub: 'All\'angolo della piazza', speak: 'Il fornaio è all\'angolo di Piazza Sole.' },
                { icon: '➕', word: 'Farmacia', sub: 'Vicino alla fermata', speak: 'La farmacia è vicino alla fermata dell\'autobus.' },
                { icon: '🚌', word: 'Fermata autobus', sub: 'Su Viale Stazione', speak: 'La fermata dell\'autobus è davanti alla farmacia.' }
            ],
            dialogueTitle: '💬 Come arrivo alla biblioteca dalla scuola?',
            dialogue: [
                { who: 'Sara', text: 'Scusa Marco, sai dov\'è la biblioteca del quartiere?' },
                { who: 'Marco', text: 'Certo! Esci dalla scuola, vai dritto fino a Piazza Sole.' },
                { who: 'Sara', text: 'Poi devo girare a destra o a sinistra?' },
                { who: 'Marco', text: 'Gira a destra dopo il fornaio: la biblioteca è proprio davanti al parco!' }
            ],
            baseQuiz: [
                {
                    prompt: 'Guarda la mappa del quartiere: dove si comprano le medicine se hai la febbre?',
                    opts: [
                        { label: 'In farmacia', ok: true, msg: 'Esatto! Le medicine si trovano in farmacia!' },
                        { label: 'Dal fornaio', ok: false, msg: 'Dal fornaio si compra il pane: le medicine sono in farmacia!' }
                    ]
                },
                {
                    prompt: 'Vuoi chiedere indicazioni a una persona per strada. Come inizi la frase?',
                    opts: [
                        { label: 'Scusi, dov\'è la fermata dell\'autobus?', ok: true, msg: 'Bravissimo! "Scusi, dov\'è..." è la formula educata e chiara!' },
                        { label: 'Ehi, fermata!', ok: false, msg: 'Con gli sconosciuti si inizia sempre con "Scusi, dov\'è...?"!' }
                    ]
                }
            ],
            baseWorkbook: 'Disegna una mini-mappa dal portone di casa tua alla scuola (o a un parco) segnando 3 punti di riferimento.',
            sfidaQuiz: [
                {
                    prompt: 'Sulla mappa: sei alla Scuola e vuoi andare al Fornaio passando da Piazza Sole. Quale indicazione è corretta?',
                    opts: [
                        { label: 'Vai dritto fino alla piazza e attraversa sulle strisce verso l\'angolo.', ok: true, msg: 'Perfetto! Indicazione precisa e sicura!' },
                        { label: 'Torna dentro la palestra e sali al terzo piano.', ok: false, msg: 'Per raggiungere il fornaio si esce su Via Roma e si va verso la piazza!' }
                    ]
                },
                {
                    prompt: 'Quale preposizione indica che due edifici si trovano uno davanti all\'altro ai due lati della via?',
                    opts: [
                        { label: 'Di fronte a', ok: true, msg: 'Esatto! "Di fronte a" significa proprio dall\'altro lato della strada!' },
                        { label: 'Dentro a', ok: false, msg: '"Dentro" significa all\'interno: davanti dall\'altro lato si dice "di fronte a"!' }
                    ]
                }
            ],
            sfidaWorkbook: 'Scrivi le indicazioni complete (4 passaggi) per andare dalla Scuola alla Farmacia o alla Biblioteca usando dritto, destra, sinistra, attraversa.',
            icPrompt: 'Com\'è fatto il quartiere o il villaggio da cui vieni? Qual era il luogo più frequentato da bambini e ragazzi?',
            icStarters: [
                { text: 'Nel mio quartiere d\'origine c\'era una grande ... dove...', speak: 'Nel mio quartiere d\'origine c\'era una piazza molto vivace.' },
                { text: 'Qui nel mio nuovo quartiere il posto che mi piace di più è...', speak: 'Qui nel mio nuovo quartiere mi piace molto il parco e la biblioteca.' }
            ],
            exitChallenge: 'Sfida lampo (+2 pt): «Navigatore sulla Mappa» — il prof sceglie partenza e arrivo sulla mappa SVG e le squadre guidano a voce senza errori!'
        },
        {
            n: 11,
            pageId: 30021,
            mod: 3,
            modName: 'Mod. 3 · Territorio & Città',
            title: 'Negozi, spesa, prezzi e dialoghi reali',
            goal: 'Riconoscere i negozi di quartiere, chiedere prezzi e quantità, leggere uno scontrino reale e pagare.',
            heroImage: 'assets/parla-con-me/negozi_mercato_linea_chiara.jpg',
            heroAlt: 'Illustrazione Linea Chiara del fornaio e banco frutta nel quartiere',
            gameId: 30003,
            gameLabel: '💣 Apri Bomba di Parole (Cibi & Negozi)',
            quadernoPage: 1052,
            quadernoLabel: '📙 Scheda Q2 · Fare la Spesa',
            warmupPrompt: 'Mercato in aula (15 min): mostriamo 4 prezzi alla LIM (€ 1,50 · € 2,20 · € 0,80 · € 5,00) e leggiamoli ad alta voce in euro e centesimi; poi 2 round di Bomba di Parole.',
            warmupStarters: [
                { icon: '💶', word: 'Quanto costa?', sub: 'Chiedere il prezzo', speak: 'Scusi, quanto costa un chilo di mele?' },
                { icon: '🥖', word: 'Vorrei mezzo chilo di...', sub: 'Chiedere quantità', speak: 'Buongiorno, vorrei mezzo chilo di pane.' },
                { icon: '🧾', word: 'Ecco lo scontrino e il resto', sub: 'Alla cassa', speak: 'Ecco lo scontrino e il resto, grazie!' },
                { icon: '🛍️', word: 'Posso pagare in contanti?', sub: 'Pagare al negozio', speak: 'Posso pagare in contanti o con la carta?' }
            ],
            vocab: [
                { icon: '🥖', word: 'Panificio / Fornaio', sub: 'Pane, pizza, focaccia', speak: 'Al panificio compro il pane caldo.' },
                { icon: '🍎', word: 'Fruttivendolo / Mercato', sub: 'Frutta e verdura fresca', speak: 'Al mercato compro frutta e verdura.' },
                { icon: '🛒', word: 'Supermercato', sub: 'Spesa completa', speak: 'Al supermercato uso il carrello e vado alla cassa.' },
                { icon: '📚', word: 'Cartoleria / Libreria', sub: 'Quaderni, penne, libri', speak: 'In cartoleria compro quaderni e matite.' },
                { icon: '⚖️', word: 'Un chilo · Un etto · Un litro', sub: 'Misure reali', speak: 'Un chilo di arance, due etti di formaggio, un litro di latte.' },
                { icon: '🧾', word: 'Scontrino · Prezzo · Resto', sub: 'Parole della cassa', speak: 'Controllo il prezzo, pago e prendo lo scontrino e il resto.' }
            ],
            dialogueTitle: '💬 Al mercato di quartiere (Scontrino: Mele € 2,40 + Pane € 1,60 = € 4,00)',
            dialogue: [
                { who: 'Negoziante', text: 'Buongiorno ragazzi! Cosa desiderate oggi?' },
                { who: 'Amina', text: 'Buongiorno! Vorrei un chilo di mele rosse e due panini, per favore.' },
                { who: 'Negoziante', text: 'Ecco qui! Le mele sono € 2,40 e il pane € 1,60: in tutto sono 4 euro.' },
                { who: 'Amina', text: 'Ecco una banconota da 5 euro. Grazie per il resto e buona giornata!' }
            ],
            baseQuiz: [
                {
                    prompt: 'Devi comprare un quaderno nuovo e due penne blu. In quale negozio vai?',
                    opts: [
                        { label: 'In cartoleria', ok: true, msg: 'Esatto! Quaderni e penne si comprano in cartoleria!' },
                        { label: 'Dal fruttivendolo', ok: false, msg: 'Dal fruttivendolo si vende frutta: per i quaderni vai in cartoleria!' }
                    ]
                },
                {
                    prompt: 'Sullo scontrino leggi: Pane € 1,50 + Succo € 1,50. Quanto spendi in totale?',
                    opts: [
                        { label: '3 euro (€ 3,00)', ok: true, msg: 'Bravissimo! 1,50 + 1,50 fa esattamente 3 euro!' },
                        { label: '10 euro (€ 10,00)', ok: false, msg: 'Somma i due prezzi: € 1,50 + € 1,50 = € 3,00!' }
                    ]
                }
            ],
            baseWorkbook: 'Scrivi una lista della spesa di 6 prodotti dividendoli tra Panificio, Fruttivendolo e Cartoleria.',
            sfidaQuiz: [
                {
                    prompt: 'Spendi € 3,50 e paghi con una banconota da € 5,00. Quanto resto devi ricevere?',
                    opts: [
                        { label: '€ 1,50 (un euro e cinquanta)', ok: true, msg: 'Perfetto! 5,00 meno 3,50 fa 1 euro e 50 centesimi!' },
                        { label: '€ 2,50 (due euro e cinquanta)', ok: false, msg: 'Calcola bene: 5,00 − 3,50 = € 1,50!' }
                    ]
                },
                {
                    prompt: 'Quale domanda usi per sapere il costo di più oggetti (es. le arance, plurale)?',
                    opts: [
                        { label: 'Quanto costano le arance?', ok: true, msg: 'Esatto! Con il plurale si usa COSTANO!' },
                        { label: 'Quanto costa le arance?', ok: false, msg: 'Le arance è plurale: si chiede "Quanto costano le arance?"!' }
                    ]
                }
            ],
            sfidaWorkbook: 'Scrivi un dialogo completo di 6 battute tra cliente e negoziante (saluto, 2 prodotti, prezzo, pagamento con resto, saluto finale).',
            icPrompt: 'Com\'è il mercato nel tuo Paese d\'origine? Si contratta il prezzo, ci sono bancarelle di spezie o negozi speciali?',
            icStarters: [
                { text: 'Nel mio Paese al mercato si trovano spesso...', speak: 'Nel mio Paese al mercato si trovano spezie, frutta fresca e tessuti.' },
                { text: 'La moneta del mio Paese si chiama...', speak: 'La moneta del mio Paese ha un nome e colori diversi dall\'euro.' }
            ],
            exitChallenge: 'Sfida lampo (+2 pt): «Alla cassa in 20 secondi» — il prof dà una lista da 2 articoli e una banconota, le squadre calcolano totale e resto in italiano!'
        },
        {
            n: 12,
            pageId: 30022,
            mod: 3,
            modName: 'Mod. 3 · Territorio & Città',
            title: 'Trasporti, meteo e stagioni in città',
            goal: 'Scegliere il mezzo di trasporto giusto, leggere un orario dei bus/treni e descrivere le previsioni meteo.',
            gameId: 30006,
            gameLabel: '🎯 Apri Lampo Visivo (Trasporti & Meteo)',
            quadernoPage: 1068,
            quadernoLabel: '📙 Scheda Q2 · I Trasporti',
            warmupPrompt: 'Previsioni in diretta (15 min): uno studente fa il «meteorologo alla LIM» mimando sole, pioggia, vento o neve; poi 4 turni di Lampo Visivo su trasporti e stagioni.',
            warmupStarters: [
                { icon: '🚌', word: 'Vado a scuola in autobus', sub: 'Mezzo pubblico', speak: 'Vado a scuola in autobus o a piedi.' },
                { icon: '🎫', word: 'Devo timbrare il biglietto', sub: 'Regola sui mezzi', speak: 'Quando salgo sul bus timbro sempre il biglietto.' },
                { icon: '🌧️', word: 'Oggi piove, prendo l\'ombrello', sub: 'Descrivere il meteo', speak: 'Oggi piove forte, prendo l\'ombrello!' },
                { icon: '🚆', word: 'A che ora parte il treno?', sub: 'Orari e binario', speak: 'Scusi, a che ora parte il treno per Firenze?' }
            ],
            vocab: [
                { icon: '🚌', word: 'Autobus · Tram · Metro', sub: 'Trasporti urbani', speak: 'Autobus, tram, metropolitana.' },
                { icon: '🚆', word: 'Treno · Stazione · Binario', sub: 'Viaggiare tra città', speak: 'Treno, stazione, binario tre, partenza, arrivo.' },
                { icon: '🚲', word: 'Bicicletta · A piedi', sub: 'Mobilità sostenibile', speak: 'In bicicletta, a piedi sulla pista ciclabile.' },
                { icon: '🎫', word: 'Biglietto · Abbonamento', sub: 'Titoli di viaggio', speak: 'Biglietto, abbonamento mensile, fermata.' },
                { icon: '☀️', word: 'Soleggiato · Nuvoloso · Ventoso', sub: 'Cielo e tempo', speak: 'Soleggiato, nuvoloso, ventoso.' },
                { icon: '🌧️', word: 'Pioggia · Neve · Temporale', sub: 'Precipitazioni', speak: 'Pioggia, neve, nebbia, temporale.' }
            ],
            dialogueTitle: '💬 Alla fermata del bus con la pioggia',
            dialogue: [
                { who: 'Lin', text: 'Guarda che nuvole scure! Sta iniziando a piovere.' },
                { who: 'Mateo', text: 'Meno male che ho l\'ombrello! A che ora passa il numero 12?' },
                { who: 'Lin', text: 'Leggo sul tabellone: arriva tra cinque minuti, alle 14:10.' },
                { who: 'Mateo', text: 'Hai l\'abbonamento nello zaino? Ricordiamoci di scendere alla quarta fermata!' }
            ],
            baseQuiz: [
                {
                    prompt: 'Scegli la preposizione corretta: «Ogni mattina vengo a scuola ___ piedi, mentre mio fratello viene ___ autobus.»',
                    opts: [
                        { label: 'a piedi / in autobus', ok: true, msg: 'Esatto! Si dice sempre A PIEDI e IN AUTOBUS / IN TRENO / IN BICI!' },
                        { label: 'in piedi / a autobus', ok: false, msg: 'Ricorda la regola d\'oro: A piedi, ma IN autobus!' }
                    ]
                },
                {
                    prompt: 'Sul tabellone in stazione leggi: «Treno per Roma · Binario 4 · Partenza 10:30». Dove devi andare?',
                    opts: [
                        { label: 'Al binario 4 prima delle 10:30', ok: true, msg: 'Bravissimo! Sai leggere benissimo il tabellone della stazione!' },
                        { label: 'Al binario 10 alle 4:00', ok: false, msg: 'Rileggi bene i numeri: Binario 4, partenza alle 10:30!' }
                    ]
                }
            ],
            baseWorkbook: 'Disegna 4 simboli del meteo (sole, nuvole, pioggia, neve) e scrivi accanto il mezzo di trasporto migliore per quel giorno.',
            sfidaQuiz: [
                {
                    prompt: 'Perché spostarsi a piedi o in bicicletta su tragitti brevi fa bene alla città?',
                    opts: [
                        { label: 'Non inquina l\'aria e fa bene alla salute', ok: true, msg: 'Perfetto! Mobilità sostenibile = aria pulita e movimento!' },
                        { label: 'Perché fa arrivare più traffico in centro', ok: false, msg: 'Bici e camminata riducono il traffico e l\'inquinamento!' }
                    ]
                },
                {
                    prompt: 'Quale parola indica il documento che ti permette di prendere l\'autobus tutto il mese senza comprare biglietti ogni giorno?',
                    opts: [
                        { label: 'L\'abbonamento mensile', ok: true, msg: 'Ottimo! L\'abbonamento vale per tutto il mese o l\'anno scolastico!' },
                        { label: 'Lo scontrino del bar', ok: false, msg: 'Per viaggiare tutto il mese serve l\'abbonamento!' }
                    ]
                }
            ],
            sfidaWorkbook: 'Scrivi un mini-bollettino meteo di 4 frasi per il weekend nella tua città e consiglia come vestirsi e come spostarsi.',
            icPrompt: 'Quali mezzi di trasporto si usano di più nella città o nel paese da cui vieni? Com\'è il meteo nella stagione che preferisci?',
            icStarters: [
                { text: 'Nel mio Paese ci si sposta spesso con...', speak: 'Nel mio Paese ci si sposta spesso in autobus, treno o bicicletta.' },
                { text: 'La stagione che amo di più è ... perché...', speak: 'La stagione che amo di più è la primavera perché c\'è il sole.' }
            ],
            exitChallenge: 'Sfida lampo (+2 pt): «Indovina il mezzo!» — una squadra descrive un trasporto in 2 indizi («viaggia sui binari, ha molti vagoni») e l\'altra indovina!'
        },
        {
            n: 13,
            pageId: 30023,
            mod: 4,
            modName: 'Mod. 4 · Studio & Traguardo',
            title: 'Leggere, capire e raccontare brevi storie',
            goal: 'Individuare personaggi, luogo, tempo e sequenza di un racconto (inizio, sviluppo, finale) e usare il passato prossimo.',
            gameId: 30005,
            gameLabel: '🧩 Apri Costruisci la Frase (Raccontare)',
            quadernoPage: 107,
            quadernoLabel: '📗 Antologia A1 · Episodio 1',
            warmupPrompt: 'Storia a staffetta (15 min): il prof dice l\'inizio («Ieri mattina un gatto curioso è entrato in cortile...») e ogni studente aggiunge 1 frase; poi 2 turni di Costruisci la Frase.',
            warmupStarters: [
                { icon: '📖', word: 'Chi? Dove? Quando?', sub: 'Le 3 domande chiave', speak: 'In una storia cerchiamo sempre chi, dove e quando.' },
                { icon: '⏳', word: 'Ieri ho visto / sono andato', sub: 'Passato prossimo', speak: 'Ieri sono andato al parco e ho visto uno scoiattolo.' },
                { icon: '🔗', word: 'All\'inizio · Poi · Alla fine', sub: 'Struttura narrativa', speak: 'All\'inizio c\'è un problema, poi trovano un\'idea, alla fine festeggiano.' },
                { icon: '💡', word: 'Secondo me la storia insegna...', sub: 'Esprimere opinioni', speak: 'Secondo me questa storia insegna il valore dell\'amicizia.' }
            ],
            vocab: [
                { icon: '🧑', word: 'Protagonista / Personaggi', sub: 'Chi vive la storia', speak: 'Il protagonista è il personaggio principale.' },
                { icon: '🗺️', word: 'Luogo e Tempo', sub: 'Dove e quando succede', speak: 'Ogni racconto ha un luogo e un tempo.' },
                { icon: '🎬', word: 'Inizio · Sviluppo · Finale', sub: 'Le 3 parti del racconto', speak: 'Inizio, sviluppo e finale.' },
                { icon: '⚡', word: 'Problema e Soluzione', sub: 'Il cuore dell\'avventura', speak: 'Il problema fa iniziare l\'avventura, poi arriva la soluzione.' },
                { icon: '🔙', word: 'Ho letto · Ho trovato · È arrivato', sub: 'Verbi al passato', speak: 'Ho letto, ho trovato, abbiamo scoperto, è arrivato.' },
                { icon: '✨', word: 'All\'improvviso / Finalmente', sub: 'Parole per coinvolgere', speak: 'All\'improvviso, dopo poco, finalmente!' }
            ],
            dialogueTitle: '📖 Mini-racconto originale: «La chiave nel cortile della scuola»',
            dialogue: [
                { who: 'Inizio', text: 'Ieri mattina, prima della campanella, Sofia ha trovato una piccola chiave d\'ottone vicino a un albero.' },
                { who: 'Sviluppo 1', text: 'Con il suo amico Omar ha chiesto al collaboratore scolastico e in segreteria di chi fosse.' },
                { who: 'Sviluppo 2', text: 'All\'improvviso il custode ha sorriso: era la chiave dell\'armadietto dei palloni da pallavolo!' },
                { who: 'Finale', text: 'Alla fine tutta la classe ha ringraziato Sofia e Omar e ha giocato una bellissima partita.' }
            ],
            baseQuiz: [
                {
                    prompt: 'Nel mini-racconto sopra, CHI ha trovato la chiave d\'ottone in cortile?',
                    opts: [
                        { label: 'Sofia', ok: true, msg: 'Esatto! Sofia ha trovato la chiave vicino a un albero!' },
                        { label: 'Il gatto del custode', ok: false, msg: 'Rileggi l\'inizio: la protagonista che trova la chiave è Sofia!' }
                    ]
                },
                {
                    prompt: 'Quale parola collega l\'ultima parte di una storia?',
                    opts: [
                        { label: 'Alla fine / Finalmente', ok: true, msg: 'Bravissimo! "Alla fine" introduce la conclusione della storia!' },
                        { label: 'Prima di iniziare', ok: false, msg: 'Per chiudere un racconto si usa "Alla fine" o "Finalmente"!' }
                    ]
                }
            ],
            baseWorkbook: 'Disegna il mini-racconto in 3 vignette (Inizio · Sviluppo · Finale) e scrivi una frase breve sotto ogni vignetta.',
            sfidaQuiz: [
                {
                    prompt: 'Qual è la forma corretta del passato prossimo nella frase: «Ieri noi ___ una storia emozionante»? ',
                    opts: [
                        { label: 'abbiamo letto', ok: true, msg: 'Perfetto! Il participio passato di leggere è LETTO: abbiamo letto!' },
                        { label: 'abbiamo legguto', ok: false, msg: 'Attenzione al participio irregolare: leggere → letto (abbiamo letto)!' }
                    ]
                },
                {
                    prompt: 'Perché il comportamento di Sofia e Omar nel racconto è un buon esempio per la classe?',
                    opts: [
                        { label: 'Hanno restituito subito l\'oggetto trovato aiutando tutta la scuola', ok: true, msg: 'Ottimo! Onestà e collaborazione migliorano la vita di classe!' },
                        { label: 'Hanno nascosto la chiave nello zaino', ok: false, msg: 'Sofia e Omar hanno portato la chiave al custode e aiutato tutti!' }
                    ]
                }
            ],
            sfidaWorkbook: 'Inventa un mini-racconto di 6 righe su un oggetto smarrito e ritrovato a scuola usando almeno 3 verbi al passato prossimo.',
            icPrompt: 'Ricordi una favola, una leggenda o un racconto tradizionale famoso nel tuo Paese d\'origine? Chi era il protagonista?',
            icStarters: [
                { text: 'Nel mio Paese c\'è una storia famosa che parla di...', speak: 'Nel mio Paese c\'è una storia tradizionale molto bella.' },
                { text: 'Questa storia insegna che è importante...', speak: 'Questa storia insegna che è importante aiutarsi a vicenda.' }
            ],
            exitChallenge: 'Sfida lampo (+2 pt): «Racconto in 3 parole» — il prof dà 3 parole (es. zaino, pioggia, sorriso) e ogni squadra inventa una mini-storia in 3 frasi!'
        },
        {
            n: 14,
            pageId: 30024,
            mod: 4,
            modName: 'Mod. 4 · Studio & Traguardo',
            title: 'Le parole dello studio (Storia, Geo, Scienze)',
            goal: 'Usare parole chiave, mappe concettuali, causa-effetto e scalette per studiare e fare una breve esposizione orale.',
            gameId: 30004,
            gameLabel: '🔤 Apri Fabbrica di Parole (Lessico Studio)',
            quadernoPage: 1107,
            quadernoLabel: '🔮 Scheda Q3 · Le Parole dello Studio',
            warmupPrompt: 'Sottolinea i 3 tesori (15 min): proiettiamo un mini-paragrafo di Scienze alla LIM e le due squadre scelgono le 3 parole chiave più importanti; poi 1 manche di Fabbrica di Parole.',
            warmupStarters: [
                { icon: '🔑', word: 'La parola chiave è...', sub: 'Trovare il concetto centrale', speak: 'La parola chiave di questo paragrafo è fotosintesi.' },
                { icon: '➡️', word: 'Perché / Quindi / Perciò', sub: 'Causa ed effetto', speak: 'La pianta riceve luce, perciò produce ossigeno.' },
                { icon: '🗺️', word: 'Mappa concettuale', sub: 'Collegare le idee', speak: 'Con la mappa concettuale colleghiamo le idee con frecce.' },
                { icon: '🎤', word: 'Oggi vi presento...', sub: 'Esposizione orale', speak: 'Buongiorno a tutti, oggi vi presento il ciclo dell\'acqua.' }
            ],
            vocab: [
                { icon: '🏛️', word: 'Fonte · Linea del tempo · Secolo', sub: 'Parole di Storia', speak: 'Fonte storica, linea del tempo, secolo, civiltà.' },
                { icon: '🌍', word: 'Carta · Legenda · Paesaggio', sub: 'Parole di Geografia', speak: 'Carta geografica, legenda, montagna, pianura, fiume.' },
                { icon: '🧪', word: 'Osservare · Ipotesi · Esperimento', sub: 'Parole di Scienze', speak: 'Osservare, ipotesi, esperimento, risultato.' },
                { icon: '🔑', word: 'Parola chiave · Paragrafo', sub: 'Capire il testo', speak: 'Dividi in paragrafi e sottolinea le parole chiave.' },
                { icon: '🪜', word: 'Scaletta · Schema · Riassunto', sub: 'Metodo di studio', speak: 'Prepara una scaletta, uno schema o un riassunto breve.' },
                { icon: '🔗', word: 'Prima · Perché · Quindi', sub: 'Connettivi logici', speak: 'Prima, poi, perché, quindi, invece.' }
            ],
            dialogueTitle: '🧪 Testo di studio guidato: «Il ciclo dell\'acqua in 4 passi»',
            dialogue: [
                { who: '1. Evaporazione', text: 'Il sole riscalda l\'acqua del mare e dei fiumi, perciò l\'acqua sale nell\'aria come vapore.' },
                { who: '2. Nuvole', text: 'In alto nel cielo l\'aria è più fredda, quindi il vapore si trasforma in goccioline e forma le nuvole.' },
                { who: '3. Pioggia', text: 'Quando le gocce diventano pesanti, cadono sulla terra come pioggia o neve.' },
                { who: '4. Ritorno', text: 'Infine l\'acqua scende nei fiumi e ritorna al mare, ricominciando il ciclo!' }
            ],
            baseQuiz: [
                {
                    prompt: 'Nel testo sul ciclo dell\'acqua, CHE COSA riscalda l\'acqua del mare facendola evaporare?',
                    opts: [
                        { label: 'Il sole', ok: true, msg: 'Esatto! Il calore del sole fa evaporare l\'acqua!' },
                        { label: 'La neve', ok: false, msg: 'Rileggi il passo 1: è il sole che riscalda l\'acqua!' }
                    ]
                },
                {
                    prompt: 'In quale materia scolastica si usano parole come «linea del tempo», «fonti» e «secolo»?',
                    opts: [
                        { label: 'Storia', ok: true, msg: 'Bravissimo! Linea del tempo e fonti sono parole chiave di Storia!' },
                        { label: 'Musica', ok: false, msg: 'Linea del tempo e fonti storiche appartengono a Storia!' }
                    ]
                }
            ],
            baseWorkbook: 'Disegna la mini-mappa del ciclo dell\'acqua in 4 caselle collegate da frecce: SOLE → NUVOLE → PIOGGIA → FIUMI E MARE.',
            sfidaQuiz: [
                {
                    prompt: 'Quale parola-legame indica una CONSEGUENZA (effetto) nella frase: «In alto l\'aria è fredda, ___ si formano le nuvole»?',
                    opts: [
                        { label: 'quindi / perciò', ok: true, msg: 'Perfetto! "Quindi" e "perciò" introducono la conseguenza!' },
                        { label: 'oppure', ok: false, msg: '"Oppure" indica una scelta: la conseguenza si esprime con QUINDI o PERCIÒ!' }
                    ]
                },
                {
                    prompt: 'Devi esporre un argomento di Geografia per 1 minuto davanti alla classe. Quale strategia ti aiuta di più?',
                    opts: [
                        { label: 'Seguire una scaletta con 3 parole chiave e parlare con calma', ok: true, msg: 'Ottimo! Una scaletta breve guida la memoria e rende chiara l\'esposizione!' },
                        { label: 'Leggere velocissimo senza alzare mai lo sguardo', ok: false, msg: 'Meglio usare una scaletta con 3 punti chiave e guardare chi ascolta!' }
                    ]
                }
            ],
            sfidaWorkbook: 'Prepara una scaletta di 3 punti su un argomento di Storia, Geografia o Scienze che stai studiando in classe e provala a voce con un compagno.',
            icPrompt: 'Qual è la materia di studio che ti piace di più? Nel tuo Paese quali strumenti usavate per studiare (mappe, schemi, quaderni)?',
            icStarters: [
                { text: 'La materia che mi appassiona di più è ... perché...', speak: 'La materia che mi appassiona di più è geografia perché amo le carte.' },
                { text: 'Per ricordare bene una lezione io di solito...', speak: 'Per ricordare bene una lezione io faccio uno schema colorato.' }
            ],
            exitChallenge: 'Sfida lampo (+2 pt): «Esposizione in 30 secondi» — 1 volontario per squadra spiega il ciclo dell\'acqua in 4 passi usando «prima, poi, quindi, infine»!'
        },
        {
            n: 15,
            pageId: 30025,
            mod: 4,
            modName: 'Mod. 4 · Studio & Traguardo',
            title: 'Torneo Finale & Portfolio L2 (Traguardo 30 Ore)',
            goal: 'Celebrare i progressi delle 30 ore con il Gran Torneo a squadre sui 4 giochi e completare il Portfolio L2 «Cosa so fare in italiano!».',
            isPortfolioFinal: true,
            gameId: 30003,
            gameLabel: '🏆 Avvia Gran Torneo · Bomba di Parole',
            quadernoPage: 1045,
            quadernoLabel: '📘 Verifica Completa A1 (Q1)',
            warmupPrompt: 'Gran Torneo Finale (40 min): 1 round per ciascuno dei 4 giochi della Regia (💣 Bomba · 🔤 Fabbrica · 🧩 Frase · 🎯 Lampo)! Tutti i punti si sommano sul podio finale.',
            warmupStarters: [
                { icon: '💣', word: 'Tappa 1 · Bomba di Parole', sub: 'Lessico veloce (30003)', speak: 'Prima tappa del torneo: Bomba di Parole!' },
                { icon: '🔤', word: 'Tappa 2 · Fabbrica di Parole', sub: 'Lettere + ⭐ (30004)', speak: 'Seconda tappa del torneo: Fabbrica di Parole!' },
                { icon: '🧩', word: 'Tappa 3 · Costruisci la Frase', sub: 'Sintassi in squadra (30005)', speak: 'Terza tappa del torneo: Costruisci la Frase!' },
                { icon: '🎯', word: 'Tappa 4 · Lampo Visivo', sub: 'Intruso & Vero/Falso (30006)', speak: 'Quarta tappa del torneo: Lampo Visivo!' }
            ],
            vocab: [
                { icon: '👋', word: 'Presentarmi e salutare', sub: 'Modulo 1 · Traguardo', speak: 'So presentarmi, salutare e parlare della mia famiglia.' },
                { icon: '🏫', word: 'Capire le consegne', sub: 'Modulo 1 · Traguardo', speak: 'Capisco le 10 parole-consegna e l\'orario scolastico.' },
                { icon: '⏰', word: 'Raccontare la giornata', sub: 'Modulo 2 · Traguardo', speak: 'So raccontare la mia giornata, i pasti e come mi sento.' },
                { icon: '🗺️', word: 'Orientarmi nel quartiere', sub: 'Modulo 3 · Traguardo', speak: 'So leggere una mappa, fare la spesa e chiedere indicazioni.' },
                { icon: '📖', word: 'Leggere e studiare', sub: 'Modulo 4 · Traguardo', speak: 'So trovare parole chiave, fare schemi e raccontare storie.' },
                { icon: '🌍', word: 'Condividere le culture', sub: 'Ponte interculturale', speak: 'So raccontare le tradizioni del mio Paese in italiano!' }
            ],
            dialogueTitle: '🏆 Gran Finale: Le 4 Sfide del Torneo di Classe',
            dialogue: [
                { who: 'Round 1 (Bomba)', text: 'Ogni squadra raccoglie parole di scuola, cibo, casa e città: ogni parola vale +1 punto!' },
                { who: 'Round 2 (Fabbrica)', text: 'Con le 8 lettere LIM costruiamo parole italiane: +1 Base, +2 Sfida e +1 con la Stella d\'Oro!' },
                { who: 'Round 3 (Frase)', text: 'Riordiniamo insieme una frase Base e una frase Sfida leggendola forte e chiaro.' },
                { who: 'Round 4 (Lampo)', text: 'Sfida finale di Intruso e Vero/Falso: poi tutti sul Podio e consegna del Portfolio L2!' }
            ],
            baseQuiz: [
                {
                    prompt: 'Domanda del Gran Torneo (Base ⭐): Come chiedi in modo educato di ripetere una parola?',
                    opts: [
                        { label: 'Puoi ripetere più piano, per favore?', ok: true, msg: 'Bravissimo! Un punto d\'oro per la tua padronanza in classe!' },
                        { label: 'Arrivederci a lunedì!', ok: false, msg: 'Per chiedere di ripetere si dice: Puoi ripetere più piano, per favore?' }
                    ]
                },
                {
                    prompt: 'Domanda del Gran Torneo (Base ⭐): Completa correttamente: «Io ___ tredici anni e vado a scuola ___ piedi.»',
                    opts: [
                        { label: 'ho / a', ok: true, msg: 'Perfetto! Ho tredici anni e vado a scuola a piedi!' },
                        { label: 'sono / in', ok: false, msg: 'Ricorda: età con AVERE (ho) e spostamento A piedi!' }
                    ]
                }
            ],
            baseWorkbook: 'Sul tuo quaderno: scrivi le 5 parole italiane più belle che hai imparato in questo corso di 30 ore e fai un piccolo disegno accanto.',
            sfidaQuiz: [
                {
                    prompt: 'Domanda del Gran Torneo (Sfida ⭐⭐): Quale frase collega correttamente causa ed effetto?',
                    opts: [
                        { label: 'Abbiamo lavorato insieme con impegno, perciò oggi parliamo italiano con sicurezza!', ok: true, msg: 'STRAORDINARIO! Frase perfetta e traguardo meritato!' },
                        { label: 'Abbiamo lavorato insieme, invece ieri domani.', ok: false, msg: 'Per collegare causa ed effetto usa PERCIÒ / QUINDI!' }
                    ]
                },
                {
                    prompt: 'Domanda del Gran Torneo (Sfida ⭐⭐): Scegli il plurale e l\'accordo esatti: «In classe ___ molti compagni ___.»',
                    opts: [
                        { label: 'ci sono / gentili', ok: true, msg: 'Perfetto! Ci sono (plurale) + compagni gentili!' },
                        { label: 'c\'è / gentile', ok: false, msg: 'Con "molti compagni" (plurale) serve CI SONO e GENTILI!' }
                    ]
                }
            ],
            sfidaWorkbook: 'Scrivi una breve lettera (6 righe) a un nuovo studente che arriverà il prossimo anno: dagli 3 consigli utili per imparare l\'italiano!',
            icPrompt: 'Qual è la parola o l\'esperienza più bella di queste 30 ore insieme? Cosa vuoi condividere della tua cultura con tutta la classe?',
            icStarters: [
                { text: 'In questo corso ho imparato a ... e sono felice di...', speak: 'In questo corso ho imparato a parlare italiano e sono felice!' },
                { text: 'Ringrazio la mia classe e nella mia lingua dico "..."', speak: 'Grazie a tutta la classe per questo bellissimo percorso insieme!' }
            ],
            exitChallenge: 'Premiazione Finale (+5 pt Fair Play a entrambe le squadre!): celebra il podio e completa il Portfolio L2 «Cosa so fare in italiano!»'
        }
    ];

    var PORTFOLIO_ITEMS = [
        '👋 So salutare, presentarmi e parlare della mia famiglia.',
        '🏫 Capisco le 10 parole-consegna, l\'orario e le materie.',
        '⏰ So raccontare la mia giornata, i cibi e come mi sento.',
        '🗺️ So orientarmi nel quartiere, fare la spesa e usare i mezzi.',
        '📖 So leggere una breve storia e trovare le parole chiave.',
        '🌍 So raccontare tradizioni e abitudini del mio Paese in italiano.'
    ];

    var mapActiveMsg = 'Tocca un luogo sulla mappa per ascoltare il nome e il percorso dalla Scuola!';

    function renderNeighborhoodSvgMap() {
        var landmarks = [
            { id: 'scuola', x: 24, y: 20, w: 120, h: 46, fill: '#dbeafe', stroke: '#1d4ed8', icon: '🏫', name: 'SCUOLA', dir: 'Partenza: Scuola Secondaria di I grado su Via Roma.' },
            { id: 'parco', x: 24, y: 118, w: 120, h: 50, fill: '#dcfce7', stroke: '#15803d', icon: '🌳', name: 'PARCO', dir: 'Dalla Scuola attraversa Via Roma e scendi dritto: arrivi al Parco!' },
            { id: 'fornaio', x: 192, y: 20, w: 118, h: 46, fill: '#fef3c7', stroke: '#b45309', icon: '🥐', name: 'FORNAIO', dir: 'Dalla Scuola vai dritto verso Piazza Sole: il Fornaio è all\'angolo a sinistra!' },
            { id: 'biblioteca', x: 356, y: 20, w: 124, h: 46, fill: '#ede9fe', stroke: '#6d28d9', icon: '📚', name: 'BIBLIOTECA', dir: 'Vai dritto oltre Piazza Sole e gira a destra dopo il Fornaio: ecco la Biblioteca!' },
            { id: 'farmacia', x: 356, y: 118, w: 124, h: 50, fill: '#fee2e2', stroke: '#b91c1c', icon: '➕', name: 'FARMACIA', dir: 'Dalla Piazza gira a destra su Viale Stazione: la Farmacia è accanto alla fermata!' },
            { id: 'bus', x: 192, y: 122, w: 118, h: 46, fill: '#cffafe', stroke: '#0e7490', icon: '🚌', name: 'BUS 12', dir: 'Attraversa Piazza Sole sulle strisce pedonali: la fermata del Bus 12 è proprio davanti!' }
        ];
        var svg = '<svg class="c30l-map-svg" viewBox="0 0 500 185" role="img" aria-label="Mappa interattiva del quartiere">' +
            '<rect x="0" y="0" width="500" height="185" fill="#f1f5f9"/>' +
            '<rect x="0" y="76" width="500" height="32" fill="#cbd5e1"/>' +
            '<line x1="10" y1="92" x2="490" y2="92" stroke="#ffffff" stroke-width="2.5" stroke-dasharray="10,8"/>' +
            '<rect x="158" y="0" width="24" height="185" fill="#cbd5e1"/>' +
            '<rect x="322" y="0" width="24" height="185" fill="#cbd5e1"/>' +
            '<circle cx="250" cy="92" r="21" fill="#fde68a" stroke="#d97706" stroke-width="2"/>' +
            '<text x="250" y="96" text-anchor="middle" font-size="10" font-weight="900" fill="#78350f">PIAZZA</text>' +
            '<text x="82" y="96" text-anchor="middle" font-size="9" font-weight="800" fill="#334155">VIA ROMA</text>' +
            '<text x="415" y="96" text-anchor="middle" font-size="9" font-weight="800" fill="#334155">VIALE STAZIONE</text>';
        for (var i = 0; i < landmarks.length; i++) {
            var lm = landmarks[i];
            svg += '<g class="c30l-map-node" onclick="PARLA_C30_LEZ.tapMap(\'' + jsEsc(lm.name + ': ' + lm.dir) + '\')">' +
                '<rect x="' + lm.x + '" y="' + lm.y + '" width="' + lm.w + '" height="' + lm.h + '" rx="9" fill="' + lm.fill + '" stroke="' + lm.stroke + '" stroke-width="2.2"/>' +
                '<text x="' + (lm.x + lm.w / 2) + '" y="' + (lm.y + 21) + '" text-anchor="middle" font-size="16">' + lm.icon + '</text>' +
                '<text x="' + (lm.x + lm.w / 2) + '" y="' + (lm.y + 38) + '" text-anchor="middle" font-size="11" font-weight="900" fill="#0f172a">' + lm.name + '</text>' +
            '</g>';
        }
        svg += '</svg>';
        return svg;
    }

    /* ----------------------------------------------------------------------
       3. MOTORE A 3 SLIDE REALI PER LEZIONE (NAVIGATE CON LE FRECCE < >)
       ZERO TAB INTERNI · CONSEGNA SEMPRE IN ALTO · MAX ESERCIZI & GUIDE
       ---------------------------------------------------------------------- */
    function renderSlide1(lesson, ctx) {
        var vocHtml = '<div class="c30l-vocab-grid">';
        for (var v = 0; v < lesson.vocab.length; v++) {
            var vc = lesson.vocab[v];
            vocHtml += '<div class="c30l-vocab-item px-chip-btn" role="button" tabindex="0" onclick="speakWord(\'' + jsEsc(vc.speak) + '\', this)">' +
                '<span class="c30l-vocab-ico">' + vc.icon + '</span>' +
                '<div style="flex:1;min-width:0;">' +
                    '<strong class="c30l-vocab-word" style="display:block;">' + hEsc(vc.word) + '</strong>' +
                    '<span class="c30l-vocab-sub px-chip-sub" style="display:block;">' + hEsc(vc.sub) + '</span>' +
                '</div>' +
            '</div>';
        }
        vocHtml += '</div>';

        var dialHtml = '<div class="c30l-dial-list">';
        for (var d = 0; d < lesson.dialogue.length; d++) {
            var dl = lesson.dialogue[d];
            dialHtml += '<div class="c30l-dial-line' + (d % 2 === 1 ? ' alt' : '') + '" role="button" tabindex="0" onclick="speakWord(\'' + jsEsc(dl.text) + '\', this)">' +
                '<i class="ph ph-speaker-high audio-tap-icon" style="color:' + (d % 2 === 1 ? '#0f766e' : '#0284c7') + ';flex-shrink:0;margin-top:2px;"></i>' +
                '<span style="flex:1;"><strong>' + hEsc(dl.who) + ':</strong> ' + hEsc(dl.text) + '</span>' +
            '</div>';
        }
        dialHtml += '</div>';

        var subTxt = lesson.interactiveMap
            ? 'Tocca un edificio sulla mappa per ascoltare il nome e le indicazioni stradali, poi leggete insieme il dialogo:'
            : 'Tocca le parole visive e le battute del dialogo per ascoltare la pronuncia e leggere insieme alla LIM:';

        var mainBody = '';
        if (lesson.interactiveMap) {
            var dialCompact = '<div style="display:flex;flex-direction:column;gap:6px;">';
            for (var dm = 0; dm < lesson.dialogue.length; dm++) {
                var dlm = lesson.dialogue[dm];
                dialCompact += '<div class="c30l-dial-line' + (dm % 2 === 1 ? ' alt' : '') + '" style="padding:6px 10px;font-size:0.88rem;" role="button" tabindex="0" onclick="speakWord(\'' + jsEsc(dlm.text) + '\', this)">' +
                    '<i class="ph ph-speaker-high audio-tap-icon" style="color:' + (dm % 2 === 1 ? '#0f766e' : '#0284c7') + ';flex-shrink:0;margin-top:2px;"></i>' +
                    '<span style="flex:1;"><strong>' + hEsc(dlm.who) + ':</strong> ' + hEsc(dlm.text) + '</span>' +
                '</div>';
            }
            dialCompact += '</div>';
            mainBody =
                '<div class="c30l-card" style="padding:10px 14px;gap:8px;">' +
                    '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
                        '<span style="font-size:0.92rem;font-weight:900;color:#0f766e;">🗺️ Mappa Interattiva del Quartiere</span>' +
                        '<span id="c30l-map-msg" style="font-size:0.84rem;font-weight:800;color:#0369a1;background:#e0f2fe;padding:4px 12px;border-radius:999px;">' + hEsc(mapActiveMsg) + '</span>' +
                    '</div>' +
                    '<div class="c30l-map-wrap">' +
                        renderNeighborhoodSvgMap() +
                        '<div style="display:flex;flex-direction:column;gap:6px;">' +
                            '<div style="font-size:0.88rem;font-weight:900;color:#0369a1;">' + hEsc(lesson.dialogueTitle) + '</div>' +
                            dialCompact +
                        '</div>' +
                    '</div>' +
                '</div>';
        } else if (lesson.heroImage) {
            mainBody =
                '<div class="c30l-card" style="padding:9px 12px;gap:8px;">' +
                    '<div class="c30l-scene-row">' +
                        '<img class="c30l-scene-img" src="' + hEsc(lesson.heroImage) + '" alt="' + hEsc(lesson.heroAlt || lesson.title) + '" onerror="this.style.display=\'none\'">' +
                        '<div style="flex:1;min-width:0;">' + vocHtml + '</div>' +
                    '</div>' +
                '</div>' +
                '<div class="c30l-card" style="padding:9px 12px;gap:6px;">' +
                    '<div style="font-size:0.9rem;font-weight:900;color:#0369a1;">' + hEsc(lesson.dialogueTitle) + '</div>' +
                    dialHtml +
                '</div>';
        } else {
            mainBody =
                '<div class="c30l-card" style="padding:10px 14px;gap:8px;">' +
                    vocHtml +
                '</div>' +
                '<div class="c30l-card" style="padding:10px 14px;gap:7px;">' +
                    '<div style="font-size:0.92rem;font-weight:900;color:#0369a1;">' + hEsc(lesson.dialogueTitle) + '</div>' +
                    dialHtml +
                '</div>';
        }

        return ctx.renderSheetHeader('Lezione ' + lesson.n + ' · ' + lesson.title, ctx.pageId) +
            '<p class="page-subheadline c30l-sub">' + hEsc(subTxt) + '</p>' +
            '<div class="c30l-shell">' + mainBody + '</div>';
    }

    function renderSlide2(lesson, ctx) {
        function renderTrackQuiz(trackKey, list) {
            var out = '';
            for (var i = 0; i < list.length; i++) {
                var q = list[i];
                var qKey = 'L' + lesson.n + '_' + trackKey + '_' + i;
                var fb = quizFeedback[qKey] || null;
                out += '<div class="c30l-qbox">' +
                    '<div class="c30l-qprompt">' + hEsc((i + 1) + '. ' + q.prompt) + '</div>' +
                    '<div class="c30l-qopts">';
                for (var j = 0; j < q.opts.length; j++) {
                    var op = q.opts[j];
                    var btnCls = 'c30l-qbtn';
                    if (fb && fb.picked === j) btnCls += op.ok ? ' is-ok' : ' is-ko';
                    out += '<button type="button" class="' + btnCls + '" onclick="PARLA_C30_LEZ.answerQuiz(' + lesson.n + ',\'' + qKey + '\',' + j + ',' + (op.ok ? 'true' : 'false') + ',\'' + jsEsc(op.msg) + '\')">' + hEsc(op.label) + '</button>';
                }
                out += '</div>' +
                    (fb ? ('<div class="c30l-qfb" style="color:' + (fb.ok ? '#15803d' : '#b91c1c') + ';">' + hEsc(fb.msg) + '</div>') : '') +
                '</div>';
            }
            return out;
        }

        return ctx.renderSheetHeader('Lezione ' + lesson.n + ' · Esercizi in Classe', ctx.pageId) +
            '<p class="page-subheadline c30l-sub">Scegliete insieme alla LIM la risposta corretta (Percorso Base ⭐ a sinistra, Percorso Sfida ⭐⭐ a destra):</p>' +
            '<div class="c30l-shell">' +
                '<div class="c30l-two-col">' +
                    '<div class="c30l-track base">' +
                        '<div class="c30l-track-head" style="color:#0369a1;"><span>⭐ Percorso Base (Pre-A1)</span><span style="font-size:0.74rem;background:#e0f2fe;padding:2px 8px;border-radius:999px;">Guidato</span></div>' +
                        renderTrackQuiz('base', lesson.baseQuiz) +
                        '<div class="c30l-wb-note"><strong>📓 Guida Quaderno:</strong> ' + hEsc(lesson.baseWorkbook) + '</div>' +
                    '</div>' +
                    '<div class="c30l-track sfida">' +
                        '<div class="c30l-track-head" style="color:#92400e;"><span>⭐⭐ Percorso Sfida (A1)</span><span style="font-size:0.74rem;background:#fef3c7;padding:2px 8px;border-radius:999px;">Autonomia</span></div>' +
                        renderTrackQuiz('sfida', lesson.sfidaQuiz) +
                        '<div class="c30l-wb-note"><strong>📓 Guida Quaderno:</strong> ' + hEsc(lesson.sfidaWorkbook) + '</div>' +
                    '</div>' +
                '</div>' +
            '</div>';
    }

    function renderSlide3(lesson, ctx) {
        var st = getCoreState();
        var isDone = !!(st.completedLessons && st.completedLessons[lesson.n]);

        var startersHtml = '<div class="c30l-starters-grid">';
        for (var s = 0; s < lesson.warmupStarters.length; s++) {
            var ws = lesson.warmupStarters[s];
            startersHtml += '<div class="c30l-vocab-item px-chip-btn" role="button" tabindex="0" onclick="speakWord(\'' + jsEsc(ws.speak) + '\', this)">' +
                '<span class="c30l-vocab-ico">' + ws.icon + '</span>' +
                '<div style="flex:1;min-width:0;">' +
                    '<strong class="c30l-vocab-word" style="display:block;">' + hEsc(ws.word) + '</strong>' +
                    '<span class="c30l-vocab-sub px-chip-sub" style="display:block;">' + hEsc(ws.sub) + '</span>' +
                '</div>' +
            '</div>';
        }
        startersHtml += '</div>';

        var middleBlock = '';
        if (lesson.isPortfolioFinal) {
            var pChecks = st.portfolioChecks || {};
            var pDoneCount = 0;
            var portHtml = '<div class="c30l-port-grid">';
            for (var pi = 0; pi < PORTFOLIO_ITEMS.length; pi++) {
                var chk = !!pChecks[pi];
                if (chk) pDoneCount++;
                portHtml += '<button type="button" class="c30l-port-item' + (chk ? ' checked' : '') + '" onclick="PARLA_C30_LEZ.togglePortfolio(' + pi + ')">' +
                    '<span style="font-size:1.1rem;">' + (chk ? '✅' : '⬜') + '</span>' +
                    '<span style="flex:1;">' + hEsc(PORTFOLIO_ITEMS[pi]) + '</span>' +
                '</button>';
            }
            portHtml += '</div>';
            middleBlock =
                '<div class="c30l-card" style="padding:10px 14px;gap:7px;background:#fffbeb;border-color:#d97706;">' +
                    '<div style="font-size:0.96rem;font-weight:900;color:#78350f;">🎓 Portfolio L2 · Cosa so fare dopo 30 ore! (' + pDoneCount + '/6)</div>' +
                    portHtml +
                '</div>';
        } else {
            var icStartersHtml = '<div class="c30l-ic-starters">';
            for (var c = 0; c < lesson.icStarters.length; c++) {
                var ic = lesson.icStarters[c];
                icStartersHtml += '<div class="c30l-ic-chip px-intercultural-chip" role="button" tabindex="0" onclick="speakWord(\'' + jsEsc(ic.speak) + '\', this)">' +
                    '<i class="ph ph-speaker-high audio-tap-icon" style="color:#b45309;flex-shrink:0;"></i>' +
                    '<span>' + hEsc(ic.text) + '</span>' +
                '</div>';
            }
            icStartersHtml += '</div>';

            var icInner =
                '<div style="flex:1;min-width:220px;display:flex;flex-direction:column;gap:7px;">' +
                    '<span class="c30l-ic-badge px-intercultural-badge">🌍 E tu nel tuo Paese?</span>' +
                    '<div class="c30l-ic-q px-intercultural-q">' + hEsc(lesson.icPrompt) + '</div>' +
                    icStartersHtml +
                '</div>';

            middleBlock = '<div class="c30l-ic-box">' +
                (lesson.interactiveMap && lesson.heroImage
                    ? '<div class="c30l-scene-row"><img class="c30l-scene-img" src="' + hEsc(lesson.heroImage) + '" alt="' + hEsc(lesson.heroAlt || lesson.title) + '" onerror="this.style.display=\'none\'">' + icInner + '</div>'
                    : icInner) +
            '</div>';
        }

        return ctx.renderSheetHeader('Lezione ' + lesson.n + ' · Guida, Intercultura & Gioco', ctx.pageId) +
            '<p class="page-subheadline c30l-sub">Ripassate le espressioni chiave, confrontatevi nel box interculturale, avviate il gioco 50/50 o segnate la lezione svolta:</p>' +
            '<div class="c30l-shell">' +
                startersHtml +
                middleBlock +
                '<div class="c30l-exit-box">' +
                    '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">' +
                        '<button type="button" class="c30-btn c30-btn-primary c30-btn-sm" onclick="PARLA_C30.jumpTo(' + lesson.gameId + ')">' + hEsc(lesson.gameLabel) + '</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.jumpTo(' + lesson.quadernoPage + ')">' + hEsc(lesson.quadernoLabel) + ' →</button>' +
                    '</div>' +
                    '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">' +
                        '<button type="button" class="c30-btn c30-btn-sm ' + (isDone ? 'c30-btn-primary' : '') + '" id="c30l-done-btn" onclick="PARLA_C30_LEZ.toggleDone(' + lesson.n + ')">' + (isDone ? '✅ Lezione Svolta' : '☑️ Segna Lezione Svolta') + '</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.jumpTo(30001)">🏠 Regia</button>' +
                    '</div>' +
                '</div>' +
            '</div>';
    }

    /* ----------------------------------------------------------------------
       3B. MOTORE LEZIONI 90 MIN: SCHEDA AVVIA + TEMI SFOGLIABILI (< >) + AUTO-TIMER
       ---------------------------------------------------------------------- */
    var embedRuns = {};
    var embedDurations = {};
    var embedTimer = null;

    function stopEmbedTimer() {
        if (embedTimer) { clearInterval(embedTimer); embedTimer = null; }
    }

    function speakSafe(text) {
        if (typeof window.speakWord === 'function' && text) {
            try { window.speakWord(text); } catch (e) {}
        }
    }

    function playTimeUpChime() {
        try {
            var AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return;
            var ctx = new AC();
            var now = ctx.currentTime;
            var notes = [660, 523.25];
            for (var i = 0; i < notes.length; i++) {
                var osc = ctx.createOscillator();
                var gain = ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(notes[i], now + i * 0.22);
                gain.gain.setValueAtTime(0.18, now + i * 0.22);
                gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.22 + 0.32);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now + i * 0.22);
                osc.stop(now + i * 0.22 + 0.34);
            }
        } catch (e) {}
    }

    function addTeamPoints(team, delta) {
        var st = getCoreState();
        if (team === 'blu') st.scoreBlue = Math.max(0, (parseInt(st.scoreBlue, 10) || 0) + delta);
        else st.scoreRed = Math.max(0, (parseInt(st.scoreRed, 10) || 0) + delta);
        saveCoreState();
    }

    function getGameDurationOptions(type) {
        if (type === 'bomba') return [30, 45, 60];
        if (type === 'lampo') return [15, 25, 35];
        return [45, 60, 90];
    }

    function getDefaultDuration(type) {
        if (type === 'bomba') return 45;
        if (type === 'lampo') return 25;
        return 60;
    }

    function getLessonDuration(n, type) {
        return embedDurations[n] || getDefaultDuration(type);
    }

    function getRoundList(g) {
        if (!g) return [];
        if (g.type === 'bomba') return g.rounds || [];
        if (g.type === 'fabbrica') return g.sets || [];
        if (g.type === 'frase') return g.duels || [];
        return g.items || [];
    }

    function runKey(n, rIdx) { return n + '_' + rIdx; }

    function createFreshRun(n, game) {
        var dur = getLessonDuration(n, game.type);
        if (game.type === 'bomba') {
            return { duration: dur, remaining: dur, started: false, running: false, expired: false, pickedBlu: {}, pickedRed: {}, wordsBlu: [], wordsRed: [], roundBlu: 0, roundRed: 0 };
        }
        if (game.type === 'fabbrica') {
            return { duration: dur, remaining: dur, started: false, running: false, expired: false, usedBlu: [], usedRed: [], wordsBlu: [], wordsRed: [], usedWords: {}, roundBlu: 0, roundRed: 0, fbBlu: { type: 'info', text: 'Tocca le lettere e premi ✓' }, fbRed: { type: 'info', text: 'Tocca le lettere e premi ✓' } };
        }
        if (game.type === 'frase') {
            return { duration: dur, remaining: dur, started: false, running: false, expired: false, placedBlu: [], placedRed: [], solvedBlu: false, solvedRed: false, roundBlu: 0, roundRed: 0, fbBlu: { type: 'info', text: 'Tocca i sintagmi in ordine!' }, fbRed: { type: 'info', text: 'Tocca i sintagmi in ordine!' } };
        }
        return { duration: dur, remaining: dur, started: false, running: false, expired: false, winner: null, pickedBlu: null, pickedRed: null, fbBlu: { type: 'info', text: 'Pronti a toccare!' }, fbRed: { type: 'info', text: 'Pronti a toccare!' } };
    }

    function getEmbedRun(n, rIdx, game) {
        var k = runKey(n, rIdx);
        if (!embedRuns[k]) embedRuns[k] = createFreshRun(n, game);
        return embedRuns[k];
    }

    function buildExpiredSummary(g, rIdx, run, bluName, redName) {
        if (g.type === 'lampo') {
            var item = (g.items || [])[rIdx];
            var exp = item ? item.explain : '';
            if (run.winner === 'blu') return '🏆 Vince ' + bluName + '! ' + exp;
            if (run.winner === 'rossa') return '🏆 Vince ' + redName + '! ' + exp;
            return 'Nessuna risposta in tempo · Soluzione: ' + exp;
        }
        var b = run.roundBlu || 0;
        var r = run.roundRed || 0;
        if (b > r) return '🏆 Vince ' + bluName + ' (+' + b + ' vs +' + r + ')!';
        if (r > b) return '🏆 Vince ' + redName + ' (+' + r + ' vs +' + b + ')!';
        return '🤝 Pareggio (+' + b + ' a +' + r + ')!';
    }

    function renderRichLaunch(lesson, rich, ctx) {
        stopEmbedTimer();
        var g = rich.game;
        var st = getCoreState();
        var bluName = st.teamBlueName || 'Squadra Blu';
        var redName = st.teamRedName || 'Squadra Rossa';
        var scoreB = parseInt(st.scoreBlue, 10) || 0;
        var scoreR = parseInt(st.scoreRed, 10) || 0;
        var roundsCount = getRoundList(g).length;
        var durOpts = getGameDurationOptions(g.type);
        var curDur = getLessonDuration(lesson.n, g.type);
        var gameIco = (g.type === 'bomba') ? '💣' : ((g.type === 'fabbrica') ? '🔤' : ((g.type === 'frase') ? '🧩' : '🎯'));
        var unitWord = (g.type === 'bomba') ? 'Temi' : ((g.type === 'fabbrica') ? 'Set di lettere' : ((g.type === 'frase') ? 'Sfide' : 'Round'));

        var durPills = '';
        for (var i = 0; i < durOpts.length; i++) {
            var sec = durOpts[i];
            durPills += '<button type="button" class="c30l-dur-pill' + (curDur === sec ? ' active' : '') + '" onclick="PARLA_C30_LEZ.setLessonDuration(' + lesson.n + ',' + sec + ')">⏱ ' + sec + 's</button>';
        }

        return ctx.renderSheetHeader('Lezione ' + lesson.n + ' · Pronti al Gioco 50/50', ctx.pageId) +
            '<p class="page-subheadline c30l-sub">Squadre davanti alla LIM (Blu a sinistra, Rossa a destra): premi AVVIA e il tempo parte subito!</p>' +
            '<div class="c30l-shell">' +
                '<div class="c30-top-bar">' +
                    '<div class="c30-score-pill c30-score-blu"><span>🔵 ' + hEsc(bluName) + '</span><span class="c30-score-num">' + scoreB + '</span></div>' +
                    '<div style="display:flex;align-items:center;gap:8px;">' +
                        '<span style="font-size:0.92rem;font-weight:900;color:#0f766e;background:#ccfbf1;padding:6px 14px;border-radius:999px;">' + roundsCount + ' ' + unitWord + ' · scorri con le frecce &lt; &gt;</span>' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.jumpTo(30001)">🏠 Regia</button>' +
                    '</div>' +
                    '<div class="c30-score-pill c30-score-rossa"><span>🔴 ' + hEsc(redName) + '</span><span class="c30-score-num">' + scoreR + '</span></div>' +
                '</div>' +
                '<div class="c30l-launch-card">' +
                    '<div class="c30l-launch-ico">' + gameIco + '</div>' +
                    '<h3 class="c30l-launch-title">' + hEsc(g.title) + '</h3>' +
                    '<p class="c30l-launch-sub">' + hEsc(g.sub) + '</p>' +
                    '<div class="c30l-dur-row"><span style="font-weight:800;color:#475569;font-size:0.95rem;">Durata per round:</span>' + durPills + '</div>' +
                    '<button type="button" class="c30l-launch-btn" id="c30l-launch-start-btn" onclick="PARLA_C30_LEZ.startLessonGame(' + lesson.n + ')">▶ AVVIA IL GIOCO!</button>' +
                '</div>' +
            '</div>';
    }

    function renderRichGameRound(lesson, rich, rIdx, ctx) {
        var g = rich.game;
        var st = getCoreState();
        var run = getEmbedRun(lesson.n, rIdx, g);
        var k = runKey(lesson.n, rIdx);
        var bluName = st.teamBlueName || 'Squadra Blu';
        var redName = st.teamRedName || 'Squadra Rossa';
        var scoreB = parseInt(st.scoreBlue, 10) || 0;
        var scoreR = parseInt(st.scoreRed, 10) || 0;
        var locked = !!run.expired;
        var lockCls = locked ? ' c30l-side-locked' : '';
        var disAttr = locked ? ' disabled' : '';
        var pct = Math.round((run.remaining / Math.max(1, run.duration)) * 100);
        var tCls = run.remaining <= 5 ? 'danger' : (run.remaining <= 15 ? 'warn' : '');
        var bCol = run.remaining <= 5 ? '#dc2626' : (run.remaining <= 15 ? '#d97706' : '#0f766e');

        if (!run.started && !run.expired) {
            setTimeout(function () {
                if (window.PARLA_C30_LEZ && typeof window.PARLA_C30_LEZ.ensureAutoStart === 'function') {
                    window.PARLA_C30_LEZ.ensureAutoStart(lesson.n, rIdx);
                }
            }, 50);
        }

        var expiredHtml = '';
        if (run.expired) {
            expiredHtml =
                '<div class="c30l-expired-banner" id="c30l-expired-' + k + '">' +
                    '<span>⏰ TEMPO SCADUTO! · ' + hEsc(buildExpiredSummary(g, rIdx, run, bluName, redName)) + '</span>' +
                    '<div style="display:flex;align-items:center;gap:8px;">' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30_LEZ.egRestartRound(' + lesson.n + ',' + rIdx + ')">↺ Rigioca questo Tema</button>' +
                        '<span style="font-size:0.86rem;color:#991b1b;">Avanti con &gt;</span>' +
                    '</div>' +
                '</div>';
        }

        var bodyHtml = '';

        if (g.type === 'bomba') {
            var rounds = g.rounds || [];
            var round = rounds[rIdx];

            function renderBombaTeam(team) {
                var isB = team === 'blu';
                var tiles = isB ? round.bluTiles : round.redTiles;
                var picked = isB ? run.pickedBlu : run.pickedRed;
                var words = isB ? run.wordsBlu : run.wordsRed;
                var rPts = isB ? run.roundBlu : run.roundRed;
                var totPts = isB ? scoreB : scoreR;
                var tHtml = '<div class="c30-bomba-grid">';
                for (var i = 0; i < tiles.length; i++) {
                    var tl = tiles[i];
                    var stMark = picked[i] || '';
                    var cls = 'c30-bomba-tile' + (stMark === 'ok' ? ' is-ok' : (stMark === 'ko' ? ' is-ko' : (locked && tl.ok ? ' is-ok' : '')));
                    var ic = stMark === 'ok' ? '✓ ' : (stMark === 'ko' ? '✗ ' : '');
                    tHtml += '<button type="button" class="' + cls + '"' + disAttr + ' onclick="PARLA_C30_LEZ.egBombaTap(' + lesson.n + ',' + rIdx + ',\'' + team + '\',' + i + ')">' + ic + hEsc(tl.w) + '</button>';
                }
                tHtml += '</div>';
                var pills = '';
                for (var w = 0; w < words.length; w++) {
                    pills += '<span class="c30-word-pill ' + team + '">' + hEsc(words[w]) + (locked ? '' : ' <button type="button" style="border:none;background:transparent;color:inherit;font-weight:900;cursor:pointer;padding:0 2px;" onclick="PARLA_C30_LEZ.egBombaDel(' + lesson.n + ',' + rIdx + ',\'' + team + '\',' + w + ')">×</button>') + '</span>';
                }
                return '<div class="c30-side ' + team + lockCls + '">' +
                    '<div class="c30-side-head">' +
                        '<strong style="font-size:1.05rem;color:' + (isB ? '#1e3a8a' : '#7f1d1d') + ';">' + (isB ? '🔵 ' + hEsc(bluName) : '🔴 ' + hEsc(redName)) + '</strong>' +
                        '<div style="display:flex;gap:6px;align-items:center;">' +
                            '<span style="background:' + (isB ? '#dbeafe' : '#fee2e2') + ';color:' + (isB ? '#1e3a8a' : '#7f1d1d') + ';padding:3px 9px;border-radius:999px;font-size:0.84rem;font-weight:900;">+' + rPts + '</span>' +
                            '<span style="background:' + (isB ? '#1d4ed8' : '#b91c1c') + ';color:#ffffff;padding:3px 10px;border-radius:999px;font-size:0.86rem;font-weight:900;">Tot: ' + totPts + '</span>' +
                        '</div>' +
                    '</div>' +
                    tHtml +
                    '<div style="display:flex;gap:6px;">' +
                        '<input type="text" id="c30l-eg-bin-' + k + '-' + team + '" class="c30-input" style="flex:1;" placeholder="Parola libera..."' + disAttr + ' onkeydown="if(event.key===\'Enter\'){event.preventDefault();PARLA_C30_LEZ.egBombaAdd(' + lesson.n + ',' + rIdx + ',\'' + team + '\');}">' +
                        '<button type="button" class="c30-btn ' + (isB ? 'c30-btn-blu' : 'c30-btn-rossa') + ' c30-btn-sm"' + disAttr + ' onclick="PARLA_C30_LEZ.egBombaAdd(' + lesson.n + ',' + rIdx + ',\'' + team + '\')">+ Parola</button>' +
                    '</div>' +
                    (pills ? ('<div class="c30-words-wrap">' + pills + '</div>') : '') +
                '</div>';
            }

            bodyHtml =
                '<div class="c30-banner">' +
                    '<div class="c30-banner-title" style="flex:1;min-width:220px;">' + round.icon + ' Tema ' + (rIdx + 1) + '/' + rounds.length + ' · ' + hEsc(round.topic) + '</div>' +
                    '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
                        '<span class="c30-timer-pill ' + tCls + '" id="c30l-eg-timer-' + k + '">' + run.remaining + 's</span>' +
                        (locked ? '' : '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30_LEZ.egToggleTimer(' + lesson.n + ',' + rIdx + ')">' + (run.running ? '⏸' : '▶') + '</button>') +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30_LEZ.egRestartRound(' + lesson.n + ',' + rIdx + ')">↺</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.jumpTo(30001)">🏠</button>' +
                    '</div>' +
                '</div>' +
                '<div class="c30-progress-wrap"><div class="c30-progress-bar" id="c30l-eg-bar-' + k + '" style="width:' + pct + '%;background:' + bCol + ';"></div></div>' +
                expiredHtml +
                '<div class="c30-split">' + renderBombaTeam('blu') + renderBombaTeam('rossa') + '</div>';
        } else if (g.type === 'fabbrica') {
            var sets = g.sets || [];
            var setObj = sets[rIdx];

            function renderFabTeam(team) {
                var isB = team === 'blu';
                var usedArr = isB ? run.usedBlu : run.usedRed;
                var words = isB ? run.wordsBlu : run.wordsRed;
                var fb = isB ? run.fbBlu : run.fbRed;
                var curWord = usedArr.map(function (idx) { return setObj.letters[idx]; }).join('');
                var grid = '<div class="c30-letter-grid">';
                for (var i = 0; i < setObj.letters.length; i++) {
                    var isGold = (i === setObj.goldIdx);
                    var isUsed = usedArr.indexOf(i) !== -1;
                    grid += '<button type="button" class="c30-letter-tile' + (isGold ? ' golden' : '') + (isUsed ? ' used' : '') + '"' + disAttr + ' onclick="PARLA_C30_LEZ.egFabTap(' + lesson.n + ',' + rIdx + ',\'' + team + '\',' + i + ')">' +
                        (isGold ? '<span class="c30-gold-tag">⭐</span>' : '') + hEsc(setObj.letters[i]) + '</button>';
                }
                grid += '</div>';
                var pills = '';
                for (var w = 0; w < words.length; w++) {
                    pills += '<span class="c30-word-pill ' + team + '">' + hEsc(words[w].word) + ' +' + words[w].pts + '</span>';
                }
                return '<div class="c30-side ' + team + lockCls + '">' +
                    '<div class="c30-side-head">' +
                        '<strong style="font-size:1.05rem;color:' + (isB ? '#1e3a8a' : '#7f1d1d') + ';">' + (isB ? '🔵 ' + hEsc(bluName) : '🔴 ' + hEsc(redName)) + '</strong>' +
                        '<span style="background:' + (isB ? '#1d4ed8' : '#b91c1c') + ';color:#ffffff;padding:3px 10px;border-radius:999px;font-size:0.86rem;font-weight:900;">Tot: ' + (isB ? scoreB : scoreR) + '</span>' +
                    '</div>' +
                    grid +
                    '<div style="display:flex;gap:6px;">' +
                        '<input type="text" id="c30l-eg-fin-' + k + '-' + team + '" class="c30-input" style="flex:1;font-weight:900;text-transform:uppercase;letter-spacing:1.2px;" value="' + hEsc(curWord) + '" placeholder="Tocca lettere..."' + disAttr + ' onkeydown="if(event.key===\'Enter\'){event.preventDefault();PARLA_C30_LEZ.egFabSubmit(' + lesson.n + ',' + rIdx + ',\'' + team + '\');}">' +
                        '<button type="button" class="c30-btn c30-btn-sm"' + disAttr + ' onclick="PARLA_C30_LEZ.egFabBack(' + lesson.n + ',' + rIdx + ',\'' + team + '\')">⌫</button>' +
                        '<button type="button" class="c30-btn ' + (isB ? 'c30-btn-blu' : 'c30-btn-rossa') + ' c30-btn-sm"' + disAttr + ' onclick="PARLA_C30_LEZ.egFabSubmit(' + lesson.n + ',' + rIdx + ',\'' + team + '\')">✓</button>' +
                    '</div>' +
                    '<div class="c30-mini-fb ' + fb.type + '">' + hEsc(fb.text) + '</div>' +
                    (pills ? ('<div class="c30-words-wrap">' + pills + '</div>') : '') +
                '</div>';
            }

            bodyHtml =
                '<div class="c30-banner">' +
                    '<div class="c30-banner-title">🔤 Set ' + (rIdx + 1) + '/' + sets.length + ' · ⭐ «' + hEsc(setObj.letters[setObj.goldIdx]) + '» (+1 bonus)</div>' +
                    '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
                        '<span class="c30-timer-pill ' + tCls + '" id="c30l-eg-timer-' + k + '">' + run.remaining + 's</span>' +
                        (locked ? '' : '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30_LEZ.egToggleTimer(' + lesson.n + ',' + rIdx + ')">' + (run.running ? '⏸' : '▶') + '</button>') +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30_LEZ.egRestartRound(' + lesson.n + ',' + rIdx + ')">↺</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.jumpTo(30001)">🏠</button>' +
                    '</div>' +
                '</div>' +
                '<div class="c30-progress-wrap"><div class="c30-progress-bar" id="c30l-eg-bar-' + k + '" style="width:' + pct + '%;background:' + bCol + ';"></div></div>' +
                expiredHtml +
                '<div class="c30-split">' + renderFabTeam('blu') + renderFabTeam('rossa') + '</div>';
        } else if (g.type === 'frase') {
            var duels = g.duels || [];
            var duel = duels[rIdx];

            function renderFraseTeam(team) {
                var isB = team === 'blu';
                var data = isB ? duel.blu : duel.red;
                var placed = isB ? run.placedBlu : run.placedRed;
                var solved = isB ? run.solvedBlu : run.solvedRed;
                var fb = isB ? run.fbBlu : run.fbRed;
                var trackHtml = '';
                if (locked && !solved) {
                    var fullSol = data.chunks.map(function (c) { return c.t; }).join(' ');
                    trackHtml = '<span style="color:#15803d;font-weight:900;font-size:1.02rem;">✓ ' + hEsc(fullSol) + '</span>';
                } else if (!placed.length) {
                    trackHtml = '<span style="color:#64748b;font-weight:700;font-size:0.96rem;">Tocca i sintagmi in ordine...</span>';
                } else {
                    for (var p = 0; p < placed.length; p++) {
                        var ch = data.chunks[placed[p]];
                        trackHtml += '<button type="button" class="c30-synth-tile role-' + ch.r + '"' + disAttr + ' onclick="PARLA_C30_LEZ.egFraseRem(' + lesson.n + ',' + rIdx + ',\'' + team + '\',' + p + ')">' + hEsc(ch.t) + '</button>';
                    }
                }
                var poolHtml = '';
                for (var idx2 = 0; idx2 < data.order.length; idx2++) {
                    var oIdx = data.order[idx2];
                    var ch2 = data.chunks[oIdx];
                    var isPl = placed.indexOf(oIdx) !== -1;
                    poolHtml += '<button type="button" class="c30-synth-tile role-' + ch2.r + (isPl ? ' is-placed' : '') + '"' + disAttr + ' onclick="PARLA_C30_LEZ.egFrasePick(' + lesson.n + ',' + rIdx + ',\'' + team + '\',' + oIdx + ')">' + hEsc(ch2.t) + '</button>';
                }
                return '<div class="c30-side ' + team + lockCls + '">' +
                    '<div class="c30-side-head">' +
                        '<strong style="font-size:1.05rem;color:' + (isB ? '#1e3a8a' : '#7f1d1d') + ';">' + (isB ? '🔵 ' + hEsc(bluName) : '🔴 ' + hEsc(redName)) + '</strong>' +
                        '<span style="background:' + (isB ? '#1d4ed8' : '#b91c1c') + ';color:#ffffff;padding:3px 10px;border-radius:999px;font-size:0.86rem;font-weight:900;">Tot: ' + (isB ? scoreB : scoreR) + '</span>' +
                    '</div>' +
                    '<div class="c30-synth-track">' + trackHtml + '</div>' +
                    '<div class="c30-synth-pool">' + poolHtml + '</div>' +
                    '<div style="display:flex;gap:8px;justify-content:center;">' +
                        '<button type="button" class="c30-btn ' + (isB ? 'c30-btn-blu' : 'c30-btn-rossa') + ' c30-btn-sm"' + ((solved || locked) ? ' disabled' : '') + ' onclick="PARLA_C30_LEZ.egFraseCheck(' + lesson.n + ',' + rIdx + ',\'' + team + '\')">✓ Verifica</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm"' + disAttr + ' onclick="PARLA_C30_LEZ.egFraseClear(' + lesson.n + ',' + rIdx + ',\'' + team + '\')">↺ Svuota</button>' +
                    '</div>' +
                    '<div class="c30-mini-fb ' + fb.type + '">' + hEsc(fb.text) + '</div>' +
                '</div>';
            }

            bodyHtml =
                '<div class="c30-banner">' +
                    '<div class="c30-banner-title">🧩 Sfida ' + (rIdx + 1) + '/' + duels.length + ' · ' + hEsc(duel.theme) + ' (' + (duel.level === 'sfida' ? '⭐⭐ +3 pt' : '⭐ +2 pt') + ')</div>' +
                    '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
                        '<span class="c30-timer-pill ' + tCls + '" id="c30l-eg-timer-' + k + '">' + run.remaining + 's</span>' +
                        (locked ? '' : '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30_LEZ.egToggleTimer(' + lesson.n + ',' + rIdx + ')">' + (run.running ? '⏸' : '▶') + '</button>') +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30_LEZ.egRestartRound(' + lesson.n + ',' + rIdx + ')">↺</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.jumpTo(30001)">🏠</button>' +
                    '</div>' +
                '</div>' +
                '<div class="c30-progress-wrap"><div class="c30-progress-bar" id="c30l-eg-bar-' + k + '" style="width:' + pct + '%;background:' + bCol + ';"></div></div>' +
                expiredHtml +
                '<div class="c30-split">' + renderFraseTeam('blu') + renderFraseTeam('rossa') + '</div>';
        } else {
            var items = g.items || [];
            var item = items[rIdx];
            var revealRight = !!(run.winner || locked);

            function renderLampoTeam(team) {
                var isB = team === 'blu';
                var picked = isB ? run.pickedBlu : run.pickedRed;
                var fb = isB ? run.fbBlu : run.fbRed;
                var content = '';
                if (item.type === 'intruso') {
                    content = '<div class="c30-lampo-grid">';
                    for (var c = 0; c < item.cards.length; c++) {
                        var cd = item.cards[c];
                        var cls = 'c30-lampo-card';
                        if (picked === c) cls += cd.ok ? ' is-ok' : ' is-ko';
                        else if (revealRight && cd.ok) cls += ' is-ok';
                        content += '<button type="button" class="' + cls + '"' + disAttr + ' onclick="PARLA_C30_LEZ.egLampoPick(' + lesson.n + ',' + rIdx + ',\'' + team + '\',' + c + ')"><span style="font-size:2.1rem;line-height:1;">' + cd.icon + '</span><span>' + hEsc(cd.label) + '</span></button>';
                    }
                    content += '</div>';
                } else {
                    var vCls = 'c30-lampo-card' + (picked === true ? (item.isTrue ? ' is-ok' : ' is-ko') : (revealRight && item.isTrue ? ' is-ok' : ''));
                    var fCls = 'c30-lampo-card' + (picked === false ? (!item.isTrue ? ' is-ok' : ' is-ko') : (revealRight && !item.isTrue ? ' is-ok' : ''));
                    content = '<div class="c30-lampo-grid">' +
                        '<button type="button" class="' + vCls + '" style="min-height:120px;font-size:1.3rem;color:#14532d;"' + disAttr + ' onclick="PARLA_C30_LEZ.egLampoPick(' + lesson.n + ',' + rIdx + ',\'' + team + '\',true)">✓ VERO</button>' +
                        '<button type="button" class="' + fCls + '" style="min-height:120px;font-size:1.3rem;color:#7f1d1d;"' + disAttr + ' onclick="PARLA_C30_LEZ.egLampoPick(' + lesson.n + ',' + rIdx + ',\'' + team + '\',false)">✗ FALSO</button>' +
                    '</div>';
                }
                return '<div class="c30-side ' + team + lockCls + '">' +
                    '<div class="c30-side-head">' +
                        '<strong style="font-size:1.05rem;color:' + (isB ? '#1e3a8a' : '#7f1d1d') + ';">' + (isB ? '🔵 ' + hEsc(bluName) : '🔴 ' + hEsc(redName)) + '</strong>' +
                        '<span style="background:' + (isB ? '#1d4ed8' : '#b91c1c') + ';color:#ffffff;padding:3px 10px;border-radius:999px;font-size:0.86rem;font-weight:900;">Tot: ' + (isB ? scoreB : scoreR) + '</span>' +
                    '</div>' +
                    content +
                    '<div class="c30-mini-fb ' + fb.type + '">' + hEsc(fb.text) + '</div>' +
                '</div>';
            }

            var bPrompt = item.type === 'intruso' ? ('🔍 ' + hEsc(item.prompt)) : (item.icons + ' «' + hEsc(item.statement) + '»');
            bodyHtml =
                '<div class="c30-banner">' +
                    '<div class="c30-banner-title" style="flex:1;min-width:220px;">' + (rIdx + 1) + '/' + items.length + ' · ' + bPrompt + '</div>' +
                    '<div style="display:flex;align-items:center;gap:6px;">' +
                        '<span class="c30-timer-pill ' + tCls + '" id="c30l-eg-timer-' + k + '">' + run.remaining + 's</span>' +
                        (locked ? '' : '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30_LEZ.egToggleTimer(' + lesson.n + ',' + rIdx + ')">' + (run.running ? '⏸' : '▶') + '</button>') +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30_LEZ.egRestartRound(' + lesson.n + ',' + rIdx + ')">↺</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.jumpTo(30001)">🏠</button>' +
                    '</div>' +
                '</div>' +
                '<div class="c30-progress-wrap"><div class="c30-progress-bar" id="c30l-eg-bar-' + k + '" style="width:' + pct + '%;background:' + bCol + ';"></div></div>' +
                expiredHtml +
                '<div class="c30-split">' + renderLampoTeam('blu') + renderLampoTeam('rossa') + '</div>';
        }

        return ctx.renderSheetHeader('Lezione ' + lesson.n + ' · ' + g.title, ctx.pageId) +
            '<p class="page-subheadline c30l-sub">' + hEsc(g.sub) + '</p>' +
            '<div class="c30l-shell">' + bodyHtml + '</div>';
    }

    function renderRichSlide2(lesson, rich, ctx) {
        stopEmbedTimer();
        var allVocab = lesson.vocab.concat(rich.extraVocab || []);
        var allDial = lesson.dialogue.concat(rich.extraDialogue || []);

        var vocHtml = '<div class="c30l-vocab-grid v8">';
        for (var v = 0; v < allVocab.length; v++) {
            var vc = allVocab[v];
            vocHtml += '<div class="c30l-vocab-item px-chip-btn" role="button" tabindex="0" onclick="speakWord(\'' + jsEsc(vc.speak) + '\', this)">' +
                '<span class="c30l-vocab-ico">' + vc.icon + '</span>' +
                '<div style="flex:1;min-width:0;">' +
                    '<strong class="c30l-vocab-word" style="display:block;">' + hEsc(vc.word) + '</strong>' +
                    '<span class="c30l-vocab-sub px-chip-sub" style="display:block;">' + hEsc(vc.sub) + '</span>' +
                '</div>' +
            '</div>';
        }
        vocHtml += '</div>';

        var dialHtml = '<div class="c30l-dial-list d6">';
        for (var d = 0; d < allDial.length; d++) {
            var dl = allDial[d];
            dialHtml += '<div class="c30l-dial-line' + (d % 2 === 1 ? ' alt' : '') + '" role="button" tabindex="0" onclick="speakWord(\'' + jsEsc(dl.text) + '\', this)">' +
                '<i class="ph ph-speaker-high audio-tap-icon" style="color:' + (d % 2 === 1 ? '#0f766e' : '#0284c7') + ';flex-shrink:0;margin-top:2px;"></i>' +
                '<span style="flex:1;"><strong>' + hEsc(dl.who) + ':</strong> ' + hEsc(dl.text) + '</span>' +
            '</div>';
        }
        dialHtml += '</div>';

        var subTxt = lesson.interactiveMap
            ? 'Esplora la mappa interattiva toccando i luoghi, poi leggete insieme il dialogo esteso alla LIM:'
            : 'Ascolta le 8 parole visive e leggi in classe il dialogo esteso toccando ogni battuta:';

        var mainBody = '';
        if (lesson.interactiveMap) {
            var dialCompact = '<div style="display:flex;flex-direction:column;gap:5px;">';
            for (var dm = 0; dm < allDial.length; dm++) {
                var dlm = allDial[dm];
                dialCompact += '<div class="c30l-dial-line' + (dm % 2 === 1 ? ' alt' : '') + '" style="padding:5px 9px;font-size:0.84rem;" role="button" tabindex="0" onclick="speakWord(\'' + jsEsc(dlm.text) + '\', this)">' +
                    '<i class="ph ph-speaker-high audio-tap-icon" style="color:' + (dm % 2 === 1 ? '#0f766e' : '#0284c7') + ';flex-shrink:0;margin-top:2px;"></i>' +
                    '<span style="flex:1;"><strong>' + hEsc(dlm.who) + ':</strong> ' + hEsc(dlm.text) + '</span>' +
                '</div>';
            }
            dialCompact += '</div>';
            mainBody =
                '<div class="c30l-card" style="padding:10px 14px;gap:8px;">' +
                    '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
                        '<span style="font-size:0.92rem;font-weight:900;color:#0f766e;">🗺️ Mappa Interattiva del Quartiere</span>' +
                        '<span id="c30l-map-msg" style="font-size:0.84rem;font-weight:800;color:#0369a1;background:#e0f2fe;padding:4px 12px;border-radius:999px;">' + hEsc(mapActiveMsg) + '</span>' +
                    '</div>' +
                    '<div class="c30l-map-wrap">' +
                        renderNeighborhoodSvgMap() +
                        '<div style="display:flex;flex-direction:column;gap:5px;">' +
                            '<div style="font-size:0.88rem;font-weight:900;color:#0369a1;">' + hEsc(lesson.dialogueTitle) + '</div>' +
                            dialCompact +
                        '</div>' +
                    '</div>' +
                '</div>';
        } else if (lesson.heroImage) {
            mainBody =
                '<div class="c30l-card" style="padding:9px 12px;gap:8px;">' +
                    '<div class="c30l-scene-row">' +
                        '<img class="c30l-scene-img" src="' + hEsc(lesson.heroImage) + '" alt="' + hEsc(lesson.heroAlt || lesson.title) + '" onerror="this.style.display=\'none\'">' +
                        '<div style="flex:1;min-width:0;">' + vocHtml + '</div>' +
                    '</div>' +
                '</div>' +
                '<div class="c30l-card" style="padding:9px 12px;gap:6px;">' +
                    '<div style="font-size:0.9rem;font-weight:900;color:#0369a1;">' + hEsc(lesson.dialogueTitle) + '</div>' +
                    dialHtml +
                '</div>';
        } else {
            mainBody =
                '<div class="c30l-card" style="padding:10px 14px;gap:8px;">' + vocHtml + '</div>' +
                '<div class="c30l-card" style="padding:10px 14px;gap:7px;">' +
                    '<div style="font-size:0.92rem;font-weight:900;color:#0369a1;">' + hEsc(lesson.dialogueTitle) + '</div>' +
                    dialHtml +
                '</div>';
        }

        return ctx.renderSheetHeader('Lezione ' + lesson.n + ' · ' + lesson.title, ctx.pageId) +
            '<p class="page-subheadline c30l-sub">' + hEsc(subTxt) + '</p>' +
            '<div class="c30l-shell">' + mainBody + '</div>';
    }

    function renderRichQuizColumns(lesson, prefix, baseList, sfidaList, includeWorkbook) {
        function renderCol(trackKey, list) {
            var out = '';
            for (var i = 0; i < list.length; i++) {
                var q = list[i];
                var qKey = 'L' + lesson.n + '_' + prefix + '_' + trackKey + '_' + i;
                var fb = quizFeedback[qKey] || null;
                out += '<div class="c30l-qbox">' +
                    '<div class="c30l-qprompt">' + hEsc((i + 1) + '. ' + q.prompt) + '</div>' +
                    '<div class="c30l-qopts">';
                for (var j = 0; j < q.opts.length; j++) {
                    var op = q.opts[j];
                    var btnCls = 'c30l-qbtn';
                    if (fb && fb.picked === j) btnCls += op.ok ? ' is-ok' : ' is-ko';
                    out += '<button type="button" class="' + btnCls + '" onclick="PARLA_C30_LEZ.answerQuiz(' + lesson.n + ',\'' + qKey + '\',' + j + ',' + (op.ok ? 'true' : 'false') + ',\'' + jsEsc(op.msg) + '\')">' + hEsc(op.label) + '</button>';
                }
                out += '</div>' +
                    (fb ? ('<div class="c30l-qfb" style="color:' + (fb.ok ? '#15803d' : '#b91c1c') + ';">' + hEsc(fb.msg) + '</div>') : '') +
                '</div>';
            }
            return out;
        }
        return '<div class="c30l-two-col">' +
            '<div class="c30l-track base">' +
                '<div class="c30l-track-head" style="color:#0369a1;"><span>⭐ Percorso Base (Pre-A1)</span><span style="font-size:0.74rem;background:#e0f2fe;padding:2px 8px;border-radius:999px;">Guidato</span></div>' +
                renderCol('base', baseList) +
                (includeWorkbook ? ('<div class="c30l-wb-note"><strong>📓 Guida Quaderno:</strong> ' + hEsc(lesson.baseWorkbook) + '</div>') : '') +
            '</div>' +
            '<div class="c30l-track sfida">' +
                '<div class="c30l-track-head" style="color:#92400e;"><span>⭐⭐ Percorso Sfida (A1)</span><span style="font-size:0.74rem;background:#fef3c7;padding:2px 8px;border-radius:999px;">Autonomia</span></div>' +
                renderCol('sfida', sfidaList) +
                (includeWorkbook ? ('<div class="c30l-wb-note"><strong>📓 Guida Quaderno:</strong> ' + hEsc(lesson.sfidaWorkbook) + '</div>') : '') +
            '</div>' +
        '</div>';
    }

    function renderRichSlide3(lesson, rich, ctx) {
        stopEmbedTimer();
        return ctx.renderSheetHeader('Lezione ' + lesson.n + ' · Esercizi 1 (Comprensione)', ctx.pageId) +
            '<p class="page-subheadline c30l-sub">Rispondete insieme alla LIM sul dialogo e sul lessico (Base ⭐ a sinistra, Sfida ⭐⭐ a destra):</p>' +
            '<div class="c30l-shell">' + renderRichQuizColumns(lesson, 'ex1', rich.ex1Base, rich.ex1Sfida, false) + '</div>';
    }

    function renderRichSlide4(lesson, rich, ctx) {
        stopEmbedTimer();
        return ctx.renderSheetHeader('Lezione ' + lesson.n + ' · Esercizi 2 (Grammatica & Quaderno)', ctx.pageId) +
            '<p class="page-subheadline c30l-sub">Alleniamoci su strutture e frasi alla LIM, poi svolgete l\'attività guidata sul quaderno:</p>' +
            '<div class="c30l-shell">' + renderRichQuizColumns(lesson, 'ex2', rich.ex2Base, rich.ex2Sfida, true) + '</div>';
    }

    function renderRichSlide5(lesson, rich, ctx) {
        stopEmbedTimer();
        var st = getCoreState();
        var isDone = !!(st.completedLessons && st.completedLessons[lesson.n]);
        var rp = rich.roleplay;

        var rpHtml = '';
        if (rp) {
            var colA = '';
            for (var a = 0; a < rp.a.length; a++) {
                colA += '<div class="c30l-rp-turn" role="button" tabindex="0" onclick="speakWord(\'' + jsEsc(rp.a[a].replace(/___/g, '...')) + '\', this)">' +
                    '<i class="ph ph-speaker-high audio-tap-icon" style="color:#1d4ed8;flex-shrink:0;margin-top:2px;"></i>' +
                    '<span>' + hEsc(rp.a[a]) + '</span></div>';
            }
            var colB = '';
            for (var b = 0; b < rp.b.length; b++) {
                colB += '<div class="c30l-rp-turn" role="button" tabindex="0" onclick="speakWord(\'' + jsEsc(rp.b[b].replace(/___/g, '...')) + '\', this)">' +
                    '<i class="ph ph-speaker-high audio-tap-icon" style="color:#b91c1c;flex-shrink:0;margin-top:2px;"></i>' +
                    '<span>' + hEsc(rp.b[b]) + '</span></div>';
            }
            rpHtml =
                '<div class="c30l-rp-card">' +
                    '<div style="font-size:0.96rem;font-weight:900;color:#0369a1;">' + hEsc(rp.title) + '</div>' +
                    '<div class="c30l-rp-grid">' +
                        '<div class="c30l-rp-col a"><strong style="font-size:0.86rem;color:#1e3a8a;">🔵 Studente A</strong>' + colA + '</div>' +
                        '<div class="c30l-rp-col b"><strong style="font-size:0.86rem;color:#7f1d1d;">🔴 Studente B</strong>' + colB + '</div>' +
                    '</div>' +
                '</div>';
        }

        var middleBlock = '';
        if (lesson.isPortfolioFinal) {
            var pChecks = st.portfolioChecks || {};
            var pDoneCount = 0;
            var portHtml = '<div class="c30l-port-grid">';
            for (var pi = 0; pi < PORTFOLIO_ITEMS.length; pi++) {
                var chk = !!pChecks[pi];
                if (chk) pDoneCount++;
                portHtml += '<button type="button" class="c30l-port-item' + (chk ? ' checked' : '') + '" onclick="PARLA_C30_LEZ.togglePortfolio(' + pi + ')">' +
                    '<span style="font-size:1.1rem;">' + (chk ? '✅' : '⬜') + '</span>' +
                    '<span style="flex:1;">' + hEsc(PORTFOLIO_ITEMS[pi]) + '</span>' +
                '</button>';
            }
            portHtml += '</div>';
            middleBlock =
                '<div class="c30l-card" style="padding:10px 14px;gap:7px;background:#fffbeb;border-color:#d97706;">' +
                    '<div style="font-size:0.96rem;font-weight:900;color:#78350f;">🎓 Portfolio L2 · Cosa so fare dopo 30 ore! (' + pDoneCount + '/6)</div>' +
                    portHtml +
                '</div>';
        } else {
            var icStartersHtml = '<div class="c30l-ic-starters">';
            for (var c = 0; c < lesson.icStarters.length; c++) {
                var ic = lesson.icStarters[c];
                icStartersHtml += '<div class="c30l-ic-chip px-intercultural-chip" role="button" tabindex="0" onclick="speakWord(\'' + jsEsc(ic.speak) + '\', this)">' +
                    '<i class="ph ph-speaker-high audio-tap-icon" style="color:#b45309;flex-shrink:0;"></i>' +
                    '<span>' + hEsc(ic.text) + '</span>' +
                '</div>';
            }
            icStartersHtml += '</div>';
            var icInner =
                '<div style="flex:1;min-width:220px;display:flex;flex-direction:column;gap:6px;">' +
                    '<span class="c30l-ic-badge px-intercultural-badge">🌍 E tu nel tuo Paese?</span>' +
                    '<div class="c30l-ic-q px-intercultural-q">' + hEsc(lesson.icPrompt) + '</div>' +
                    icStartersHtml +
                '</div>';
            middleBlock = '<div class="c30l-ic-box">' +
                (lesson.interactiveMap && lesson.heroImage
                    ? '<div class="c30l-scene-row"><img class="c30l-scene-img" src="' + hEsc(lesson.heroImage) + '" alt="' + hEsc(lesson.heroAlt || lesson.title) + '" onerror="this.style.display=\'none\'">' + icInner + '</div>'
                    : icInner) +
            '</div>';
        }

        return ctx.renderSheetHeader('Lezione ' + lesson.n + ' · Parlato, Intercultura & Chiusura', ctx.pageId) +
            '<p class="page-subheadline c30l-sub">Provate il dialogo a coppie, confrontatevi nel box interculturale e segnate la lezione svolta:</p>' +
            '<div class="c30l-shell">' +
                rpHtml +
                middleBlock +
                '<div class="c30l-exit-box">' +
                    '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.jumpTo(' + lesson.quadernoPage + ')">' + hEsc(lesson.quadernoLabel) + ' →</button>' +
                    '</div>' +
                    '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">' +
                        '<button type="button" class="c30-btn c30-btn-sm ' + (isDone ? 'c30-btn-primary' : '') + '" id="c30l-done-btn" onclick="PARLA_C30_LEZ.toggleDone(' + lesson.n + ')">' + (isDone ? '✅ Lezione Svolta' : '☑️ Segna Lezione Svolta') + '</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.jumpTo(30001)">🏠 Regia</button>' +
                    '</div>' +
                '</div>' +
            '</div>';
    }

    function rerenderLessonNow() {
        var pid = (typeof window.currentPage !== 'undefined') ? parseInt(window.currentPage, 10) : 0;
        var sheet = window.PARLA_EXTRA_SHEETS && window.PARLA_EXTRA_SHEETS[pid];
        var body = document.getElementById('sheet-body-content');
        if (sheet && typeof sheet.render === 'function' && body && typeof window.renderSheetHeader === 'function') {
            body.style.justifyContent = 'flex-start';
            body.innerHTML = sheet.render({
                pageId: pid,
                section: window.currentSection || 'corso_30h',
                sectionPage: window.currentSectionPage || 1,
                sectionTotal: (typeof window.getSectionTotalPages === 'function') ? window.getSectionTotalPages('corso_30h') : 77,
                savedName: (localStorage.getItem('l2_student_name') || '').toUpperCase(),
                renderSheetHeader: window.renderSheetHeader
            });
            if (typeof window.applyDynamicHelpTranslations === 'function') {
                setTimeout(window.applyDynamicHelpTranslations, 10);
            }
        }
    }

    function getRichGame(n) {
        return (window.PARLA_C30_RICH && window.PARLA_C30_RICH[n] && window.PARLA_C30_RICH[n].game) ? window.PARLA_C30_RICH[n].game : null;
    }

    function startRoundCountdown(n, rIdx) {
        var g = getRichGame(n); if (!g) return;
        var run = getEmbedRun(n, rIdx, g);
        var k = runKey(n, rIdx);
        stopEmbedTimer();
        if (run.expired) return;
        run.started = true;
        run.running = true;
        embedTimer = setInterval(function () {
            var el = document.getElementById('c30l-eg-timer-' + k);
            if (!el) { stopEmbedTimer(); run.running = false; return; }
            run.remaining = Math.max(0, run.remaining - 1);
            el.textContent = run.remaining + 's';
            el.className = 'c30-timer-pill' + (run.remaining <= 5 ? ' danger' : (run.remaining <= 15 ? ' warn' : ''));
            var bar = document.getElementById('c30l-eg-bar-' + k);
            if (bar) {
                bar.style.width = Math.round((run.remaining / Math.max(1, run.duration)) * 100) + '%';
                bar.style.background = run.remaining <= 5 ? '#dc2626' : (run.remaining <= 15 ? '#d97706' : '#0f766e');
            }
            if (run.remaining <= 0) {
                stopEmbedTimer();
                run.running = false;
                run.expired = true;
                playTimeUpChime();
                speakSafe('Tempo scaduto!');
                rerenderLessonNow();
            }
        }, 1000);
    }

    window.PARLA_C30_LEZ = {
        answerQuiz: function (lessonNum, qKey, optIdx, isOk, msg) {
            quizFeedback[qKey] = { picked: optIdx, ok: !!isOk, msg: msg || (isOk ? 'Esatto!' : 'Riprova!') };
            speakSafe(isOk ? 'Bravissimo!' : 'Riprova!');
            rerenderLessonNow();
        },
        toggleDone: function (lessonNum) {
            if (window.PARLA_C30 && typeof window.PARLA_C30.toggleLessonDone === 'function') {
                window.PARLA_C30.toggleLessonDone(lessonNum);
                return;
            }
            var st = getCoreState();
            st.completedLessons = st.completedLessons || {};
            st.completedLessons[lessonNum] = !st.completedLessons[lessonNum];
            saveCoreState();
            rerenderLessonNow();
        },
        tapMap: function (dirText) {
            mapActiveMsg = dirText;
            var el = document.getElementById('c30l-map-msg');
            if (el) el.textContent = dirText;
            speakSafe(dirText);
        },
        togglePortfolio: function (idx) {
            var st = getCoreState();
            st.portfolioChecks = st.portfolioChecks || {};
            st.portfolioChecks[idx] = !st.portfolioChecks[idx];
            saveCoreState();
            rerenderLessonNow();
        },
        /* --- Pre-game Launch & Flippable Round Handlers --- */
        setLessonDuration: function (n, sec) {
            embedDurations[n] = parseInt(sec, 10) || 45;
            rerenderLessonNow();
        },
        startLessonGame: function (n) {
            var g = getRichGame(n); if (!g) return;
            stopEmbedTimer();
            var totalR = getRoundList(g).length;
            for (var r = 0; r < totalR; r++) {
                delete embedRuns[runKey(n, r)];
            }
            var firstRoundPage = 30100 + (n - 1) * 10 + 2;
            if (typeof window.goToPage === 'function') window.goToPage(firstRoundPage);
        },
        ensureAutoStart: function (n, rIdx) {
            var g = getRichGame(n); if (!g) return;
            var run = getEmbedRun(n, rIdx, g);
            var el = document.getElementById('c30l-eg-timer-' + runKey(n, rIdx));
            if (!el || run.started || run.expired) return;
            startRoundCountdown(n, rIdx);
            var pauseBtn = el.nextElementSibling;
            if (pauseBtn && pauseBtn.tagName === 'BUTTON' && pauseBtn.textContent.trim() === '▶') {
                pauseBtn.textContent = '⏸';
            }
        },
        egToggleTimer: function (n, rIdx) {
            var g = getRichGame(n); if (!g) return;
            var run = getEmbedRun(n, rIdx, g);
            if (run.expired) return;
            if (run.running) { stopEmbedTimer(); run.running = false; rerenderLessonNow(); return; }
            startRoundCountdown(n, rIdx);
            rerenderLessonNow();
        },
        egRestartRound: function (n, rIdx) {
            var g = getRichGame(n); if (!g) return;
            stopEmbedTimer();
            embedRuns[runKey(n, rIdx)] = createFreshRun(n, g);
            rerenderLessonNow();
        },
        egForceExpire: function (n, rIdx) {
            var g = getRichGame(n); if (!g) return;
            var run = getEmbedRun(n, rIdx, g);
            stopEmbedTimer();
            run.remaining = 0;
            run.running = false;
            run.started = true;
            run.expired = true;
            rerenderLessonNow();
        },
        egBombaTap: function (n, rIdx, team, tileIdx) {
            var g = getRichGame(n); if (!g || g.type !== 'bomba') return;
            var run = getEmbedRun(n, rIdx, g);
            if (run.expired) return;
            var round = g.rounds[rIdx];
            var tiles = (team === 'blu') ? round.bluTiles : round.redTiles;
            var picked = (team === 'blu') ? run.pickedBlu : run.pickedRed;
            var tl = tiles[tileIdx];
            if (!tl || picked[tileIdx]) return;
            if (tl.ok) {
                picked[tileIdx] = 'ok';
                if (team === 'blu') run.roundBlu += 1; else run.roundRed += 1;
                addTeamPoints(team, 1);
                speakSafe(tl.w);
            } else {
                picked[tileIdx] = 'ko';
                speakSafe('Fuori tema!');
            }
            rerenderLessonNow();
        },
        egBombaAdd: function (n, rIdx, team) {
            var g = getRichGame(n); if (!g || g.type !== 'bomba') return;
            var run = getEmbedRun(n, rIdx, g);
            if (run.expired) return;
            var inp = document.getElementById('c30l-eg-bin-' + runKey(n, rIdx) + '-' + team);
            var raw = inp ? inp.value.trim() : '';
            if (!raw) return;
            var all = run.wordsBlu.concat(run.wordsRed).map(function (w) { return w.toLowerCase(); });
            if (all.indexOf(raw.toLowerCase()) !== -1) return;
            if (team === 'blu') { run.wordsBlu.push(raw); run.roundBlu += 1; }
            else { run.wordsRed.push(raw); run.roundRed += 1; }
            addTeamPoints(team, 1);
            speakSafe(raw);
            rerenderLessonNow();
        },
        egBombaDel: function (n, rIdx, team, idx) {
            var g = getRichGame(n); if (!g || g.type !== 'bomba') return;
            var run = getEmbedRun(n, rIdx, g);
            if (run.expired) return;
            if (team === 'blu' && run.wordsBlu[idx] != null) { run.wordsBlu.splice(idx, 1); run.roundBlu = Math.max(0, run.roundBlu - 1); addTeamPoints('blu', -1); }
            else if (team === 'rossa' && run.wordsRed[idx] != null) { run.wordsRed.splice(idx, 1); run.roundRed = Math.max(0, run.roundRed - 1); addTeamPoints('rossa', -1); }
            rerenderLessonNow();
        },
        egFabTap: function (n, rIdx, team, tileIdx) {
            var g = getRichGame(n); if (!g || g.type !== 'fabbrica') return;
            var run = getEmbedRun(n, rIdx, g);
            if (run.expired) return;
            var arr = (team === 'blu') ? run.usedBlu : run.usedRed;
            var pos = arr.indexOf(tileIdx);
            if (pos !== -1) arr.splice(pos, 1); else arr.push(tileIdx);
            rerenderLessonNow();
        },
        egFabBack: function (n, rIdx, team) {
            var g = getRichGame(n); if (!g || g.type !== 'fabbrica') return;
            var run = getEmbedRun(n, rIdx, g);
            if (run.expired) return;
            var arr = (team === 'blu') ? run.usedBlu : run.usedRed;
            if (arr.length) { arr.pop(); rerenderLessonNow(); }
        },
        egFabSubmit: function (n, rIdx, team) {
            var g = getRichGame(n); if (!g || g.type !== 'fabbrica') return;
            var run = getEmbedRun(n, rIdx, g);
            if (run.expired) return;
            var setObj = g.sets[rIdx];
            var inp = document.getElementById('c30l-eg-fin-' + runKey(n, rIdx) + '-' + team);
            var raw = (inp ? inp.value : '').trim().toUpperCase().replace(/[^A-ZÀÈÉÌÒÙ]/g, '');
            var clean = raw.replace(/[À]/g, 'A').replace(/[ÈÉ]/g, 'E').replace(/[Ì]/g, 'I').replace(/[Ò]/g, 'O').replace(/[Ù]/g, 'U');
            var setFb = function (type, text) { if (team === 'blu') run.fbBlu = { type: type, text: text }; else run.fbRed = { type: type, text: text }; };
            if (clean.length < 2) { setFb('ko', 'Almeno 2 lettere!'); rerenderLessonNow(); return; }
            var avail = setObj.letters.slice();
            var usedGold = false;
            var goldL = setObj.letters[setObj.goldIdx];
            for (var i = 0; i < clean.length; i++) {
                var f = avail.indexOf(clean[i]);
                if (f === -1) { setFb('ko', 'Lettera «' + clean[i] + '» non disponibile!'); rerenderLessonNow(); return; }
                avail.splice(f, 1);
                if (clean[i] === goldL) usedGold = true;
            }
            if (run.usedWords[clean]) { setFb('ko', '«' + clean + '» già usata!'); rerenderLessonNow(); return; }
            var pts = (clean.length >= 5 ? 2 : 1) + (usedGold ? 1 : 0);
            run.usedWords[clean] = true;
            if (team === 'blu') { run.wordsBlu.push({ word: clean, pts: pts }); run.roundBlu += pts; run.usedBlu = []; }
            else { run.wordsRed.push({ word: clean, pts: pts }); run.roundRed += pts; run.usedRed = []; }
            addTeamPoints(team, pts);
            setFb('ok', '✓ ' + clean + ' (+' + pts + (usedGold ? ' ⭐' : '') + ')');
            speakSafe(clean.toLowerCase());
            rerenderLessonNow();
        },
        egFrasePick: function (n, rIdx, team, oIdx) {
            var g = getRichGame(n); if (!g || g.type !== 'frase') return;
            var run = getEmbedRun(n, rIdx, g);
            if (run.expired) return;
            if ((team === 'blu' && run.solvedBlu) || (team === 'rossa' && run.solvedRed)) return;
            var arr = (team === 'blu') ? run.placedBlu : run.placedRed;
            if (arr.indexOf(oIdx) === -1) { arr.push(oIdx); rerenderLessonNow(); }
        },
        egFraseRem: function (n, rIdx, team, pos) {
            var g = getRichGame(n); if (!g || g.type !== 'frase') return;
            var run = getEmbedRun(n, rIdx, g);
            if (run.expired) return;
            if ((team === 'blu' && run.solvedBlu) || (team === 'rossa' && run.solvedRed)) return;
            var arr = (team === 'blu') ? run.placedBlu : run.placedRed;
            arr.splice(pos, 1);
            rerenderLessonNow();
        },
        egFraseClear: function (n, rIdx, team) {
            var g = getRichGame(n); if (!g || g.type !== 'frase') return;
            var run = getEmbedRun(n, rIdx, g);
            if (run.expired) return;
            if (team === 'blu' && !run.solvedBlu) run.placedBlu = [];
            if (team === 'rossa' && !run.solvedRed) run.placedRed = [];
            rerenderLessonNow();
        },
        egFraseCheck: function (n, rIdx, team) {
            var g = getRichGame(n); if (!g || g.type !== 'frase') return;
            var run = getEmbedRun(n, rIdx, g);
            if (run.expired) return;
            var duel = g.duels[rIdx];
            var data = (team === 'blu') ? duel.blu : duel.red;
            var placed = (team === 'blu') ? run.placedBlu : run.placedRed;
            var setFb = function (type, text) { if (team === 'blu') run.fbBlu = { type: type, text: text }; else run.fbRed = { type: type, text: text }; };
            if (placed.length < data.chunks.length) { setFb('ko', 'Usa tutti i sintagmi!'); rerenderLessonNow(); return; }
            var ok = true;
            for (var i = 0; i < data.chunks.length; i++) { if (placed[i] !== i) { ok = false; break; } }
            if (ok) {
                var pts = (duel.level === 'sfida') ? 3 : 2;
                if (team === 'blu') { run.solvedBlu = true; run.roundBlu += pts; }
                else { run.solvedRed = true; run.roundRed += pts; }
                addTeamPoints(team, pts);
                setFb('ok', '🎉 Esatto! +' + pts + ' pt!');
                speakSafe(data.chunks.map(function (c) { return c.t; }).join(' '));
                if (run.solvedBlu && run.solvedRed) { stopEmbedTimer(); run.running = false; }
            } else {
                setFb('ko', 'Riprova l\'ordine!');
                speakSafe('Riprova!');
            }
            rerenderLessonNow();
        },
        egLampoPick: function (n, rIdx, team, choice) {
            var g = getRichGame(n); if (!g || g.type !== 'lampo') return;
            var run = getEmbedRun(n, rIdx, g);
            if (run.winner || run.expired) return;
            var item = g.items[rIdx];
            var isOk = (item.type === 'intruso') ? !!(item.cards[choice] && item.cards[choice].ok) : (choice === item.isTrue);
            if (team === 'blu') run.pickedBlu = choice; else run.pickedRed = choice;
            if (isOk) {
                stopEmbedTimer(); run.running = false; run.winner = team;
                addTeamPoints(team, 2);
                if (team === 'blu') {
                    run.fbBlu = { type: 'ok', text: '🎉 +2 pt! ' + item.explain };
                    run.fbRed = { type: 'info', text: 'Punto conquistato dalla Squadra Blu!' };
                } else {
                    run.fbRed = { type: 'ok', text: '🎉 +2 pt! ' + item.explain };
                    run.fbBlu = { type: 'info', text: 'Punto conquistato dalla Squadra Rossa!' };
                }
                speakSafe('Bravissimi!');
            } else {
                if (team === 'blu') run.fbBlu = { type: 'ko', text: '❌ Riprova o tocca all\'altra squadra!' };
                else run.fbRed = { type: 'ko', text: '❌ Riprova o tocca all\'altra squadra!' };
                speakSafe('Riprova!');
            }
            rerenderLessonNow();
        },
        getLessons: function () { return LESSONS; }
    };

    /* ----------------------------------------------------------------------
       4. REGISTRAZIONE SLIDE SFOGLIABILI: AVVIA + 1 SLIDE PER OGNI TEMA + 4 SLIDE LEZIONE
       ---------------------------------------------------------------------- */
    window.PARLA_C30_LEZ_MAP = window.PARLA_C30_LEZ_MAP || {};
    var lessonIds = [];
    for (var i = 0; i < LESSONS.length; i++) {
        (function (lez) {
            var rich = (window.PARLA_C30_RICH && window.PARLA_C30_RICH[lez.n]) ? window.PARLA_C30_RICH[lez.n] : null;
            if (rich) {
                var base = 30100 + (lez.n - 1) * 10;
                var rounds = getRoundList(rich.game);
                var rCount = rounds.length;
                var totalS = 1 + rCount + 4;
                var pLaunch = base + 1;
                window.PARLA_C30_LEZ_MAP[lez.n] = pLaunch;
                lessonIds.push(pLaunch);

                window.PARLA_EXTRA_SHEETS[pLaunch] = {
                    unit: lez.mod + 1, unitName: lez.modName,
                    badge: 'LEZIONE ' + lez.n + ' · 1/' + totalS,
                    title: 'Lezione ' + lez.n + ' · Avvia Gioco',
                    label: 'L' + lez.n + ' (1/' + totalS + ') · Pronti al Via',
                    render: function (ctx) { return renderRichLaunch(lez, rich, ctx); }
                };

                for (var r = 0; r < rCount; r++) {
                    (function (rIdx) {
                        var pidR = base + 2 + rIdx;
                        lessonIds.push(pidR);
                        window.PARLA_EXTRA_SHEETS[pidR] = {
                            unit: lez.mod + 1, unitName: lez.modName,
                            badge: 'LEZIONE ' + lez.n + ' · ' + (2 + rIdx) + '/' + totalS,
                            title: 'Lezione ' + lez.n + ' · Tema ' + (rIdx + 1),
                            label: 'L' + lez.n + ' (' + (2 + rIdx) + '/' + totalS + ') · Tema ' + (rIdx + 1),
                            render: function (ctx) { return renderRichGameRound(lez, rich, rIdx, ctx); }
                        };
                    })(r);
                }

                var pVoc = base + 2 + rCount;
                var pEx1 = pVoc + 1;
                var pEx2 = pVoc + 2;
                var pEnd = pVoc + 3;
                lessonIds.push(pVoc, pEx1, pEx2, pEnd);

                window.PARLA_EXTRA_SHEETS[pVoc] = {
                    unit: lez.mod + 1, unitName: lez.modName,
                    badge: 'LEZIONE ' + lez.n + ' · ' + (2 + rCount) + '/' + totalS,
                    title: 'Lezione ' + lez.n + ' · ' + lez.title,
                    label: 'L' + lez.n + ' (' + (2 + rCount) + '/' + totalS + ') · Lessico & Dialogo',
                    render: function (ctx) { return renderRichSlide2(lez, rich, ctx); }
                };
                window.PARLA_EXTRA_SHEETS[pEx1] = {
                    unit: lez.mod + 1, unitName: lez.modName,
                    badge: 'LEZIONE ' + lez.n + ' · ' + (3 + rCount) + '/' + totalS,
                    title: 'Lezione ' + lez.n + ' · Esercizi 1',
                    label: 'L' + lez.n + ' (' + (3 + rCount) + '/' + totalS + ') · Comprensione & Lessico',
                    render: function (ctx) { return renderRichSlide3(lez, rich, ctx); }
                };
                window.PARLA_EXTRA_SHEETS[pEx2] = {
                    unit: lez.mod + 1, unitName: lez.modName,
                    badge: 'LEZIONE ' + lez.n + ' · ' + (4 + rCount) + '/' + totalS,
                    title: 'Lezione ' + lez.n + ' · Esercizi 2',
                    label: 'L' + lez.n + ' (' + (4 + rCount) + '/' + totalS + ') · Grammatica & Quaderno',
                    render: function (ctx) { return renderRichSlide4(lez, rich, ctx); }
                };
                window.PARLA_EXTRA_SHEETS[pEnd] = {
                    unit: lez.mod + 1, unitName: lez.modName,
                    badge: 'LEZIONE ' + lez.n + ' · ' + totalS + '/' + totalS,
                    title: 'Lezione ' + lez.n + ' · Parlato & Intercultura',
                    label: 'L' + lez.n + ' (' + totalS + '/' + totalS + ') · Parlato & Chiusura',
                    render: function (ctx) { return renderRichSlide5(lez, rich, ctx); }
                };
            } else {
                var p1 = 30010 + (lez.n - 1) * 3 + 1;
                var p2 = p1 + 1;
                var p3 = p1 + 2;
                window.PARLA_C30_LEZ_MAP[lez.n] = p1;
                lessonIds.push(p1, p2, p3);

                window.PARLA_EXTRA_SHEETS[p1] = {
                    unit: lez.mod + 1, unitName: lez.modName,
                    badge: 'LEZIONE ' + lez.n + ' · 1/3',
                    title: 'Lezione ' + lez.n + ' · ' + lez.title,
                    label: 'L' + lez.n + ' (1/3) · ' + lez.title,
                    render: function (ctx) { return renderSlide1(lez, ctx); }
                };
                window.PARLA_EXTRA_SHEETS[p2] = {
                    unit: lez.mod + 1, unitName: lez.modName,
                    badge: 'LEZIONE ' + lez.n + ' · 2/3',
                    title: 'Lezione ' + lez.n + ' · Esercizi',
                    label: 'L' + lez.n + ' (2/3) · Esercizi Base/Sfida',
                    render: function (ctx) { return renderSlide2(lez, ctx); }
                };
                window.PARLA_EXTRA_SHEETS[p3] = {
                    unit: lez.mod + 1, unitName: lez.modName,
                    badge: 'LEZIONE ' + lez.n + ' · 3/3',
                    title: 'Lezione ' + lez.n + ' · Intercultura & Gioco',
                    label: 'L' + lez.n + ' (3/3) · Intercultura & Traguardo',
                    render: function (ctx) { return renderSlide3(lez, ctx); }
                };
            }
        })(LESSONS[i]);
    }

    window.PARLA_EXTRA_INSERTS.corso_30h = window.PARLA_EXTRA_INSERTS.corso_30h || [];
    window.PARLA_EXTRA_INSERTS.corso_30h.push({
        after: 0,
        ids: lessonIds
    });
})();
