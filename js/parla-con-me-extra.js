/* ==========================================================================
   Parla con me — Additive Extra Sheets & Interleaved Flow Registry
   Blocco 1: Quaderno 1 (A1) · Unità 1–4 (+16 schede: ID 1001–1016)
   Fonti: Manuale di conversazione Piersanti (originale) + tracce originali
   ispirate a Romina Bertuzzi, Lingua e Cultura A1, Il Mio Primo Italiano.
   ========================================================================== */
(function () {
    'use strict';

    window.PARLA_EXTRA_SHEETS = window.PARLA_EXTRA_SHEETS || {};
    window.PARLA_EXTRA_INSERTS = window.PARLA_EXTRA_INSERTS || {};
    window.PARLA_EXTRA_APPEND_TO_SHEET = window.PARLA_EXTRA_APPEND_TO_SHEET || {};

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

    function renderAudioChips(items, accent) {
        accent = accent || '#0369a1';
        var html = '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:8px;width:100%;max-width:860px;margin:0 auto 12px auto;">';
        for (var i = 0; i < items.length; i++) {
            var it = items[i];
            var speak = it.speak || it.label;
            var iconHtml = it.icon ? '<span style="font-size:1.35rem;line-height:1;">' + it.icon + '</span>' : '';
            var subHtml = it.sub ? '<span style="font-size:0.76rem;color:#475569;font-weight:600;">' + hEsc(it.sub) + '</span>' : '';
            html += '<div role="button" tabindex="0" onclick="speakWord(\'' + jsEsc(speak) + '\', this)" ' +
                'style="background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:8px 10px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:48px;text-align:center;transition:transform 0.12s,border-color 0.12s;">' +
                iconHtml +
                '<strong style="font-size:0.92rem;color:' + accent + ';letter-spacing:0.2px;">' + hEsc(it.label) + '</strong>' +
                subHtml +
                '</div>';
        }
        html += '</div>';
        return html;
    }

    function renderInfoBoxes(boxes, accent) {
        accent = accent || '#0369a1';
        var html = '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;width:100%;max-width:860px;margin:0 auto 12px auto;">';
        for (var i = 0; i < boxes.length; i++) {
            var b = boxes[i];
            html += '<div style="background:#f8fafc;border:1.5px solid #cbd5e1;border-left:4px solid ' + (b.color || accent) + ';border-radius:12px;padding:10px 14px;text-align:left;">';
            if (b.title) {
                html += '<h4 style="margin:0 0 6px 0;font-size:0.92rem;font-weight:800;color:' + (b.color || accent) + ';">' + hEsc(b.title) + '</h4>';
            }
            if (b.lines && b.lines.length) {
                for (var j = 0; j < b.lines.length; j++) {
                    var ln = b.lines[j];
                    if (typeof ln === 'string') {
                        html += '<p style="margin:3px 0;font-size:0.86rem;color:#1e293b;line-height:1.4;">' + hEsc(ln) + '</p>';
                    } else {
                        html += '<div role="button" tabindex="0" onclick="speakWord(\'' + jsEsc(ln.speak || ln.text) + '\', this)" ' +
                            'style="margin:4px 0;padding:5px 8px;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;font-size:0.86rem;color:#0f172a;cursor:pointer;display:flex;flex-wrap:wrap;align-items:center;gap:6px;">' +
                            '<i class="ph ph-speaker-high audio-tap-icon" style="color:' + (b.color || accent) + ';flex-shrink:0;"></i>' +
                            '<span style="flex:1;min-width:160px;">' + hEsc(ln.text) + '</span></div>';
                    }
                }
            }
            html += '</div>';
        }
        html += '</div>';
        return html;
    }

    function renderQuizList(questions, accent) {
        accent = accent || '#0369a1';
        var html = '<div class="exercise-container" style="gap:10px;max-width:860px;margin:0 auto;width:100%;">';
        for (var i = 0; i < questions.length; i++) {
            var q = questions[i];
            html += '<div class="exercise-question-box" style="padding:10px 12px;">' +
                '<div class="exercise-prompt-pill" style="font-size:0.9rem;padding:6px 12px;margin-bottom:8px;">' +
                '<span>' + hEsc((i + 1) + '. ' + q.prompt) + '</span>' +
                (q.emoji ? '<span style="font-size:1.45rem;margin-left:8px;">' + q.emoji + '</span>' : '') +
                '</div>' +
                '<div class="exercise-grid" style="gap:8px;">';
            for (var j = 0; j < q.options.length; j++) {
                var opt = q.options[j];
                var okFlag = opt.ok ? 'true' : 'false';
                var okMsg = opt.ok ? ("'" + jsEsc(opt.msg || q.okMsg || 'Bravissimo! Risposta esatta!') + "'") : 'null';
                var koMsg = opt.ok ? 'null' : ("'" + jsEsc(opt.msg || q.koMsg || 'Riprova! Leggi bene la consegna.') + "'");
                html += '<div class="exercise-card" role="button" tabindex="0" onclick="checkExerciseAnswer(this, ' + okFlag + ', ' + okMsg + ', ' + koMsg + ')" style="padding:10px 12px;min-height:46px;">' +
                    (opt.icon ? '<span style="font-size:1.3rem;display:block;margin-bottom:2px;">' + opt.icon + '</span>' : '') +
                    '<span style="font-size:0.9rem;font-weight:800;color:' + accent + ';">' + hEsc(opt.label) + '</span>' +
                    '</div>';
            }
            html += '</div><div class="exercise-feedback-banner"></div></div>';
        }
        html += '</div>';
        return html;
    }

    function registerSheet(cfg) {
        window.PARLA_EXTRA_SHEETS[cfg.id] = {
            unit: cfg.unit,
            unitName: cfg.unitName,
            title: cfg.title,
            label: cfg.label || cfg.title,
            render: function (ctx) {
                var accent = cfg.accent || '#0369a1';
                var out = '<div style="width:100%;max-width:880px;margin:auto;flex-shrink:0;display:flex;flex-direction:column;align-items:center;padding:4px 0 18px 0;">';
                out += ctx.renderSheetHeader(cfg.headerTitle || cfg.title, ctx.sectionPage);
                if (cfg.subheadline) {
                    out += '<p class="page-subheadline" style="margin:0 auto 10px auto;">' + hEsc(cfg.subheadline) + '</p>';
                }
                if (cfg.infoBoxes && cfg.infoBoxes.length) {
                    out += renderInfoBoxes(cfg.infoBoxes, accent);
                }
                if (cfg.audioChips && cfg.audioChips.length) {
                    out += renderAudioChips(cfg.audioChips, accent);
                }
                if (cfg.questions && cfg.questions.length) {
                    out += renderQuizList(cfg.questions, accent);
                }
                if (cfg.writingPrompt) {
                    out += '<div class="writing-guideline" style="margin-top:10px;max-width:860px;width:100%;">' +
                        '<div class="writing-guideline-prompt">' + hEsc(cfg.writingPrompt) + '</div>' +
                        '<div class="writing-single-line">' + hEsc(cfg.writingModel || '') + '</div>' +
                        '</div>';
                }
                out += '</div>';
                return out;
            }
        };
    }

    // Expose helpers for future blocks (Blocchi 2-8)
    window._PARLA_EXTRA_HELPERS = {
        hEsc: hEsc,
        jsEsc: jsEsc,
        renderAudioChips: renderAudioChips,
        renderInfoBoxes: renderInfoBoxes,
        renderQuizList: renderQuizList,
        registerSheet: registerSheet
    };

    /* ======================================================================
       BLOCCO 1 — QUADERNO 1 (A1) · UNITÀ 1–4 (ID 1001–1016)
       ====================================================================== */

    // --- UNITÀ 1: ACCOGLIENZA E ALFABETO (innesto dopo scheda 9) ---

    registerSheet({
        id: 1001,
        unit: 1,
        unitName: 'Accoglienza e Alfabeto',
        title: 'PRONUNCIA E ORDINE ALFABETICO',
        headerTitle: 'Pronuncia e Ordine Alfabetico',
        label: 'Pronuncia e Ordine Alfabetico',
        subheadline: 'Ascolta i gruppi di lettere dell\'alfabeto italiano e allenati con l\'ordine alfabetico:',
        audioChips: [
            { label: 'A · B · C', speak: 'A, B, C' },
            { label: 'D · E · F', speak: 'D, E, F' },
            { label: 'G · H · I', speak: 'G, H, I' },
            { label: 'L · M · N', speak: 'L, M, N' },
            { label: 'O · P · Q', speak: 'O, P, Q' },
            { label: 'R · S · T', speak: 'R, S, T' },
            { label: 'U · V · Z', speak: 'U, V, Z' },
            { label: 'J · K · W · X · Y', sub: 'Lettere straniere', speak: 'J, K, W, X, Y' }
        ],
        questions: [
            {
                prompt: 'Quale parola viene PRIMA in ordine alfabetico?',
                emoji: '🔤',
                options: [
                    { label: 'ALBERO', ok: true, msg: 'Esatto! ALBERO inizia con A, la prima lettera dell\'alfabeto!' },
                    { label: 'CANE', ok: false, msg: 'CANE inizia con C: guarda la prima lettera!' },
                    { label: 'BANANA', ok: false, msg: 'BANANA inizia con B, che viene dopo la A.' }
                ]
            },
            {
                prompt: 'Quale lettera viene subito DOPO la M nell\'alfabeto italiano?',
                emoji: '🔡',
                options: [
                    { label: 'L', ok: false, msg: 'La L viene prima della M.' },
                    { label: 'N', ok: true, msg: 'Bravissimo! Dopo L e M viene subito la N!' },
                    { label: 'P', ok: false, msg: 'La P viene dopo la O.' }
                ]
            },
            {
                prompt: 'Quale animale inizia con la lettera R?',
                emoji: '🐸',
                options: [
                    { label: 'ORSO', ok: false, msg: 'ORSO inizia con la vocale O.' },
                    { label: 'RANA', ok: true, msg: 'Esatto! RANA inizia con la lettera R!' },
                    { label: 'LUNA', ok: false, msg: 'LUNA inizia con L e non è un animale.' }
                ]
            },
            {
                prompt: 'Quale parola inizia con una VOCALE?',
                emoji: '🍇',
                options: [
                    { label: 'MANO', ok: false, msg: 'MANO inizia con la consonante M.' },
                    { label: 'SOLE', ok: false, msg: 'SOLE inizia con la consonante S.' },
                    { label: 'UVA', ok: true, msg: 'Ottimo! UVA inizia con la vocale U!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1002,
        unit: 1,
        unitName: 'Accoglienza e Alfabeto',
        title: 'SPELLING E SILLABAZIONE (2-3 LETTERE)',
        headerTitle: 'Spelling e Sillabazione (2-3 lettere)',
        label: 'Spelling e Sillabazione (2-3 lettere)',
        subheadline: 'Tocca le parole brevi per ascoltarne il suono e rispondi agli esercizi di spelling:',
        audioChips: [
            { label: 'IO', sub: '2 lettere', speak: 'Io' },
            { label: 'TU', sub: '2 lettere', speak: 'Tu' },
            { label: 'SÌ / NO', sub: '2 lettere', speak: 'Sì, no' },
            { label: 'IN / SU', sub: '2 lettere', speak: 'In, su' },
            { label: 'DUE', sub: '3 lettere', speak: 'Due' },
            { label: 'TRE', sub: '3 lettere', speak: 'Tre' },
            { label: 'ZIO', sub: '3 lettere', speak: 'Zio' },
            { label: 'APE', sub: '3 lettere', speak: 'Ape' }
        ],
        questions: [
            {
                prompt: 'Quale è lo spelling corretto della parola DUE?',
                emoji: '2️⃣',
                options: [
                    { label: 'D - U - E', ok: true, msg: 'Bravissimo! D, U, E forma DUE!' },
                    { label: 'D - E - U', ok: false, msg: 'Attenzione all\'ordine delle vocali!' },
                    { label: 'T - U - E', ok: false, msg: 'DUE inizia con la lettera D.' }
                ]
            },
            {
                prompt: 'Quale parola ha esattamente 3 lettere?',
                emoji: '🧩',
                options: [
                    { label: 'IO', ok: false, msg: 'IO ha solo 2 lettere.' },
                    { label: 'ZIO', ok: true, msg: 'Esatto! Z - I - O ha 3 lettere!' },
                    { label: 'CASA', ok: false, msg: 'CASA ha 4 lettere.' }
                ]
            },
            {
                prompt: 'Quale lettera manca per completare la parola A _ E?',
                emoji: '🐝',
                options: [
                    { label: 'P', ok: true, msg: 'Perfetto! A - P - E è APE!' },
                    { label: 'M', ok: false, msg: 'Con la M non forma APE.' },
                    { label: 'R', ok: false, msg: 'Riprova: ascolta bene A-P-E.' }
                ]
            },
            {
                prompt: 'Quale parola si divide in due sillabe (A-PE)?',
                emoji: '👏',
                options: [
                    { label: 'NO', ok: false, msg: 'NO ha una sola sillaba.' },
                    { label: 'TRE', ok: false, msg: 'TRE ha una sola sillaba.' },
                    { label: 'APE', ok: true, msg: 'Esatto! A-PE ha due sillabe!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1003,
        unit: 1,
        unitName: 'Accoglienza e Alfabeto',
        title: 'SPELLING E SILLABAZIONE (4-5 LETTERE)',
        headerTitle: 'Spelling e Sillabazione (4-5 lettere)',
        label: 'Spelling e Sillabazione (4-5 lettere)',
        subheadline: 'Ascolta le parole divise in sillabe e scegli la scomposizione corretta:',
        audioChips: [
            { label: 'CA - SA', icon: '🏠', speak: 'Casa' },
            { label: 'MA - NO', icon: '✋', speak: 'Mano' },
            { label: 'LU - NA', icon: '🌙', speak: 'Luna' },
            { label: 'SO - LE', icon: '☀️', speak: 'Sole' },
            { label: 'PA - NE', icon: '🍞', speak: 'Pane' },
            { label: 'LI - BRO', icon: '📖', speak: 'Libro' },
            { label: 'ZAI - NO', icon: '🎒', speak: 'Zaino' },
            { label: 'PE - RA', icon: '🍐', speak: 'Pera' }
        ],
        questions: [
            {
                prompt: 'Come si divide in sillabe la parola MANO?',
                emoji: '✋',
                options: [
                    { label: 'MA - NO', ok: true, msg: 'Esatto! MA-NO ha due sillabe!' },
                    { label: 'MAN - O', ok: false, msg: 'La N si lega alla vocale O: MA-NO.' },
                    { label: 'M - ANO', ok: false, msg: 'Una consonante da sola non forma una sillaba.' }
                ]
            },
            {
                prompt: 'Come si divide in sillabe la parola LIBRO?',
                emoji: '📖',
                options: [
                    { label: 'LIB - RO', ok: false, msg: 'Il gruppo BR resta unito: LI-BRO.' },
                    { label: 'LI - BRO', ok: true, msg: 'Bravissimo! LI-BRO è la divisione corretta!' },
                    { label: 'L - I - BRO', ok: false, msg: 'L e I formano insieme la sillaba LI.' }
                ]
            },
            {
                prompt: 'Quale parola nasce unendo le sillabe ZAI + NO?',
                emoji: '🎒',
                options: [
                    { label: 'ZAINO', ok: true, msg: 'Perfetto! ZAI + NO forma ZAINO!' },
                    { label: 'NASO', ok: false, msg: 'NASO si divide NA-SO.' },
                    { label: 'NAVE', ok: false, msg: 'NAVE si divide NA-VE.' }
                ]
            },
            {
                prompt: 'Quante sillabe ha la parola SOLE?',
                emoji: '☀️',
                options: [
                    { label: '1 SILLABA', ok: false, msg: 'Prova a battere le mani: SO - LE.' },
                    { label: '2 SILLABE', ok: true, msg: 'Esatto! SO-LE ha 2 sillabe!' },
                    { label: '4 SILLABE', ok: false, msg: '4 sono le lettere, non le sillabe.' }
                ]
            }
        ]
    });

    // --- UNITÀ 2: COMUNICARE E CONOSCERE (innesto dopo scheda 22) ---

    registerSheet({
        id: 1004,
        unit: 2,
        unitName: 'Comunicare e Conoscere',
        title: 'MI PRESENTO E CARTA D\'IDENTITÀ',
        headerTitle: 'Mi Presento e Carta d\'Identità',
        label: 'Mi Presento e Carta d\'Identità',
        subheadline: 'Ascolta le domande per presentarti, compilare i tuoi dati e presentare un amico:',
        infoBoxes: [
            {
                title: '🪪 Dialogo: Presentarsi',
                lines: [
                    { text: 'Come ti chiami? — Io mi chiamo Sara.', speak: 'Come ti chiami? Io mi chiamo Sara.' },
                    { text: 'Quanti anni hai? — Io ho dodici anni.', speak: 'Quanti anni hai? Io ho dodici anni.' },
                    { text: 'Da dove vieni? — Vengo dal Marocco.', speak: 'Da dove vieni? Vengo dal Marocco.' },
                    { text: 'Dove abiti? — Abito a Roma.', speak: 'Dove abiti? Abito a Roma.' },
                    { text: 'Che classe fai? — Faccio la prima media.', speak: 'Che classe fai? Faccio la prima media.' }
                ]
            },
            {
                title: '🤝 Presentare un amico',
                color: '#0d9488',
                lines: [
                    { text: 'Questo è Amir, è il mio compagno di banco.', speak: 'Questo è Amir, è il mio compagno di banco.' },
                    { text: 'Lui ha undici anni e viene dall\'Egitto.', speak: 'Lui ha undici anni e viene dall\'Egitto.' },
                    { text: 'Questa è Elena: ha dodici anni e abita vicino a scuola.', speak: 'Questa è Elena: ha dodici anni e abita vicino a scuola.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Qualcuno ti chiede: "Da dove vieni?". Come rispondi?',
                emoji: '🌍',
                options: [
                    { label: 'Vengo dal Pakistan.', ok: true, msg: 'Esatto! Con "Vengo da..." dici il tuo Paese di origine!' },
                    { label: 'Ho dodici anni.', ok: false, msg: 'Così rispondi a "Quanti anni hai?".' },
                    { label: 'Faccio la prima media.', ok: false, msg: 'Così rispondi a "Che classe fai?".' }
                ]
            },
            {
                prompt: 'Quale domanda usi per sapere in quale città vive un compagno?',
                emoji: '🏙️',
                options: [
                    { label: 'Come ti chiami?', ok: false, msg: 'Questa domanda serve per sapere il nome.' },
                    { label: 'Dove abiti?', ok: true, msg: 'Bravissimo! "Dove abiti?" chiede la città o l\'indirizzo!' },
                    { label: 'Come stai?', ok: false, msg: 'Questa domanda chiede come si sente.' }
                ]
            },
            {
                prompt: 'Come presenti una tua nuova compagna alla classe?',
                emoji: '👋',
                options: [
                    { label: 'Questa è Nadia, ha undici anni.', ok: true, msg: 'Perfetto! Per presentare una ragazza usiamo "Questa è..."!' },
                    { label: 'Io sono un quaderno.', ok: false, msg: 'Rileggi bene la frase!' },
                    { label: 'Arrivederci a domani.', ok: false, msg: 'Questo è un saluto per andare via.' }
                ]
            },
            {
                prompt: 'Sulla Carta d\'Identità, quale voce indica il nome di famiglia?',
                emoji: '🪪',
                options: [
                    { label: 'CLASSE', ok: false, msg: 'La classe riguarda la scuola.' },
                    { label: 'COGNOME', ok: true, msg: 'Esatto! Il cognome è il nome della famiglia!' },
                    { label: 'COLORE', ok: false, msg: 'Il colore non è un dato del nome.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1005,
        unit: 2,
        unitName: 'Comunicare e Conoscere',
        title: 'I NUMERI FINO A 100 E L\'EURO',
        headerTitle: 'I Numeri fino a 100 e l\'Euro',
        label: 'I Numeri fino a 100 e l\'Euro',
        subheadline: 'Ascolta le decine fino a 100 e le parole utili per usare l\'euro ogni giorno:',
        audioChips: [
            { label: '10 · DIECI', speak: 'Dieci' },
            { label: '20 · VENTI', speak: 'Venti' },
            { label: '30 · TRENTA', speak: 'Trenta' },
            { label: '40 · QUARANTA', speak: 'Quaranta' },
            { label: '50 · CINQUANTA', speak: 'Cinquanta' },
            { label: '60 · SESSANTA', speak: 'Sessanta' },
            { label: '70 · SETTANTA', speak: 'Settanta' },
            { label: '80 · OTTANTA', speak: 'Ottanta' },
            { label: '90 · NOVANTA', speak: 'Novanta' },
            { label: '100 · CENTO', speak: 'Cento' },
            { label: 'MONETA / BANCONOTA', icon: '💶', speak: 'Moneta e banconota' },
            { label: 'RESTO / GRATUITO', icon: '🪙', speak: 'Resto e gratuito' }
        ],
        questions: [
            {
                prompt: 'Quanto fa 30 + 20?',
                emoji: '➕',
                options: [
                    { label: 'QUARANTA (40)', ok: false, msg: '30 + 20 fa un po\' di più di 40!' },
                    { label: 'CINQUANTA (50)', ok: true, msg: 'Esatto! Trenta più venti fa cinquanta!' },
                    { label: 'SESSANTA (60)', ok: false, msg: 'Sessanta è 30 + 30.' }
                ]
            },
            {
                prompt: 'Un quaderno costa 3 euro. Paghi con una banconota da 10 euro. Quanto è il resto?',
                emoji: '💶',
                options: [
                    { label: '7 EURO', ok: true, msg: 'Bravissimo! 10 meno 3 fa 7 euro di resto!' },
                    { label: '5 EURO', ok: false, msg: 'Calcola bene: 10 - 3.' },
                    { label: '13 EURO', ok: false, msg: 'Il resto si calcola sottraendo il prezzo.' }
                ]
            },
            {
                prompt: 'Quale parola significa che una cosa non costa nulla (0 euro)?',
                emoji: '🎁',
                options: [
                    { label: 'CONTO', ok: false, msg: 'Il conto è il totale da pagare.' },
                    { label: 'GRATUITO', ok: true, msg: 'Esatto! Gratuito significa che non si paga!' },
                    { label: 'CENTESIMI', ok: false, msg: 'I centesimi sono le monete più piccole dell\'euro.' }
                ]
            },
            {
                prompt: 'Come si scrive in cifre "settantaquattro"?',
                emoji: '🔢',
                options: [
                    { label: '47', ok: false, msg: '47 si legge quarantasette.' },
                    { label: '74', ok: true, msg: 'Perfetto! 74 si legge settantaquattro!' },
                    { label: '64', ok: false, msg: '64 si legge sessantaquattro.' }
                ]
            },
            {
                prompt: 'Una banconota da 5 euro vale di più di una moneta da 2 euro?',
                emoji: '🪙',
                options: [
                    { label: 'SÌ, VALE DI PIÙ', ok: true, msg: 'Giusto! 5 euro sono più di 2 euro!' },
                    { label: 'NO, VALE MENO', ok: false, msg: 'Confronta i numeri: 5 è maggiore di 2.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1006,
        unit: 2,
        unitName: 'Comunicare e Conoscere',
        title: 'GRAMMATICA: VERBI ESSERE E AVERE',
        headerTitle: 'Grammatica: Verbi Essere e Avere',
        label: 'Grammatica: Verbi Essere e Avere',
        subheadline: 'Ascolta il presente di ESSERE e AVERE e scegli il verbo giusto in ogni frase:',
        infoBoxes: [
            {
                title: '⭐ Verbo ESSERE (chi sei, da dove vieni, dove sei)',
                lines: [
                    { text: 'IO SONO · TU SEI · LUI / LEI È', speak: 'Io sono, tu sei, lui è, lei è' },
                    { text: 'NOI SIAMO · VOI SIETE · LORO SONO', speak: 'Noi siamo, voi siete, loro sono' },
                    'Es.: Io sono studente. · Voi siete fratelli. · Loro sono amici.'
                ]
            },
            {
                title: '🎒 Verbo AVERE (età, possesso, sensazioni)',
                color: '#0d9488',
                lines: [
                    { text: 'IO HO · TU HAI · LUI / LEI HA', speak: 'Io ho, tu hai, lui ha, lei ha' },
                    { text: 'NOI ABBIAMO · VOI AVETE · LORO HANNO', speak: 'Noi abbiamo, voi avete, loro hanno' },
                    'Es.: Io ho 12 anni. · Lei ha uno zaino. · Noi abbiamo un libro.'
                ]
            }
        ],
        questions: [
            {
                prompt: 'Completa: "Io ___ dodici anni."',
                emoji: '🎂',
                options: [
                    { label: 'SONO', ok: false, msg: 'In italiano l\'età si dice sempre con il verbo AVERE!' },
                    { label: 'HO', ok: true, msg: 'Esatto! Per dire l\'età usiamo IO HO!' },
                    { label: 'HAI', ok: false, msg: 'HAI si usa con TU.' }
                ]
            },
            {
                prompt: 'Completa: "Tu ___ molto gentile."',
                emoji: '😊',
                options: [
                    { label: 'SEI', ok: true, msg: 'Bravissimo! Tu sei molto gentile!' },
                    { label: 'HAI', ok: false, msg: 'Per una qualità usiamo il verbo ESSERE.' },
                    { label: 'È', ok: false, msg: 'È si usa con lui o lei.' }
                ]
            },
            {
                prompt: 'Completa: "Noi ___ due quaderni nello zaino."',
                emoji: '🎒',
                options: [
                    { label: 'SIAMO', ok: false, msg: 'Qui indica possesso: serve il verbo AVERE.' },
                    { label: 'ABBIAMO', ok: true, msg: 'Perfetto! Noi abbiamo due quaderni!' },
                    { label: 'HANNO', ok: false, msg: 'HANNO si usa con LORO.' }
                ]
            },
            {
                prompt: 'Completa: "Loro ___ miei compagni di classe."',
                emoji: '🧑‍🤝‍🧑',
                options: [
                    { label: 'SONO', ok: true, msg: 'Ottimo! Loro sono miei compagni!' },
                    { label: 'HANNO', ok: false, msg: 'Qui serve il verbo ESSERE.' },
                    { label: 'SIETE', ok: false, msg: 'SIETE si usa con VOI.' }
                ]
            },
            {
                prompt: 'Completa: "Marco ___ la matita rossa."',
                emoji: '✏️',
                options: [
                    { label: 'È', ok: false, msg: 'Marco possiede la matita: serve AVERE.' },
                    { label: 'HA', ok: true, msg: 'Esatto! Lui ha la matita rossa!' },
                    { label: 'HO', ok: false, msg: 'HO si usa solo con IO.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1007,
        unit: 2,
        unitName: 'Comunicare e Conoscere',
        title: 'CHIAMARSI, STARE E FORMA NEGATIVA',
        headerTitle: 'Chiamarsi, Stare e Forma Negativa',
        label: 'Chiamarsi, Stare e Forma Negativa',
        subheadline: 'Impara CHIAMARSI, STARE e come si costruisce la frase negativa con NON:',
        infoBoxes: [
            {
                title: '💬 Verbi CHIAMARSI e STARE',
                lines: [
                    { text: 'Io mi chiamo · Tu ti chiami · Lui/Lei si chiama', speak: 'Io mi chiamo, tu ti chiami, lui si chiama' },
                    { text: 'Come stai? — Io sto bene, grazie!', speak: 'Come stai? Io sto bene, grazie!' }
                ]
            },
            {
                title: '🚫 La Forma Negativa (NON + verbo)',
                color: '#dc2626',
                lines: [
                    { text: 'Io abito a Milano → Io NON abito a Milano.', speak: 'Io abito a Milano. Io non abito a Milano.' },
                    { text: 'Ho la penna → NON ho la penna.', speak: 'Ho la penna. Non ho la penna.' },
                    'Regola: la parola NON va sempre subito PRIMA del verbo.'
                ]
            }
        ],
        questions: [
            {
                prompt: 'Come trasformi al negativo: "Io ho una bicicletta nuova"?',
                emoji: '🚲',
                options: [
                    { label: 'Io NON ho una bicicletta nuova.', ok: true, msg: 'Esatto! NON va subito prima del verbo HO!' },
                    { label: 'Io ho NON una bicicletta nuova.', ok: false, msg: 'NON si mette prima del verbo, non dopo.' },
                    { label: 'NON io ho una bicicletta nuova.', ok: false, msg: 'Il soggetto IO va prima di NON.' }
                ]
            },
            {
                prompt: 'Come trasformi al negativo: "Sono al lavoro"?',
                emoji: '🚫',
                options: [
                    { label: 'Sono non al lavoro.', ok: false, msg: 'Metti NON prima del verbo SONO.' },
                    { label: 'Non sono al lavoro.', ok: true, msg: 'Bravissimo! "Non sono al lavoro" è perfetto!' },
                    { label: 'No sono al lavoro.', ok: false, msg: 'Davanti al verbo si usa NON, non NO.' }
                ]
            },
            {
                prompt: 'Completa il dialogo: "Come ___ oggi?" — "___ bene, grazie!"',
                emoji: '👋',
                options: [
                    { label: 'STAI / STO', ok: true, msg: 'Perfetto! Come stai? Sto bene!' },
                    { label: 'SEI / SONO', ok: false, msg: 'Per chiedere la salute usiamo il verbo STARE.' },
                    { label: 'HAI / HO', ok: false, msg: 'Qui serve il verbo STARE.' }
                ]
            },
            {
                prompt: 'Completa: "Mia sorella ___ Amina."',
                emoji: '👧',
                options: [
                    { label: 'MI CHIAMO', ok: false, msg: 'MI CHIAMO si usa con IO.' },
                    { label: 'SI CHIAMA', ok: true, msg: 'Esatto! Lei si chiama Amina!' },
                    { label: 'TI CHIAMI', ok: false, msg: 'TI CHIAMI si usa con TU.' }
                ]
            },
            {
                prompt: 'Volgi al negativo: "Noi di notte dormiamo."',
                emoji: '🌙',
                options: [
                    { label: 'Noi di notte non dormiamo.', ok: true, msg: 'Bravissimo! NON subito prima di dormiamo!' },
                    { label: 'Noi di notte dormiamo non.', ok: false, msg: 'NON va sempre prima del verbo!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1008,
        unit: 2,
        unitName: 'Comunicare e Conoscere',
        title: 'PALESTRA UNITÀ 2: CONVERSAZIONE E VERBI',
        headerTitle: 'Palestra Unità 2: Conversazione e Verbi',
        label: 'Palestra Unità 2: Conversazione e Verbi',
        subheadline: 'Mettiti alla prova con 5 domande miste su presentazioni, numeri, essere/avere e negazione:',
        questions: [
            {
                prompt: 'Scegli la frase scritta in modo CORRETTO:',
                emoji: '✅',
                options: [
                    { label: 'Io sono 11 anni e ho italiano.', ok: false, msg: 'I due verbi sono scambiati!' },
                    { label: 'Io ho 11 anni e sono italiano.', ok: true, msg: 'Perfetto! AVERE per l\'età, ESSERE per la nazionalità!' },
                    { label: 'Io hai 11 anni e sei italiano.', ok: false, msg: 'Con IO si usa HO e SONO.' }
                ]
            },
            {
                prompt: 'Un compagno ti dice: "Grazie mille per l\'aiuto!". Come rispondi?',
                emoji: '🤝',
                options: [
                    { label: 'Prego, di niente!', ok: true, msg: 'Bravissimo! A "Grazie" si risponde "Prego"!' },
                    { label: 'Buonanotte!', ok: false, msg: 'Buonanotte si dice prima di dormire.' },
                    { label: 'Non capisco il colore.', ok: false, msg: 'Scegli la formula di cortesia corretta.' }
                ]
            },
            {
                prompt: 'Completa: "La mia famiglia ___ vive in Francia, vive in Italia."',
                emoji: '🇮🇹',
                options: [
                    { label: 'NON', ok: true, msg: 'Esatto! "Non vive in Francia, vive in Italia"!' },
                    { label: 'SÌ', ok: false, msg: 'Qui serve la negazione.' },
                    { label: 'NO', ok: false, msg: 'Davanti al verbo si usa NON.' }
                ]
            },
            {
                prompt: 'Compri due penne da 2 euro l\'una. Quanto spendi in totale?',
                emoji: '🖊️',
                options: [
                    { label: '2 EURO', ok: false, msg: '2 euro è il prezzo di una sola penna.' },
                    { label: '4 EURO', ok: true, msg: 'Esatto! 2 + 2 fa 4 euro!' },
                    { label: '6 EURO', ok: false, msg: 'Rifai il conto: 2 + 2.' }
                ]
            },
            {
                prompt: 'Completa: "Voi ___ nuovi in questa scuola?"',
                emoji: '🏫',
                options: [
                    { label: 'SIETE', ok: true, msg: 'Ottimo! Voi siete nuovi in questa scuola!' },
                    { label: 'SIAMO', ok: false, msg: 'SIAMO si usa con NOI.' },
                    { label: 'AVETE', ok: false, msg: 'Qui serve il verbo ESSERE.' }
                ]
            }
        ]
    });

    // --- UNITÀ 3: LA NOSTRA SCUOLA (innesto dopo scheda 30) ---

    registerSheet({
        id: 1009,
        unit: 3,
        unitName: 'La Nostra Scuola',
        title: 'LA SCUOLA IN ITALIA E LA SEGRETERIA',
        headerTitle: 'La Scuola in Italia e la Segreteria',
        label: 'La Scuola in Italia e la Segreteria',
        subheadline: 'Scopri come funziona la scuola in Italia e impara a leggere gli avvisi della segreteria:',
        infoBoxes: [
            {
                title: '🏫 I gradi della scuola italiana',
                lines: [
                    { text: 'Scuola dell\'Infanzia: da 3 a 5 anni.', speak: 'Scuola dell\'Infanzia: da tre a cinque anni.' },
                    { text: 'Scuola Primaria (elementari): da 6 a 10 anni.', speak: 'Scuola Primaria: da sei a dieci anni.' },
                    { text: 'Scuola Secondaria di I grado (medie): da 11 a 13 anni.', speak: 'Scuola Secondaria di primo grado, o medie: da undici a tredici anni.' },
                    { text: 'Scuola Secondaria di II grado (superiori): da 14 a 18 anni.', speak: 'Scuola Secondaria di secondo grado, o superiori: da quattordici a diciotto anni.' }
                ]
            },
            {
                title: '📢 Avviso della Segreteria (SI COMUNICA / SI DEVE)',
                color: '#7c3aed',
                lines: [
                    { text: 'Si comunica alle famiglie che venerdì le lezioni finiscono alle 13:00.', speak: 'Si comunica alle famiglie che venerdì le lezioni finiscono alle tredici.' },
                    { text: 'Per la gita si deve portare il modulo firmato in segreteria.', speak: 'Per la gita si deve portare il modulo firmato in segreteria.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Un ragazzo di 12 anni quale scuola frequenta in Italia?',
                emoji: '🎒',
                options: [
                    { label: 'Scuola dell\'Infanzia', ok: false, msg: 'L\'Infanzia è per i bambini di 3-5 anni.' },
                    { label: 'Scuola Secondaria di I grado (Medie)', ok: true, msg: 'Esatto! Dagli 11 ai 13 anni si frequentano le scuole medie!' },
                    { label: 'Scuola Superiore', ok: false, msg: 'Le superiori iniziano a 14 anni.' }
                ]
            },
            {
                prompt: 'Nell\'avviso sopra, a che ora finiscono le lezioni venerdì?',
                emoji: '🕐',
                options: [
                    { label: 'Alle 13:00', ok: true, msg: 'Bravissimo! Hai letto bene l\'avviso della segreteria!' },
                    { label: 'Alle 16:00', ok: false, msg: 'Rileggi l\'orario scritto nell\'avviso.' },
                    { label: 'Alle 8:00', ok: false, msg: 'Alle 8:00 le lezioni iniziano, non finiscono.' }
                ]
            },
            {
                prompt: 'Dove si consegnano i documenti e le iscrizioni a scuola?',
                emoji: '🗂️',
                options: [
                    { label: 'In palestra', ok: false, msg: 'In palestra si fa educazione fisica.' },
                    { label: 'In segreteria', ok: true, msg: 'Esatto! La segreteria gestisce moduli e iscrizioni!' },
                    { label: 'In cortile', ok: false, msg: 'In cortile si fa ricreazione.' }
                ]
            },
            {
                prompt: 'Cosa significa la formula "Si deve portare il modulo firmato"?',
                emoji: '✍️',
                options: [
                    { label: 'È obbligatorio portarlo firmato.', ok: true, msg: 'Perfetto! "Si deve" indica una cosa necessaria da fare!' },
                    { label: 'Non serve portarlo.', ok: false, msg: 'Rileggi: "si deve" indica un obbligo.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1010,
        unit: 3,
        unitName: 'La Nostra Scuola',
        title: 'NOMI PROPRI, COMUNI E COLLETTIVI',
        headerTitle: 'Nomi Propri, Comuni e Collettivi',
        label: 'Nomi Propri, Comuni e Collettivi',
        subheadline: 'Distinguere i nomi propri dai nomi comuni e riconoscere i nomi collettivi:',
        infoBoxes: [
            {
                title: '🏷️ Nomi Comuni e Nomi Propri',
                lines: [
                    { text: 'Nome COMUNE (minuscola): città, fiume, cantante, lago, studente.', speak: 'Nomi comuni: città, fiume, cantante, lago, studente.' },
                    { text: 'Nome PROPRIO (MAIUSCOLA): Milano, Etna, Laura, Francia, Marte.', speak: 'Nomi propri: Milano, Etna, Laura, Francia, Marte.' }
                ]
            },
            {
                title: '👥 Nomi Individuali e Collettivi',
                color: '#0d9488',
                lines: [
                    { text: 'Tanti alberi → BOSCO · Tante navi → FLOTTA · Tante pecore → GREGGE', speak: 'Tanti alberi: bosco. Tante navi: flotta. Tante pecore: gregge.' },
                    { text: 'Tanti libri → BIBLIOTECA · Tanti calciatori → SQUADRA · Tante stelle → COSTELLAZIONE', speak: 'Tanti libri: biblioteca. Tanti calciatori: squadra. Tante stelle: costellazione.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Quale di questi è un NOME PROPRIO (va scritto con la maiuscola)?',
                emoji: '📍',
                options: [
                    { label: 'cantante', ok: false, msg: 'Cantante è un nome comune di persona.' },
                    { label: 'Milano', ok: true, msg: 'Esatto! Milano è il nome proprio di una città!' },
                    { label: 'fiume', ok: false, msg: 'Fiume è un nome comune.' }
                ]
            },
            {
                prompt: 'Quale nome collettivo indica "tanti alberi insieme"?',
                emoji: '🌲',
                options: [
                    { label: 'BOSCO', ok: true, msg: 'Bravissimo! Un insieme di alberi è un bosco!' },
                    { label: 'FLOTTA', ok: false, msg: 'La flotta è un insieme di navi.' },
                    { label: 'CORO', ok: false, msg: 'Il coro è un insieme di cantanti.' }
                ]
            },
            {
                prompt: 'Come si chiama un insieme di tanti libri?',
                emoji: '📚',
                options: [
                    { label: 'GREGGE', ok: false, msg: 'Il gregge è un insieme di pecore.' },
                    { label: 'BIBLIOTECA', ok: true, msg: 'Perfetto! La biblioteca raccoglie tanti libri!' },
                    { label: 'STORMO', ok: false, msg: 'Lo stormo è un insieme di uccelli.' }
                ]
            },
            {
                prompt: 'Tanti calciatori che giocano insieme formano una...',
                emoji: '⚽',
                options: [
                    { label: 'SQUADRA', ok: true, msg: 'Esatto! Una squadra è formata da più giocatori!' },
                    { label: 'PINETA', ok: false, msg: 'La pineta è un bosco di pini.' },
                    { label: 'BANDA', ok: false, msg: 'La banda è un gruppo di musicisti.' }
                ]
            },
            {
                prompt: 'Quale di queste parole è un NOME COMUNE?',
                emoji: '🏷️',
                options: [
                    { label: 'Laura', ok: false, msg: 'Laura è un nome proprio di persona.' },
                    { label: 'Francia', ok: false, msg: 'Francia è un nome proprio di Stato.' },
                    { label: 'lago', ok: true, msg: 'Ottimo! "lago" è un nome comune!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1011,
        unit: 3,
        unitName: 'La Nostra Scuola',
        title: 'GENERE (M/F) E NUMERO (SING./PLUR.)',
        headerTitle: 'Genere (M/F) e Numero (Sing./Plur.)',
        label: 'Genere (M/F) e Numero (Sing./Plur.)',
        subheadline: 'Impara a riconoscere maschile/femminile e a trasformare i nomi dal singolare al plurale:',
        infoBoxes: [
            {
                title: '🔄 Regola Base Singolare → Plurale',
                lines: [
                    { text: 'Maschile -O → -I: il libro → i libri · il foglio → i fogli', speak: 'Il libro, i libri. Il foglio, i fogli.' },
                    { text: 'Femminile -A → -E: la penna → le penne · la strada → le strade', speak: 'La penna, le penne. La strada, le strade.' },
                    { text: 'Nomi in -E → -I: il giornale → i giornali · la canzone → le canzoni', speak: 'Il giornale, i giornali. La canzone, le canzoni.' }
                ]
            },
            {
                title: '💡 Attenzione ai casi speciali!',
                color: '#d97706',
                lines: [
                    { text: 'LA MANO e LA RADIO sono FEMMINILI (anche se finiscono in -O)!', speak: 'La mano e la radio sono femminili.' },
                    { text: 'IL POETA è MASCHILE · ATTORE → ATTRICE · MAGO → MAGHI', speak: 'Il poeta è maschile. Attore, attrice. Mago, maghi.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Il nome "LA MANO" è maschile o femminile?',
                emoji: '✋',
                options: [
                    { label: 'MASCHILE', ok: false, msg: 'Attenzione! Finisce in -O ma vuole l\'articolo LA!' },
                    { label: 'FEMMINILE', ok: true, msg: 'Bravissimo! LA MANO è femminile (plurale: le mani)!' }
                ]
            },
            {
                prompt: 'Qual è il plurale corretto di "IL LIBRO"?',
                emoji: '📚',
                options: [
                    { label: 'I LIBRI', ok: true, msg: 'Esatto! Maschile -O diventa -I: I LIBRI!' },
                    { label: 'LE LIBRE', ok: false, msg: 'Libro è maschile: il plurale finisce in -I.' },
                    { label: 'I LIBRO', ok: false, msg: 'Al plurale cambia anche la lettera finale!' }
                ]
            },
            {
                prompt: 'Qual è il plurale corretto di "LA PENNA"?',
                emoji: '🖊️',
                options: [
                    { label: 'I PENNI', ok: false, msg: 'Penna è femminile!' },
                    { label: 'LE PENNE', ok: true, msg: 'Perfetto! Femminile -A diventa -E: LE PENNE!' },
                    { label: 'LE PENNA', ok: false, msg: 'Al plurale la -A diventa -E.' }
                ]
            },
            {
                prompt: 'Qual è il femminile di "ATTORE"?',
                emoji: '🎭',
                options: [
                    { label: 'ATTORA', ok: false, msg: 'I nomi in -TORE fanno il femminile in -TRICE.' },
                    { label: 'ATTRICE', ok: true, msg: 'Esatto! Attore al femminile è ATTRICE!' },
                    { label: 'ATTORI', ok: false, msg: 'ATTORI è il maschile plurale.' }
                ]
            },
            {
                prompt: 'Qual è il plurale corretto di "IL FOGLIO"?',
                emoji: '📄',
                options: [
                    { label: 'I FOGLI', ok: true, msg: 'Bravissimo! IL FOGLIO diventa I FOGLI!' },
                    { label: 'LE FOGLIE', ok: false, msg: 'Attenzione: LE FOGLIE è il plurale di LA FOGLIA (degli alberi)!' },
                    { label: 'I FOGLIO', ok: false, msg: 'Cambia la vocale finale al plurale!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1012,
        unit: 3,
        unitName: 'La Nostra Scuola',
        title: 'VERBI ANDARE, FARE E POTERE A SCUOLA',
        headerTitle: 'Verbi Andare, Fare e Potere a Scuola',
        label: 'Verbi Andare, Fare e Potere a Scuola',
        subheadline: 'Ascolta i 3 verbi indispensabili per parlare delle tue attività a scuola e completa le frasi:',
        infoBoxes: [
            {
                title: '🚶 ANDARE',
                lines: [
                    { text: 'io vado · tu vai · lui/lei va', speak: 'Io vado, tu vai, lui va' },
                    { text: 'noi andiamo · voi andate · loro vanno', speak: 'Noi andiamo, voi andate, loro vanno' }
                ]
            },
            {
                title: '✏️ FARE',
                color: '#0d9488',
                lines: [
                    { text: 'io faccio · tu fai · lui/lei fa', speak: 'Io faccio, tu fai, lui fa' },
                    { text: 'noi facciamo · voi fate · loro fanno', speak: 'Noi facciamo, voi fate, loro fanno' }
                ]
            },
            {
                title: '🙋 POTERE',
                color: '#7c3aed',
                lines: [
                    { text: 'io posso · tu puoi · lui/lei può', speak: 'Io posso, tu puoi, lui può' },
                    { text: 'noi possiamo · voi potete · loro possono', speak: 'Noi possiamo, voi potete, loro possono' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Completa: "Ogni mattina io ___ a scuola a piedi."',
                emoji: '🚶',
                options: [
                    { label: 'VADO', ok: true, msg: 'Esatto! Io vado a scuola a piedi!' },
                    { label: 'VAI', ok: false, msg: 'VAI si usa con TU.' },
                    { label: 'VANNO', ok: false, msg: 'VANNO si usa con LORO.' }
                ]
            },
            {
                prompt: 'Completa: "Noi ___ i compiti di italiano insieme."',
                emoji: '📝',
                options: [
                    { label: 'FACCIO', ok: false, msg: 'FACCIO si usa con IO.' },
                    { label: 'FACCIAMO', ok: true, msg: 'Bravissimo! Noi facciamo i compiti!' },
                    { label: 'FANNO', ok: false, msg: 'FANNO si usa con LORO.' }
                ]
            },
            {
                prompt: 'Completa la richiesta: "___ aprire la finestra, per favore?"',
                emoji: '🪟',
                options: [
                    { label: 'POSSO', ok: true, msg: 'Perfetto! "Posso aprire la finestra, per favore?"' },
                    { label: 'PUÒ', ok: false, msg: 'Se chiedi per te stesso usi IO POSSO.' },
                    { label: 'FACCIO', ok: false, msg: 'Per chiedere un permesso si usa POTERE.' }
                ]
            },
            {
                prompt: 'Completa: "I bambini ___ in cortile durante la ricreazione."',
                emoji: '🏃',
                options: [
                    { label: 'VA', ok: false, msg: 'I bambini sono LORO (plurale)!' },
                    { label: 'VANNO', ok: true, msg: 'Esatto! Loro vanno in cortile!' },
                    { label: 'ANDIAMO', ok: false, msg: 'ANDIAMO si usa con NOI.' }
                ]
            },
            {
                prompt: 'Completa: "___ giocare in cortile, maestra?" (parliamo io e i miei amici)',
                emoji: '⚽',
                options: [
                    { label: 'POSSIAMO', ok: true, msg: 'Ottimo! Con NOI si dice POSSIAMO!' },
                    { label: 'POSSO', ok: false, msg: 'POSSO è solo per una persona (IO).' },
                    { label: 'POTETE', ok: false, msg: 'POTETE si usa con VOI.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1013,
        unit: 3,
        unitName: 'La Nostra Scuola',
        title: 'ASCOLTO, APPUNTO E AZIONE: A SCUOLA!',
        headerTitle: 'Ascolto, Appunto e Azione: A Scuola!',
        label: 'Ascolto, Appunto e Azione: A Scuola!',
        subheadline: 'Tocca ogni frase per ascoltarla, ripetila a voce alta e scegli la richiesta giusta per ogni situazione:',
        audioChips: [
            { label: 'Posso avere un foglio, per favore?', icon: '📄', speak: 'Posso avere un foglio, per favore?' },
            { label: 'Posso scrivere alla lavagna?', icon: '🧑‍🏫', speak: 'Posso scrivere alla lavagna?' },
            { label: 'Posso prendere i pennarelli?', icon: '🖍️', speak: 'Posso prendere i pennarelli?' },
            { label: 'Posso ascoltare ancora, per favore?', icon: '🎧', speak: 'Posso ascoltare ancora, per favore?' },
            { label: 'Posso alzarmi?', icon: '🧍', speak: 'Posso alzarmi?' },
            { label: 'Posso lavarmi le mani, per favore?', icon: '🧼', speak: 'Posso lavarmi le mani, per favore?' },
            { label: 'Posso fare una pausa, per favore?', icon: '☕', speak: 'Posso fare una pausa, per favore?' },
            { label: 'Posso rispondere, per favore?', icon: '🙋', speak: 'Posso rispondere, per favore?' }
        ],
        questions: [
            {
                prompt: 'Non hai sentito bene la lettura audio. Cosa chiedi al docente?',
                emoji: '🎧',
                options: [
                    { label: 'Posso ascoltare ancora, per favore?', ok: true, msg: 'Esatto! È una richiesta chiara e gentile!' },
                    { label: 'Posso andare a casa?', ok: false, msg: 'Questa non riguarda l\'audio.' },
                    { label: 'Posso colorare il banco?', ok: false, msg: 'Non si colorano i banchi!' }
                ]
            },
            {
                prompt: 'Sai la risposta giusta a una domanda in classe. Cosa dici?',
                emoji: '🙋',
                options: [
                    { label: 'Posso rispondere, per favore?', ok: true, msg: 'Bravissimo! Alzi la mano e chiedi "Posso rispondere?"!' },
                    { label: 'Posso fare una telefonata?', ok: false, msg: 'In classe non serve telefonare per rispondere.' },
                    { label: 'Posso lavarmi le mani?', ok: false, msg: 'Questa frase serve per andare al lavandino.' }
                ]
            },
            {
                prompt: 'Hai finito i fogli del quaderno. Cosa chiedi?',
                emoji: '📄',
                options: [
                    { label: 'Posso avere un foglio, per favore?', ok: true, msg: 'Perfetto! "Posso avere un foglio, per favore?"' },
                    { label: 'Posso leggere la finestra?', ok: false, msg: 'Rileggi bene la frase!' }
                ]
            },
            {
                prompt: 'Vuoi andare alla lavagna a scrivere una parola. Cosa chiedi?',
                emoji: '✍️',
                options: [
                    { label: 'Posso scrivere alla lavagna?', ok: true, msg: 'Ottimo! Richiesta perfetta!' },
                    { label: 'Posso fare una pausa?', ok: false, msg: 'La pausa serve per riposarsi.' }
                ]
            }
        ]
    });

    // --- UNITÀ 4: LETTERE E SILLABE (innesto dopo scheda 45) ---

    registerSheet({
        id: 1014,
        unit: 4,
        unitName: 'Lettere e Sillabe',
        title: 'COPPIE DI SUONI SIMILI (B/P, D/T, F/V, S/Z, C/G)',
        headerTitle: 'Coppie di Suoni Simili (B/P, D/T, F/V, S/Z, C/G)',
        label: 'Coppie di Suoni Simili (B/P, D/T, F/V, S/Z, C/G)',
        subheadline: 'Ascolta attentamente le coppie di consonanti simili e scegli la parola esatta:',
        audioChips: [
            { label: 'PALLA / BALLA', sub: 'P · B', speak: 'Palla, balla' },
            { label: 'PERA / BERE', sub: 'P · B', speak: 'Pera, bere' },
            { label: 'DENTE / TENDA', sub: 'D · T', speak: 'Dente, tenda' },
            { label: 'FOGLIA / VOGLIA', sub: 'F · V', speak: 'Foglia, voglia' },
            { label: 'SOLE / ZAINO', sub: 'S · Z', speak: 'Sole, zaino' },
            { label: 'CANE / GATTO', sub: 'C · G', speak: 'Cane, gatto' }
        ],
        questions: [
            {
                prompt: 'Quale lettera inizia la parola _ALLA (gioco)?',
                emoji: '⚽',
                options: [
                    { label: 'P → PALLA', ok: true, msg: 'Esatto! P come PALLA!' },
                    { label: 'B → BALLA', ok: false, msg: 'BALLA è il verbo ballare!' }
                ]
            },
            {
                prompt: 'Scegli la parola corretta per questo frutto:',
                emoji: '🍐',
                options: [
                    { label: 'BERA', ok: false, msg: 'Attenzione al suono iniziale P!' },
                    { label: 'PERA', ok: true, msg: 'Bravissimo! P come PERA!' }
                ]
            },
            {
                prompt: 'Quale lettera manca in _ASO (per i fiori)?',
                emoji: '🏺',
                options: [
                    { label: 'F → FASO', ok: false, msg: 'Ascolta bene: si pronuncia con la V.' },
                    { label: 'V → VASO', ok: true, msg: 'Perfetto! V come VASO!' }
                ]
            },
            {
                prompt: 'Quale suono senti all\'inizio di _ATTO?',
                emoji: '🐱',
                options: [
                    { label: 'C → CATTO', ok: false, msg: 'Con la C è CANE, non GATTO!' },
                    { label: 'G → GATTO', ok: true, msg: 'Esatto! G come GATTO!' }
                ]
            },
            {
                prompt: 'Quale parola inizia con la lettera Z?',
                emoji: '🎒',
                options: [
                    { label: 'SAINO', ok: false, msg: 'Si scrive con la Z!' },
                    { label: 'ZAINO', ok: true, msg: 'Ottimo! Z come ZAINO!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1015,
        unit: 4,
        unitName: 'Lettere e Sillabe',
        title: 'SPELLING E SILLABAZIONE (6-10 LETTERE)',
        headerTitle: 'Spelling e Sillabazione (6-10 lettere)',
        label: 'Spelling e Sillabazione (6-10 lettere)',
        subheadline: 'Ascolta le parole più lunghe divise in sillabe e impara a separare le doppie:',
        audioChips: [
            { label: 'MA - TI - TA', sub: '6 lettere', speak: 'Matita' },
            { label: 'AL - BE - RO', sub: '6 lettere', speak: 'Albero' },
            { label: 'CO - LO - RE', sub: '6 lettere', speak: 'Colore' },
            { label: 'PIA - NE - TA', sub: '7 lettere', speak: 'Pianeta' },
            { label: 'POL - TRO - NA', sub: '8 lettere', speak: 'Poltrona' },
            { label: 'FOR - CHET - TA', sub: '9 lettere', speak: 'Forchetta' },
            { label: 'MAR - GHE - RI - TA', sub: '10 lettere', speak: 'Margherita' },
            { label: 'PI - PI - STREL - LO', sub: '11 lettere', speak: 'Pipistrello' }
        ],
        questions: [
            {
                prompt: 'Come si divide in sillabe la parola MATITA?',
                emoji: '✏️',
                options: [
                    { label: 'MA - TI - TA', ok: true, msg: 'Bravissimo! MA-TI-TA ha 3 sillabe!' },
                    { label: 'MAT - I - TA', ok: false, msg: 'La T va con la vocale I: MA-TI-TA.' },
                    { label: 'MA - TIT - A', ok: false, msg: 'La T si lega alla A finale.' }
                ]
            },
            {
                prompt: 'Quante sillabe ha la parola ALBERO (AL - BE - RO)?',
                emoji: '🌳',
                options: [
                    { label: '2 SILLABE', ok: false, msg: 'Conta bene battendo le mani: AL - BE - RO.' },
                    { label: '3 SILLABE', ok: true, msg: 'Esatto! AL-BE-RO ha 3 sillabe!' },
                    { label: '6 SILLABE', ok: false, msg: '6 sono le lettere della parola.' }
                ]
            },
            {
                prompt: 'Come si divide FORCHETTA? (Ricorda: le doppie si separano sempre!)',
                emoji: '🍴',
                options: [
                    { label: 'FOR - CHE - TTA', ok: false, msg: 'Le due T non stanno mai nella stessa sillaba!' },
                    { label: 'FOR - CHET - TA', ok: true, msg: 'Perfetto! Le doppie si separano: CHET - TA!' },
                    { label: 'FORC - HET - TA', ok: false, msg: 'Il gruppo CH non si separa mai.' }
                ]
            },
            {
                prompt: 'Quale parola formi unendo MAR + GHE + RI + TA?',
                emoji: '🌼',
                options: [
                    { label: 'MARGHERITA', ok: true, msg: 'Esatto! MARGHERITA, un fiore (e anche una pizza)!' },
                    { label: 'MATITA', ok: false, msg: 'MATITA ha solo 3 sillabe.' },
                    { label: 'MATTINA', ok: false, msg: 'Rileggi le 4 sillabe: MAR-GHE-RI-TA.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1016,
        unit: 4,
        unitName: 'Lettere e Sillabe',
        title: 'ESERCIZI DI DEFINIZIONE: INDOVINA LA PAROLA!',
        headerTitle: 'Esercizi di Definizione: Indovina la Parola!',
        label: 'Esercizi di Definizione: Indovina la Parola!',
        subheadline: 'Leggi bene la descrizione di ogni oggetto o luogo e scegli la parola esatta:',
        questions: [
            {
                prompt: 'È l\'oggetto con cui scrivi sul quaderno e che puoi cancellare con la gomma:',
                emoji: '✏️',
                options: [
                    { label: 'MATITA', ok: true, msg: 'Bravissimo! Con la matita scrivi e puoi cancellare!' },
                    { label: 'FORBICI', ok: false, msg: 'Le forbici servono per tagliare la carta.' },
                    { label: 'RIGHELLO', ok: false, msg: 'Il righello serve per tracciare linee dritte.' }
                ]
            },
            {
                prompt: 'È il luogo dove vai ogni mattina per studiare con gli insegnanti e i compagni:',
                emoji: '🏫',
                options: [
                    { label: 'FARMACIA', ok: false, msg: 'In farmacia si comprano le medicine.' },
                    { label: 'SCUOLA', ok: true, msg: 'Esatto! La scuola è il luogo dove impariamo insieme!' },
                    { label: 'STAZIONE', ok: false, msg: 'Alla stazione partono i treni.' }
                ]
            },
            {
                prompt: 'È la grande stella gialla nel cielo che ci dà luce e calore durante il giorno:',
                emoji: '☀️',
                options: [
                    { label: 'LUNA', ok: false, msg: 'La luna si vede soprattutto di notte.' },
                    { label: 'NUVOLA', ok: false, msg: 'La nuvola porta pioggia o ombra.' },
                    { label: 'SOLE', ok: true, msg: 'Perfetto! È il SOLE!' }
                ]
            },
            {
                prompt: 'È la borsa che porti sulle spalle con libri, quaderni e astuccio:',
                emoji: '🎒',
                options: [
                    { label: 'ZAINO', ok: true, msg: 'Esatto! Lo ZAINO porta tutti i materiali di scuola!' },
                    { label: 'PIATTO', ok: false, msg: 'Il piatto si usa a tavola per mangiare.' },
                    { label: 'ARMADIO', ok: false, msg: 'Nell\'armadio si mettono i vestiti in casa.' }
                ]
            },
            {
                prompt: 'È il luogo pieno di libri dove puoi leggere in silenzio o prenderli in prestito:',
                emoji: '📚',
                options: [
                    { label: 'PALESTRA', ok: false, msg: 'In palestra si fa sport.' },
                    { label: 'BIBLIOTECA', ok: true, msg: 'Ottimo! La BIBLIOTECA custodisce tantissimi libri!' },
                    { label: 'MENSA', ok: false, msg: 'A mensa si pranza.' }
                ]
            }
        ]
    });

    // Registro degli innesti nel percorso di Quaderno 1 (A1)
    window.PARLA_EXTRA_INSERTS.q1 = [
        { after: 9,  ids: [1001, 1002, 1003] },             // Unità 1 · Accoglienza e Alfabeto
        { after: 22, ids: [1004, 1005, 1006, 1007, 1008] }, // Unità 2 · Comunicare e Conoscere
        { after: 30, ids: [1009, 1010, 1011, 1012, 1013] }, // Unità 3 · La Nostra Scuola
        { after: 45, ids: [1014, 1015, 1016] }              // Unità 4 · Lettere e Sillabe
    ];
})();
