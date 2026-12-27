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
            '.c30l-shell{width:100%;max-width:1100px;margin:0 auto;display:flex;flex-direction:column;gap:8px;box-sizing:border-box;flex:0 0 auto;color:#0f172a;}',
            '.c30l-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:14px;padding:6px 10px;box-sizing:border-box;}',
            '.c30l-tabs{display:flex;flex-wrap:wrap;align-items:center;gap:5px;flex:1;justify-content:center;}',
            '.c30l-tab{min-height:40px;padding:5px 11px;border-radius:10px;border:1.5px solid #cbd5e1;background:#ffffff;color:#1e293b;font-weight:800;font-size:0.84rem;cursor:pointer;display:inline-flex;align-items:center;gap:5px;transition:background-color 0.12s,border-color 0.12s;}',
            '.c30l-tab:hover{background:#f1f5f9;border-color:#64748b;}',
            '.c30l-tab.active{background:#0f766e;border-color:#0f766e;color:#ffffff;}',
            '.c30l-mini-scores{display:inline-flex;align-items:center;gap:5px;}',
            '.c30l-ms{display:inline-flex;align-items:center;gap:4px;padding:4px 9px;border-radius:9px;font-weight:900;font-size:0.86rem;border:1.5px solid transparent;}',
            '.c30l-ms.blu{background:#eff6ff;border-color:#1d4ed8;color:#1e3a8a;}',
            '.c30l-ms.rossa{background:#fef2f2;border-color:#b91c1c;color:#7f1d1d;}',
            '.c30l-card{background:#ffffff;border:1.5px solid #cbd5e1;border-radius:14px;padding:10px 14px;box-sizing:border-box;display:flex;flex-direction:column;gap:8px;text-align:left;}',
            '.c30l-hero{background:linear-gradient(135deg,#f0fdfa,#eff6ff);border:1.5px solid #0f766e;border-radius:14px;padding:10px 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;text-align:left;}',
            '.c30l-starters-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;width:100%;}',
            '.c30l-vocab-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:100%;}',
            '.c30l-vocab-item{background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:6px 10px;cursor:pointer;display:flex;align-items:center;gap:8px;text-align:left;min-height:50px;box-sizing:border-box;transition:border-color 0.12s,background-color 0.12s,transform 0.1s;}',
            '.c30l-vocab-item:hover{border-color:#0f766e;background:#f0fdfa;transform:translateY(-1px);}',
            '.c30l-vocab-ico{font-size:1.6rem;line-height:1;flex-shrink:0;}',
            '.c30l-vocab-word{font-size:0.95rem;font-weight:900;color:#0f172a;line-height:1.18;}',
            '.c30l-vocab-sub{font-size:0.78rem;color:#475569;font-weight:600;line-height:1.2;}',
            '.c30l-two-col{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%;align-items:stretch;}',
            '.c30l-dial-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;width:100%;}',
            '.c30l-dial-line{background:#f8fafc;border:1.5px solid #cbd5e1;border-left:4px solid #0284c7;border-radius:10px;padding:6px 10px;cursor:pointer;display:flex;align-items:flex-start;gap:7px;font-size:0.88rem;color:#0f172a;line-height:1.26;transition:background-color 0.12s;}',
            '.c30l-dial-line:hover{background:#e0f2fe;}',
            '.c30l-dial-line.alt{border-left-color:#0f766e;}',
            '.c30l-track{border-radius:14px;padding:8px 11px;border:2px solid #cbd5e1;background:#ffffff;display:flex;flex-direction:column;gap:6px;box-sizing:border-box;text-align:left;}',
            '.c30l-track.base{border-color:#0284c7;background:#f8fbff;}',
            '.c30l-track.sfida{border-color:#d97706;background:#fffdf5;}',
            '.c30l-track-head{display:flex;align-items:center;justify-content:space-between;gap:6px;font-weight:900;font-size:0.92rem;}',
            '.c30l-qbox{background:#ffffff;border:1.5px solid #e2e8f0;border-radius:11px;padding:7px 10px;display:flex;flex-direction:column;gap:5px;}',
            '.c30l-qprompt{font-size:0.88rem;font-weight:800;color:#0f172a;line-height:1.25;}',
            '.c30l-qopts{display:flex;flex-wrap:wrap;gap:6px;}',
            '.c30l-qbtn{min-height:38px;padding:4px 10px;border-radius:9px;border:1.5px solid #94a3b8;background:#f8fafc;color:#0f172a;font-weight:800;font-size:0.84rem;cursor:pointer;flex:1;min-width:110px;text-align:center;transition:background-color 0.12s,border-color 0.12s;}',
            '.c30l-qbtn:hover{background:#e0f2fe;border-color:#0284c7;}',
            '.c30l-qbtn.is-ok{background:#dcfce7;border-color:#15803d;color:#14532d;}',
            '.c30l-qbtn.is-ko{background:#fee2e2;border-color:#b91c1c;color:#7f1d1d;}',
            '.c30l-qfb{font-size:0.8rem;font-weight:800;line-height:1.2;}',
            '.c30l-wb-note{font-size:0.8rem;color:#334155;background:#f1f5f9;border-radius:9px;padding:5px 9px;line-height:1.25;}',
            '.c30l-ic-box{background:#fffbeb;border:2px solid #d97706;border-left:6px solid #b45309;border-radius:14px;padding:12px 16px;display:flex;flex-direction:column;gap:8px;text-align:left;}',
            '.c30l-ic-badge{display:inline-flex;align-items:center;gap:6px;background:#b45309;color:#ffffff;font-size:0.78rem;font-weight:900;padding:3px 11px;border-radius:999px;text-transform:uppercase;width:fit-content;}',
            '.c30l-ic-q{font-size:1.05rem;font-weight:800;color:#78350f;line-height:1.32;}',
            '.c30l-ic-starters{display:flex;flex-wrap:wrap;gap:8px;}',
            '.c30l-ic-chip{background:#ffffff;border:1.5px solid #f59e0b;border-radius:10px;padding:7px 12px;font-size:0.92rem;font-weight:700;color:#1e293b;cursor:pointer;display:inline-flex;align-items:center;gap:7px;min-height:42px;}',
            '.c30l-ic-chip:hover{background:#fef3c7;border-color:#b45309;}',
            '.c30l-exit-box{background:#f0fdfa;border:2px solid #0f766e;border-radius:14px;padding:10px 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;text-align:left;}',
            '.c30l-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding-top:2px;}',
            '.c30l-shell:has(.l2-block-trans,.l2-word-trans-pill,[dir="rtl"]){gap:5px;}',
            '.c30l-shell:has(.l2-block-trans,.l2-word-trans-pill,[dir="rtl"]) .c30l-hero{padding:6px 11px;gap:6px;}',
            '.c30l-shell:has(.l2-block-trans,.l2-word-trans-pill,[dir="rtl"]) .c30l-card{padding:7px 11px;gap:5px;}',
            '.c30l-shell:has(.l2-block-trans,.l2-word-trans-pill,[dir="rtl"]) .c30l-vocab-item{padding:5px 8px;min-height:46px;}',
            '.c30l-shell:has(.l2-block-trans,.l2-word-trans-pill,[dir="rtl"]) .c30l-dial-line{padding:4px 9px;font-size:0.82rem;}',
            '.c30l-shell:has(.l2-block-trans,.l2-word-trans-pill,[dir="rtl"]) .c30l-qbox{padding:5px 8px;gap:4px;}',
            '.c30l-shell:has(.l2-block-trans,.l2-word-trans-pill,[dir="rtl"]) .c30l-qprompt{font-size:0.8rem;}',
            '.c30l-shell:has(.l2-block-trans,.l2-word-trans-pill,[dir="rtl"]) .c30l-qbtn{min-height:34px;padding:3px 8px;font-size:0.78rem;}',
            '.c30l-shell:has(.l2-block-trans,.l2-word-trans-pill,[dir="rtl"]) .l2-block-trans,.c30l-shell:has(.l2-block-trans,.l2-word-trans-pill,[dir="rtl"]) .l2-word-trans-pill{font-size:0.72rem !important;padding:1px 6px !important;margin-top:2px !important;}',
            '@media (max-width:960px){.c30l-starters-grid{grid-template-columns:repeat(2,minmax(0,1fr));}.c30l-vocab-grid{grid-template-columns:repeat(2,minmax(0,1fr));}.c30l-two-col{grid-template-columns:1fr;}.c30l-dial-list{grid-template-columns:1fr;}}',
            '@media (max-width:600px){.c30l-starters-grid{grid-template-columns:1fr;}.c30l-vocab-grid{grid-template-columns:1fr;}}'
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
        }
    ];

    /* ----------------------------------------------------------------------
       3. MOTORE DI RENDER DELLE LEZIONI (4 FASI ZERO-SCROLL)
       ---------------------------------------------------------------------- */
    function renderLessonSheet(lesson, ctx) {
        var st = getCoreState();
        var phase = activePhases[lesson.n] || 0;
        var isDone = !!(st.completedLessons && st.completedLessons[lesson.n]);

        var phaseTabs = [
            { idx: 0, label: '1. ⚡ Attivazione (15\')' },
            { idx: 1, label: '2. 👀 Scopri (25\')' },
            { idx: 2, label: '3. ⭐/⭐⭐ Pratica (35\')' },
            { idx: 3, label: '4. 🌍 Intercultura (15\')' }
        ];
        var tabsHtml = '<div class="c30l-tabs">';
        for (var t = 0; t < phaseTabs.length; t++) {
            var pt = phaseTabs[t];
            tabsHtml += '<button type="button" class="c30l-tab' + (phase === pt.idx ? ' active' : '') + '" onclick="PARLA_C30_LEZ.setPhase(' + lesson.n + ',' + pt.idx + ')">' + pt.label + '</button>';
        }
        tabsHtml += '</div>';

        var bodyHtml = '';

        if (phase === 0) {
            /* FASE 1: ATTIVAZIONE (15 MIN) */
            var startersHtml = '<div class="c30l-starters-grid">';
            for (var s = 0; s < lesson.warmupStarters.length; s++) {
                var ws = lesson.warmupStarters[s];
                startersHtml += '<div class="c30l-vocab-item px-chip-btn" role="button" tabindex="0" onclick="speakWord(\'' + jsEsc(ws.speak) + '\', this)">' +
                    '<span class="c30l-vocab-ico">' + ws.icon + '</span>' +
                    '<div style="flex:1;min-width:0;">' +
                        '<strong class="c30l-vocab-word" style="display:block;">' + hEsc(ws.word) + '</strong>' +
                        '<span class="c30l-vocab-sub px-chip-sub" style="display:block;">' + hEsc(ws.sub) + '</span>' +
                    '</div>' +
                    '<i class="ph ph-speaker-high audio-tap-icon" style="color:#0f766e;flex-shrink:0;"></i>' +
                '</div>';
            }
            startersHtml += '</div>';

            bodyHtml =
                '<div class="c30l-hero">' +
                    '<div style="flex:1;min-width:260px;">' +
                        '<div style="font-size:0.76rem;font-weight:900;color:#0f766e;text-transform:uppercase;letter-spacing:0.4px;">🎯 Obiettivo della lezione (90 minuti · Livello Misto CAD)</div>' +
                        '<div style="font-size:1.05rem;font-weight:800;color:#0f172a;margin-top:2px;">' + hEsc(lesson.goal) + '</div>' +
                    '</div>' +
                    '<button type="button" class="c30-btn c30-btn-primary" onclick="PARLA_C30.jumpTo(' + lesson.gameId + ')">' + hEsc(lesson.gameLabel) + '</button>' +
                '</div>' +
                '<div class="c30l-card">' +
                    '<div style="font-size:0.9rem;font-weight:800;color:#0369a1;">⚡ Routine di Avvio (15 min)</div>' +
                    '<p style="margin:0;font-size:0.94rem;color:#1e293b;line-height:1.35;">' + hEsc(lesson.warmupPrompt) + '</p>' +
                    '<div style="font-size:0.84rem;font-weight:800;color:#475569;margin-top:2px;">🔊 Frasi-chiave da ascoltare e ripetere insieme in classe:</div>' +
                    startersHtml +
                '</div>';
        } else if (phase === 1) {
            /* FASE 2: SCOPRI & ASCOLTA (25 MIN) */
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

            bodyHtml =
                '<div class="c30l-card" style="padding:8px 12px;gap:6px;">' +
                    '<div style="font-size:0.88rem;font-weight:900;color:#0f766e;">🖼️ Parole Visive della Lezione (tocca per ascoltare)</div>' +
                    vocHtml +
                '</div>' +
                '<div class="c30l-card" style="padding:8px 12px;gap:6px;">' +
                    '<div style="font-size:0.88rem;font-weight:900;color:#0369a1;">' + hEsc(lesson.dialogueTitle) + '</div>' +
                    dialHtml +
                '</div>';
        } else if (phase === 2) {
            /* FASE 3: PRATICA CAD BASE ⭐ / SFIDA ⭐⭐ (35 MIN) */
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

            bodyHtml =
                '<div class="c30l-two-col">' +
                    '<div class="c30l-track base">' +
                        '<div class="c30l-track-head" style="color:#0369a1;"><span>⭐ Percorso Base (Pre-A1)</span><span style="font-size:0.74rem;background:#e0f2fe;padding:2px 8px;border-radius:999px;">Guidato</span></div>' +
                        renderTrackQuiz('base', lesson.baseQuiz) +
                        '<div class="c30l-wb-note"><strong>📓 Quaderno / Libro:</strong> ' + hEsc(lesson.baseWorkbook) + '</div>' +
                    '</div>' +
                    '<div class="c30l-track sfida">' +
                        '<div class="c30l-track-head" style="color:#92400e;"><span>⭐⭐ Percorso Sfida (A1)</span><span style="font-size:0.74rem;background:#fef3c7;padding:2px 8px;border-radius:999px;">Autonomia</span></div>' +
                        renderTrackQuiz('sfida', lesson.sfidaQuiz) +
                        '<div class="c30l-wb-note"><strong>📓 Quaderno / Libro:</strong> ' + hEsc(lesson.sfidaWorkbook) + '</div>' +
                    '</div>' +
                '</div>';
        } else {
            /* FASE 4: INTERCULTURA & VERIFICA FINALE (15 MIN) */
            var icStartersHtml = '<div class="c30l-ic-starters">';
            for (var c = 0; c < lesson.icStarters.length; c++) {
                var ic = lesson.icStarters[c];
                icStartersHtml += '<div class="c30l-ic-chip px-intercultural-chip" role="button" tabindex="0" onclick="speakWord(\'' + jsEsc(ic.speak) + '\', this)">' +
                    '<i class="ph ph-speaker-high audio-tap-icon" style="color:#b45309;flex-shrink:0;"></i>' +
                    '<span>' + hEsc(ic.text) + '</span>' +
                '</div>';
            }
            icStartersHtml += '</div>';

            bodyHtml =
                '<div class="c30l-ic-box">' +
                    '<span class="c30l-ic-badge px-intercultural-badge">🌍 E tu nel tuo Paese?</span>' +
                    '<div class="c30l-ic-q px-intercultural-q">' + hEsc(lesson.icPrompt) + '</div>' +
                    '<div style="font-size:0.84rem;font-weight:700;color:#92400e;">🔊 Tocca una frase d\'avvio per aiutare gli studenti a raccontarsi in italiano:</div>' +
                    icStartersHtml +
                '</div>' +
                '<div class="c30l-exit-box">' +
                    '<div style="flex:1;min-width:260px;">' +
                        '<div style="font-size:0.8rem;font-weight:900;color:#0f766e;text-transform:uppercase;">🏆 Verifica Finale & Bonus Squadre (5 min)</div>' +
                        '<div style="font-size:0.96rem;font-weight:800;color:#0f172a;margin-top:2px;">' + hEsc(lesson.exitChallenge) + '</div>' +
                    '</div>' +
                    '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
                        '<button type="button" class="c30-btn c30-btn-blu c30-btn-sm" onclick="PARLA_C30.addScore(\'blu\', 2)">🔵 +2 ' + hEsc(st.teamBlueName) + '</button>' +
                        '<button type="button" class="c30-btn c30-btn-rossa c30-btn-sm" onclick="PARLA_C30.addScore(\'rossa\', 2)">🔴 +2 ' + hEsc(st.teamRedName) + '</button>' +
                        '<button type="button" class="c30-btn c30-btn-sm ' + (isDone ? 'c30-btn-primary' : '') + '" id="c30l-done-btn" onclick="PARLA_C30_LEZ.toggleDone(' + lesson.n + ')">' + (isDone ? '✅ Lezione Completata' : '☑️ Segna Completata') + '</button>' +
                    '</div>' +
                '</div>';
        }

        var nextLessonPage = lesson.pageId + 1;
        var hasNextLesson = !!(window.PARLA_EXTRA_SHEETS && window.PARLA_EXTRA_SHEETS[nextLessonPage]);
        var prevPhaseBtn = phase > 0
            ? '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30_LEZ.setPhase(' + lesson.n + ',' + (phase - 1) + ')">← Fase Precedente</button>'
            : '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.jumpTo(30001)">🏠 Regia 30 Ore</button>';
        var nextPhaseBtn = phase < 3
            ? '<button type="button" class="c30-btn c30-btn-primary c30-btn-sm" onclick="PARLA_C30_LEZ.setPhase(' + lesson.n + ',' + (phase + 1) + ')">Prossima Fase →</button>'
            : (hasNextLesson
                ? '<button type="button" class="c30-btn c30-btn-primary c30-btn-sm" onclick="PARLA_C30.jumpTo(' + nextLessonPage + ')">▶ Vai alla Lezione ' + (lesson.n + 1) + ' →</button>'
                : '<button type="button" class="c30-btn c30-btn-primary c30-btn-sm" onclick="PARLA_C30.jumpTo(30001)">🏠 Torna alla Regia 30 Ore</button>');

        return ctx.renderSheetHeader('Lezione ' + lesson.n + ' · ' + lesson.title, ctx.pageId) +
            '<div class="c30l-shell">' +
                '<div class="c30l-bar">' +
                    '<div class="c30l-mini-scores">' +
                        '<span class="c30l-ms blu">🔵 ' + st.scoreBlue + '</span>' +
                        '<span class="c30l-ms rossa">🔴 ' + st.scoreRed + '</span>' +
                    '</div>' +
                    tabsHtml +
                    '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.jumpTo(30001)">🏠 Regia</button>' +
                '</div>' +
                bodyHtml +
                '<div class="c30l-foot">' +
                    prevPhaseBtn +
                    '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center;">' +
                        '<span style="font-size:0.8rem;font-weight:700;color:#475569;">' + hEsc(lesson.modName) + ' · L' + lesson.n + '/15</span>' +
                        '<button type="button" class="c30-btn c30-btn-sm" onclick="PARLA_C30.jumpTo(' + lesson.quadernoPage + ')">' + hEsc(lesson.quadernoLabel) + ' →</button>' +
                    '</div>' +
                    nextPhaseBtn +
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
                sectionTotal: (typeof window.getSectionTotalPages === 'function') ? window.getSectionTotalPages('corso_30h') : 13,
                savedName: (localStorage.getItem('l2_student_name') || '').toUpperCase(),
                renderSheetHeader: window.renderSheetHeader
            });
            if (typeof window.applyDynamicHelpTranslations === 'function') {
                setTimeout(window.applyDynamicHelpTranslations, 10);
            }
        }
    }

    window.PARLA_C30_LEZ = {
        setPhase: function (lessonNum, phaseIdx) {
            activePhases[lessonNum] = Math.max(0, Math.min(3, parseInt(phaseIdx, 10) || 0));
            rerenderLessonNow();
        },
        answerQuiz: function (lessonNum, qKey, optIdx, isOk, msg) {
            quizFeedback[qKey] = { picked: optIdx, ok: !!isOk, msg: msg || (isOk ? 'Esatto!' : 'Riprova!') };
            if (typeof window.speakWord === 'function') {
                try { window.speakWord(isOk ? 'Bravissimo!' : 'Riprova!'); } catch (e) {}
            }
            rerenderLessonNow();
        },
        toggleDone: function (lessonNum) {
            var st = getCoreState();
            st.completedLessons = st.completedLessons || {};
            st.completedLessons[lessonNum] = !st.completedLessons[lessonNum];
            saveCoreState();
            rerenderLessonNow();
        },
        getLessons: function () { return LESSONS; }
    };

    /* ----------------------------------------------------------------------
       4. REGISTRAZIONE AUTOMATICA LEZIONI 1–7 IN SEZIONE 7 ('corso_30h')
       ---------------------------------------------------------------------- */
    var lessonIds = [];
    for (var i = 0; i < LESSONS.length; i++) {
        (function (lez) {
            lessonIds.push(lez.pageId);
            window.PARLA_EXTRA_SHEETS[lez.pageId] = {
                unit: lez.mod + 1,
                unitName: lez.modName,
                badge: 'LEZIONE ' + lez.n + ' · 90 MIN',
                title: 'Lezione ' + lez.n + ' · ' + lez.title,
                label: 'Lezione ' + lez.n + ': ' + lez.title,
                render: function (ctx) {
                    return renderLessonSheet(lez, ctx);
                }
            };
        })(LESSONS[i]);
    }

    window.PARLA_EXTRA_INSERTS.corso_30h = window.PARLA_EXTRA_INSERTS.corso_30h || [];
    window.PARLA_EXTRA_INSERTS.corso_30h.push({
        after: 0,
        ids: lessonIds
    });
})();
