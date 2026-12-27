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
    var _EXPANDED_SHEET_IDS = {};

    function ensureZeroScrollStyles() {
        if (typeof document === 'undefined' || document.getElementById('parla-extra-zeroscroll-css')) return;
        var st = document.createElement('style');
        st.id = 'parla-extra-zeroscroll-css';
        st.textContent = [
            '.px-sub{margin:0 auto 6px auto !important;max-width:1080px !important;font-size:0.98rem;line-height:1.3;flex-shrink:0;}',
            '.px-body-inner{width:100%;max-width:1060px;margin:auto;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:10px;box-sizing:border-box;flex:0 0 auto;}',
            '.px-info-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;width:100%;}',
            '.px-info-card{background:#f8fafc;border:1.5px solid #cbd5e1;border-left:4px solid var(--px-box-accent,#0369a1);border-radius:12px;padding:10px 14px;text-align:left;box-sizing:border-box;}',
            '.px-info-title{margin:0 0 6px 0;font-size:1.05rem;font-weight:800;color:var(--px-box-accent,#0369a1);line-height:1.25;}',
            '.px-info-line{margin:4px 0;padding:6px 10px;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;font-size:0.98rem;color:#0f172a;cursor:pointer;display:flex;flex-wrap:wrap;align-items:center;gap:7px;line-height:1.32;transition:border-color 0.12s,background-color 0.12s;}',
            '.px-info-line:hover{border-color:#94a3b8;background:#f1f5f9;}',
            '.px-info-text{margin:3px 0;font-size:0.96rem;color:#1e293b;line-height:1.35;}',
            '.px-chips-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;width:100%;}',
            '.px-chips-grid.px-chips-5col{grid-template-columns:repeat(5,minmax(0,1fr));}',
            '.px-chip-btn{background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:8px 10px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:58px;text-align:center;transition:transform 0.12s,border-color 0.12s,background-color 0.12s;}',
            '.px-chip-btn:hover{border-color:var(--px-accent,#0369a1);background:#f0f9ff;transform:translateY(-1px);}',
            '.px-chip-icon{font-size:1.45rem;line-height:1;}',
            '.px-chip-sub{font-size:0.84rem;color:#475569;font-weight:600;line-height:1.22;}',
            '.px-quiz-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%;max-width:1060px;margin:0 auto;align-items:stretch;}',
            '.px-quiz-grid.px-q-single{grid-template-columns:minmax(0,820px);justify-content:center;}',
            '.px-quiz-grid .exercise-question-box{margin-top:0 !important;padding:10px 14px !important;display:flex;flex-direction:column;justify-content:space-between;height:100%;box-sizing:border-box;}',
            '.px-quiz-grid.px-q-odd .exercise-question-box:last-child{grid-column:1 / -1;max-width:780px;width:100%;margin:0 auto !important;}',
            '.px-quiz-grid .exercise-prompt-pill{font-size:1.02rem !important;padding:6px 12px !important;margin-bottom:8px !important;line-height:1.28;}',
            '.px-quiz-grid .exercise-grid{gap:8px !important;}',
            '.px-quiz-grid .exercise-card{padding:8px 12px !important;min-height:50px !important;}',
            '.px-quiz-grid.px-q-dense .exercise-question-box{padding:7px 11px !important;}',
            '.px-quiz-grid.px-q-dense .exercise-prompt-pill{font-size:0.95rem !important;padding:5px 10px !important;margin-bottom:6px !important;}',
            '.px-quiz-grid.px-q-dense .exercise-card{padding:7px 10px !important;min-height:44px !important;}',
            '.px-body-inner:has(.l2-block-trans,.l2-word-trans-pill,[dir="rtl"]){gap:7px;}',
            '.px-body-inner:has(.l2-block-trans,.l2-word-trans-pill,[dir="rtl"]) .px-info-card{padding:6px 10px;}',
            '.px-body-inner:has(.l2-block-trans,.l2-word-trans-pill,[dir="rtl"]) .px-info-title{font-size:0.9rem;margin-bottom:3px;}',
            '.px-body-inner:has(.l2-block-trans,.l2-word-trans-pill,[dir="rtl"]) .px-info-line{font-size:0.84rem;padding:4px 8px;margin:2px 0;line-height:1.22;}',
            '.px-body-inner:has(.l2-block-trans,.l2-word-trans-pill,[dir="rtl"]) .px-chips-grid{gap:6px;}',
            '.px-body-inner:has(.l2-block-trans,.l2-word-trans-pill,[dir="rtl"]) .px-chip-btn{padding:6px 8px;min-height:54px;gap:3px;}',
            '.px-body-inner:has(.l2-block-trans,.l2-word-trans-pill,[dir="rtl"]) .px-chip-icon{font-size:1.25rem !important;}',
            '.px-body-inner:has(.l2-block-trans,.l2-word-trans-pill,[dir="rtl"]) .px-chip-btn strong{font-size:0.92rem !important;}',
            '.px-body-inner:has(.l2-block-trans,.l2-word-trans-pill,[dir="rtl"]) .px-chip-sub{font-size:0.76rem !important;}',
            '.px-body-inner:has(.l2-block-trans,.l2-word-trans-pill,[dir="rtl"]) .exercise-question-box{padding:7px 11px !important;}',
            '.px-body-inner:has(.l2-block-trans,.l2-word-trans-pill,[dir="rtl"]) .exercise-prompt-pill{font-size:0.88rem !important;padding:4px 9px !important;margin-bottom:5px !important;}',
            '.px-body-inner:has(.l2-block-trans,.l2-word-trans-pill,[dir="rtl"]) .exercise-card{padding:5px 9px !important;min-height:42px !important;}',
            '.px-body-inner:has(.l2-block-trans,.l2-word-trans-pill,[dir="rtl"]) .l2-word-trans-pill,.px-body-inner:has(.l2-block-trans,.l2-word-trans-pill,[dir="rtl"]) .l2-block-trans{margin-top:2px !important;padding:2px 7px !important;font-size:0.75rem !important;line-height:1.2 !important;}',
            '.px-intercultural-box{width:100%;max-width:1040px;background:#fffbeb;border:1.5px solid #d97706;border-left:5px solid #b45309;border-radius:12px;padding:8px 14px;text-align:left;box-sizing:border-box;display:flex;flex-direction:column;gap:5px;}',
            '.px-intercultural-head{display:flex;flex-wrap:wrap;align-items:center;gap:8px;}',
            '.px-intercultural-badge{background:#b45309;color:#ffffff;font-size:0.74rem;font-weight:800;letter-spacing:0.4px;padding:2px 9px;border-radius:999px;text-transform:uppercase;}',
            '.px-intercultural-q{font-size:0.94rem;font-weight:700;color:#78350f;line-height:1.28;flex:1;min-width:220px;}',
            '.px-intercultural-starters{display:flex;flex-wrap:wrap;gap:6px;}',
            '.px-intercultural-chip{background:#ffffff;border:1px solid #f59e0b;border-radius:8px;padding:4px 10px;font-size:0.86rem;font-weight:600;color:#1e293b;cursor:pointer;display:inline-flex;align-items:center;gap:6px;transition:background-color 0.12s,border-color 0.12s;}',
            '.px-intercultural-chip:hover{background:#fef3c7;border-color:#b45309;}',
            '.px-body-inner:has(.l2-block-trans,.l2-word-trans-pill,[dir="rtl"]) .px-intercultural-box{padding:6px 11px;gap:4px;}',
            '.px-body-inner:has(.l2-block-trans,.l2-word-trans-pill,[dir="rtl"]) .px-intercultural-q{font-size:0.84rem;}',
            '.px-body-inner:has(.l2-block-trans,.l2-word-trans-pill,[dir="rtl"]) .px-intercultural-chip{font-size:0.78rem;padding:3px 8px;}',
            '.px-intercultural-badge .l2-block-trans{background:rgba(255,255,255,0.22) !important;color:#ffffff !important;border:none !important;display:inline-block;margin:0 0 0 6px !important;padding:1px 6px !important;border-radius:999px;}',
            '.px-body-inner.px-fit-tight{gap:4px !important;}',
            '.px-body-inner.px-fit-tight .px-info-card{padding:4px 8px !important;}',
            '.px-body-inner.px-fit-tight .px-info-title{font-size:0.82rem !important;margin-bottom:2px !important;}',
            '.px-body-inner.px-fit-tight .px-info-line{font-size:0.76rem !important;padding:2px 6px !important;margin:2px 0 !important;line-height:1.15 !important;}',
            '.px-body-inner.px-fit-tight .px-chips-grid{gap:4px !important;}',
            '.px-body-inner.px-fit-tight .px-chip-btn{padding:3px 6px !important;min-height:38px !important;gap:1px !important;}',
            '.px-body-inner.px-fit-tight .px-chip-icon{font-size:1.05rem !important;}',
            '.px-body-inner.px-fit-tight .px-chip-btn strong{font-size:0.8rem !important;}',
            '.px-body-inner.px-fit-tight .px-chip-sub{font-size:0.68rem !important;}',
            '.px-body-inner.px-fit-tight .exercise-question-box{padding:4px 8px !important;}',
            '.px-body-inner.px-fit-tight .exercise-prompt-pill{font-size:0.78rem !important;padding:2px 7px !important;margin-bottom:3px !important;}',
            '.px-body-inner.px-fit-tight .exercise-card{padding:3px 7px !important;min-height:32px !important;}',
            '.px-body-inner.px-fit-tight .l2-word-trans-pill,.px-body-inner.px-fit-tight .l2-block-trans{margin-top:1px !important;padding:1px 5px !important;font-size:0.68rem !important;line-height:1.15 !important;}',
            '@media (max-width:1150px){.px-info-line{font-size:0.92rem;padding:5px 8px;}.px-info-title{font-size:0.98rem;}.px-quiz-grid .exercise-prompt-pill{font-size:0.94rem !important;}}',
            '@media (max-width:900px){.px-chips-grid.px-chips-5col{grid-template-columns:repeat(auto-fit,minmax(145px,1fr));}}',
            '@media (max-width:680px){.px-info-grid{grid-template-columns:1fr;}.px-quiz-grid{grid-template-columns:1fr;}.px-quiz-grid.px-q-odd .exercise-question-box:last-child{grid-column:auto;max-width:none;}.px-chips-grid{grid-template-columns:repeat(auto-fit,minmax(130px,1fr));}}'
        ].join('\n');
        document.head.appendChild(st);
    }

    ensureZeroScrollStyles();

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
        var gridCls = 'px-chips-grid' + ((items.length === 10 || items.length === 5) ? ' px-chips-5col' : '');
        var html = '<div class="' + gridCls + '" style="--px-accent:' + accent + ';">';
        for (var i = 0; i < items.length; i++) {
            var it = items[i];
            var speak = it.speak || it.label;
            var iconHtml = it.icon ? '<span class="px-chip-icon">' + it.icon + '</span>' : '';
            var subHtml = it.sub ? '<span class="px-chip-sub">' + hEsc(it.sub) + '</span>' : '';
            html += '<div class="px-chip-btn" role="button" tabindex="0" onclick="speakWord(\'' + jsEsc(speak) + '\', this)">' +
                iconHtml +
                '<strong style="font-size:1.02rem;color:' + accent + ';letter-spacing:0.2px;line-height:1.2;">' + hEsc(it.label) + '</strong>' +
                subHtml +
                '</div>';
        }
        html += '</div>';
        return html;
    }

    function renderInfoBoxes(boxes, accent) {
        accent = accent || '#0369a1';
        var html = '<div class="px-info-grid">';
        for (var i = 0; i < boxes.length; i++) {
            var b = boxes[i];
            var col = b.color || accent;
            html += '<div class="px-info-card" style="--px-box-accent:' + col + ';">';
            if (b.title) {
                html += '<h4 class="px-info-title">' + hEsc(b.title) + '</h4>';
            }
            if (b.lines && b.lines.length) {
                for (var j = 0; j < b.lines.length; j++) {
                    var ln = b.lines[j];
                    if (typeof ln === 'string') {
                        html += '<p class="px-info-text">' + hEsc(ln) + '</p>';
                    } else {
                        html += '<div class="px-info-line" role="button" tabindex="0" onclick="speakWord(\'' + jsEsc(ln.speak || ln.text) + '\', this)">' +
                            '<i class="ph ph-speaker-high audio-tap-icon" style="color:' + col + ';flex-shrink:0;"></i>' +
                            '<span style="flex:1;min-width:140px;">' + hEsc(ln.text) + '</span></div>';
                    }
                }
            }
            html += '</div>';
        }
        html += '</div>';
        return html;
    }

    function renderQuizList(questions, accent, startNumber, dense) {
        accent = accent || '#0369a1';
        startNumber = startNumber || 1;
        if (!questions || !questions.length) return '';
        var cls = 'px-quiz-grid';
        if (questions.length === 1) cls += ' px-q-single';
        else if (questions.length % 2 === 1) cls += ' px-q-odd';
        if (dense || questions.length >= 3) cls += ' px-q-dense';
        var html = '<div class="' + cls + '">';
        for (var i = 0; i < questions.length; i++) {
            var q = questions[i];
            html += '<div class="exercise-question-box">' +
                '<div class="exercise-prompt-pill">' +
                '<span>' + hEsc((startNumber + i) + '. ' + q.prompt) + '</span>' +
                (q.emoji ? '<span style="font-size:1.45rem;margin-left:8px;">' + q.emoji + '</span>' : '') +
                '</div>' +
                '<div class="exercise-grid">';
            for (var j = 0; j < q.options.length; j++) {
                var opt = q.options[j];
                var okFlag = opt.ok ? 'true' : 'false';
                var okMsg = opt.ok ? ("'" + jsEsc(opt.msg || q.okMsg || 'Bravissimo! Risposta esatta!') + "'") : 'null';
                var koMsg = opt.ok ? 'null' : ("'" + jsEsc(opt.msg || q.koMsg || 'Riprova! Leggi bene la consegna.') + "'");
                html += '<div class="exercise-card" role="button" tabindex="0" onclick="checkExerciseAnswer(this, ' + okFlag + ', ' + okMsg + ', ' + koMsg + ')">' +
                    (opt.icon ? '<span style="font-size:1.35rem;display:block;margin-bottom:2px;">' + opt.icon + '</span>' : '') +
                    '<span style="font-size:' + (dense || questions.length >= 3 ? '0.94rem' : '1rem') + ';font-weight:800;color:' + accent + ';">' + hEsc(opt.label) + '</span>' +
                    '</div>';
            }
            html += '</div><div class="exercise-feedback-banner"></div></div>';
        }
        html += '</div>';
        return html;
    }

    function renderInterculturalBox(ib) {
        if (!ib) return '';
        var html = '<div class="px-intercultural-box">' +
            '<div class="px-intercultural-head">' +
            '<span class="px-intercultural-badge">' + hEsc(ib.badge || '🌍 E tu nel tuo Paese?') + '</span>' +
            '<span class="px-intercultural-q">' + hEsc(ib.prompt || '') + '</span>' +
            '</div>';
        if (ib.starters && ib.starters.length) {
            html += '<div class="px-intercultural-starters">';
            for (var i = 0; i < ib.starters.length; i++) {
                var st = ib.starters[i];
                var txt = typeof st === 'string' ? st : (st.text || '');
                var spk = typeof st === 'string' ? st : (st.speak || st.text || '');
                html += '<div class="px-intercultural-chip" role="button" tabindex="0" onclick="speakWord(\'' + jsEsc(spk) + '\', this)">' +
                    '<i class="ph ph-speaker-high audio-tap-icon" style="color:#b45309;flex-shrink:0;"></i>' +
                    '<span>' + hEsc(txt) + '</span></div>';
            }
            html += '</div>';
        }
        html += '</div>';
        return html;
    }

    function measureInfoWeight(boxes) {
        if (!boxes || !boxes.length) return { maxLines: 0, maxChars: 0, totalLines: 0 };
        var maxLines = 0, maxChars = 0, totalLines = 0;
        for (var i = 0; i < boxes.length; i++) {
            var lines = (boxes[i] && boxes[i].lines) ? boxes[i].lines : [];
            totalLines += lines.length;
            if (lines.length > maxLines) maxLines = lines.length;
            var chars = (boxes[i].title || '').length;
            for (var j = 0; j < lines.length; j++) {
                var t = typeof lines[j] === 'string' ? lines[j] : (lines[j].text || '');
                chars += t.length;
            }
            if (chars > maxChars) maxChars = chars;
        }
        return { maxLines: maxLines, maxChars: maxChars, totalLines: totalLines };
    }

    function isCompactQuestion(q) {
        if (!q) return false;
        var pLen = (q.prompt || '').length;
        var opts = q.options || [];
        var maxOpt = 0;
        var totalOpt = 0;
        for (var i = 0; i < opts.length; i++) {
            var l = (opts[i].label || '').length;
            if (l > maxOpt) maxOpt = l;
            totalOpt += l;
        }
        return pLen <= 165 && opts.length <= 4 && maxOpt <= 85 && totalOpt <= 190;
    }

    function canPackIntroWithTwoQuestions(cfg, chips, questions) {
        if (!questions || !questions.length) return false;
        var qSlice = questions.slice(0, 2);
        for (var i = 0; i < qSlice.length; i++) {
            if (!isCompactQuestion(qSlice[i])) return false;
        }
        var hasInfo = !!(cfg.infoBoxes && cfg.infoBoxes.length);
        var hasChips = !!(chips && chips.length);
        if (hasInfo && hasChips) return false;
        if (hasInfo) {
            var w = measureInfoWeight(cfg.infoBoxes);
            if (cfg.infoBoxes.length >= 2) {
                return w.maxLines <= 3 && w.maxChars <= 270;
            }
            return w.maxLines <= 3 && w.maxChars <= 290;
        }
        if (hasChips) {
            return chips.length <= 10;
        }
        return false;
    }

    function buildQuestionChunks(questions) {
        var n = questions.length;
        if (n === 0) return [];
        if (n <= 2) return [questions];
        var allCompact = true;
        for (var i = 0; i < n; i++) {
            if (!isCompactQuestion(questions[i])) {
                allCompact = false;
                break;
            }
        }
        if (n === 3) {
            return [questions];
        }
        if (n === 4) {
            return allCompact ? [questions] : [questions.slice(0, 2), questions.slice(2, 4)];
        }
        if (n === 5) {
            return [questions.slice(0, 3), questions.slice(3, 5)];
        }
        var chunks = [];
        var step = allCompact ? 3 : 2;
        for (var k = 0; k < n; k += step) {
            chunks.push(questions.slice(k, k + step));
        }
        return chunks;
    }

    function registerSinglePage(pageId, meta, renderBodyFn) {
        window.PARLA_EXTRA_SHEETS[pageId] = {
            unit: meta.unit,
            unitName: meta.unitName,
            title: meta.title,
            label: meta.label,
            render: function (ctx) {
                ensureZeroScrollStyles();
                var out = ctx.renderSheetHeader(meta.headerTitle, ctx.sectionPage);
                if (meta.subheadline) {
                    out += '<p class="page-subheadline px-sub">' + hEsc(meta.subheadline) + '</p>';
                }
                out += '<div class="px-body-inner" style="--px-accent:' + (meta.accent || '#0369a1') + ';">' + renderBodyFn(ctx) + '</div>';
                return out;
            }
        };
    }

    function registerSheet(cfg) {
        var accent = cfg.accent || '#0369a1';
        var baseId = cfg.id;
        var baseHeader = cfg.headerTitle || cfg.title;
        var baseLabel = cfg.label || baseHeader;
        var baseTitle = cfg.title || baseHeader;
        var hasInfo = !!(cfg.infoBoxes && cfg.infoBoxes.length);
        var chips = cfg.audioChips || cfg.wordCards;
        var hasChips = !!(chips && chips.length);
        var questions = (cfg.questions && cfg.questions.length) ? cfg.questions : [];
        var hasWrite = !!cfg.writingPrompt;

        var pageIds = [];
        var usedBaseId = false;
        var nextSub = 1;
        function allocId() {
            if (!usedBaseId) {
                usedBaseId = true;
                return baseId;
            }
            var subId = baseId * 10 + nextSub;
            nextSub++;
            return subId;
        }

        var remainingQuestions = questions;
        var qStartOffset = 1;
        var icBox = cfg.interculturalBox || null;
        var icPlacedOnIntro = false;

        // 1. Scheda/e di scoperta — accorpando le prime 2 domande quando lo spazio lo permette (Zero-Vuoti + Zero-Scroll)
        if (hasChips && hasInfo) {
            var idChips = allocId();
            pageIds.push(idChips);
            registerSinglePage(idChips, {
                unit: cfg.unit,
                unitName: cfg.unitName,
                title: baseTitle + ' · PAROLE E AUDIO',
                headerTitle: baseHeader + ' · Parole e Audio',
                label: baseLabel + ' (Parole e Audio)',
                subheadline: cfg.subheadline || 'Ascolta e ripeti le parole chiave toccando ogni riquadro:',
                accent: accent
            }, function () {
                return renderAudioChips(chips, accent);
            });

            var idInfo = allocId();
            pageIds.push(idInfo);
            icPlacedOnIntro = !!icBox;
            registerSinglePage(idInfo, {
                unit: cfg.unit,
                unitName: cfg.unitName,
                title: baseTitle + ' · SCHEDA',
                headerTitle: baseHeader + ' · Scheda',
                label: baseLabel + ' (Scheda)',
                subheadline: 'Leggi e ascolta gli esempi principali prima di passare agli esercizi:',
                accent: accent
            }, function () {
                return renderInfoBoxes(cfg.infoBoxes, accent) + (icPlacedOnIntro ? renderInterculturalBox(icBox) : '');
            });
        } else if (hasInfo || hasChips) {
            var packIntro = !icBox && canPackIntroWithTwoQuestions(cfg, chips, questions);
            var packedQs = packIntro ? questions.slice(0, 2) : [];
            if (packIntro) {
                remainingQuestions = questions.slice(2);
                qStartOffset = 3;
            }
            icPlacedOnIntro = !!(icBox && !packIntro);
            var idIntro = allocId();
            pageIds.push(idIntro);
            registerSinglePage(idIntro, {
                unit: cfg.unit,
                unitName: cfg.unitName,
                title: baseTitle,
                headerTitle: baseHeader,
                label: baseLabel,
                subheadline: cfg.subheadline,
                accent: accent
            }, function () {
                var topHtml = hasInfo ? renderInfoBoxes(cfg.infoBoxes, accent) : renderAudioChips(chips, accent);
                if (packedQs.length) {
                    return topHtml + renderQuizList(packedQs, accent, 1, true);
                }
                return topHtml + (icPlacedOnIntro ? renderInterculturalBox(icBox) : '');
            });
        }

        // 2. Schede Esercizi (accorpamento intelligente in griglia 2x2 / 3 domande Zero-Scroll)
        if (remainingQuestions.length) {
            var chunks = buildQuestionChunks(remainingQuestions);
            var totalChunks = chunks.length;
            var runningStart = qStartOffset;
            for (var c = 0; c < totalChunks; c++) {
                (function (chunkIdx, slice, startNum) {
                    var idQ = allocId();
                    pageIds.push(idQ);
                    var partSuffix = totalChunks > 1 ? (' (' + (chunkIdx + 1) + '/' + totalChunks + ')') : '';
                    var exSuffix = (hasInfo || hasChips) ? (' · Esercizi' + partSuffix) : (totalChunks > 1 ? (' · Parte ' + (chunkIdx + 1) + '/' + totalChunks) : '');
                    var endNum = startNum + slice.length - 1;
                    var exSub = (hasInfo || hasChips)
                        ? ('Metti alla prova quello che hai imparato (domande ' + startNum + (slice.length > 1 ? '–' + endNum : '') + ' di ' + questions.length + '):')
                        : (cfg.subheadline || ('Scegli la risposta corretta (' + startNum + (slice.length > 1 ? '–' + endNum : '') + ' di ' + questions.length + '):'));
                    var attachIcHere = !!(icBox && !icPlacedOnIntro && chunkIdx === totalChunks - 1);
                    registerSinglePage(idQ, {
                        unit: cfg.unit,
                        unitName: cfg.unitName,
                        title: baseTitle + exSuffix.toUpperCase(),
                        headerTitle: baseHeader + exSuffix,
                        label: baseLabel + exSuffix,
                        subheadline: exSub,
                        accent: accent
                    }, function () {
                        return renderQuizList(slice, accent, startNum, slice.length >= 3) + (attachIcHere ? renderInterculturalBox(icBox) : '');
                    });
                })(c, chunks[c], runningStart);
                runningStart += chunks[c].length;
            }
        }

        // 3. Scheda Scrittura (se presente)
        if (hasWrite) {
            var idW = allocId();
            pageIds.push(idW);
            registerSinglePage(idW, {
                unit: cfg.unit,
                unitName: cfg.unitName,
                title: baseTitle + ' · SCRIVI',
                headerTitle: baseHeader + ' · Scrivi sul Quaderno',
                label: baseLabel + ' (Scrivi)',
                subheadline: 'Completa e copia sul tuo quaderno seguendo il modello:',
                accent: accent
            }, function () {
                return '<div class="writing-guideline" style="margin-top:4px;max-width:860px;width:100%;">' +
                    '<div class="writing-guideline-prompt">' + hEsc(cfg.writingPrompt) + '</div>' +
                    '<div class="writing-single-line">' + hEsc(cfg.writingModel || '') + '</div>' +
                    '</div>';
            });
        }

        _EXPANDED_SHEET_IDS[baseId] = pageIds;
    }

    function expandSectionInserts(secList) {
        if (!secList || !secList.length) return secList;
        var out = [];
        for (var i = 0; i < secList.length; i++) {
            var entry = secList[i];
            var expanded = [];
            for (var j = 0; j < entry.ids.length; j++) {
                var origId = entry.ids[j];
                if (_EXPANDED_SHEET_IDS[origId] && _EXPANDED_SHEET_IDS[origId].length) {
                    expanded = expanded.concat(_EXPANDED_SHEET_IDS[origId]);
                } else {
                    expanded.push(origId);
                }
            }
            out.push({ after: entry.after, ids: expanded });
        }
        return out;
    }

    // Expose helpers for future blocks (Blocchi 2-8)
    window._PARLA_EXTRA_HELPERS = {
        hEsc: hEsc,
        jsEsc: jsEsc,
        renderAudioChips: renderAudioChips,
        renderInfoBoxes: renderInfoBoxes,
        renderQuizList: renderQuizList,
        registerSinglePage: registerSinglePage,
        registerSheet: registerSheet,
        expandSectionInserts: expandSectionInserts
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
        ],
        interculturalBox: {
            prompt: 'Come si saluta un amico o un adulto nel tuo Paese d\'origine? Racconta anche cosa significa il tuo nome!',
            starters: [
                { text: 'Nel mio Paese per salutare diciamo "..."', speak: 'Nel mio Paese per salutare diciamo ciao.' },
                { text: 'Il mio nome significa "..."', speak: 'Il mio nome ha un significato speciale.' }
            ]
        }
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
                    { text: 'Scuola Secondaria di I grado: da 11 a 13 anni.', speak: 'Scuola Secondaria di primo grado: da undici a tredici anni.' },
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
                    { label: 'Scuola Secondaria di I grado', ok: true, msg: 'Esatto! Dagli 11 ai 13 anni si frequenta la Scuola Secondaria di I grado!' },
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
        ],
        interculturalBox: {
            prompt: 'Com\'era la scuola nel tuo Paese d\'origine? A che ora iniziavano le lezioni e quanti giorni a settimana si andava?',
            starters: [
                { text: 'Nel mio Paese la scuola inizia alle ... e finisce alle ...', speak: 'Nel mio Paese la scuola inizia la mattina presto.' },
                { text: 'Da noi si va a scuola dal lunedì al ...', speak: 'Da noi si va a scuola cinque giorni a settimana.' }
            ]
        }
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

    /* ======================================================================
       BLOCCO 2 — QUADERNO 1 (A1) · UNITÀ 5–8 (ID 1017–1032)
       ====================================================================== */

    // --- UNITÀ 5: IL CORPO E LA VITA QUOTIDIANA (innesto dopo scheda 53) ---

    registerSheet({
        id: 1017,
        unit: 5,
        unitName: 'Il Corpo e la Vita Quotidiana',
        title: 'DESCRIZIONE FISICA E DEL CARATTERE',
        headerTitle: 'Descrizione Fisica e del Carattere',
        label: 'Descrizione Fisica e del Carattere',
        subheadline: 'Ascolta le parole per descrivere l\'aspetto fisico e il carattere di una persona, poi rispondi:',
        infoBoxes: [
            {
                title: '👤 Aspetto Fisico',
                lines: [
                    { text: 'ALTO ≠ BASSO · SNELLO / MAGRO ≠ ROBUSTO', speak: 'Alto, basso. Snello, magro, robusto.' },
                    { text: 'Capelli: biondi, neri, castani, rossi · lunghi, corti, lisci, ricci, mossi', speak: 'Capelli biondi, neri, castani, rossi; lunghi, corti, lisci, ricci, mossi.' },
                    { text: 'Occhi: azzurri, verdi, marroni, neri · Porta gli occhiali.', speak: 'Occhi azzurri, verdi, marroni, neri. Porta gli occhiali.' }
                ]
            },
            {
                title: '💛 Il Carattere',
                color: '#0d9488',
                lines: [
                    { text: 'SIMPATICO ≠ ANTIPATICO · SOLARE ≠ CUPO', speak: 'Simpatico, antipatico. Solare, cupo.' },
                    { text: 'ATTIVO ≠ PIGRO · OTTIMISTA ≠ PESSIMISTA', speak: 'Attivo, pigro. Ottimista, pessimista.' },
                    { text: 'Com\'è tua sorella? — È allegra, gentile e generosa.', speak: 'Com\'è tua sorella? È allegra, gentile e generosa.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Qual è il contrario di ALTO?',
                emoji: '📏',
                options: [
                    { label: 'BASSO', ok: true, msg: 'Esatto! Il contrario di ALTO è BASSO!' },
                    { label: 'LUNGO', ok: false, msg: 'LUNGO è il contrario di CORTO.' },
                    { label: 'RICCIO', ok: false, msg: 'RICCIO descrive i capelli.' }
                ]
            },
            {
                prompt: 'Qual è il contrario di SIMPATICO?',
                emoji: '😊',
                options: [
                    { label: 'ALLEGRO', ok: false, msg: 'ALLEGRO ha un significato positivo.' },
                    { label: 'ANTIPATICO', ok: true, msg: 'Bravissimo! Simpatico è il contrario di ANTIPATICO!' },
                    { label: 'OTTIMISTA', ok: false, msg: 'OTTIMISTA è chi vede il lato positivo.' }
                ]
            },
            {
                prompt: 'Completa: "Elena fa sempre sport e aiuta tutti: è molto ___."',
                emoji: '🏃',
                options: [
                    { label: 'PIGRA', ok: false, msg: 'PIGRA è chi non ha voglia di fare attività.' },
                    { label: 'ATTIVA', ok: true, msg: 'Perfetto! Elena è molto ATTIVA!' },
                    { label: 'CUPA', ok: false, msg: 'CUPA indica tristezza.' }
                ]
            },
            {
                prompt: 'Quale frase descrive correttamente i capelli?',
                emoji: '💇',
                options: [
                    { label: 'Ho i capelli castani e ricci.', ok: true, msg: 'Esatto! Con i capelli e gli occhi usiamo il verbo AVERE!' },
                    { label: 'Sono i capelli azzurri.', ok: false, msg: 'Per i capelli si usa HO i capelli...' },
                    { label: 'Ho gli occhi biondi.', ok: false, msg: 'Biondi si usa per i capelli, non per gli occhi!' }
                ]
            },
            {
                prompt: 'Qual è il contrario di CAPELLI LISCI?',
                emoji: '➰',
                options: [
                    { label: 'CAPELLI RICCI', ok: true, msg: 'Ottimo! LISCI è il contrario di RICCI!' },
                    { label: 'CAPELLI CHIARI', ok: false, msg: 'CHIARI indica il colore, non la forma.' },
                    { label: 'CAPELLI CORTI', ok: false, msg: 'CORTI è il contrario di LUNGHI.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1018,
        unit: 5,
        unitName: 'Il Corpo e la Vita Quotidiana',
        title: 'IGIENE PERSONALE E CURA DI SÉ',
        headerTitle: 'Igiene Personale e Cura di Sé',
        label: 'Igiene Personale e Cura di Sé',
        subheadline: 'Ascolta gli oggetti e le azioni per l\'igiene quotidiana e rispondi alle domande:',
        audioChips: [
            { label: 'SPAZZOLINO', icon: '🪥', speak: 'Lo spazzolino' },
            { label: 'DENTIFRICIO', icon: '🧴', speak: 'Il dentifricio' },
            { label: 'SAPONE', icon: '🧼', speak: 'Il sapone' },
            { label: 'SHAMPOO', icon: '🫧', speak: 'Lo shampoo' },
            { label: 'ASCIUGAMANO', icon: '🧻', speak: 'L\'asciugamano' },
            { label: 'LAVARSI I DENTI', icon: '😁', speak: 'Lavarsi i denti' },
            { label: 'FARE LA DOCCIA', icon: '🚿', speak: 'Fare la doccia' },
            { label: 'PETTINARSI', icon: '🪮', speak: 'Pettinarsi' }
        ],
        questions: [
            {
                prompt: 'Quando è buona abitudine lavarsi i denti?',
                emoji: '🪥',
                options: [
                    { label: 'Dopo i pasti e prima di dormire', ok: true, msg: 'Bravissimo! I denti si lavano dopo i pasti e la sera!' },
                    { label: 'Solo una volta al mese', ok: false, msg: 'I denti vanno lavati ogni giorno!' },
                    { label: 'Prima di fare colazione e mai più', ok: false, msg: 'È importante lavarli dopo mangiato.' }
                ]
            },
            {
                prompt: 'Cosa usi insieme allo spazzolino per pulire i denti?',
                emoji: '😁',
                options: [
                    { label: 'LO SHAMPOO', ok: false, msg: 'Lo shampoo serve per lavare i capelli.' },
                    { label: 'IL DENTIFRICIO', ok: true, msg: 'Esatto! Spazzolino e dentifricio!' },
                    { label: 'LA SCOPA', ok: false, msg: 'La scopa serve per pulire il pavimento.' }
                ]
            },
            {
                prompt: 'Cosa usi per lavare i capelli sotto la doccia?',
                emoji: '🚿',
                options: [
                    { label: 'LO SHAMPOO', ok: true, msg: 'Perfetto! Per i capelli si usa lo shampoo!' },
                    { label: 'IL PETTINE', ok: false, msg: 'Il pettine serve per pettinarsi, non per lavare.' },
                    { label: 'IL TOVAGLIOLO', ok: false, msg: 'Il tovagliolo si usa a tavola.' }
                ]
            },
            {
                prompt: 'Quando bisogna sempre lavarsi bene le mani con il sapone?',
                emoji: '🧼',
                options: [
                    { label: 'Prima di mangiare e dopo il bagno', ok: true, msg: 'Esatto! Mani pulite prima dei pasti e dopo il bagno!' },
                    { label: 'Solo quando piove', ok: false, msg: 'Le mani si lavano più volte al giorno!' }
                ]
            },
            {
                prompt: 'Cosa usi dopo la doccia per asciugarti?',
                emoji: '🛁',
                options: [
                    { label: 'L\'ASCIUGAMANO', ok: true, msg: 'Ottimo! L\'asciugamano serve per asciugare mani, viso e corpo!' },
                    { label: 'LO SPAZZOLINO', ok: false, msg: 'Lo spazzolino è per i denti.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1019,
        unit: 5,
        unitName: 'Il Corpo e la Vita Quotidiana',
        title: 'SENSAZIONI CON AVERE (FAME, SETE, SONNO...)',
        headerTitle: 'Sensazioni con Avere (Fame, Sete, Sonno...)',
        label: 'Sensazioni con Avere (Fame, Sete, Sonno...)',
        subheadline: 'Ricorda: in italiano fame, sete, sonno, caldo, freddo e paura si esprimono sempre con il verbo AVERE!',
        audioChips: [
            { label: 'HO FAME', icon: '🍝', speak: 'Io ho fame' },
            { label: 'HO SETE', icon: '💧', speak: 'Io ho sete' },
            { label: 'HO SONNO', icon: '😴', speak: 'Io ho sonno' },
            { label: 'HO CALDO', icon: '🥵', speak: 'Io ho caldo' },
            { label: 'HO FREDDO', icon: '🥶', speak: 'Io ho freddo' },
            { label: 'HO PAURA', icon: '😨', speak: 'Io ho paura' }
        ],
        questions: [
            {
                prompt: 'Vuoi bere un bicchiere d\'acqua fresca. Cosa dici?',
                emoji: '💧',
                options: [
                    { label: 'HO SETE!', ok: true, msg: 'Esatto! Quando vuoi bere dici HO SETE!' },
                    { label: 'SONO SETE!', ok: false, msg: 'In italiano si usa AVERE, non ESSERE!' },
                    { label: 'HO SONNO!', ok: false, msg: 'HO SONNO si dice quando vuoi dormire.' }
                ]
            },
            {
                prompt: 'È mezzogiorno e vuoi mangiare un panino. Cosa dici?',
                emoji: '🥪',
                options: [
                    { label: 'HO FREDDO!', ok: false, msg: 'HO FREDDO riguarda la temperatura.' },
                    { label: 'HO FAME!', ok: true, msg: 'Bravissimo! Quando vuoi mangiare dici HO FAME!' },
                    { label: 'HO PAURA!', ok: false, msg: 'HO PAURA si dice quando qualcosa ti spaventa.' }
                ]
            },
            {
                prompt: 'Fuori nevica e non hai il giubbotto. Cosa provi?',
                emoji: '❄️',
                options: [
                    { label: 'HO CALDO!', ok: false, msg: 'Con la neve fa freddo, non caldo!' },
                    { label: 'HO FREDDO!', ok: true, msg: 'Perfetto! Con la neve dici HO FREDDO!' }
                ]
            },
            {
                prompt: 'È mezzanotte e i tuoi occhi si chiudono. Cosa dici?',
                emoji: '😴',
                options: [
                    { label: 'HO SONNO!', ok: true, msg: 'Esatto! Quando vuoi andare a letto dici HO SONNO!' },
                    { label: 'HO SETE!', ok: false, msg: 'HO SETE è il bisogno di bere.' }
                ]
            },
            {
                prompt: 'Scegli la frase corretta per dire che fa molto caldo per te:',
                emoji: '☀️',
                options: [
                    { label: 'Io sono caldo.', ok: false, msg: 'Attenzione! Si usa il verbo AVERE!' },
                    { label: 'Io ho caldo.', ok: true, msg: 'Ottimo! In italiano si dice sempre IO HO CALDO!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1020,
        unit: 5,
        unitName: 'Il Corpo e la Vita Quotidiana',
        title: 'MICRO-LETTURA A1: DUE COMPAGNI DI CLASSE',
        headerTitle: 'Micro-Lettura A1: Due Compagni di Classe',
        label: 'Micro-Lettura A1: Due Compagni di Classe',
        subheadline: 'Ascolta il breve racconto toccando le frasi e rispondi alle domande di comprensione:',
        infoBoxes: [
            {
                title: '📖 Lettura: Karim e Sofia',
                color: '#0369a1',
                lines: [
                    { text: 'Karim e Sofia hanno undici anni e frequentano la stessa classe prima.', speak: 'Karim e Sofia hanno undici anni e frequentano la stessa classe prima.' },
                    { text: 'Sofia è bassa, ha i capelli castani e lunghi, gli occhi marroni e porta gli occhiali blu.', speak: 'Sofia è bassa, ha i capelli castani e lunghi, gli occhi marroni e porta gli occhiali blu.' },
                    { text: 'Karim è più alto di Sofia, ha i capelli neri e ricci ed è molto allegro e simpatico.', speak: 'Karim è più alto di Sofia, ha i capelli neri e ricci ed è molto allegro e simpatico.' },
                    { text: 'Ogni mattina vanno a scuola a piedi insieme e dopo la ricreazione hanno sempre fame!', speak: 'Ogni mattina vanno a scuola a piedi insieme e dopo la ricreazione hanno sempre fame!' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Quanti anni hanno Karim e Sofia?',
                emoji: '🎂',
                options: [
                    { label: 'UNDICI ANNI', ok: true, msg: 'Esatto! Entrambi hanno 11 anni!' },
                    { label: 'NOVE ANNI', ok: false, msg: 'Rileggi la prima frase del brano.' },
                    { label: 'QUATTORDICI ANNI', ok: false, msg: 'Rileggi: frequentano la prima media.' }
                ]
            },
            {
                prompt: 'Come sono i capelli di Karim?',
                emoji: '👦',
                options: [
                    { label: 'Biondi e lisci', ok: false, msg: 'Rileggi la terza frase del racconto.' },
                    { label: 'Neri e ricci', ok: true, msg: 'Bravissimo! Karim ha i capelli neri e ricci!' },
                    { label: 'Castani e lunghi', ok: false, msg: 'Quelli sono i capelli di Sofia!' }
                ]
            },
            {
                prompt: 'Chi porta gli occhiali blu?',
                emoji: '👓',
                options: [
                    { label: 'SOFIA', ok: true, msg: 'Perfetto! Sofia porta gli occhiali blu!' },
                    { label: 'KARIM', ok: false, msg: 'Rileggi la seconda frase!' }
                ]
            },
            {
                prompt: 'Come vanno a scuola ogni mattina?',
                emoji: '🚶',
                options: [
                    { label: 'A piedi insieme', ok: true, msg: 'Esatto! Vanno a scuola a piedi insieme!' },
                    { label: 'In treno', ok: false, msg: 'Nel testo non c\'è il treno.' }
                ]
            }
        ]
    });

    // --- UNITÀ 6: LA FAMIGLIA E LA CASA (innesto dopo scheda 60) ---

    registerSheet({
        id: 1021,
        unit: 6,
        unitName: 'La Famiglia e la Casa',
        title: 'ARTICOLI DETERMINATIVI E APOSTROFO',
        headerTitle: 'Articoli Determinativi e Apostrofo',
        label: 'Articoli Determinativi e Apostrofo',
        subheadline: 'Impara quando usare IL, LO, L\', LA, I, GLI, LE davanti ai nomi italiani:',
        infoBoxes: [
            {
                title: '📌 Maschile (Singolare → Plurale)',
                lines: [
                    { text: 'IL → I (consonante): il fratello → i fratelli · il piatto → i piatti', speak: 'Il fratello, i fratelli. Il piatto, i piatti.' },
                    { text: 'LO → GLI (z, s+cons., gn, ps): lo zaino → gli zaini · lo studente → gli studenti', speak: 'Lo zaino, gli zaini. Lo studente, gli studenti.' },
                    { text: 'L\' → GLI (vocale): l\'albero → gli alberi · l\'amico → gli amici', speak: 'L\'albero, gli alberi. L\'amico, gli amici.' }
                ]
            },
            {
                title: '📌 Femminile (Singolare → Plurale)',
                color: '#7c3aed',
                lines: [
                    { text: 'LA → LE (consonante): la casa → le case · la mano → le mani', speak: 'La casa, le case. La mano, le mani.' },
                    { text: 'L\' → LE (vocale): l\'amica → le amiche · l\'ora → le ore', speak: 'L\'amica, le amiche. L\'ora, le ore.' },
                    'Regola apostrofo: al singolare davanti a vocale LO e LA diventano L\'!'
                ]
            }
        ],
        questions: [
            {
                prompt: 'Quale articolo determinativo va davanti a ___ ZAINO?',
                emoji: '🎒',
                options: [
                    { label: 'IL ZAINO', ok: false, msg: 'Davanti a Z al maschile singolare si usa LO!' },
                    { label: 'LO ZAINO', ok: true, msg: 'Bravissimo! Davanti a Z si usa sempre LO: LO ZAINO!' },
                    { label: 'LA ZAINO', ok: false, msg: 'Zaino è maschile.' }
                ]
            },
            {
                prompt: 'Quale articolo va davanti a ___ ALBERO?',
                emoji: '🌳',
                options: [
                    { label: 'IL ALBERO', ok: false, msg: 'Albero inizia con vocale A: serve l\'apostrofo!' },
                    { label: 'L\'ALBERO', ok: true, msg: 'Esatto! Davanti a vocale si usa l\'apostrofo: L\'ALBERO!' },
                    { label: 'LO ALBERO', ok: false, msg: 'LO davanti a vocale prende l\'apostrofo.' }
                ]
            },
            {
                prompt: 'Qual è il plurale corretto di "L\'AMICO"?',
                emoji: '🤝',
                options: [
                    { label: 'I AMICI', ok: false, msg: 'Davanti a vocale al plurale maschile si usa GLI!' },
                    { label: 'GLI AMICI', ok: true, msg: 'Perfetto! L\'AMICO al plurale diventa GLI AMICI!' },
                    { label: 'LE AMICI', ok: false, msg: 'Amici è maschile plurale.' }
                ]
            },
            {
                prompt: 'Quale articolo va davanti a ___ FRATELLO?',
                emoji: '👦',
                options: [
                    { label: 'IL FRATELLO', ok: true, msg: 'Esatto! Fratello è maschile e inizia con F: IL FRATELLO!' },
                    { label: 'LO FRATELLO', ok: false, msg: 'Con la F si usa IL, non LO.' },
                    { label: 'L\'FRATELLO', ok: false, msg: 'L\'apostrofo si usa solo davanti a vocale.' }
                ]
            },
            {
                prompt: 'Quale articolo va davanti a ___ SPECCHIO?',
                emoji: '🪞',
                options: [
                    { label: 'IL SPECCHIO', ok: false, msg: 'SP è S + consonante: serve LO!' },
                    { label: 'LO SPECCHIO', ok: true, msg: 'Ottimo! Davanti a S + consonante si usa LO SPECCHIO!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1022,
        unit: 6,
        unitName: 'La Famiglia e la Casa',
        title: 'ARTICOLI INDETERMINATIVI (UN, UNO, UNA, UN\')',
        headerTitle: 'Articoli Indeterminativi (Un, Uno, Una, Un\')',
        label: 'Articoli Indeterminativi (Un, Uno, Una, Un\')',
        subheadline: 'Impara a scegliere UN, UNO, UNA o UN\' con l\'apostrofo SOLO al femminile:',
        infoBoxes: [
            {
                title: '🔵 Maschile (MAI apostrofo!)',
                lines: [
                    { text: 'UN (consonante o vocale): un medico · un dottore · un amico · un albero', speak: 'Un medico, un dottore, un amico, un albero.' },
                    { text: 'UNO (z, s+cons., gn, ps): uno zaino · uno studente · uno specchio', speak: 'Uno zaino, uno studente, uno specchio.' }
                ]
            },
            {
                title: '🟣 Femminile (apostrofo davanti a vocale!)',
                color: '#7c3aed',
                lines: [
                    { text: 'UNA (consonante): una casa · una famiglia · una stanza', speak: 'Una casa, una famiglia, una stanza.' },
                    { text: 'UN\' (vocale): un\'amica · un\'arancia · un\'isola', speak: 'Un\'amica, un\'arancia, un\'isola.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Scegli la forma CORRETTA per un ragazzo (maschile):',
                emoji: '👦',
                options: [
                    { label: 'UN AMICO', ok: true, msg: 'Bravissimo! Con il maschile UN non vuole MAI l\'apostrofo!' },
                    { label: 'UN\'AMICO', ok: false, msg: 'Errore frequente! Al maschile NON si mette l\'apostrofo!' }
                ]
            },
            {
                prompt: 'Scegli la forma CORRETTA per una ragazza (femminile):',
                emoji: '👧',
                options: [
                    { label: 'UN AMICA', ok: false, msg: 'Amica è femminile: davanti a vocale serve l\'apostrofo!' },
                    { label: 'UN\'AMICA', ok: true, msg: 'Esatto! Femminile + vocale = UN\'AMICA con l\'apostrofo!' }
                ]
            },
            {
                prompt: 'Completa: "In classe c\'è ___ studente nuovo."',
                emoji: '🧑‍🎓',
                options: [
                    { label: 'UN', ok: false, msg: 'Studente inizia con ST (s + consonante): serve UNO!' },
                    { label: 'UNO', ok: true, msg: 'Perfetto! UNO studente, UNO zaino!' },
                    { label: 'UNA', ok: false, msg: 'Studente è maschile.' }
                ]
            },
            {
                prompt: 'Completa: "Mio zio è ___ falegname bravo."',
                emoji: '🪚',
                options: [
                    { label: 'UN', ok: true, msg: 'Esatto! UN falegname!' },
                    { label: 'UNO', ok: false, msg: 'Falegname inizia con F: si usa UN.' },
                    { label: 'UN\'', ok: false, msg: 'Falegname è maschile e inizia con consonante.' }
                ]
            },
            {
                prompt: 'Completa: "Sul tavolo c\'è ___ arancia dolce."',
                emoji: '🍊',
                options: [
                    { label: 'UNA', ok: false, msg: 'Davanti alla vocale A si usa l\'apostrofo!' },
                    { label: 'UN\'', ok: true, msg: 'Ottimo! UN\'arancia (femminile davanti a vocale)!' },
                    { label: 'UNO', ok: false, msg: 'Arancia è femminile.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1023,
        unit: 6,
        unitName: 'La Famiglia e la Casa',
        title: 'GLI AGGETTIVI POSSESSIVI E LA FAMIGLIA',
        headerTitle: 'Gli Aggettivi Possessivi e la Famiglia',
        label: 'Gli Aggettivi Possessivi e la Famiglia',
        subheadline: 'Impara i possessivi (mio, tuo, suo, nostro, vostro, loro) e la regola speciale dei nomi di parentela:',
        infoBoxes: [
            {
                title: '👨‍👩‍👧‍👦 Regola dei Familiari',
                lines: [
                    { text: 'Parenti al SINGOLARE → SENZA articolo: mia madre · mio padre · tuo fratello · sua nonna', speak: 'Mia madre, mio padre, tuo fratello, sua nonna.' },
                    { text: 'Parenti al PLURALE → CON articolo: i miei fratelli · le tue sorelle · i nostri nonni', speak: 'I miei fratelli, le tue sorelle, i nostri nonni.' },
                    { text: 'Con LORO → SEMPRE con articolo: la loro sorella · il loro zio', speak: 'La loro sorella, il loro zio.' }
                ]
            },
            {
                title: '🔑 Di chi è questo?',
                color: '#0d9488',
                lines: [
                    { text: 'Questo è il mio quaderno. · Quella è la tua casa.', speak: 'Questo è il mio quaderno. Quella è la tua casa.' },
                    { text: 'Mio cognato è il marito di mia sorella. · Mio cugino è il figlio di mio zio.', speak: 'Mio cognato è il marito di mia sorella. Mio cugino è il figlio di mio zio.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Quale forma è CORRETTA per un parente al singolare?',
                emoji: '👩',
                options: [
                    { label: 'LA MIA MADRE', ok: false, msg: 'Con i parenti al singolare non si mette l\'articolo!' },
                    { label: 'MIA MADRE', ok: true, msg: 'Esatto! Mia madre, mio padre, mio fratello: senza articolo!' }
                ]
            },
            {
                prompt: 'Quale forma è CORRETTA per i parenti al PLURALE?',
                emoji: '👧👦',
                options: [
                    { label: 'MIEI FRATELLI', ok: false, msg: 'Al plurale l\'articolo torna sempre obbligatorio!' },
                    { label: 'I MIEI FRATELLI', ok: true, msg: 'Bravissimo! Al plurale si usa sempre l\'articolo: I MIEI FRATELLI!' }
                ]
            },
            {
                prompt: 'Chi è "mio fratello"?',
                emoji: '👦',
                options: [
                    { label: 'Il figlio di mia madre e di mio padre', ok: true, msg: 'Perfetto! Tuo fratello ha i tuoi stessi genitori!' },
                    { label: 'Il figlio di mio zio', ok: false, msg: 'Il figlio di tuo zio è tuo cugino!' }
                ]
            },
            {
                prompt: 'Completa con LORO: "___ sorella frequenta la seconda media."',
                emoji: '👧',
                options: [
                    { label: 'LA LORO', ok: true, msg: 'Esatto! Con LORO l\'articolo si mette sempre: LA LORO sorella!' },
                    { label: 'LORO', ok: false, msg: 'Ricorda l\'eccezione: con LORO l\'articolo ci vuole sempre!' }
                ]
            },
            {
                prompt: 'Di chi è questa penna? (appartiene a te → TU)',
                emoji: '🖊️',
                options: [
                    { label: 'È LA TUA PENNA', ok: true, msg: 'Ottimo! Penna è femminile singolare: LA TUA PENNA!' },
                    { label: 'È IL TUO PENNA', ok: false, msg: 'Penna è femminile!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1024,
        unit: 6,
        unitName: 'La Famiglia e la Casa',
        title: 'ORIENTARSI NELLO SPAZIO E PULIRE CASA',
        headerTitle: 'Orientarsi nello Spazio e Pulire Casa',
        label: 'Orientarsi nello Spazio e Pulire Casa',
        subheadline: 'Ascolta le parole di posizione nello spazio e gli oggetti per tenere in ordine la casa:',
        audioChips: [
            { label: 'DENTRO / FUORI', icon: '📦', speak: 'Dentro e fuori' },
            { label: 'SOPRA / SOTTO', icon: '⬆️', speak: 'Sopra e sotto' },
            { label: 'DAVANTI / DIETRO', icon: '↔️', speak: 'Davanti e dietro' },
            { label: 'VICINO / LONTANO', icon: '📍', speak: 'Vicino e lontano' },
            { label: 'LA SCOPA', icon: '🧹', speak: 'La scopa' },
            { label: 'LA SPUGNA', icon: '🧽', speak: 'La spugna' },
            { label: 'IL DETERGENTE', icon: '🧴', speak: 'Il detergente' },
            { label: 'IL PAVIMENTO', icon: '🏠', speak: 'Il pavimento' }
        ],
        questions: [
            {
                prompt: 'I libri sono chiusi ___ lo zaino:',
                emoji: '🎒',
                options: [
                    { label: 'DENTRO', ok: true, msg: 'Esatto! I libri sono DENTRO lo zaino!' },
                    { label: 'FUORI', ok: false, msg: 'FUORI è il contrario di DENTRO.' },
                    { label: 'DIETRO', ok: false, msg: 'DIETRO indica una posizione alle spalle.' }
                ]
            },
            {
                prompt: 'Qual è il contrario di SOPRA?',
                emoji: '⬇️',
                options: [
                    { label: 'VICINO', ok: false, msg: 'VICINO è il contrario di LONTANO.' },
                    { label: 'SOTTO', ok: true, msg: 'Bravissimo! SOPRA è il contrario di SOTTO!' },
                    { label: 'DAVANTI', ok: false, msg: 'DAVANTI è il contrario di DIETRO.' }
                ]
            },
            {
                prompt: 'Quale oggetto usi per spazzare le briciole dal pavimento?',
                emoji: '🧹',
                options: [
                    { label: 'LA SCOPA', ok: true, msg: 'Perfetto! Con la scopa si spazza il pavimento!' },
                    { label: 'IL CUSCINO', ok: false, msg: 'Il cuscino sta sul letto o sul divano.' },
                    { label: 'LA FORCHETTA', ok: false, msg: 'La forchetta serve per mangiare.' }
                ]
            },
            {
                prompt: 'Cosa usi con l\'acqua e il detersivo per lavare i piatti?',
                emoji: '🧽',
                options: [
                    { label: 'LA SPUGNA', ok: true, msg: 'Esatto! La spugna serve per lavare i piatti!' },
                    { label: 'LA MATITA', ok: false, msg: 'La matita serve per scrivere.' }
                ]
            },
            {
                prompt: 'La scuola è a soli 2 minuti a piedi da casa tua: la scuola è ___!',
                emoji: '🏫',
                options: [
                    { label: 'VICINA', ok: true, msg: 'Ottimo! Due minuti a piedi significa che è molto VICINA!' },
                    { label: 'LONTANA', ok: false, msg: 'LONTANA significa a grande distanza.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1025,
        unit: 6,
        unitName: 'La Famiglia e la Casa',
        title: 'MICRO-LETTURA A1: UNA DOMENICA DAI NONNI',
        headerTitle: 'Micro-Lettura A1: Una Domenica dai Nonni',
        label: 'Micro-Lettura A1: Una Domenica dai Nonni',
        subheadline: 'Ascolta il breve testo sulla famiglia e la casa, poi rispondi alle 4 domande:',
        infoBoxes: [
            {
                title: '📖 Lettura: La Casa dei Nonni',
                color: '#0369a1',
                lines: [
                    { text: 'La famiglia di Dario è composta da quattro persone: sua madre, suo padre, sua sorella piccola e lui.', speak: 'La famiglia di Dario è composta da quattro persone: sua madre, suo padre, sua sorella piccola e lui.' },
                    { text: 'La domenica vanno a trovare i nonni, che abitano in una casa luminosa fuori città.', speak: 'La domenica vanno a trovare i nonni, che abitano in una casa luminosa fuori città.' },
                    { text: 'Dietro la casa c\'è un grande giardino con tre alberi di mele e un tavolo sotto il portico.', speak: 'Dietro la casa c\'è un grande giardino con tre alberi di mele e un tavolo sotto il portico.' },
                    { text: 'Dario aiuta la nonna ad apparecchiare la tavola e sua sorella gioca con il gatto sul prato.', speak: 'Dario aiuta la nonna ad apparecchiare la tavola e sua sorella gioca con il gatto sul prato.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Da quante persone è composta la famiglia di Dario?',
                emoji: '👨‍👩‍👧‍👦',
                options: [
                    { label: 'QUATTRO PERSONE', ok: true, msg: 'Esatto! Mamma, papà, sorella piccola e Dario: 4 persone!' },
                    { label: 'DUE PERSONE', ok: false, msg: 'Rileggi la prima frase del brano.' },
                    { label: 'SEI PERSONE', ok: false, msg: 'Conta bene i membri della famiglia.' }
                ]
            },
            {
                prompt: 'Dove abitano i nonni di Dario?',
                emoji: '🏡',
                options: [
                    { label: 'In una casa luminosa fuori città', ok: true, msg: 'Bravissimo! Abitano fuori città!' },
                    { label: 'In centro vicino alla stazione', ok: false, msg: 'Rileggi la seconda frase!' }
                ]
            },
            {
                prompt: 'Cosa c\'è DIETRO la casa dei nonni?',
                emoji: '🌳',
                options: [
                    { label: 'Un grande giardino con alberi di mele', ok: true, msg: 'Perfetto! Dietro la casa c\'è il giardino con tre alberi di mele!' },
                    { label: 'Una piscina coperta', ok: false, msg: 'Nel testo non c\'è una piscina.' }
                ]
            },
            {
                prompt: 'Come aiuta Dario sua nonna?',
                emoji: '🍽️',
                options: [
                    { label: 'Apparecchia la tavola', ok: true, msg: 'Esatto! Dario aiuta la nonna ad apparecchiare!' },
                    { label: 'Lava la macchina', ok: false, msg: 'Rileggi l\'ultima frase!' }
                ]
            }
        ],
        interculturalBox: {
            prompt: 'Nel tuo Paese d\'origine com\'è una giornata di festa o di riposo con la tua famiglia? Cosa fate insieme?',
            starters: [
                { text: 'Nel mio Paese la domenica (o il giorno di festa) noi...', speak: 'Nel mio Paese nel giorno di festa stiamo insieme in famiglia.' },
                { text: 'A casa nostra ci piace...', speak: 'A casa nostra ci piace cucinare e parlare insieme.' }
            ]
        }
    });

    // --- UNITÀ 7: IL CIBO E LA MENSA (innesto dopo scheda 67) ---

    registerSheet({
        id: 1026,
        unit: 7,
        unitName: 'Il Cibo e la Mensa',
        title: 'I PASTI, I GUSTI (MI PIACE) E ORDINARE',
        headerTitle: 'I Pasti, i Gusti (Mi Piace) e Ordinare',
        label: 'I Pasti, i Gusti (Mi Piace) e Ordinare',
        subheadline: 'Impara i pasti della giornata, la differenza tra MI PIACE e MI PIACCIONO e come ordinare:',
        infoBoxes: [
            {
                title: '🍽️ I Pasti e i Gusti',
                lines: [
                    { text: 'COLAZIONE (mattina) · PRANZO (mezzogiorno) · MERENDA (pomeriggio) · CENA (sera)', speak: 'Colazione, pranzo, merenda, cena.' },
                    { text: 'SINGOLARE → MI PIACE: Mi piace la pasta. · Non mi piace il caffè.', speak: 'Mi piace la pasta. Non mi piace il caffè.' },
                    { text: 'PLURALE → MI PIACCIONO: Mi piacciono i biscotti e le mele.', speak: 'Mi piacciono i biscotti e le mele.' }
                ]
            },
            {
                title: '☕ Dialogo: Ordinare al Bar / Mensa',
                color: '#d97706',
                lines: [
                    { text: '— Buongiorno, cosa desidera? — Vorrei un panino e un\'acqua naturale, per favore.', speak: 'Buongiorno, cosa desidera? Vorrei un panino e un\'acqua naturale, per favore.' },
                    { text: '— Ecco a te! — Grazie mille, quant\'è?', speak: 'Ecco a te! Grazie mille, quant\'è?' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Come si chiama il pasto che facciamo la mattina appena svegli?',
                emoji: '🥐',
                options: [
                    { label: 'LA COLAZIONE', ok: true, msg: 'Esatto! Al mattino si fa colazione!' },
                    { label: 'LA CENA', ok: false, msg: 'La cena si fa la sera.' },
                    { label: 'IL PRANZO', ok: false, msg: 'Il pranzo si fa verso mezzogiorno / l\'una.' }
                ]
            },
            {
                prompt: 'Completa: "A me ___ moltissimo la pizza!" (singolare)',
                emoji: '🍕',
                options: [
                    { label: 'MI PIACE', ok: true, msg: 'Bravissimo! La pizza è singolare → MI PIACE!' },
                    { label: 'MI PIACCIONO', ok: false, msg: 'MI PIACCIONO si usa solo con il plurale!' }
                ]
            },
            {
                prompt: 'Completa: "A me ___ tantissimo gli spaghetti!" (plurale)',
                emoji: '🍝',
                options: [
                    { label: 'MI PIACE', ok: false, msg: 'Gli spaghetti sono plurali!' },
                    { label: 'MI PIACCIONO', ok: true, msg: 'Perfetto! Con i nomi plurali si usa MI PIACCIONO!' }
                ]
            },
            {
                prompt: 'Come ordini un succo di frutta in modo educato al bar?',
                emoji: '🧃',
                options: [
                    { label: 'Dammi subito un succo!', ok: false, msg: 'È un tono troppo brusco! Usa la cortesia.' },
                    { label: 'Vorrei un succo di frutta, per favore.', ok: true, msg: 'Esatto! "Vorrei..., per favore" è la formula gentile perfetta!' }
                ]
            },
            {
                prompt: 'Quando fai il pasto della sera con la famiglia si chiama:',
                emoji: '🌙',
                options: [
                    { label: 'LA CENA', ok: true, msg: 'Ottimo! Il pasto della sera è la CENA!' },
                    { label: 'LA MERENDA', ok: false, msg: 'La merenda è lo spuntino del pomeriggio.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1027,
        unit: 7,
        unitName: 'Il Cibo e la Mensa',
        title: 'USI E COSTUMI A TAVOLA IN ITALIA',
        headerTitle: 'Usi e Costumi a Tavola in Italia',
        label: 'Usi e Costumi a Tavola in Italia',
        subheadline: 'Scopri le buone abitudini e le regole di comportamento a tavola e in mensa in Italia:',
        infoBoxes: [
            {
                title: '🍝 A Tavola in Italia (Conversazione 2° tipo)',
                color: '#0d9488',
                lines: [
                    { text: 'Per mangiare la minestra si usa il cucchiaio; per la pasta si usa la forchetta.', speak: 'Per mangiare la minestra si usa il cucchiaio; per la pasta si usa la forchetta.' },
                    { text: 'Il tovagliolo si usa per pulire la bocca e le mani, non il naso.', speak: 'Il tovagliolo si usa per pulire la bocca e le mani.' },
                    { text: 'A tavola non si parla con la bocca piena e si lascia il posto in ordine.', speak: 'A tavola non si parla con la bocca piena e si lascia il posto in ordine.' },
                    { text: 'Alla mensa si aspetta il proprio turno; al ristorante il totale da pagare si chiama CONTO.', speak: 'Alla mensa si aspetta il proprio turno; al ristorante il totale da pagare si chiama conto.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Per mangiare la minestra o la zuppa quale posata si usa?',
                emoji: '🥄',
                options: [
                    { label: 'IL CUCCHIAIO', ok: true, msg: 'Esatto! Per la minestra si usa il cucchiaio!' },
                    { label: 'LA FORCHETTA', ok: false, msg: 'La minestra è liquida: con la forchetta scivola via!' }
                ]
            },
            {
                prompt: 'A cosa serve il tovagliolo a tavola?',
                emoji: '🍽️',
                options: [
                    { label: 'Per pulire la bocca e le mani', ok: true, msg: 'Bravissimo! Il tovagliolo serve per bocca e mani!' },
                    { label: 'Per pulire le scarpe', ok: false, msg: 'No! Il tovagliolo resta sempre a tavola.' }
                ]
            },
            {
                prompt: 'Come si chiama il totale che paghi alla fine del pasto al ristorante?',
                emoji: '🧾',
                options: [
                    { label: 'IL CONTO', ok: true, msg: 'Perfetto! Al ristorante si chiede "Il conto, per favore!"' },
                    { label: 'IL QUADRO', ok: false, msg: 'Il quadro sta appeso al muro!' }
                ]
            },
            {
                prompt: 'Alla mensa scolastica cosa è giusto fare nella fila?',
                emoji: '🧑‍🤝‍🧑',
                options: [
                    { label: 'Aspettare con calma il proprio turno', ok: true, msg: 'Esatto! Si aspetta il proprio turno con rispetto!' },
                    { label: 'Passare davanti a tutti gli altri', ok: false, msg: 'Saltare la fila non è rispettoso.' }
                ]
            },
            {
                prompt: 'Mentre si mangia a tavola è meglio...',
                emoji: '🗣️',
                options: [
                    { label: 'Aspettare di finire il boccone prima di parlare', ok: true, msg: 'Ottimo! Non si parla con la bocca piena!' },
                    { label: 'Parlare con la bocca piena e gridare', ok: false, msg: 'A tavola si parla con calma e a bocca vuota.' }
                ]
            }
        ],
        interculturalBox: {
            prompt: 'Qual è il piatto tipico del tuo Paese che ami di più? E cosa si mangia di solito a colazione a casa tua?',
            starters: [
                { text: 'Il piatto tipico del mio Paese che preferisco è...', speak: 'Il piatto tipico del mio Paese che preferisco è molto buono.' },
                { text: 'A colazione nel mio Paese mangiamo...', speak: 'A colazione nel mio Paese mangiamo pane, tè o frutta.' }
            ]
        }
    });

    registerSheet({
        id: 1028,
        unit: 7,
        unitName: 'Il Cibo e la Mensa',
        title: 'ASCOLTO, APPUNTO E AZIONE: A TAVOLA!',
        headerTitle: 'Ascolto, Appunto e Azione: A Tavola!',
        label: 'Ascolto, Appunto e Azione: A Tavola!',
        subheadline: 'Tocca ogni frase per ascoltarla, ripetila a voce alta e scegli la richiesta giusta a tavola:',
        audioChips: [
            { label: 'Posso sedermi?', icon: '🪑', speak: 'Posso sedermi?' },
            { label: 'Puoi passarmi l\'acqua?', icon: '💧', speak: 'Puoi passarmi l\'acqua?' },
            { label: 'Puoi passarmi lo zucchero?', icon: '🍬', speak: 'Puoi passarmi lo zucchero?' },
            { label: 'Posso avere un coltello?', icon: '🔪', speak: 'Posso avere un coltello?' },
            { label: 'Posso avere un altro piatto?', icon: '🍽️', speak: 'Posso avere un altro piatto?' },
            { label: 'Posso mangiare una mela?', icon: '🍎', speak: 'Posso mangiare una mela?' },
            { label: 'Puoi buttarlo nel cestino?', icon: '🗑️', speak: 'Puoi buttarlo nel cestino?' },
            { label: 'Posso alzarmi un attimo?', icon: '🙋', speak: 'Posso alzarmi un attimo?' }
        ],
        questions: [
            {
                prompt: 'La bottiglia d\'acqua è lontana da te a tavola. Cosa chiedi al vicino?',
                emoji: '💧',
                options: [
                    { label: 'Puoi passarmi l\'acqua, per favore?', ok: true, msg: 'Bravissimo! Richiesta chiara ed educata!' },
                    { label: 'Posso scrivere alla lavagna?', ok: false, msg: 'Questa frase si usa in classe, non a tavola.' }
                ]
            },
            {
                prompt: 'Devi tagliare la carne ma ti manca una posata. Cosa chiedi?',
                emoji: '🔪',
                options: [
                    { label: 'Posso avere un coltello, per favore?', ok: true, msg: 'Esatto! Per tagliare serve il coltello!' },
                    { label: 'Posso avere una scopa?', ok: false, msg: 'La scopa non è una posata!' }
                ]
            },
            {
                prompt: 'Devi alzarti un momento da tavola prima che gli altri finiscano. Cosa dici?',
                emoji: '🪑',
                options: [
                    { label: 'Scusate, posso alzarmi un attimo? Torno subito!', ok: true, msg: 'Perfetto! Chiedere permesso è molto educato!' },
                    { label: 'Arrivederci all\'anno prossimo!', ok: false, msg: 'Devi alzarti solo un attimo!' }
                ]
            },
            {
                prompt: 'Hai una carta vuota da gettare via. Cosa chiedi?',
                emoji: '🗑️',
                options: [
                    { label: 'Puoi buttarlo nel cestino, per favore?', ok: true, msg: 'Ottimo! I rifiuti vanno sempre nel cestino!' },
                    { label: 'Puoi metterlo nel piatto?', ok: false, msg: 'La carta vuota non si mette nel piatto!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1029,
        unit: 7,
        unitName: 'Il Cibo e la Mensa',
        title: 'AL SUPERMERCATO: QUANTITÀ E CONFEZIONI',
        headerTitle: 'Al Supermercato: Quantità e Confezioni',
        label: 'Al Supermercato: Quantità e Confezioni',
        subheadline: 'Ascolta come si chiedono le quantità e le confezioni dei cibi al supermercato:',
        audioChips: [
            { label: 'UN CHILO DI PASTA', icon: '🍝', speak: 'Ho bisogno di un chilo di pasta' },
            { label: 'UN LITRO DI LATTE', icon: '🥛', speak: 'Ho bisogno di un litro di latte' },
            { label: 'UNA SCATOLA DI TONNO', icon: '🥫', speak: 'Ho bisogno di una scatola di tonno' },
            { label: 'UN PACCO DI BISCOTTI', icon: '🍪', speak: 'Ho bisogno di un pacco di biscotti' },
            { label: 'UN PEZZO DI FORMAGGIO', icon: '🧀', speak: 'Ho bisogno di un pezzo di formaggio' },
            { label: 'UNA BOTTIGLIA D\'ACQUA', icon: '🍾', speak: 'Ho bisogno di una bottiglia d\'acqua' },
            { label: 'DELLE UOVA', icon: '🥚', speak: 'Ho bisogno delle uova' },
            { label: 'DEL SALE', icon: '🧂', speak: 'Ho bisogno del sale' }
        ],
        questions: [
            {
                prompt: 'Come si misura di solito il latte o l\'acqua?',
                emoji: '🥛',
                options: [
                    { label: 'UN LITRO / UNA BOTTIGLIA', ok: true, msg: 'Esatto! I liquidi si misurano in litri e bottiglie!' },
                    { label: 'UN METRO', ok: false, msg: 'Il metro misura la lunghezza!' }
                ]
            },
            {
                prompt: 'Come chiedi una confezione di tonno al supermercato?',
                emoji: '🥫',
                options: [
                    { label: 'UNA SCATOLA DI TONNO', ok: true, msg: 'Bravissimo! Il tonno si vende in scatola!' },
                    { label: 'UN LITRO DI TONNO', ok: false, msg: 'Il tonno non è un liquido!' }
                ]
            },
            {
                prompt: 'Completa la lista della spesa: "Ho bisogno di ___ di pasta."',
                emoji: '🍝',
                options: [
                    { label: 'UN CHILO', ok: true, msg: 'Perfetto! Un chilo (o mezzo chilo) di pasta!' },
                    { label: 'UNA BOTTIGLIA', ok: false, msg: 'La pasta non sta nella bottiglia.' }
                ]
            },
            {
                prompt: 'Dove metti la spesa mentre cammini nel supermercato?',
                emoji: '🛒',
                options: [
                    { label: 'NEL CARRELLO O NEL CESTINO', ok: true, msg: 'Ottimo! Si usa il carrello o il cestino della spesa!' },
                    { label: 'NELL\'ARMADIO', ok: false, msg: 'L\'armadio sta in camera da letto.' }
                ]
            }
        ]
    });

    // --- UNITÀ 8: I VESTITI E L'ABBIGLIAMENTO (innesto dopo scheda 74) ---

    registerSheet({
        id: 1030,
        unit: 8,
        unitName: 'I Vestiti e l\'Abbigliamento',
        title: 'VESTIRSI NELLE STAGIONI E NEI NEGOZI',
        headerTitle: 'Vestirsi nelle Stagioni e nei Negozi',
        label: 'Vestirsi nelle Stagioni e nei Negozi',
        subheadline: 'Ascolta i capi per ogni occasione e le parole chiave dei negozi:',
        infoBoxes: [
            {
                title: '🧥 Vestirsi per ogni occasione',
                lines: [
                    { text: 'Al mare / in piscina → costume da bagno · In palestra → tuta e scarpe da ginnastica', speak: 'Al mare il costume da bagno. In palestra la tuta e le scarpe da ginnastica.' },
                    { text: 'In inverno (freddo) → cappotto, maglione, sciarpa · A letto → pigiama', speak: 'In inverno cappotto, maglione e sciarpa. A letto il pigiama.' },
                    'Espressione italiana: "Vestirsi a cipolla" = mettere più strati leggeri.'
                ]
            },
            {
                title: '🛍️ Parole dei Negozi',
                color: '#7c3aed',
                lines: [
                    { text: 'TAGLIE (S, M, L, XL) · CAMERINO · CASSA · SCONTO · BANCOMAT', speak: 'Taglie, camerino, cassa, sconto, bancomat.' },
                    { text: 'Negozi: panificio (pane), libreria (libri), macelleria (carne), centro commerciale.', speak: 'Panificio, libreria, macelleria, centro commerciale.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Se vai al mare d\'estate cosa indossi per fare il bagno?',
                emoji: '🏖️',
                options: [
                    { label: 'IL COSTUME DA BAGNO', ok: true, msg: 'Esatto! Al mare o in piscina si indossa il costume da bagno!' },
                    { label: 'IL CAPPOTTO DI LANA', ok: false, msg: 'Il cappotto si usa d\'inverno quando fa molto freddo!' }
                ]
            },
            {
                prompt: 'Cosa indossi quando fai educazione fisica in palestra?',
                emoji: '🏃',
                options: [
                    { label: 'LA TUTA E LE SCARPE DA GINNASTICA', ok: true, msg: 'Bravissimo! In palestra servono tuta e scarpe comode!' },
                    { label: 'IL PIGIAMA', ok: false, msg: 'Il pigiama si usa per dormire!' }
                ]
            },
            {
                prompt: 'Dove entri in un negozio di vestiti per provare una maglietta?',
                emoji: '👕',
                options: [
                    { label: 'NEL CAMERINO', ok: true, msg: 'Perfetto! I vestiti si provano nel camerino!' },
                    { label: 'NEL PANIFICIO', ok: false, msg: 'Il panificio vende il pane!' }
                ]
            },
            {
                prompt: 'Cosa significa "FARE UNO SCONTO" in un negozio?',
                emoji: '🏷️',
                options: [
                    { label: 'Abbassare il prezzo (pagare di meno)', ok: true, msg: 'Esatto! Con lo sconto il prezzo è più basso!' },
                    { label: 'Raddoppiare il prezzo', ok: false, msg: 'Lo sconto riduce il prezzo!' }
                ]
            },
            {
                prompt: 'In quale negozio compri i libri?',
                emoji: '📚',
                options: [
                    { label: 'IN LIBRERIA', ok: true, msg: 'Ottimo! I libri si comprano in libreria!' },
                    { label: 'IN MACELLERIA', ok: false, msg: 'In macelleria si compra la carne.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1031,
        unit: 8,
        unitName: 'I Vestiti e l\'Abbigliamento',
        title: 'DIMOSTRATIVI (QUESTO/QUELLO) E DOVERE',
        headerTitle: 'Dimostrativi (Questo/Quello) e Dovere',
        label: 'Dimostrativi (Questo/Quello) e Dovere',
        subheadline: 'Impara a indicare oggetti vicini (QUESTO) o lontani (QUELLO) e a usare il verbo DOVERE:',
        infoBoxes: [
            {
                title: '👉 QUESTO (vicino) vs QUELLO (lontano)',
                lines: [
                    { text: 'Vicino a me: QUESTO maglione · QUESTA giacca · QUESTI pantaloni · QUESTE scarpe', speak: 'Questo maglione, questa giacca, questi pantaloni, queste scarpe.' },
                    { text: 'Lontano da me: QUEL cappello · QUELLA gonna · QUEI guanti · QUELLE calze', speak: 'Quel cappello, quella gonna, quei guanti, quelle calze.' }
                ]
            },
            {
                title: '✅ Verbo DOVERE (obbligo / necessità)',
                color: '#0d9488',
                lines: [
                    { text: 'io devo · tu devi · lui/lei deve', speak: 'Io devo, tu devi, lui deve.' },
                    { text: 'noi dobbiamo · voi dovete · loro devono', speak: 'Noi dobbiamo, voi dovete, loro devono.' },
                    'Es.: Devo pagare alla cassa. · Posso provare questa felpa?'
                ]
            }
        ],
        questions: [
            {
                prompt: 'Tieni una giacca in mano (vicina a te). Cosa dici alla commessa?',
                emoji: '🧥',
                options: [
                    { label: 'Posso provare QUESTA giacca?', ok: true, msg: 'Esatto! Giacca è femminile e vicina → QUESTA giacca!' },
                    { label: 'Posso provare QUESTO giacca?', ok: false, msg: 'Giacca è femminile!' }
                ]
            },
            {
                prompt: 'Indichi delle scarpe lontane in vetrina. Quale dimostrativo usi?',
                emoji: '👟',
                options: [
                    { label: 'QUELLE scarpe in vetrina', ok: true, msg: 'Bravissimo! Lontane e femminili plurali → QUELLE scarpe!' },
                    { label: 'QUESTA scarpe in vetrina', ok: false, msg: 'Scarpe è plurale e sono lontane!' }
                ]
            },
            {
                prompt: 'Completa con DOVERE: "Fa molto freddo: io ___ mettere la sciarpa."',
                emoji: '🧣',
                options: [
                    { label: 'DEVO', ok: true, msg: 'Perfetto! Io devo mettere la sciarpa!' },
                    { label: 'DEVI', ok: false, msg: 'DEVI si usa con TU.' },
                    { label: 'DEVONO', ok: false, msg: 'DEVONO si usa con LORO.' }
                ]
            },
            {
                prompt: 'Completa: "Noi ___ comprare le scarpe nuove per la palestra."',
                emoji: '👟',
                options: [
                    { label: 'DOBBIAMO', ok: true, msg: 'Esatto! Con NOI si dice DOBBIAMO!' },
                    { label: 'DEVO', ok: false, msg: 'DEVO si usa con IO.' }
                ]
            },
            {
                prompt: 'Indichi un maglione qui davanti a te (maschile singolare):',
                emoji: '🧶',
                options: [
                    { label: 'QUESTO maglione', ok: true, msg: 'Ottimo! Maschile singolare vicino → QUESTO maglione!' },
                    { label: 'QUESTE maglione', ok: false, msg: 'QUESTE è femminile plurale.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1032,
        unit: 8,
        unitName: 'I Vestiti e l\'Abbigliamento',
        title: 'MICRO-LETTURA A1: IN NEGOZIO DI VESTITI',
        headerTitle: 'Micro-Lettura A1: In Negozio di Vestiti',
        label: 'Micro-Lettura A1: In Negozio di Vestiti',
        subheadline: 'Ascolta il breve racconto sugli acquisti di abbigliamento e rispondi alle domande:',
        infoBoxes: [
            {
                title: '📖 Lettura: La Felpa Nuova di Layla',
                color: '#0369a1',
                lines: [
                    { text: 'Sabato mattina Layla entra in un negozio di abbigliamento con sua madre perché deve comprare una felpa per l\'autunno.', speak: 'Sabato mattina Layla entra in un negozio di abbigliamento con sua madre perché deve comprare una felpa per l\'autunno.' },
                    { text: 'Vede una felpa verde con il cappuccio e chiede alla commessa: "Scusi, posso provare questa felpa taglia M?".', speak: 'Vede una felpa verde con il cappuccio e chiede alla commessa: Scusi, posso provare questa felpa taglia M?' },
                    { text: 'Nel camerino la felpa le sta benissimo e costa 18 euro grazie allo sconto.', speak: 'Nel camerino la felpa le sta benissimo e costa diciotto euro grazie allo sconto.' },
                    { text: 'La mamma paga alla cassa con il bancomat e Layla esce felice con il sacchetto in mano.', speak: 'La mamma paga alla cassa con il bancomat e Layla esce felice con il sacchetto in mano.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Cosa deve comprare Layla per l\'autunno?',
                emoji: '🧥',
                options: [
                    { label: 'Una felpa', ok: true, msg: 'Esatto! Layla deve comprare una felpa!' },
                    { label: 'Un costume da bagno', ok: false, msg: 'Rileggi la prima frase!' }
                ]
            },
            {
                prompt: 'Di che colore è la felpa scelta da Layla e che taglia prova?',
                emoji: '🟢',
                options: [
                    { label: 'Verde, taglia M', ok: true, msg: 'Bravissimo! Una felpa verde taglia M!' },
                    { label: 'Rossa, taglia XL', ok: false, msg: 'Rileggi la seconda frase del racconto!' }
                ]
            },
            {
                prompt: 'Quanto costa la felpa grazie allo sconto?',
                emoji: '💶',
                options: [
                    { label: '18 EURO', ok: true, msg: 'Perfetto! Costa 18 euro con lo sconto!' },
                    { label: '80 EURO', ok: false, msg: 'Attenzione al numero: 18, non 80!' }
                ]
            },
            {
                prompt: 'Come paga la mamma alla cassa?',
                emoji: '💳',
                options: [
                    { label: 'Con il bancomat', ok: true, msg: 'Esatto! Paga con il bancomat alla cassa!' },
                    { label: 'Non paga niente', ok: false, msg: 'Rileggi l\'ultima frase!' }
                ]
            }
        ]
    });

    /* ======================================================================
       BLOCCO 3 — QUADERNO 1 (A1) · UNITÀ 9–12 + VERIFICA A1 (ID 1033–1046)
       ====================================================================== */

    // --- UNITÀ 9: I GIORNI E IL TEMPO (innesto dopo scheda 81) ---

    registerSheet({
        id: 1033,
        unit: 9,
        unitName: 'I Giorni e il Tempo',
        title: 'L\'OROLOGIO E CHIEDERE L\'ORA',
        headerTitle: 'L\'Orologio e Chiedere l\'Ora',
        label: 'L\'Orologio e Chiedere l\'Ora',
        subheadline: 'Ascolta come si chiede e si dice l\'ora in italiano (formato 12 e 24 ore) e rispondi:',
        infoBoxes: [
            {
                title: '🕒 Come si chiede e si dice l\'ora',
                lines: [
                    { text: 'Scusi, che ora è? / Che ore sono?', speak: 'Scusi, che ora è? Che ore sono?' },
                    { text: 'È l\'una (1:00) · È mezzogiorno (12:00) · È mezzanotte (00:00)', speak: 'È l\'una. È mezzogiorno. È mezzanotte.' },
                    { text: 'Sono le otto (8:00) · Sono le otto e un quarto (8:15) · Sono le otto e mezza (8:30)', speak: 'Sono le otto. Sono le otto e un quarto. Sono le otto e mezza.' },
                    { text: 'Sono le nove meno un quarto (8:45) · Le 22:00 = le dieci di sera.', speak: 'Sono le nove meno un quarto. Le ventidue sono le dieci di sera.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Le 22:00 corrispondono alle dieci di sera o di mattina?',
                emoji: '🌙',
                options: [
                    { label: 'ALLE DIECI DI SERA', ok: true, msg: 'Esatto! Nel formato 24 ore le 22:00 sono le dieci di sera!' },
                    { label: 'ALLE DIECI DI MATTINA', ok: false, msg: 'Le dieci di mattina sono le 10:00!' }
                ]
            },
            {
                prompt: 'Che ora indicano "le 15 meno dieci"?',
                emoji: '🕒',
                options: [
                    { label: 'LE 14:50', ok: true, msg: 'Bravissimo! Dieci minuti prima delle 15:00 sono le 14:50!' },
                    { label: 'LE 15:10', ok: false, msg: 'Le 15:10 sono le 15 e dieci, non meno dieci!' }
                ]
            },
            {
                prompt: 'Come si legge l\'orario 8:30?',
                emoji: '⏰',
                options: [
                    { label: 'Sono le otto e mezza', ok: true, msg: 'Perfetto! 30 minuti = e mezza!' },
                    { label: 'Sono le otto e un quarto', ok: false, msg: 'Un quarto corrisponde a 15 minuti.' },
                    { label: 'È mezzogiorno', ok: false, msg: 'Mezzogiorno sono le 12:00.' }
                ]
            },
            {
                prompt: 'Quale verbo si usa con L\'UNA (1:00)?',
                emoji: '🕐',
                options: [
                    { label: 'È L\'UNA (singolare)', ok: true, msg: 'Esatto! Con l\'una, mezzogiorno e mezzanotte si usa È!' },
                    { label: 'SONO L\'UNA (plurale)', ok: false, msg: 'L\'una è singolare: vuole È!' }
                ]
            },
            {
                prompt: 'Come si chiama l\'orario 00:00 della notte?',
                emoji: '🌌',
                options: [
                    { label: 'MEZZANOTTE', ok: true, msg: 'Ottimo! Le 00:00 sono MEZZANOTTE!' },
                    { label: 'MEZZOGIORNO', ok: false, msg: 'Mezzogiorno sono le 12:00 del giorno.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1034,
        unit: 9,
        unitName: 'I Giorni e il Tempo',
        title: 'LA SETTIMANA, I MESI E LE STAGIONI',
        headerTitle: 'La Settimana, i Mesi e le Stagioni',
        label: 'La Settimana, i Mesi e le Stagioni',
        subheadline: 'Ascolta i 12 mesi divisi per stagione e rispondi alle domande sul calendario:',
        audioChips: [
            { label: 'PRIMAVERA', sub: 'Marzo · Aprile · Maggio', icon: '🌸', speak: 'Primavera: marzo, aprile, maggio' },
            { label: 'ESTATE', sub: 'Giugno · Luglio · Agosto', icon: '☀️', speak: 'Estate: giugno, luglio, agosto' },
            { label: 'AUTUNNO', sub: 'Settembre · Ottobre · Novembre', icon: '🍂', speak: 'Autunno: settembre, ottobre, novembre' },
            { label: 'INVERNO', sub: 'Dicembre · Gennaio · Febbraio', icon: '❄️', speak: 'Inverno: dicembre, gennaio, febbraio' },
            { label: 'GIORNO FERIALE', sub: 'Lavorativo (Lun-Sab)', icon: '🏫', speak: 'Giorno feriale' },
            { label: 'GIORNO FESTIVO', sub: 'Domenica e feste', icon: '🎉', speak: 'Giorno festivo' },
            { label: 'L\'ALTRO IERI', sub: 'Due giorni fa', icon: '⏪', speak: 'L\'altro ieri' },
            { label: 'DOPODOMANI', sub: 'Fra due giorni', icon: '⏩', speak: 'Dopodomani' }
        ],
        questions: [
            {
                prompt: 'Qual è il giorno subito DOPO martedì?',
                emoji: '📅',
                options: [
                    { label: 'LUNEDÌ', ok: false, msg: 'Lunedì viene PRIMA di martedì.' },
                    { label: 'MERCOLEDÌ', ok: true, msg: 'Esatto! Lunedì, martedì, MERCOLEDÌ!' },
                    { label: 'VENERDÌ', ok: false, msg: 'Venerdì viene dopo giovedì.' }
                ]
            },
            {
                prompt: 'La domenica è un giorno festivo o un giorno feriale?',
                emoji: '🎉',
                options: [
                    { label: 'GIORNO FESTIVO', ok: true, msg: 'Bravissimo! La domenica è giorno festivo di riposo!' },
                    { label: 'GIORNO FERIALE', ok: false, msg: 'I giorni feriali sono i giorni lavorativi.' }
                ]
            },
            {
                prompt: 'Qual è l\'ottavo mese dell\'anno (mese numero 8)?',
                emoji: '☀️',
                options: [
                    { label: 'AGOSTO', ok: true, msg: 'Perfetto! Agosto è il mese numero 8!' },
                    { label: 'OTTOBRE', ok: false, msg: 'Ottobre è il mese numero 10!' },
                    { label: 'GIUGNO', ok: false, msg: 'Giugno è il mese numero 6.' }
                ]
            },
            {
                prompt: 'Quante ore ha un giorno intero (giorno + notte)?',
                emoji: '🌍',
                options: [
                    { label: '24 ORE', ok: true, msg: 'Esatto! Un giorno completo ha 24 ore!' },
                    { label: '12 ORE', ok: false, msg: '12 ore sono solo metà giornata.' }
                ]
            },
            {
                prompt: 'In quale stagione le giornate di luce sono più lunghe?',
                emoji: '🏖️',
                options: [
                    { label: 'IN ESTATE', ok: true, msg: 'Ottimo! In estate il sole tramonta molto tardi!' },
                    { label: 'IN INVERNO', ok: false, msg: 'In inverno fa buio molto presto.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1035,
        unit: 9,
        unitName: 'I Giorni e il Tempo',
        title: 'LA GIORNATA TIPO E LA FREQUENZA',
        headerTitle: 'La Giornata Tipo e la Frequenza',
        label: 'La Giornata Tipo e la Frequenza',
        subheadline: 'Impara a raccontare la tua giornata e a usare gli avverbi di frequenza (sempre, spesso, mai):',
        infoBoxes: [
            {
                title: '🌅 Parti della Giornata',
                lines: [
                    { text: 'MATTINA: Mi sveglio alle 7:00, faccio colazione e vado a scuola.', speak: 'Mattina: mi sveglio alle sette, faccio colazione e vado a scuola.' },
                    { text: 'POMERIGGIO: Pranzo, studio, faccio i compiti e gioco con gli amici.', speak: 'Pomeriggio: pranzo, studio, faccio i compiti e gioco con gli amici.' },
                    { text: 'SERA e NOTTE: Ceno con la famiglia, leggo un libro e vado a dormire.', speak: 'Sera e notte: ceno con la famiglia, leggo un libro e vado a dormire.' }
                ]
            },
            {
                title: '📊 Avverbi di Frequenza',
                color: '#0d9488',
                lines: [
                    { text: '100% SEMPRE · 75% SPESSO · 40% QUALCHE VOLTA · 15% RARAMENTE · 0% MAI', speak: 'Sempre, spesso, qualche volta, raramente, mai.' },
                    { text: 'Es.: Vado sempre a scuola a piedi. · Non arrivo mai in ritardo.', speak: 'Vado sempre a scuola a piedi. Non arrivo mai in ritardo.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Quale avverbio significa "tutte le volte" (100%)?',
                emoji: '💯',
                options: [
                    { label: 'SEMPRE', ok: true, msg: 'Esatto! SEMPRE indica il 100% delle volte!' },
                    { label: 'MAI', ok: false, msg: 'MAI significa 0% (nessuna volta).' },
                    { label: 'RARAMENTE', ok: false, msg: 'RARAMENTE significa poche volte.' }
                ]
            },
            {
                prompt: 'Quale avverbio è il contrario di SEMPRE?',
                emoji: '0️⃣',
                options: [
                    { label: 'SPESSO', ok: false, msg: 'SPESSO significa molte volte.' },
                    { label: 'MAI', ok: true, msg: 'Bravissimo! SEMPRE è il contrario di MAI!' }
                ]
            },
            {
                prompt: 'In quale parte della giornata si fa colazione?',
                emoji: '🌅',
                options: [
                    { label: 'LA MATTINA', ok: true, msg: 'Perfetto! La colazione si fa la mattina!' },
                    { label: 'LA NOTTE', ok: false, msg: 'Di notte si dorme!' }
                ]
            },
            {
                prompt: 'Completa correttamente la frase negativa con MAI: "Io ___ bevo ___ il caffè."',
                emoji: '☕',
                options: [
                    { label: 'NON ... MAI', ok: true, msg: 'Esatto! In italiano con MAI dopo il verbo serve sempre NON: "Io non bevo mai il caffè"!' },
                    { label: 'SÌ ... MAI', ok: false, msg: 'MAI vuole la negazione NON prima del verbo.' }
                ]
            },
            {
                prompt: 'Quando giochi a calcio 1 o 2 volte al mese, usi:',
                emoji: '⚽',
                options: [
                    { label: 'QUALCHE VOLTA', ok: true, msg: 'Ottimo! "Qualche volta" significa ogni tanto!' },
                    { label: 'OGNI ORA', ok: false, msg: '1-2 volte al mese è molto meno di ogni ora!' }
                ]
            }
        ],
        interculturalBox: {
            prompt: 'Come si svolgeva la tua giornata prima di venire in Italia? Quale abitudine ti piace portare anche qui?',
            starters: [
                { text: 'Nel mio Paese la mia giornata iniziava alle...', speak: 'Nel mio Paese la mia giornata iniziava presto la mattina.' },
                { text: 'Nel pomeriggio io giocavo / studiavo...', speak: 'Nel pomeriggio giocavo con i miei amici e studiavo.' }
            ]
        }
    });

    registerSheet({
        id: 1036,
        unit: 9,
        unitName: 'I Giorni e il Tempo',
        title: 'MICRO-LETTURA A1: LA SETTIMANA DI OMAR',
        headerTitle: 'Micro-Lettura A1: La Settimana di Omar',
        label: 'Micro-Lettura A1: La Settimana di Omar',
        subheadline: 'Ascolta come è organizzata la settimana di Omar e rispondi alle domande:',
        infoBoxes: [
            {
                title: '📖 Lettura: La Settimana di Omar',
                color: '#0369a1',
                lines: [
                    { text: 'Omar ha dodici anni e frequenta la seconda media. Dal lunedì al venerdì si sveglia sempre alle 7:15.', speak: 'Omar ha dodici anni e frequenta la seconda media. Dal lunedì al venerdì si sveglia sempre alle sette e un quarto.' },
                    { text: 'Le lezioni iniziano alle 8:00 e finiscono alle 14:00. Al pomeriggio fa prima i compiti e poi si rilassa.', speak: 'Le lezioni iniziano alle otto e finiscono alle quattordici. Al pomeriggio fa prima i compiti e poi si rilassa.' },
                    { text: 'Il martedì e il giovedì pomeriggio va all\'allenamento di calcio con la sua squadra.', speak: 'Il martedì e il giovedì pomeriggio va all\'allenamento di calcio con la sua squadra.' },
                    { text: 'Il sabato legge in biblioteca e la domenica pranza spesso con i nonni.', speak: 'Il sabato legge in biblioteca e la domenica pranza spesso con i nonni.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'A che ora si sveglia Omar nei giorni di scuola?',
                emoji: '⏰',
                options: [
                    { label: 'Alle 7:15 (sette e un quarto)', ok: true, msg: 'Esatto! Si sveglia alle 7:15 dal lunedì al venerdì!' },
                    { label: 'Alle 9:30', ok: false, msg: 'Rileggi la prima frase!' }
                ]
            },
            {
                prompt: 'In quali giorni Omar ha l\'allenamento di calcio?',
                emoji: '⚽',
                options: [
                    { label: 'Martedì e giovedì', ok: true, msg: 'Bravissimo! Martedì e giovedì pomeriggio!' },
                    { label: 'Lunedì e venerdì', ok: false, msg: 'Rileggi la terza frase del testo.' }
                ]
            },
            {
                prompt: 'Dove va Omar il sabato?',
                emoji: '📚',
                options: [
                    { label: 'In biblioteca a leggere', ok: true, msg: 'Perfetto! Il sabato va in biblioteca!' },
                    { label: 'Al supermercato', ok: false, msg: 'Rileggi l\'ultima frase!' }
                ]
            },
            {
                prompt: 'Cosa fa Omar per prima cosa nel pomeriggio dopo la scuola?',
                emoji: '📝',
                options: [
                    { label: 'Fa i compiti', ok: true, msg: 'Esatto! Prima fa i compiti e poi si rilassa!' },
                    { label: 'Va subito a dormire', ok: false, msg: 'Rileggi la seconda frase!' }
                ]
            }
        ]
    });

    // --- UNITÀ 10: GLI ANIMALI (innesto dopo scheda 88) ---

    registerSheet({
        id: 1037,
        unit: 10,
        unitName: 'Gli Animali',
        title: 'GRAMMATICA: GLI AGGETTIVI QUALIFICATIVI',
        headerTitle: 'Grammatica: Gli Aggettivi Qualificativi',
        label: 'Grammatica: Gli Aggettivi Qualificativi',
        subheadline: 'Ricorda: l\'aggettivo si accorda sempre per genere (M/F) e numero (sing./plur.) con il nome!',
        infoBoxes: [
            {
                title: '🎨 Aggettivi a 4 forme (-O / -A / -I / -E)',
                lines: [
                    { text: 'gatto nerO · gatta nerA · gatti nerI · gatte nerE', speak: 'Gatto nero, gatta nera, gatti neri, gatte nere.' },
                    { text: 'maestro bravO · maestra bravA · maestri bravI · maestre bravE', speak: 'Maestro bravo, maestra brava, maestri bravi, maestre brave.' }
                ]
            },
            {
                title: '✨ Aggettivi a 2 forme (-E sing. / -I plur.)',
                color: '#0d9488',
                lines: [
                    { text: 'cane fedelE · volpe fedelE · cani fedelI · volpi fedelI', speak: 'Cane fedele, volpe fedele, cani fedeli, volpi fedeli.' },
                    { text: 'scuola grandE · libro grandE · scuole grandI · libri grandI', speak: 'Scuola grande, libro grande, scuole grandi, libri grandi.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Completa con l\'accordo corretto: "Una gatta ___" (femminile singolare)',
                emoji: '🐈',
                options: [
                    { label: 'BIANCA', ok: true, msg: 'Esatto! Gatta è femminile singolare → BIANCA!' },
                    { label: 'BIANCO', ok: false, msg: 'BIANCO è maschile singolare.' },
                    { label: 'BIANCHE', ok: false, msg: 'BIANCHE è plurale.' }
                ]
            },
            {
                prompt: 'Completa: "Due scuole molto ___" (femminile plurale)',
                emoji: '🏫',
                options: [
                    { label: 'GRANDE', ok: false, msg: 'GRANDE è singolare.' },
                    { label: 'GRANDI', ok: true, msg: 'Bravissimo! Al plurale gli aggettivi in -E finiscono in -I: GRANDI!' },
                    { label: 'GRANDA', ok: false, msg: 'La forma GRANDA non esiste in italiano standard.' }
                ]
            },
            {
                prompt: 'Completa: "I cani sono animali molto ___." (maschile plurale)',
                emoji: '🐶',
                options: [
                    { label: 'FEDELI', ok: true, msg: 'Perfetto! Cani (plurale) → FEDELI!' },
                    { label: 'FEDELE', ok: false, msg: 'FEDELE è singolare.' }
                ]
            },
            {
                prompt: 'Completa: "Le farfalle sono ___." (femminile plurale)',
                emoji: '🦋',
                options: [
                    { label: 'COLORATE', ok: true, msg: 'Esatto! Farfalle (femminile plurale) → COLORATE!' },
                    { label: 'COLORATI', ok: false, msg: 'COLORATI è maschile plurale.' }
                ]
            },
            {
                prompt: 'Completa: "Il leone è un animale ___." (maschile singolare)',
                emoji: '🦁',
                options: [
                    { label: 'FORTE', ok: true, msg: 'Ottimo! FORTE vale sia per il maschile sia per il femminile singolare!' },
                    { label: 'FORTI', ok: false, msg: 'FORTI è plurale.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1038,
        unit: 10,
        unitName: 'Gli Animali',
        title: 'I CONTRARI E L\'OPPOSTO',
        headerTitle: 'I Contrari e l\'Opposto',
        label: 'I Contrari e l\'Opposto',
        subheadline: 'Ascolta le coppie di parole opposte e trova subito il contrario giusto in ogni frase:',
        audioChips: [
            { label: 'BUONO ≠ CATTIVO', speak: 'Buono, cattivo' },
            { label: 'VELOCE ≠ LENTO', speak: 'Veloce, lento' },
            { label: 'GIOVANE ≠ VECCHIO', speak: 'Giovane, vecchio' },
            { label: 'APERTO ≠ CHIUSO', speak: 'Aperto, chiuso' },
            { label: 'ACCESO ≠ SPENTO', speak: 'Acceso, spento' },
            { label: 'PIENO ≠ VUOTO', speak: 'Pieno, vuoto' },
            { label: 'NUOVO ≠ VECCHIO', speak: 'Nuovo, vecchio' },
            { label: 'CHIARO ≠ SCURO', speak: 'Chiaro, scuro' }
        ],
        questions: [
            {
                prompt: 'La tartaruga è lenta. La lepre invece è...',
                emoji: '🐇',
                options: [
                    { label: 'VELOCE', ok: true, msg: 'Esatto! Il contrario di LENTA è VELOCE!' },
                    { label: 'VUOTA', ok: false, msg: 'VUOTA è il contrario di PIENA.' },
                    { label: 'SPENTA', ok: false, msg: 'SPENTA è il contrario di ACCESA.' }
                ]
            },
            {
                prompt: 'Qual è l\'opposto di: "Il negozio è CHIUSO"?',
                emoji: '🏪',
                options: [
                    { label: 'Il negozio è APERTO.', ok: true, msg: 'Bravissimo! CHIUSO è il contrario di APERTO!' },
                    { label: 'Il negozio è BASSO.', ok: false, msg: 'BASSO è il contrario di ALTO.' }
                ]
            },
            {
                prompt: 'Qual è l\'opposto di: "La luce è ACCESA"?',
                emoji: '💡',
                options: [
                    { label: 'La luce è SPENTA.', ok: true, msg: 'Perfetto! ACCESA è il contrario di SPENTA!' },
                    { label: 'La luce è LENTA.', ok: false, msg: 'LENTA descrive la velocità.' }
                ]
            },
            {
                prompt: 'Qual è l\'opposto di: "Il piatto è PIENO"?',
                emoji: '🍽️',
                options: [
                    { label: 'Il piatto è VUOTO.', ok: true, msg: 'Esatto! PIENO è il contrario di VUOTO!' },
                    { label: 'Il piatto è GIOVANE.', ok: false, msg: 'GIOVANE indica l\'età.' }
                ]
            },
            {
                prompt: 'Qual è l\'opposto di: "Il cielo è SCURO"?',
                emoji: '🌤️',
                options: [
                    { label: 'Il cielo è CHIARO.', ok: true, msg: 'Ottimo! SCURO è il contrario di CHIARO!' },
                    { label: 'Il cielo è CATTIVO.', ok: false, msg: 'CATTIVO è il contrario di BUONO.' }
                ]
            }
        ]
    });

    // --- UNITÀ 11: LE EMOZIONI (innesto dopo scheda 95) ---

    registerSheet({
        id: 1039,
        unit: 11,
        unitName: 'Le Emozioni',
        title: 'AMICI, CRESCERE ED ESPRIMERE OPINIONI',
        headerTitle: 'Amici, Crescere ed Esprimere Opinioni',
        label: 'Amici, Crescere ed Esprimere Opinioni',
        subheadline: 'Ascolta le fasi della vita e le espressioni semplici per dire la tua opinione con rispetto:',
        infoBoxes: [
            {
                title: '🌱 Crescere: le età della vita',
                lines: [
                    { text: 'NEONATO → BAMBINO → RAGAZZO → ADULTO → ANZIANO', speak: 'Neonato, bambino, ragazzo, adulto, anziano.' },
                    { text: 'Il mio migliore amico mi ascolta e mi aiuta quando ho difficoltà.', speak: 'Il mio migliore amico mi ascolta e mi aiuta quando ho difficoltà.' }
                ]
            },
            {
                title: '💬 Esprimere un\'Opinione',
                color: '#7c3aed',
                lines: [
                    { text: 'Secondo me questo gioco è divertente. · Penso che sia una buona idea!', speak: 'Secondo me questo gioco è divertente. Penso che sia una buona idea!' },
                    { text: 'Sono d\'accordo con te! · Non sono d\'accordo, perché preferisco leggere.', speak: 'Sono d\'accordo con te! Non sono d\'accordo, perché preferisco leggere.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Quale espressione usi per introdurre la tua opinione personale?',
                emoji: '💭',
                options: [
                    { label: 'SECONDO ME...', ok: true, msg: 'Esatto! "Secondo me..." è perfetto per dire ciò che pensi!' },
                    { label: 'BUON APPETITO!', ok: false, msg: 'Buon appetito si dice prima di mangiare.' }
                ]
            },
            {
                prompt: 'Un compagno propone una bella idea e tu la pensi come lui. Cosa dici?',
                emoji: '👍',
                options: [
                    { label: 'SONO D\'ACCORDO CON TE!', ok: true, msg: 'Bravissimo! "Sono d\'accordo" significa avere la stessa opinione!' },
                    { label: 'NON HO CAPITO L\'ORA.', ok: false, msg: 'Questa frase riguarda l\'orario.' }
                ]
            },
            {
                prompt: 'Come si chiama una persona di 75 anni?',
                emoji: '👴',
                options: [
                    { label: 'UN ANZIANO', ok: true, msg: 'Perfetto! Una persona di 75 anni è anziana!' },
                    { label: 'UN NEONATO', ok: false, msg: 'Il neonato è un bambino appena nato!' }
                ]
            },
            {
                prompt: 'Quando NON sei d\'accordo con un amico, qual è il modo più educato?',
                emoji: '🤝',
                options: [
                    { label: 'Non sono d\'accordo, secondo me è meglio fare così.', ok: true, msg: 'Ottimo! Si può esprimere un\'idea diversa con gentilezza!' },
                    { label: 'Sbagli tutto, stai zitto!', ok: false, msg: 'In una discussione serve sempre rispetto!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1040,
        unit: 11,
        unitName: 'Le Emozioni',
        title: 'PAURE, CORAGGIO E STATI D\'ANIMO',
        headerTitle: 'Paure, Coraggio e Stati d\'Animo',
        label: 'Paure, Coraggio e Stati d\'Animo',
        subheadline: 'Ascolta gli aggettivi degli stati d\'animo e scegli l\'emozione giusta per ogni situazione:',
        audioChips: [
            { label: 'FELICE / CONTENTO', icon: '😄', speak: 'Felice, contento' },
            { label: 'TRISTE', icon: '😢', speak: 'Triste' },
            { label: 'TRANQUILLO', icon: '😌', speak: 'Tranquillo' },
            { label: 'PREOCCUPATO', icon: '😟', speak: 'Preoccupato' },
            { label: 'STUPITO', icon: '😲', speak: 'Stupito' },
            { label: 'SPAVENTATO', icon: '😨', speak: 'Spaventato' },
            { label: 'STANCO', icon: '🥱', speak: 'Stanco' },
            { label: 'CORAGGIOSO', icon: '🦁', speak: 'Coraggioso' }
        ],
        questions: [
            {
                prompt: 'Hai corso per un\'ora in palestra e vuoi riposare. Come ti senti?',
                emoji: '🥱',
                options: [
                    { label: 'STANCO / STANCA', ok: true, msg: 'Esatto! Dopo tanto sport ci sentiamo stanchi!' },
                    { label: 'STUPITO / STUPITA', ok: false, msg: 'Stupito significa sorpreso.' }
                ]
            },
            {
                prompt: 'Domani c\'è una verifica difficile e pensi molto a come andrà. Sei...',
                emoji: '😟',
                options: [
                    { label: 'PREOCCUPATO / PREOCCUPATA', ok: true, msg: 'Bravissimo! Quando un pensiero ci agita siamo preoccupati!' },
                    { label: 'ANNOIATO / ANNOIATA', ok: false, msg: 'Annoiato è quando non c\'è niente da fare.' }
                ]
            },
            {
                prompt: 'Un amico ti fa una festa a sorpresa che non ti aspettavi! Sei...',
                emoji: '😲',
                options: [
                    { label: 'STUPITO E FELICE', ok: true, msg: 'Perfetto! Le belle sorprese ci rendono stupiti e felici!' },
                    { label: 'ARRABBIATO E TRISTE', ok: false, msg: 'Una bella festa a sorpresa porta gioia!' }
                ]
            },
            {
                prompt: 'Senti un rumore forte nel buio all\'improvviso. Come ti senti?',
                emoji: '😨',
                options: [
                    { label: 'SPAVENTATO / SPAVENTATA', ok: true, msg: 'Esatto! Un rumore improvviso nel buio spaventa!' },
                    { label: 'TRANQUILLO / TRANQUILLA', ok: false, msg: 'Tranquillo è l\'opposto di spaventato.' }
                ]
            },
            {
                prompt: 'Hai superato una prova difficile senza mollare! Sei stato...',
                emoji: '🦁',
                options: [
                    { label: 'CORAGGIOSO', ok: true, msg: 'Ottimo! Chi affronta le difficoltà è coraggioso!' },
                    { label: 'PIGRO', ok: false, msg: 'Pigro è chi non vuole impegnarsi.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1041,
        unit: 11,
        unitName: 'Le Emozioni',
        title: 'MICRO-LETTURA A1: IL TEMPORALE DI NOTTE',
        headerTitle: 'Micro-Lettura A1: Il Temporale di Notte',
        label: 'Micro-Lettura A1: Il Temporale di Notte',
        subheadline: 'Ascolta la pagina di diario sulle emozioni e rispondi alle 4 domande:',
        infoBoxes: [
            {
                title: '📖 Lettura: Una Notte di Temporale',
                color: '#0369a1',
                lines: [
                    { text: 'Ieri sera fuori c\'era un forte temporale: il vento soffiava forte e la pioggia batteva sui vetri.', speak: 'Ieri sera fuori c\'era un forte temporale: il vento soffiava forte e la pioggia batteva sui vetri.' },
                    { text: 'Matteo era nel suo letto, sveglio e un po\' spaventato a causa dei tuoni rumorosi.', speak: 'Matteo era nel suo letto, sveglio e un po\' spaventato a causa dei tuoni rumorosi.' },
                    { text: 'All\'improvviso il suo gatto Leo è saltato sul cuscino e ha iniziato a fare le fusa piano.', speak: 'All\'improvviso il suo gatto Leo è saltato sul cuscino e ha iniziato a fare le fusa piano.' },
                    { text: 'Matteo ha sorriso, si è sentito subito tranquillo e si è addormentato sereno.', speak: 'Matteo ha sorriso, si è sentito subito tranquillo e si è addormentato sereno.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Che tempo faceva fuori ieri sera?',
                emoji: '⛈️',
                options: [
                    { label: 'C\'era un forte temporale con vento e pioggia', ok: true, msg: 'Esatto! Vento forte, pioggia sui vetri e tuoni!' },
                    { label: 'C\'era il sole caldo d\'estate', ok: false, msg: 'Rileggi la prima frase!' }
                ]
            },
            {
                prompt: 'Perché Matteo era un po\' spaventato?',
                emoji: '😨',
                options: [
                    { label: 'A causa dei tuoni rumorosi', ok: true, msg: 'Bravissimo! I tuoni rumorosi lo tenevano sveglio!' },
                    { label: 'Perché aveva perso lo zaino', ok: false, msg: 'Rileggi la seconda frase del brano!' }
                ]
            },
            {
                prompt: 'Chi è arrivato sul letto per fargli compagnia?',
                emoji: '🐱',
                options: [
                    { label: 'Il suo gatto Leo', ok: true, msg: 'Perfetto! Il gatto Leo è saltato sul cuscino!' },
                    { label: 'Un grande cane marrone', ok: false, msg: 'Nel testo c\'è il gatto Leo!' }
                ]
            },
            {
                prompt: 'Come si è sentito Matteo alla fine del racconto?',
                emoji: '😌',
                options: [
                    { label: 'Tranquillo e sereno', ok: true, msg: 'Esatto! Ha sorriso e si è addormentato sereno!' },
                    { label: 'Arrabbiato', ok: false, msg: 'Rileggi l\'ultima frase!' }
                ]
            }
        ]
    });

    // --- UNITÀ 12: PRIME FRASI E CREATIVITÀ (innesto dopo 102 e dopo 105) ---

    registerSheet({
        id: 1042,
        unit: 12,
        unitName: 'Prime Frasi e Creatività',
        title: 'PRESENTE DEI VERBI REGOLARI (-ARE, -ERE, -IRE)',
        headerTitle: 'Presente dei Verbi Regolari (-are, -ere, -ire)',
        label: 'Presente dei Verbi Regolari (-are, -ere, -ire)',
        subheadline: 'Impara le 3 coniugazioni al presente e il gruppo speciale in -ISCO (capire, finire):',
        infoBoxes: [
            {
                title: '📘 -ARE (PARLARE) · -ERE (LEGGERE)',
                lines: [
                    { text: 'PARLARE: parlo, parli, parla, parliamo, parlate, parlano', speak: 'Parlo, parli, parla, parliamo, parlate, parlano.' },
                    { text: 'LEGGERE: leggo, leggi, legge, leggiamo, leggete, leggono', speak: 'Leggo, leggi, legge, leggiamo, leggete, leggono.' }
                ]
            },
            {
                title: '📗 -IRE (DORMIRE) e gruppo -ISCO (CAPIRE)',
                color: '#0d9488',
                lines: [
                    { text: 'DORMIRE: dormo, dormi, dorme, dormiamo, dormite, dormono', speak: 'Dormo, dormi, dorme, dormiamo, dormite, dormono.' },
                    { text: 'CAPIRE (-isco): capisco, capisci, capisce, capiamo, capite, capiscono', speak: 'Capisco, capisci, capisce, capiamo, capite, capiscono.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Completa con PARLARE: "Io ___ italiano con i miei compagni."',
                emoji: '🗣️',
                options: [
                    { label: 'PARLO', ok: true, msg: 'Esatto! Con IO i verbi al presente finiscono sempre in -O: PARLO!' },
                    { label: 'PARLI', ok: false, msg: 'PARLI si usa con TU.' },
                    { label: 'PARLANO', ok: false, msg: 'PARLANO si usa con LORO.' }
                ]
            },
            {
                prompt: 'Completa con LEGGERE: "Noi ___ una storia in classe."',
                emoji: '📖',
                options: [
                    { label: 'LEGGIAMO', ok: true, msg: 'Bravissimo! Con NOI tutti i verbi finiscono in -IAMO!' },
                    { label: 'LEGGETE', ok: false, msg: 'LEGGETE si usa con VOI.' }
                ]
            },
            {
                prompt: 'Completa con DORMIRE: "I bambini ___ otto ore a notte."',
                emoji: '😴',
                options: [
                    { label: 'DORMONO', ok: true, msg: 'Perfetto! Con LORO si dice DORMONO!' },
                    { label: 'DORME', ok: false, msg: 'DORME è singolare (lui/lei).' }
                ]
            },
            {
                prompt: 'Completa con CAPIRE (-isco): "Adesso io ___ bene la lezione!"',
                emoji: '💡',
                options: [
                    { label: 'CAPISCO', ok: true, msg: 'Esatto! CAPIRE è un verbo in -isco: IO CAPISCO!' },
                    { label: 'CAPO', ok: false, msg: 'Capire usa il suffisso -ISCO: capisco!' }
                ]
            },
            {
                prompt: 'Completa con FINIRE (-isco): "La scuola ___ alle due."',
                emoji: '🔔',
                options: [
                    { label: 'FINISCE', ok: true, msg: 'Ottimo! Lui/Lei/La scuola FINISCE!' },
                    { label: 'FINISCO', ok: false, msg: 'FINISCO si usa con IO.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1043,
        unit: 12,
        unitName: 'Prime Frasi e Creatività',
        title: 'PERSONE DEL VERBO, SOGGETTO E PREDICATO',
        headerTitle: 'Persone del Verbo, Soggetto e Predicato',
        label: 'Persone del Verbo, Soggetto e Predicato',
        subheadline: 'Impara a riconoscere chi fa l\'azione (SOGGETTO) e qual è l\'azione (PREDICATO):',
        infoBoxes: [
            {
                title: '🧩 Come è fatta una frase minima',
                lines: [
                    { text: 'SOGGETTO = chi fa l\'azione (persona, animale o cosa).', speak: 'Il soggetto è chi fa l\'azione.' },
                    { text: 'PREDICATO = il verbo che spiega cosa fa o com\'è il soggetto.', speak: 'Il predicato è il verbo che spiega l\'azione.' },
                    { text: 'Es.: "La maestra (SOGGETTO) spiega (PREDICATO) la lezione."', speak: 'La maestra spiega la lezione.' }
                ]
            },
            {
                title: '👥 Le 6 Persone del Verbo',
                color: '#7c3aed',
                lines: [
                    { text: 'Singolare: 1ª IO · 2ª TU · 3ª LUI / LEI', speak: 'Singolare: io, tu, lui, lei.' },
                    { text: 'Plurale: 1ª NOI · 2ª VOI · 3ª LORO', speak: 'Plurale: noi, voi, loro.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Nella frase "Sara legge un libro", chi è il SOGGETTO?',
                emoji: '👧',
                options: [
                    { label: 'SARA', ok: true, msg: 'Esatto! SARA è la persona che compie l\'azione di leggere!' },
                    { label: 'LEGGE', ok: false, msg: 'LEGGE è il predicato (il verbo).' },
                    { label: 'UN LIBRO', ok: false, msg: 'Un libro è l\'oggetto che viene letto.' }
                ]
            },
            {
                prompt: 'Nella frase "Il cane corre nel parco", qual è il PREDICATO (verbo)?',
                emoji: '🐶',
                options: [
                    { label: 'CORRE', ok: true, msg: 'Bravissimo! CORRE è il verbo (predicato)!' },
                    { label: 'IL CANE', ok: false, msg: 'IL CANE è il soggetto.' }
                ]
            },
            {
                prompt: 'Quale pronome personale corrisponde a "Io e mio fratello"?',
                emoji: '🧑‍🤝‍🧑',
                options: [
                    { label: 'NOI (1ª persona plurale)', ok: true, msg: 'Perfetto! Io + un\'altra persona = NOI!' },
                    { label: 'VOI (2ª persona plurale)', ok: false, msg: 'VOI esclude IO.' },
                    { label: 'LORO (3ª persona plurale)', ok: false, msg: 'LORO esclude IO.' }
                ]
            },
            {
                prompt: 'Quale pronome sostituisce "Marco e Giulia"?',
                emoji: '👧👦',
                options: [
                    { label: 'LORO', ok: true, msg: 'Esatto! Due altre persone = LORO!' },
                    { label: 'LUI', ok: false, msg: 'LUI è singolare (una sola persona).' }
                ]
            },
            {
                prompt: 'Nella frase "Gli studenti scrivono sul quaderno", qual è il SOGGETTO?',
                emoji: '✍️',
                options: [
                    { label: 'GLI STUDENTI', ok: true, msg: 'Ottimo! GLI STUDENTI compiono l\'azione di scrivere!' },
                    { label: 'SCRIVONO', ok: false, msg: 'SCRIVONO è il predicato (verbo).' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1044,
        unit: 12,
        unitName: 'Prime Frasi e Creatività',
        title: 'MINI-DIZIONARIO A1: IL GENERE DEI NOMI UTILI',
        headerTitle: 'Mini-Dizionario A1: Il Genere dei Nomi Utili',
        label: 'Mini-Dizionario A1: Il Genere dei Nomi Utili',
        subheadline: 'Ascolta e memorizza il genere (maschile o femminile) delle parole italiane più utili e insidiose:',
        audioChips: [
            { label: 'L\'ACQUA', sub: 'Femminile', icon: '💧', speak: 'L\'acqua, femminile' },
            { label: 'L\'AEREO', sub: 'Maschile', icon: '✈️', speak: 'L\'aereo, maschile' },
            { label: 'IL FIORE', sub: 'Maschile', icon: '🌸', speak: 'Il fiore, maschile' },
            { label: 'LA FRUTTA', sub: 'Femminile', icon: '🍎', speak: 'La frutta, femminile' },
            { label: 'IL LATTE', sub: 'Maschile', icon: '🥛', speak: 'Il latte, maschile' },
            { label: 'LA NAVE', sub: 'Femminile', icon: '🚢', speak: 'La nave, femminile' },
            { label: 'IL SOLE', sub: 'Maschile', icon: '☀️', speak: 'Il sole, maschile' },
            { label: 'LA NOTTE', sub: 'Femminile', icon: '🌙', speak: 'La notte, femminile' },
            { label: 'IL PROBLEMA', sub: 'Maschile!', icon: '🧩', speak: 'Il problema, maschile' },
            { label: 'LA STAZIONE', sub: 'Femminile', icon: '🚉', speak: 'La stazione, femminile' }
        ],
        questions: [
            {
                prompt: 'Qual è l\'articolo giusto per ___ PROBLEMA?',
                emoji: '🧩',
                options: [
                    { label: 'IL PROBLEMA (maschile)', ok: true, msg: 'Bravissimo! Anche se finisce in -A, PROBLEMA è MASCHILE!' },
                    { label: 'LA PROBLEMA (femminile)', ok: false, msg: 'Attenzione all\'eccezione: IL PROBLEMA è maschile!' }
                ]
            },
            {
                prompt: 'Qual è il genere della parola FIORE?',
                emoji: '🌸',
                options: [
                    { label: 'MASCHILE (il fiore)', ok: true, msg: 'Esatto! In italiano FIORE è maschile: IL FIORE!' },
                    { label: 'FEMMINILE (la fiore)', ok: false, msg: 'FIORE è maschile: IL FIORE!' }
                ]
            },
            {
                prompt: 'Qual è l\'articolo giusto per ___ LATTE?',
                emoji: '🥛',
                options: [
                    { label: 'IL LATTE (maschile)', ok: true, msg: 'Perfetto! IL LATTE è maschile!' },
                    { label: 'LA LATTE (femminile)', ok: false, msg: 'In italiano LATTE è maschile!' }
                ]
            },
            {
                prompt: 'Qual è il genere della parola STAZIONE?',
                emoji: '🚉',
                options: [
                    { label: 'FEMMINILE (la stazione)', ok: true, msg: 'Esatto! I nomi in -ZIONE sono sempre femminili!' },
                    { label: 'MASCHILE (il stazione)', ok: false, msg: 'Tutti i nomi in -ZIONE sono femminili!' }
                ]
            },
            {
                prompt: 'Qual è il genere della parola NAVE?',
                emoji: '🚢',
                options: [
                    { label: 'FEMMINILE (la nave)', ok: true, msg: 'Ottimo! LA NAVE è femminile!' },
                    { label: 'MASCHILE (il nave)', ok: false, msg: 'NAVE è femminile: LA NAVE!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1045,
        unit: 12,
        unitName: 'Prime Frasi e Creatività',
        title: 'VERIFICA COMPLETA A1 (PARTE 1: GRAMMATICA)',
        headerTitle: 'Verifica Completa A1 (Parte 1: Grammatica)',
        label: 'Verifica Completa A1 (Parte 1: Grammatica)',
        subheadline: 'Controlla tutto quello che hai imparato nel Quaderno 1 con 5 prove di grammatica A1:',
        questions: [
            {
                prompt: 'Scegli la frase scritta in modo 100% CORRETTO:',
                emoji: '⭐',
                options: [
                    { label: 'Io ho tredici anni e sono egiziano.', ok: true, msg: 'Bravissimo! Età con AVERE, nazionalità con ESSERE!' },
                    { label: 'Io sono tredici anni e ho egiziano.', ok: false, msg: 'Ricorda: AVERE per l\'età, ESSERE per la nazionalità!' }
                ]
            },
            {
                prompt: 'Quale coppia articolo + nome è CORRETTA?',
                emoji: '🎒',
                options: [
                    { label: 'LO ZAINO · UN\'AMICA', ok: true, msg: 'Perfetto! LO davanti a Z, e UN\' con apostrofo al femminile!' },
                    { label: 'IL ZAINO · UN\'AMICO', ok: false, msg: 'Con Z serve LO, e al maschile UN non vuole mai l\'apostrofo!' }
                ]
            },
            {
                prompt: 'Completa correttamente con il possessivo: "___ padre lavora in città e ___ fratelli studiano."',
                emoji: '👨‍👩‍👧‍👦',
                options: [
                    { label: 'Mio / i miei', ok: true, msg: 'Esatto! Singolare senza articolo (mio padre), plurale con articolo (i miei fratelli)!' },
                    { label: 'Il mio / miei', ok: false, msg: 'La regola è esattamente l\'opposto!' }
                ]
            },
            {
                prompt: 'Completa al presente: "Noi ___ bene l\'italiano e ___ tutti gli esercizi."',
                emoji: '📘',
                options: [
                    { label: 'capiamo / finiamo', ok: true, msg: 'Ottimo! Con NOI i verbi in -isco non usano -isc-: capiamo, finiamo!' },
                    { label: 'capisco / finisco', ok: false, msg: 'Capisco e finisco si usano con IO.' }
                ]
            },
            {
                prompt: 'Volgi al negativo in modo corretto: "A me piace la pioggia."',
                emoji: '🌧️',
                options: [
                    { label: 'A me NON piace la pioggia.', ok: true, msg: 'Esatto! NON va subito prima del verbo PIACE!' },
                    { label: 'A me piace NON la pioggia.', ok: false, msg: 'NON si mette prima del verbo!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1046,
        unit: 12,
        unitName: 'Prime Frasi e Creatività',
        title: 'VERIFICA COMPLETA A1 (PARTE 2: VITA QUOTIDIANA)',
        headerTitle: 'Verifica Completa A1 (Parte 2: Vita Quotidiana)',
        label: 'Verifica Completa A1 (Parte 2: Vita Quotidiana)',
        subheadline: 'Ultima prova del Quaderno 1: verifica orari, euro, scuola, sensazioni e cortesia!',
        questions: [
            {
                prompt: 'Un libro costa 6 euro. Paghi con una banconota da 20 euro. Quanto è il resto?',
                emoji: '💶',
                options: [
                    { label: '14 EURO', ok: true, msg: 'Bravissimo! 20 meno 6 fa 14 euro!' },
                    { label: '16 EURO', ok: false, msg: 'Calcola bene: 20 - 6 = 14.' },
                    { label: '26 EURO', ok: false, msg: 'Devi sottrarre 6 da 20.' }
                ]
            },
            {
                prompt: 'Sono le 19:30. Come lo dici a voce in modo naturale?',
                emoji: '🕢',
                options: [
                    { label: 'Sono le sette e mezza di sera', ok: true, msg: 'Esatto! 19:30 = sette e mezza di sera!' },
                    { label: 'Sono le nove di mattina', ok: false, msg: '19 meno 12 fa 7, di sera!' }
                ]
            },
            {
                prompt: 'Hai tanta sete dopo la palestra. Qual è la frase giusta per chiedere acqua?',
                emoji: '💧',
                options: [
                    { label: 'Ho sete: posso bere un po\' d\'acqua, per favore?', ok: true, msg: 'Perfetto! "Ho sete" + richiesta gentile con "posso... per favore?"!' },
                    { label: 'Sono sete: dammi acqua!', ok: false, msg: 'Si dice HO sete, ed è meglio chiedere con gentilezza!' }
                ]
            },
            {
                prompt: 'Sei in un negozio e tieni in mano una maglietta (vicina a te). Cosa chiedi?',
                emoji: '👕',
                options: [
                    { label: 'Scusi, posso provare QUESTA maglietta in camerino?', ok: true, msg: 'Ottimo! Femminile vicino = QUESTA maglietta!' },
                    { label: 'Scusi, posso provare QUESTO maglietta in panificio?', ok: false, msg: 'Maglietta è femminile e si prova in camerino!' }
                ]
            },
            {
                prompt: 'Qual è l\'insieme di tanti alberi (nome collettivo)?',
                emoji: '🌲',
                options: [
                    { label: 'IL BOSCO', ok: true, msg: 'Fantastico! Hai superato tutta la Verifica Completa A1!' },
                    { label: 'LA BIBLIOTECA', ok: false, msg: 'La biblioteca è un insieme di libri.' }
                ]
            }
        ]
    });

    /* ======================================================================
       BLOCCO 4 — QUADERNO 2 (A2) · UNITÀ 1–5 (ID 1047–1061)
       ====================================================================== */

    // --- UNITÀ 1 (Q2): CONSOLIDAMENTO & ORTOGRAFIA (innesto dopo scheda 140) ---

    registerSheet({
        id: 1047,
        unit: 1,
        unitName: 'Consolidamento & Ortografia',
        title: 'GRAMMATICA: L\'ARTICOLO PARTITIVO',
        headerTitle: 'Grammatica: L\'Articolo Partitivo',
        label: 'Grammatica: L\'Articolo Partitivo',
        accent: '#c2410c',
        subheadline: 'Impara a usare l\'articolo partitivo (del, dello, della, dei, degli, delle) per indicare "un po\' di" o "alcuni":',
        infoBoxes: [
            {
                title: '🍞 Singolare (= un po\' di...)',
                color: '#c2410c',
                lines: [
                    { text: 'DEL (masch. cons.): del pane · del riso · del formaggio · del sale', speak: 'Del pane, del riso, del formaggio, del sale.' },
                    { text: 'DELLO (z, s+cons.) / DELL\' (vocale): dello zucchero · dell\'acqua · dell\'olio', speak: 'Dello zucchero, dell\'acqua, dell\'olio.' },
                    { text: 'DELLA (femm. cons.): della pasta · della frutta · della verdura', speak: 'Della pasta, della frutta, della verdura.' }
                ]
            },
            {
                title: '🍎 Plurale (= alcuni / alcune)',
                color: '#0d9488',
                lines: [
                    { text: 'DEI (masch. cons.): dei pomodori · dei biscotti · dei libri', speak: 'Dei pomodori, dei biscotti, dei libri.' },
                    { text: 'DEGLI (voc., z, s+cons.): degli amici · degli spinaci · degli zaini', speak: 'Degli amici, degli spinaci, degli zaini.' },
                    { text: 'DELLE (femm. pl.): delle mele · delle uova · delle matite', speak: 'Delle mele, delle uova, delle matite.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Completa con il partitivo corretto: "Vorrei ___ pane fresco, per favore."',
                emoji: '🍞',
                options: [
                    { label: 'DEL', ok: true, msg: 'Esatto! Pane è maschile singolare → DEL pane!' },
                    { label: 'DELLA', ok: false, msg: 'DELLA si usa con i nomi femminili.' },
                    { label: 'DEGLI', ok: false, msg: 'DEGLI è plurale.' }
                ]
            },
            {
                prompt: 'Completa: "Nel tè metto ___ zucchero."',
                emoji: '🍬',
                options: [
                    { label: 'DEL', ok: false, msg: 'Davanti a Z si usa DELLO!' },
                    { label: 'DELLO', ok: true, msg: 'Bravissimo! Davanti a Z si usa DELLO zucchero!' },
                    { label: 'DEI', ok: false, msg: 'Zucchero qui è singolare.' }
                ]
            },
            {
                prompt: 'Completa: "Ho comprato ___ mele rosse al mercato."',
                emoji: '🍎',
                options: [
                    { label: 'DELLE', ok: true, msg: 'Perfetto! Mele è femminile plurale → DELLE mele!' },
                    { label: 'DEI', ok: false, msg: 'DEI è maschile plurale.' }
                ]
            },
            {
                prompt: 'Completa: "In tavola manca ___ acqua fresca."',
                emoji: '💧',
                options: [
                    { label: 'DELL\'', ok: true, msg: 'Esatto! Davanti a vocale si usa l\'apostrofo: DELL\'acqua!' },
                    { label: 'DELLO', ok: false, msg: 'Acqua è femminile e inizia con vocale.' }
                ]
            },
            {
                prompt: 'Completa: "Ho invitato ___ amici a studiare a casa mia."',
                emoji: '🤝',
                options: [
                    { label: 'DEGLI', ok: true, msg: 'Ottimo! Amici inizia con vocale (maschile plurale) → DEGLI amici!' },
                    { label: 'DEI', ok: false, msg: 'Davanti a vocale al plurale maschile si usa DEGLI!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1048,
        unit: 1,
        unitName: 'Consolidamento & Ortografia',
        title: 'PALESTRA MISTA: ARTICOLI, NOMI E PLURALI',
        headerTitle: 'Palestra Mista: Articoli, Nomi e Plurali',
        label: 'Palestra Mista: Articoli, Nomi e Plurali',
        accent: '#c2410c',
        subheadline: 'Allenamento completo di consolidamento ortografico su articoli, apostrofo, genere e numero:',
        questions: [
            {
                prompt: 'Scegli la sequenza con TUTTI gli articoli corretti:',
                emoji: '✅',
                options: [
                    { label: 'lo psicologo · l\'isola · un\'ora · degli studenti', ok: true, msg: 'Bravissimo! Tutti e quattro gli articoli sono perfetti!' },
                    { label: 'il psicologo · la isola · un ora · dei studenti', ok: false, msg: 'Attenzione a PS, alle vocali e a ST!' }
                ]
            },
            {
                prompt: 'Qual è il plurale corretto di "IL MAGO" e "IL AMICO"?',
                emoji: '✨',
                options: [
                    { label: 'I MAGHI · GLI AMICI', ok: true, msg: 'Esatto! Mago → maghi (con la H), amico → gli amici!' },
                    { label: 'I MAGI · I AMICI', ok: false, msg: 'Attenzione al suono duro di MAGHI e all\'articolo GLI!' }
                ]
            },
            {
                prompt: 'Completa con il partitivo: "A pranzo mangio ___ riso con ___ verdure."',
                emoji: '🍚',
                options: [
                    { label: 'del / delle', ok: true, msg: 'Perfetto! Del riso (masch. sing.) e delle verdure (femm. pl.)!' },
                    { label: 'della / dei', ok: false, msg: 'Riso è maschile e verdure è femminile!' }
                ]
            },
            {
                prompt: 'Quale parola ha la DOPPIA consonante scritta in modo esatto?',
                emoji: '📝',
                options: [
                    { label: 'CAPPOTTO · FORCHETTA · CAPPELLO', ok: true, msg: 'Esatto! Tutte e tre hanno le doppie corrette!' },
                    { label: 'CAPOTO · FORCHETA · CAPELO', ok: false, msg: 'Attenzione: capello con una P è quello sulla testa, cappello con due P si indossa!' }
                ]
            },
            {
                prompt: 'Completa: "In frigo ci sono ___ formaggio e ___ uova."',
                emoji: '🧀',
                options: [
                    { label: 'del / delle', ok: true, msg: 'Ottimo! Del formaggio e delle uova!' },
                    { label: 'dei / dello', ok: false, msg: 'Formaggio è singolare e uova è femminile plurale!' }
                ]
            }
        ]
    });

    // --- UNITÀ 2 (Q2): LA CASA & C'È / CI SONO (innesto dopo scheda 144) ---

    registerSheet({
        id: 1049,
        unit: 2,
        unitName: 'La Casa & C\'è / Ci sono',
        title: 'CERCARE CASA: AFFITTO, SPESE E BOLLETTE',
        headerTitle: 'Cercare Casa: Affitto, Spese e Bollette',
        label: 'Cercare Casa: Affitto, Spese e Bollette',
        accent: '#c2410c',
        subheadline: 'Ascolta il lessico pratico della casa, dell\'affitto, del condominio e delle bollette:',
        infoBoxes: [
            {
                title: '🏢 Tipi e Parti della Casa',
                color: '#c2410c',
                lines: [
                    { text: 'APPARTAMENTO · CONDOMINIO · VILLETTA · ATTICO · INGRESSO', speak: 'Appartamento, condominio, villetta, attico, ingresso.' },
                    { text: 'BALCONE · CITOFONO · SCALE · ASCENSORE · CANTINA · GARAGE', speak: 'Balcone, citofono, scale, ascensore, cantina, garage.' }
                ]
            },
            {
                title: '📄 Affitto e Spese di Casa',
                color: '#0369a1',
                lines: [
                    { text: 'PROPRIETARIO (chi possiede la casa) · INQUILINO (chi paga l\'affitto)', speak: 'Proprietario, inquilino.' },
                    { text: 'CONTRATTO D\'AFFITTO · BOLLETTA (luce, gas, acqua) · TRASLOCO', speak: 'Contratto d\'affitto, bolletta di luce, gas e acqua, trasloco.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Come si chiama la persona che vive in una casa pagando l\'affitto ogni mese?',
                emoji: '🔑',
                options: [
                    { label: 'L\'INQUILINO', ok: true, msg: 'Esatto! Chi paga l\'affitto è l\'inquilino!' },
                    { label: 'IL PEDIATRA', ok: false, msg: 'Il pediatra è il medico dei bambini.' }
                ]
            },
            {
                prompt: 'Cosa suoni fuori dal portone di un condominio per parlare con chi abita dentro?',
                emoji: '🔔',
                options: [
                    { label: 'IL CITOFONO', ok: true, msg: 'Bravissimo! Si suona il citofono all\'ingresso!' },
                    { label: 'IL CAMINO', ok: false, msg: 'Il camino serve per il fuoco sul tetto.' }
                ]
            },
            {
                prompt: 'Quale documento indica quanto devi pagare per luce, gas o acqua?',
                emoji: '💡',
                options: [
                    { label: 'LA BOLLETTA', ok: true, msg: 'Perfetto! Le bollette servono per pagare luce, gas e acqua!' },
                    { label: 'LA PAGELLA', ok: false, msg: 'La pagella è il documento dei voti scolastici.' }
                ]
            },
            {
                prompt: 'Come si chiama il cambio di casa quando porti i mobili nel nuovo appartamento?',
                emoji: '📦',
                options: [
                    { label: 'IL TRASLOCO', ok: true, msg: 'Esatto! Spostare mobili e valigie in una nuova casa è il trasloco!' },
                    { label: 'IL CONTO', ok: false, msg: 'Il conto si paga al ristorante o in negozio.' }
                ]
            },
            {
                prompt: 'In quale stanza si dorme di solito?',
                emoji: '🛏️',
                options: [
                    { label: 'IN CAMERA DA LETTO', ok: true, msg: 'Ottimo! In camera da letto c\'è il letto!' },
                    { label: 'IN GARAGE', ok: false, msg: 'Nel garage si parcheggia l\'auto o la bicicletta.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1050,
        unit: 2,
        unitName: 'La Casa & C\'è / Ci sono',
        title: 'GRAMMATICA: AGGETTIVI E PRONOMI INDEFINITI',
        headerTitle: 'Grammatica: Aggettivi e Pronomi Indefiniti',
        label: 'Grammatica: Aggettivi e Pronomi Indefiniti',
        accent: '#c2410c',
        subheadline: 'Impara a usare POCO, MOLTO, TANTO, TROPPO, QUALCHE, QUALCUNO, NESSUNO e TUTTI:',
        infoBoxes: [
            {
                title: '📊 Quantità: Variabili e Invariabili',
                color: '#c2410c',
                lines: [
                    { text: 'POCO/A/HI/HE · MOLTO/A/I/E · TANTO/A/I/E · TROPPO/A/I/E · TUTTO/A/I/E', speak: 'Poco, molto, tanto, troppo, tutto.' },
                    { text: 'REGOLA SPECIALE: QUALCHE vuole sempre il SINGOLARE! (qualche stanza, qualche giorno)', speak: 'Qualche stanza, qualche giorno.' }
                ]
            },
            {
                title: '👥 Pronomi per Persone',
                color: '#0d9488',
                lines: [
                    { text: 'QUALCUNO (= una persona): C\'è qualcuno in casa?', speak: 'C\'è qualcuno in casa?' },
                    { text: 'NESSUNO (= zero persone): Non c\'è nessuno in soggiorno.', speak: 'Non c\'è nessuno in soggiorno.' },
                    { text: 'ALCUNI / ALTRI / TUTTI: Alcuni studiano, altri riposano, tutti si aiutano.', speak: 'Alcuni studiano, altri riposano, tutti si aiutano.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Quale espressione con QUALCHE è grammaticalmente CORRETTA?',
                emoji: '🏠',
                options: [
                    { label: 'QUALCHE STANZA (singolare)', ok: true, msg: 'Bravissimo! Anche se indica più di una cosa, QUALCHE vuole sempre il singolare!' },
                    { label: 'QUALCHE STANZE (plurale)', ok: false, msg: 'Ricorda la regola: QUALCHE + nome singolare!' }
                ]
            },
            {
                prompt: 'Completa la domanda: "Scusi, c\'è ___ in casa?"',
                emoji: '🚪',
                options: [
                    { label: 'QUALCUNO', ok: true, msg: 'Esatto! Per chiedere se c\'è almeno una persona si usa QUALCUNO!' },
                    { label: 'TROPPE', ok: false, msg: 'TROPPE indica una quantità eccessiva femminile plurale.' }
                ]
            },
            {
                prompt: 'Completa la frase negativa: "In questa via la sera non c\'è ___."',
                emoji: '🌙',
                options: [
                    { label: 'NESSUNO', ok: true, msg: 'Perfetto! NON + verbo + NESSUNO = zero persone!' },
                    { label: 'QUALCUNO', ok: false, msg: 'Con il verbo negativo si usa NESSUNO!' }
                ]
            },
            {
                prompt: 'Completa con l\'accordo corretto: "Nel mio condominio abitano ___ famiglie."',
                emoji: '🏢',
                options: [
                    { label: 'MOLTE', ok: true, msg: 'Esatto! Famiglie è femminile plurale → MOLTE famiglie!' },
                    { label: 'MOLTO', ok: false, msg: 'Davanti a un nome MOLTO si accorda per genere e numero!' }
                ]
            },
            {
                prompt: 'Completa: "___ gli studenti della classe partecipano alla gita!" (100%)',
                emoji: '🎒',
                options: [
                    { label: 'TUTTI', ok: true, msg: 'Ottimo! TUTTI gli studenti (maschile plurale)!' },
                    { label: 'POCHI', ok: false, msg: 'POCHI indica una piccola parte, non il 100%.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1051,
        unit: 2,
        unitName: 'La Casa & C\'è / Ci sono',
        title: 'LOCUZIONI DI LUOGO E ANNUNCI DI CASA',
        headerTitle: 'Locuzioni di Luogo e Annunci di Casa',
        label: 'Locuzioni di Luogo e Annunci di Casa',
        accent: '#c2410c',
        subheadline: 'Leggi un annuncio di appartamento e impara le locuzioni di luogo (davanti a, di fronte a, in centro):',
        infoBoxes: [
            {
                title: '📌 Annuncio Immobiliare',
                color: '#c2410c',
                lines: [
                    { text: 'AFFITTASI appartamento luminoso al 2° piano con ascensore, in centro vicino alla scuola.', speak: 'Affittasi appartamento luminoso al secondo piano con ascensore, in centro vicino alla scuola.' },
                    { text: 'Composto da: ingresso, cucina abitabile, soggiorno, due camere da letto, bagno e balcone.', speak: 'Composto da ingresso, cucina abitabile, soggiorno, due camere da letto, bagno e balcone.' },
                    { text: 'Di fronte al palazzo c\'è la fermata dell\'autobus; accanto al portone c\'è una farmacia.', speak: 'Di fronte al palazzo c\'è la fermata dell\'autobus; accanto al portone c\'è una farmacia.' }
                ]
            }
        ],
        audioChips: [
            { label: 'DAVANTI A', speak: 'Davanti a' },
            { label: 'DI FRONTE A', speak: 'Di fronte a' },
            { label: 'ACCANTO A', speak: 'Accanto a' },
            { label: 'VICINO A', speak: 'Vicino a' },
            { label: 'LONTANO DA', speak: 'Lontano da' },
            { label: 'IN CENTRO / IN PERIFERIA', speak: 'In centro, in periferia' }
        ],
        questions: [
            {
                prompt: 'A quale piano si trova l\'appartamento dell\'annuncio?',
                emoji: '🏢',
                options: [
                    { label: 'Al 2° piano con ascensore', ok: true, msg: 'Esatto! Secondo piano con ascensore!' },
                    { label: 'Al 5° piano senza ascensore', ok: false, msg: 'Rileggi la prima riga dell\'annuncio!' }
                ]
            },
            {
                prompt: 'Cosa si trova DI FRONTE al palazzo?',
                emoji: '🚌',
                options: [
                    { label: 'La fermata dell\'autobus', ok: true, msg: 'Bravissimo! Di fronte al palazzo c\'è la fermata dell\'autobus!' },
                    { label: 'L\'aeroporto', ok: false, msg: 'Rileggi l\'ultima riga dell\'annuncio!' }
                ]
            },
            {
                prompt: 'Quale preposizione si usa con "centro" e "periferia"?',
                emoji: '🏙️',
                options: [
                    { label: 'IN centro · IN periferia', ok: true, msg: 'Perfetto! Con centro e periferia si usa sempre la preposizione IN!' },
                    { label: 'SU centro · DA periferia', ok: false, msg: 'La preposizione corretta è IN!' }
                ]
            },
            {
                prompt: 'Quale locuzione completa: "Abito lontano ___ stazione"?',
                emoji: '🚉',
                options: [
                    { label: 'DALLA (lontano da)', ok: true, msg: 'Esatto! Si dice sempre "lontano DA" (dalla stazione)!' },
                    { label: 'ALLA (lontano a)', ok: false, msg: 'Vicino vuole A, ma lontano vuole DA!' }
                ]
            },
            {
                prompt: 'Quante camere da letto ha l\'appartamento dell\'annuncio?',
                emoji: '🛏️',
                options: [
                    { label: 'DUE camere da letto', ok: true, msg: 'Ottimo! Ha due camere da letto!' },
                    { label: 'QUATTRO camere da letto', ok: false, msg: 'Rileggi la seconda riga!' }
                ]
            }
        ]
    });

    // --- UNITÀ 3 (Q2): FARE LA SPESA & IL MERCATO (innesto dopo scheda 148) ---

    registerSheet({
        id: 1052,
        unit: 3,
        unitName: 'Fare la Spesa & Il Mercato',
        title: 'NEGOZI SPECIALIZZATI, MISURE E PAGAMENTI',
        headerTitle: 'Negozi Specializzati, Misure e Pagamenti',
        label: 'Negozi Specializzati, Misure e Pagamenti',
        accent: '#c2410c',
        subheadline: 'Ascolta i nomi dei negozi, delle unità di misura e dei modi di pagare in Italia:',
        audioChips: [
            { label: 'DAL FRUTTIVENDOLO', sub: 'Frutta e verdura', icon: '🥦', speak: 'Dal fruttivendolo' },
            { label: 'DAL SALUMIERE', sub: 'Formaggi e salumi', icon: '🧀', speak: 'Dal salumiere' },
            { label: 'IN MERCERIA', sub: 'Fili e bottoni', icon: '🧵', speak: 'In merceria' },
            { label: 'DAL FERRAMENTA', sub: 'Chiodi e attrezzi', icon: '🔧', speak: 'Dal ferramenta' },
            { label: 'UN ETTO', sub: '100 grammi', icon: '⚖️', speak: 'Un etto, cento grammi' },
            { label: 'MEZZO CHILO', sub: '500 grammi', icon: '⚖️', speak: 'Mezzo chilo, cinquecento grammi' },
            { label: 'IN CONTANTI / BANCOMAT', sub: 'Pagamenti', icon: '💳', speak: 'Pagare in contanti o con il bancomat' },
            { label: 'LO SCONTRINO', sub: 'Ricevuta di cassa', icon: '🧾', speak: 'Lo scontrino' }
        ],
        questions: [
            {
                prompt: 'A quanti grammi corrisponde UN ETTO (molto usato in Italia)?',
                emoji: '⚖️',
                options: [
                    { label: '100 GRAMMI', ok: true, msg: 'Esatto! Un etto = 100 grammi (due etti = 200 g)!' },
                    { label: '1000 GRAMMI', ok: false, msg: '1000 grammi sono un chilo!' }
                ]
            },
            {
                prompt: 'Dove vai se devi comprare un bottone, ago e filo per riparare una camicia?',
                emoji: '🧵',
                options: [
                    { label: 'IN MERCERIA', ok: true, msg: 'Bravissimo! In merceria si vendono bottoni, fili e stoffe!' },
                    { label: 'DAL SALUMIERE', ok: false, msg: 'Il salumiere vende formaggi e alimentari.' }
                ]
            },
            {
                prompt: 'Dove vai per comprare un martello, delle viti o una chiave?',
                emoji: '🔧',
                options: [
                    { label: 'DAL FERRAMENTA', ok: true, msg: 'Perfetto! Dal ferramenta si comprano attrezzi e chiavi!' },
                    { label: 'DAL FRUTTIVENDOLO', ok: false, msg: 'Il fruttivendolo vende frutta e verdura.' }
                ]
            },
            {
                prompt: 'Come si chiama il foglietto stampato alla cassa quando paghi un acquisto?',
                emoji: '🧾',
                options: [
                    { label: 'LO SCONTRINO', ok: true, msg: 'Esatto! Alla cassa ricevi sempre lo scontrino!' },
                    { label: 'IL BIGLIETTO DEL TRENO', ok: false, msg: 'Il biglietto si usa per i viaggi!' }
                ]
            },
            {
                prompt: 'Mezzo chilo di mele corrisponde a:',
                emoji: '🍎',
                options: [
                    { label: '500 GRAMMI', ok: true, msg: 'Ottimo! Un chilo è 1000 g, quindi mezzo chilo è 500 g!' },
                    { label: '50 GRAMMI', ok: false, msg: 'Calcola la metà di 1000 grammi!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1053,
        unit: 3,
        unitName: 'Fare la Spesa & Il Mercato',
        title: 'PALESTRA SPESA: QUANTITÀ E PREZZI',
        headerTitle: 'Palestra Spesa: Quantità e Prezzi',
        label: 'Palestra Spesa: Quantità e Prezzi',
        accent: '#c2410c',
        subheadline: 'Impara a chiedere il prezzo (quanto costa / quanto costano) e a usare gli avverbi di quantità:',
        infoBoxes: [
            {
                title: '💰 Chiedere il Prezzo e la Quantità',
                color: '#c2410c',
                lines: [
                    { text: 'SINGOLARE: Quanto COSTA questo formaggio? — Costa 4 euro.', speak: 'Quanto costa questo formaggio? Costa quattro euro.' },
                    { text: 'PLURALE: Quanto COSTANO le arance? — Costano 2 euro al chilo.', speak: 'Quanto costano le arance? Costano due euro al chilo.' },
                    { text: 'Avverbi utili: ABBASTANZA · TROPPO · PIÙ O MENO · SOLO · CIRCA', speak: 'Abbastanza, troppo, più o meno, solo, circa.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Completa correttamente la domanda al mercato: "Scusi, quanto ___ le pere al chilo?"',
                emoji: '🍐',
                options: [
                    { label: 'COSTANO', ok: true, msg: 'Esatto! "Le pere" è plurale → Quanto COSTANO!' },
                    { label: 'COSTA', ok: false, msg: 'COSTA si usa solo per il singolare!' }
                ]
            },
            {
                prompt: 'Completa: "Quanto ___ una bottiglia di olio d\'oliva?"',
                emoji: '🫒',
                options: [
                    { label: 'COSTA', ok: true, msg: 'Bravissimo! "Una bottiglia" è singolare → Quanto COSTA!' },
                    { label: 'COSTANO', ok: false, msg: 'COSTANO è plurale.' }
                ]
            },
            {
                prompt: 'Quale avverbio significa "circa, all\'incirca"?',
                emoji: '⚖️',
                options: [
                    { label: 'PIÙ O MENO', ok: true, msg: 'Perfetto! "Più o meno mezzo chilo" significa circa 500 grammi!' },
                    { label: 'MAI', ok: false, msg: 'MAI indica negazione di tempo.' }
                ]
            },
            {
                prompt: 'Hai già 3 mele e non te ne servono altre. Cosa dici?',
                emoji: '🍎',
                options: [
                    { label: 'Grazie, così è ABBASTANZA!', ok: true, msg: 'Esatto! ABBASTANZA significa che la quantità è sufficiente!' },
                    { label: 'Così è troppo poco, ne voglio venti!', ok: false, msg: 'Rileggi la consegna: non te ne servono altre!' }
                ]
            },
            {
                prompt: 'Le arance costano 2 euro al chilo. Ne compri 3 chili. Quanto paghi?',
                emoji: '🍊',
                options: [
                    { label: '6 EURO', ok: true, msg: 'Ottimo! 2 × 3 = 6 euro!' },
                    { label: '5 EURO', ok: false, msg: 'Moltiplica 2 euro per 3 chili!' }
                ]
            }
        ]
    });

    // --- UNITÀ 4 (Q2): AL BAR, A MENSA & CORTESIA (innesto dopo scheda 152) ---

    registerSheet({
        id: 1054,
        unit: 4,
        unitName: 'Al Bar, a Mensa & Cortesia',
        title: 'GRAMMATICA: CONDIZIONALE DI CORTESIA',
        headerTitle: 'Grammatica: Condizionale di Cortesia',
        label: 'Grammatica: Condizionale di Cortesia',
        accent: '#c2410c',
        subheadline: 'Per chiedere qualcosa in modo gentile in italiano usiamo il condizionale (VORREI, POTREI, DOVREI):',
        infoBoxes: [
            {
                title: '⭐ VOLERE → VORREI (per desideri e ordini gentili)',
                color: '#c2410c',
                lines: [
                    { text: 'io vorrei · tu vorresti · lui/lei vorrebbe', speak: 'Io vorrei, tu vorresti, lui vorrebbe.' },
                    { text: 'noi vorremmo · voi vorreste · loro vorrebbero', speak: 'Noi vorremmo, voi vorreste, loro vorrebbero.' },
                    'Es.: Invece di "Voglio un\'aranciata!" → "Vorrei un\'aranciata, per favore."'
                ]
            },
            {
                title: '🤝 POTERE e DOVERE al Condizionale',
                color: '#0369a1',
                lines: [
                    { text: 'POTERE: potrei · potresti · potrebbe · potremmo', speak: 'Potrei, potresti, potrebbe, potremmo.' },
                    { text: 'DOVERE: dovrei · dovresti · dovrebbe · dovremmo', speak: 'Dovrei, dovresti, dovrebbe, dovremmo.' },
                    { text: 'Es.: Scusi, potrebbe ripetere più piano? · Dovrei chiedere un\'informazione.', speak: 'Scusi, potrebbe ripetere più piano? Dovrei chiedere un\'informazione.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Completa in modo gentile: "Buongiorno, io ___ un cappuccino e un cornetto."',
                emoji: '🥐',
                options: [
                    { label: 'VORREI', ok: true, msg: 'Esatto! Con IO al condizionale si dice VORREI!' },
                    { label: 'VORREBBE', ok: false, msg: 'VORREBBE si usa con lui/lei.' },
                    { label: 'VORRESTI', ok: false, msg: 'VORRESTI si usa con TU.' }
                ]
            },
            {
                prompt: 'Completa: "Noi ___ prenotare un tavolo per quattro persone."',
                emoji: '🍽️',
                options: [
                    { label: 'VORREMMO', ok: true, msg: 'Bravissimo! Con NOI si dice VORREMMO!' },
                    { label: 'VORRESTE', ok: false, msg: 'VORRESTE si usa con VOI.' }
                ]
            },
            {
                prompt: 'Completa la richiesta formale a un adulto: "Scusi, Lei ___ aiutarmi?"',
                emoji: '🙋',
                options: [
                    { label: 'POTREBBE', ok: true, msg: 'Perfetto! Con il Lei di cortesia si usa POTREBBE!' },
                    { label: 'POTRESTI', ok: false, msg: 'POTRESTI si usa con il TU informale.' }
                ]
            },
            {
                prompt: 'Completa: "Antonio ___ andare in piscina con i suoi amici."',
                emoji: '🏊',
                options: [
                    { label: 'VORREBBE', ok: true, msg: 'Esatto! Antonio (lui) → VORREBBE!' },
                    { label: 'VORREI', ok: false, msg: 'VORREI si usa con IO.' }
                ]
            },
            {
                prompt: 'Quale frase è PIÙ educata e gentile al bar?',
                emoji: '☕',
                options: [
                    { label: 'Vorrei un bicchiere d\'acqua, per favore.', ok: true, msg: 'Ottimo! Il condizionale VORREI è sempre la scelta più gentile!' },
                    { label: 'Dammi subito dell\'acqua!', ok: false, msg: 'L\'imperativo secco è troppo brusco con chi lavora al bar.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1055,
        unit: 4,
        unitName: 'Al Bar, a Mensa & Cortesia',
        title: 'REGISTRO FORMALE (LEI) E INFORMALE (TU)',
        headerTitle: 'Registro Formale (Lei) e Informale (Tu)',
        label: 'Registro Formale (Lei) e Informale (Tu)',
        accent: '#c2410c',
        subheadline: 'Impara quando dare del TU (amici e compagni) e quando dare del LEI (adulti, docenti, medici, uffici):',
        infoBoxes: [
            {
                title: '👋 Informale: TU (amici, compagni, famiglia)',
                color: '#0d9488',
                lines: [
                    { text: 'Ciao! Come stai? · Come ti chiami? · Scusa, puoi ripetere?', speak: 'Ciao! Come stai? Come ti chiami? Scusa, puoi ripetere?' }
                ]
            },
            {
                title: '🎩 Formale: LEI (insegnanti, medici, sconosciuti, uffici)',
                color: '#c2410c',
                lines: [
                    { text: 'Buongiorno! Come sta? · Come si chiama? · Scusi, può ripetere?', speak: 'Buongiorno! Come sta? Come si chiama? Scusi, può ripetere?' },
                    'Regola: il LEI di cortesia usa la 3ª persona singolare (vale sia per uomini che per donne!).'
                ]
            }
        ],
        questions: [
            {
                prompt: 'Incontri il Dirigente Scolastico nel corridoio. Quale saluto è più adatto?',
                emoji: '🏫',
                options: [
                    { label: 'Buongiorno Preside, come sta?', ok: true, msg: 'Esatto! Con il Dirigente si usa il registro formale (Lei)!' },
                    { label: 'Ehi ciao, come ti va?', ok: false, msg: 'Questo saluto è informale (per gli amici).' }
                ]
            },
            {
                prompt: 'Qual è la forma FORMALE (Lei) di "Scusa, puoi aiutarmi?"',
                emoji: '🎩',
                options: [
                    { label: 'Scusi, può aiutarmi?', ok: true, msg: 'Bravissimo! Scusa → Scusi, puoi → può!' },
                    { label: 'Scusa, potete aiutarmi?', ok: false, msg: 'Al singolare formale si usa Scusi + può (3ª persona singolare)!' }
                ]
            },
            {
                prompt: 'Parli con il tuo migliore amico di 12 anni. Quale registro usi?',
                emoji: '🧑‍🤝‍🧑',
                options: [
                    { label: 'Informale (TU)', ok: true, msg: 'Perfetto! Tra coetanei e amici si dà sempre del TU!' },
                    { label: 'Formale (LEI)', ok: false, msg: 'Tra ragazzi e amici non si usa il Lei.' }
                ]
            },
            {
                prompt: 'Qual è la forma FORMALE (Lei) di "Come ti chiami?"',
                emoji: '🪪',
                options: [
                    { label: 'Come si chiama?', ok: true, msg: 'Esatto! Ti chiami (tu) → Si chiama (Lei)!' },
                    { label: 'Come mi chiamo?', ok: false, msg: 'Mi chiamo è la 1ª persona (io).' }
                ]
            },
            {
                prompt: 'Il "Lei" di cortesia si usa anche quando parli con un signore (uomo)?',
                emoji: '👨',
                options: [
                    { label: 'SÌ, si usa sia per uomini sia per donne!', ok: true, msg: 'Ottimo! In italiano il Lei di cortesia vale per tutti!' },
                    { label: 'NO, per gli uomini si dice "Lui"', ok: false, msg: 'No! Anche con un uomo si dà del Lei ("Buongiorno signore, come sta?").' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1056,
        unit: 4,
        unitName: 'Al Bar, a Mensa & Cortesia',
        title: 'AL BAR E AL RISTORANTE IN ITALIA',
        headerTitle: 'Al Bar e al Ristorante in Italia',
        label: 'Al Bar e al Ristorante in Italia',
        accent: '#c2410c',
        subheadline: 'Scopri come funziona il bar italiano (Conversazione 2° tipo) e confrontalo con le tue abitudini:',
        infoBoxes: [
            {
                title: '☕ Usi e Costumi al Bar in Italia',
                color: '#c2410c',
                lines: [
                    { text: 'In Italia il bar è aperto dalla mattina alla sera: serve caffè, cappuccini, tè, succhi, cornetti e panini.', speak: 'In Italia il bar è aperto dalla mattina alla sera: serve caffè, cappuccini, tè, succhi, cornetti e panini.' },
                    { text: 'L\'espresso si può bere al banco (più veloce ed economico) oppure seduti al tavolo.', speak: 'L\'espresso si può bere al banco oppure seduti al tavolo.' },
                    { text: 'In tutti i locali al chiuso in Italia fumare è vietato per legge.', speak: 'In tutti i locali al chiuso in Italia fumare è vietato per legge.' },
                    { text: 'Fare l\'aperitivo significa ritrovarsi in compagnia prima di cena bevendo e mangiando stuzzichini.', speak: 'Fare l\'aperitivo significa ritrovarsi in compagnia prima di cena bevendo e mangiando stuzzichini.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'In Italia, al bar si vendono solo bevande alcoliche?',
                emoji: '🧃',
                options: [
                    { label: 'NO, si vendono caffè, succhi, tè, panini, gelati e molto altro!', ok: true, msg: 'Esatto! Il bar italiano è un luogo per tutta la giornata e per tutte le età!' },
                    { label: 'SÌ, solo bevande alcoliche di notte', ok: false, msg: 'No! In Italia il bar serve colazioni, caffè e merende fin dal mattino!' }
                ]
            },
            {
                prompt: 'Fumare dentro un bar o un ristorante al chiuso in Italia è...',
                emoji: '🚭',
                options: [
                    { label: 'VIETATO PER LEGGE', ok: true, msg: 'Bravissimo! Nei locali al chiuso in Italia è sempre vietato fumare!' },
                    { label: 'SEMPRE PERMESSO', ok: false, msg: 'No, la legge protegge la salute nei luoghi chiusi.' }
                ]
            },
            {
                prompt: 'Dove si può consumare un caffè espresso al bar?',
                emoji: '☕',
                options: [
                    { label: 'Sia al banco sia seduti al tavolo', ok: true, msg: 'Perfetto! Al banco costa spesso un po\' meno che al tavolo!' },
                    { label: 'Solo fuori in strada', ok: false, msg: 'Si può bere comodamente al banco o al tavolo.' }
                ]
            },
            {
                prompt: 'Cosa significa l\'espressione italiana "fare l\'aperitivo"?',
                emoji: '🥨',
                options: [
                    { label: 'Bere e mangiare piccoli stuzzichini in compagnia prima di cena', ok: true, msg: 'Ottimo! È una tradizione sociale molto diffusa in Italia!' },
                    { label: 'Fare colazione alle 6 del mattino', ok: false, msg: 'L\'aperitivo si fa prima del pasto (soprattutto prima di cena).' }
                ]
            }
        ]
    });

    // --- UNITÀ 5 (Q2): SALUTE, CORPO & DAL MEDICO (innesto dopo scheda 156) ---

    registerSheet({
        id: 1057,
        unit: 5,
        unitName: 'Salute, Corpo & Dal Medico',
        title: 'SISTEMA SANITARIO, FARMACIA E MEDICINE',
        headerTitle: 'Sistema Sanitario, Farmacia e Medicine',
        label: 'Sistema Sanitario, Farmacia e Medicine',
        accent: '#c2410c',
        subheadline: 'Ascolta le parole fondamentali per orientarti in farmacia e nel sistema sanitario italiano:',
        audioChips: [
            { label: 'TESSERA SANITARIA', icon: '🪪', speak: 'La tessera sanitaria' },
            { label: 'RICETTA MEDICA', icon: '📄', speak: 'La ricetta medica' },
            { label: 'TERMOMETRO', icon: '🌡️', speak: 'Il termometro' },
            { label: 'SCIROPPO', icon: '🧴', speak: 'Lo sciroppo' },
            { label: 'COMPRESSE / PILLOLE', icon: '💊', speak: 'Le compresse e le pillole' },
            { label: 'CEROTTI', icon: '🩹', speak: 'I cerotti' },
            { label: 'DISINFETTANTE', icon: '🫧', speak: 'Il disinfettante' },
            { label: 'FOGLIETTO ILLUSTRATIVO', icon: '📋', speak: 'Il foglietto illustrativo' }
        ],
        questions: [
            {
                prompt: 'Quale strumento usi per misurare se hai la febbre?',
                emoji: '🌡️',
                options: [
                    { label: 'IL TERMOMETRO', ok: true, msg: 'Esatto! Il termometro misura la temperatura corporea!' },
                    { label: 'LO SCONTRINO', ok: false, msg: 'Lo scontrino è la ricevuta del negozio.' }
                ]
            },
            {
                prompt: 'Cosa ti scrive il medico per poter comprare un antibiotico in farmacia?',
                emoji: '📄',
                options: [
                    { label: 'LA RICETTA (PRESCRIZIONE MEDICA)', ok: true, msg: 'Bravissimo! Per gli antibiotici serve sempre la ricetta del medico!' },
                    { label: 'LA LISTA DELLA SPESA', ok: false, msg: 'In farmacia per i farmaci importanti serve la ricetta medica.' }
                ]
            },
            {
                prompt: 'Ti sei fatto un piccolo taglio sul dito. Cosa usi per pulirlo e coprirlo?',
                emoji: '🩹',
                options: [
                    { label: 'DISINFETTANTE E CEROTTO', ok: true, msg: 'Perfetto! Prima si disinfetta la ferita e poi si mette il cerotto!' },
                    { label: 'SCIROPPO PER LA TOSSE', ok: false, msg: 'Lo sciroppo si beve per la tosse o il mal di gola.' }
                ]
            },
            {
                prompt: 'Dove leggi le istruzioni e le dosi di una medicina dentro la scatola?',
                emoji: '📋',
                options: [
                    { label: 'SUL FOGLIETTO ILLUSTRATIVO', ok: true, msg: 'Esatto! Il foglietto illustrativo spiega dosi e avvertenze!' },
                    { label: 'SUL CITOFONO', ok: false, msg: 'Il citofono è fuori casa.' }
                ]
            },
            {
                prompt: 'Quale tessera serve per accedere alle visite mediche pubbliche in Italia?',
                emoji: '🪪',
                options: [
                    { label: 'LA TESSERA SANITARIA', ok: true, msg: 'Ottimo! La Tessera Sanitaria è indispensabile per medico e farmacia!' },
                    { label: 'LA TESSERA DELLA BIBLIOTECA', ok: false, msg: 'Quella serve per prendere libri in prestito.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1058,
        unit: 5,
        unitName: 'Salute, Corpo & Dal Medico',
        title: 'GLI SPECIALISTI DELLA SALUTE',
        headerTitle: 'Gli Specialisti della Salute',
        label: 'Gli Specialisti della Salute',
        accent: '#c2410c',
        subheadline: 'Ascolta il nome di ogni medico specialista e scopri quale parte del corpo cura:',
        audioChips: [
            { label: 'IL PEDIATRA', sub: 'Bambini e ragazzi', icon: '👶', speak: 'Il pediatra cura i bambini' },
            { label: 'IL DENTISTA', sub: 'Denti e bocca', icon: '🦷', speak: 'Il dentista cura i denti' },
            { label: 'L\'OCULISTA', sub: 'Occhi e vista', icon: '👁️', speak: 'L\'oculista controlla gli occhi e la vista' },
            { label: 'IL CARDIOLOGO', sub: 'Cuore', icon: '❤️', speak: 'Il cardiologo cura il cuore' },
            { label: 'IL DERMATOLOGO', sub: 'Pelle', icon: '🧴', speak: 'Il dermatologo cura la pelle' },
            { label: 'L\'ORTOPEDICO', sub: 'Ossa e articolazioni', icon: '🦴', speak: 'L\'ortopedico cura le ossa' },
            { label: 'L\'OTORINO', sub: 'Orecchie, naso, gola', icon: '👂', speak: 'L\'otorino cura orecchie, naso e gola' },
            { label: 'MEDICO DI BASE', sub: 'Medico di famiglia', icon: '🩺', speak: 'Il medico di base' }
        ],
        questions: [
            {
                prompt: 'Il pediatra cura i bambini o gli anziani?',
                emoji: '👶',
                options: [
                    { label: 'I BAMBINI E I RAGAZZI', ok: true, msg: 'Esatto! Il pediatra è il medico dei bambini e dei ragazzi fino a 14 anni!' },
                    { label: 'SOLO GLI ANZIANI', ok: false, msg: 'No, il pediatra segue i più piccoli!' }
                ]
            },
            {
                prompt: 'Hai un forte mal di denti. Da quale specialista vai?',
                emoji: '🦷',
                options: [
                    { label: 'DAL DENTISTA', ok: true, msg: 'Bravissimo! Il dentista cura i denti!' },
                    { label: 'DAL DERMATOLOGO', ok: false, msg: 'Il dermatologo cura la pelle.' }
                ]
            },
            {
                prompt: 'Fai fatica a leggere la lavagna da lontano. Chi controlla la tua vista?',
                emoji: '👓',
                options: [
                    { label: 'L\'OCULISTA', ok: true, msg: 'Perfetto! L\'oculista controlla gli occhi e prescrive gli occhiali!' },
                    { label: 'IL CARDIOLOGO', ok: false, msg: 'Il cardiologo controlla il cuore.' }
                ]
            },
            {
                prompt: 'Ti sei rotto un osso del braccio giocando a pallone. Chi ti visita?',
                emoji: '🦴',
                options: [
                    { label: 'L\'ORTOPEDICO', ok: true, msg: 'Esatto! L\'ortopedico cura ossa, fratture e articolazioni!' },
                    { label: 'L\'OTORINO', ok: false, msg: 'L\'otorino cura orecchie, naso e gola.' }
                ]
            },
            {
                prompt: 'Quale medico controlla il battito del cuore?',
                emoji: '❤️',
                options: [
                    { label: 'IL CARDIOLOGO', ok: true, msg: 'Ottimo! Il cardiologo è lo specialista del cuore!' },
                    { label: 'IL DENTISTA', ok: false, msg: 'Il dentista si occupa dei denti.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1059,
        unit: 5,
        unitName: 'Salute, Corpo & Dal Medico',
        title: 'EMERGENZE E PRONTO SOCCORSO (112 / 118)',
        headerTitle: 'Emergenze e Pronto Soccorso (112 / 118)',
        label: 'Emergenze e Pronto Soccorso (112 / 118)',
        accent: '#c2410c',
        subheadline: 'Impara come chiedere aiuto in caso di emergenza e le parole del Pronto Soccorso:',
        infoBoxes: [
            {
                title: '🚑 Chiamare i Soccorsi in Italia',
                color: '#dc2626',
                lines: [
                    { text: '112 = Numero Unico di Emergenza (gratuito in tutta Europa) · 118 = Emergenza Sanitaria.', speak: 'Centododici è il numero unico di emergenza gratuito. Centodiciotto è l\'emergenza sanitaria.' },
                    { text: 'Cosa dire al telefono: 1) DOVE sei (indirizzo) · 2) COSA è successo · 3) COME sta la persona.', speak: 'Cosa dire al telefono: dove sei, cosa è successo, come sta la persona.' },
                    { text: 'Es.: "Aiuto! C\'è stato un incidente in Via Roma 12. Un ragazzo è caduto, serve un\'ambulanza!"', speak: 'Aiuto! C\'è stato un incidente in Via Roma dodici. Un ragazzo è caduto, serve un\'ambulanza!' }
                ]
            },
            {
                title: '🏥 Parole del Pronto Soccorso',
                color: '#c2410c',
                lines: [
                    { text: 'PRONTO SOCCORSO · AMBULANZA · PAZIENTE · FERITA · MEDICAZIONE', speak: 'Pronto soccorso, ambulanza, paziente, ferita, medicazione.' },
                    { text: 'FRATTURA · RADIOGRAFIA (raggi X) · INGESSATURA (gesso)', speak: 'Frattura, radiografia, ingessatura.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Qual è il Numero Unico di Emergenza valido e gratuito in Italia e in Europa?',
                emoji: '📞',
                options: [
                    { label: '112 (e 118 per emergenze sanitarie)', ok: true, msg: 'Esatto! Il 112 è il numero unico di emergenza gratuito!' },
                    { label: '500', ok: false, msg: '500 non è un numero di emergenza!' }
                ]
            },
            {
                prompt: 'Qual è la PRIMA informazione fondamentale da dare quando chiami l\'ambulanza?',
                emoji: '📍',
                options: [
                    { label: 'L\'indirizzo preciso di dove ti trovi', ok: true, msg: 'Bravissimo! Senza l\'indirizzo l\'ambulanza non può arrivare subito!' },
                    { label: 'Il tuo colore preferito', ok: false, msg: 'In un\'emergenza servono subito indirizzo e situazione!' }
                ]
            },
            {
                prompt: 'Quale esame si fa in ospedale per vedere se un osso è rotto?',
                emoji: '🩻',
                options: [
                    { label: 'LA RADIOGRAFIA', ok: true, msg: 'Perfetto! La radiografia mostra le ossa all\'interno!' },
                    { label: 'LO SCONTRINO', ok: false, msg: 'Lo scontrino si riceve nei negozi.' }
                ]
            },
            {
                prompt: 'Come si chiama il reparto dell\'ospedale aperto 24 ore su 24 per le urgenze?',
                emoji: '🏥',
                options: [
                    { label: 'IL PRONTO SOCCORSO', ok: true, msg: 'Esatto! Il Pronto Soccorso accoglie le emergenze a qualsiasi ora!' },
                    { label: 'LA SEGRETERIA SCOLASTICA', ok: false, msg: 'La segreteria è l\'ufficio della scuola.' }
                ]
            },
            {
                prompt: 'Come si chiama il mezzo con la sirena che trasporta i feriti in ospedale?',
                emoji: '🚑',
                options: [
                    { label: 'L\'AMBULANZA', ok: true, msg: 'Ottimo! L\'ambulanza trasporta i pazienti in emergenza!' },
                    { label: 'IL TRAM', ok: false, msg: 'Il tram è un mezzo pubblico cittadino.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1060,
        unit: 5,
        unitName: 'Salute, Corpo & Dal Medico',
        title: 'GRAMMATICA: PLURALI IRREGOLARI DEL CORPO',
        headerTitle: 'Grammatica: Plurali Irregolari del Corpo',
        label: 'Grammatica: Plurali Irregolari del Corpo',
        accent: '#c2410c',
        subheadline: 'Alcuni nomi maschili delle parti del corpo diventano FEMMINILI IN -A al plurale! Imparali subito:',
        audioChips: [
            { label: 'IL BRACCIO → LE BRACCIA', icon: '💪', speak: 'Il braccio, le braccia' },
            { label: 'IL DITO → LE DITA', icon: '🖐️', speak: 'Il dito, le dita' },
            { label: 'IL GINOCCHIO → LE GINOCCHIA', icon: '🦵', speak: 'Il ginocchio, le ginocchia' },
            { label: 'IL LABBRO → LE LABBRA', icon: '👄', speak: 'Il labbro, le labbra' },
            { label: 'L\'ORECCHIO → LE ORECCHIE', icon: '👂', speak: 'L\'orecchio, le orecchie' },
            { label: 'LA MANO → LE MANI', icon: '🙌', speak: 'La mano, le mani' },
            { label: 'L\'UOVO → LE UOVA', icon: '🥚', speak: 'L\'uovo, le uova' },
            { label: 'IL PAIO → LE PAIA', icon: '👟', speak: 'Il paio, le paia' }
        ],
        questions: [
            {
                prompt: 'Qual è il plurale corretto di "IL BRACCIO"?',
                emoji: '💪',
                options: [
                    { label: 'LE BRACCIA', ok: true, msg: 'Esatto! Il braccio (M) → LE BRACCIA (F)!' },
                    { label: 'I BRACCI', ok: false, msg: 'Per il corpo umano si usa il plurale femminile LE BRACCIA!' }
                ]
            },
            {
                prompt: 'Qual è il plurale corretto di "IL DITO"?',
                emoji: '🖐️',
                options: [
                    { label: 'LE DITA', ok: true, msg: 'Bravissimo! Abbiamo dieci DITA: il dito → LE DITA!' },
                    { label: 'I DITI', ok: false, msg: 'Per le dita delle mani si dice LE DITA!' }
                ]
            },
            {
                prompt: 'Completa: "Dopo la partita di calcio mi fanno male ___!" (plurale di il ginocchio)',
                emoji: '🦵',
                options: [
                    { label: 'LE GINOCCHIA', ok: true, msg: 'Perfetto! Il ginocchio → LE GINOCCHIA!' },
                    { label: 'I GINOCCHI', ok: false, msg: 'La forma più corretta e usata è LE GINOCCHIA!' }
                ]
            },
            {
                prompt: 'Qual è il plurale corretto di "LA MANO"?',
                emoji: '🙌',
                options: [
                    { label: 'LE MANI', ok: true, msg: 'Esatto! La mano (F) → LE MANI (F)!' },
                    { label: 'LE MANE', ok: false, msg: 'Attenzione: mano fa il plurale in -I → LE MANI!' }
                ]
            },
            {
                prompt: 'Completa: "Ho comprato due ___ di scarpe nuove." (plurale di il paio)',
                emoji: '👟',
                options: [
                    { label: 'PAIA', ok: true, msg: 'Ottimo! Un paio → due PAIA!' },
                    { label: 'PAI', ok: false, msg: 'Il plurale irregolare di paio è PAIA!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1061,
        unit: 5,
        unitName: 'Salute, Corpo & Dal Medico',
        title: 'ASCOLTO E DIALOGO: DAL MEDICO E VISITE',
        headerTitle: 'Ascolto e Dialogo: Dal Medico e Visite',
        label: 'Ascolto e Dialogo: Dal Medico e Visite',
        accent: '#c2410c',
        subheadline: 'Ascolta il dialogo reale nello studio medico e rispondi alle domande pratiche:',
        infoBoxes: [
            {
                title: '🩺 Dialogo nello Studio del Medico',
                color: '#c2410c',
                lines: [
                    { text: 'Paziente: "Buongiorno dottore! Ho mal di pancia, mal di gola e un po\' di febbre da ieri."', speak: 'Buongiorno dottore! Ho mal di pancia, mal di gola e un po\' di febbre da ieri.' },
                    { text: 'Medico: "Si sieda pure, adesso La visito. Apra la bocca e faccia un respiro profondo."', speak: 'Si sieda pure, adesso la visito. Apra la bocca e faccia un respiro profondo.' },
                    { text: 'Medico: "È solo un forte raffreddore. Le prescrivo uno sciroppo da prendere due volte al giorno dopo i pasti."', speak: 'È solo un forte raffreddore. Le prescrivo uno sciroppo da prendere due volte al giorno dopo i pasti.' },
                    { text: 'Regola civica: Se prenoti una visita e non puoi andare, devi avvisare prima per disdire l\'appuntamento!', speak: 'Se prenoti una visita e non puoi andare, devi avvisare prima per disdire l\'appuntamento.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Quali sintomi ha il paziente del dialogo?',
                emoji: '🤒',
                options: [
                    { label: 'Mal di pancia, mal di gola e febbre', ok: true, msg: 'Esatto! Hai capito perfettamente tutti i sintomi!' },
                    { label: 'Un braccio rotto', ok: false, msg: 'Rileggi la prima battuta del dialogo!' }
                ]
            },
            {
                prompt: 'Quando deve prendere lo sciroppo il paziente?',
                emoji: '🧴',
                options: [
                    { label: 'Due volte al giorno dopo i pasti', ok: true, msg: 'Bravissimo! Due volte al giorno dopo i pasti!' },
                    { label: 'Una volta al mese', ok: false, msg: 'Rileggi le indicazioni del medico!' }
                ]
            },
            {
                prompt: 'Cosa devi fare se hai prenotato una visita medica ma non puoi più presentarti?',
                emoji: '📅',
                options: [
                    { label: 'Avvisare prima per disdire e liberare il posto a un altro paziente', ok: true, msg: 'Perfetto! Disdire per tempo è un gesto di grande rispetto civico!' },
                    { label: 'Non dire niente a nessuno', ok: false, msg: 'Non presentarsi senza avvisare fa perdere tempo e posti utili ad altri!' }
                ]
            },
            {
                prompt: 'Quale verbo usa il medico quando ordina una medicina con la ricetta?',
                emoji: '✍️',
                options: [
                    { label: 'PRESCRIVERE ("Le prescrivo uno sciroppo")', ok: true, msg: 'Ottimo! Il medico visita il paziente e prescrive la cura!' },
                    { label: 'IMBIANCARE', ok: false, msg: 'Imbiancare significa dipingere le pareti di casa!' }
                ]
            }
        ]
    });

    // =========================================================================
    // QUADERNO 2 · UNITÀ 6 (LA CITTÀ & I SERVIZI) — Uffici, Moduli, Imperativo
    // =========================================================================

    registerSheet({
        id: 1062,
        unit: 6,
        unitName: 'La Città & I Servizi',
        title: 'UFFICI PUBBLICI E SERVIZI IN CITTÀ',
        headerTitle: 'Uffici Pubblici e Servizi in Città',
        label: 'Uffici Pubblici e Servizi in Città',
        accent: '#c2410c',
        subheadline: 'Ascolta i principali uffici e servizi della città italiana e scopri cosa si fa in ciascuno:',
        wordCards: [
            { label: 'LE POSTE', sub: 'Lettere, pacchi, bollette', icon: '📮', speak: 'Le poste: per spedire lettere e pagare le bollette' },
            { label: 'LA BANCA', sub: 'Conto, prelievi, bonifici', icon: '🏦', speak: 'La banca: per aprire un conto e prelevare soldi' },
            { label: 'L\'ANAGRAFE', sub: 'Certificati e residenza', icon: '🏛️', speak: 'L\'anagrafe in Comune: per i certificati e la carta d\'identità' },
            { label: 'LA QUESTURA', sub: 'Permesso e passaporto', icon: '🪪', speak: 'La questura: per il permesso di soggiorno e il passaporto' },
            { label: 'I CARABINIERI', sub: 'Sicurezza e denunce', icon: '🚔', speak: 'I carabinieri e la polizia: per la sicurezza e le denunce' },
            { label: 'LA TABACCHERIA', sub: 'Marche da bollo e biglietti', icon: '🏪', speak: 'La tabaccheria: per marche da bollo e biglietti dell\'autobus' },
            { label: 'L\'EDICOLA', sub: 'Giornali e riviste', icon: '📰', speak: 'L\'edicola: per comprare giornali e riviste' },
            { label: 'LA BIBLIOTECA', sub: 'Libri gratis e studio', icon: '📚', speak: 'La biblioteca: per prendere libri in prestito gratis' }
        ],
        questions: [
            {
                prompt: 'In quale ufficio del Comune vai per chiedere un certificato di residenza o la carta d\'identità?',
                emoji: '🏛️',
                options: [
                    { label: 'ALL\'ANAGRAFE', ok: true, msg: 'Esatto! L\'anagrafe del Comune registra i residenti e rilascia la carta d\'identità!' },
                    { label: 'IN EDICOLA', ok: false, msg: 'In edicola si comprano giornali e riviste!' },
                    { label: 'IN FARMACIA', ok: false, msg: 'In farmacia si comprano le medicine.' }
                ]
            },
            {
                prompt: 'Dove vai per spedire un pacco o pagare un bollettino postale?',
                emoji: '📮',
                options: [
                    { label: 'ALLE POSTE', ok: true, msg: 'Bravissimo! Alle poste si spediscono lettere e pacchi e si pagano le bollette!' },
                    { label: 'IN BIBLIOTECA', ok: false, msg: 'In biblioteca si leggono e si prendono in prestito i libri.' }
                ]
            },
            {
                prompt: 'Quale ufficio si occupa del rilascio e del rinnovo del permesso di soggiorno?',
                emoji: '🪪',
                options: [
                    { label: 'LA QUESTURA', ok: true, msg: 'Perfetto! L\'ufficio immigrazione della Questura gestisce il permesso di soggiorno!' },
                    { label: 'LA TABACCHERIA', ok: false, msg: 'In tabaccheria si comprano marche da bollo o biglietti dell\'autobus.' }
                ]
            },
            {
                prompt: 'Hai perso il portafoglio con i documenti: a chi ti rivolgi per fare una denuncia di smarrimento?',
                emoji: '🚔',
                options: [
                    { label: 'AI CARABINIERI O ALLA POLIZIA', ok: true, msg: 'Ottimo! Per denunciare uno smarrimento o un furto si va dai Carabinieri o in Polizia!' },
                    { label: 'IN PANETTERIA', ok: false, msg: 'La panetteria vende pane e focacce!' }
                ]
            },
            {
                prompt: 'Dove puoi comprare una marca da bollo o un biglietto dell\'autobus urbano?',
                emoji: '🏪',
                options: [
                    { label: 'IN TABACCHERIA', ok: true, msg: 'Esatto! In Italia la tabaccheria (con l\'insegna T) vende marche da bollo e biglietti!' },
                    { label: 'DAL FRUTTIVENDOLO', ok: false, msg: 'Il fruttivendolo vende frutta e verdura.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1063,
        unit: 6,
        unitName: 'La Città & I Servizi',
        title: 'DOCUMENTI E MODULI ANAGRAFICI',
        headerTitle: 'Documenti e Moduli Anagrafici',
        label: 'Documenti e Moduli Anagrafici',
        accent: '#c2410c',
        subheadline: 'Impara le voci fondamentali per compilare un modulo in un ufficio pubblico o a scuola:',
        infoBoxes: [
            {
                title: '📝 Esempio di Modulo Compilato',
                color: '#c2410c',
                lines: [
                    { text: 'COGNOME: Benali · NOME: Karim · LUOGO DI NASCITA: Rabat · DATA DI NASCITA: 14/05/2012', speak: 'Cognome: Benali. Nome: Karim. Luogo di nascita: Rabat. Data di nascita: quattordici maggio duemiladodici.' },
                    { text: 'RESIDENZA / INDIRIZZO: Via Garibaldi 28 · CAP: 00153 · CITTÀ: Roma · CITTADINANZA: Marocchina', speak: 'Indirizzo: Via Garibaldi ventotto. CAP: zero zero uno cinque tre. Città: Roma.' },
                    { text: 'DOCUMENTI PRINCIPALI: Carta d\'identità · Codice Fiscale · Tessera Sanitaria · Permesso di soggiorno', speak: 'Carta d\'identità, codice fiscale, tessera sanitaria, permesso di soggiorno.' },
                    { text: 'In fondo al modulo servono sempre: LUOGO, DATA e FIRMA (scritta a mano).', speak: 'In fondo al modulo servono sempre luogo, data e firma.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Su un modulo trovi la casella "COGNOME". Che cosa devi scrivere?',
                emoji: '✍️',
                options: [
                    { label: 'Il nome della tua famiglia (es. Rossi, Benali)', ok: true, msg: 'Esatto! Il cognome è il nome di famiglia, diverso dal nome proprio!' },
                    { label: 'Il nome della tua città', ok: false, msg: 'Il nome della città va nella casella "Città" o "Comune"!' }
                ]
            },
            {
                prompt: 'Che cosa indica la sigla "CAP" su un indirizzo italiano (es. 00153 o 20121)?',
                emoji: '📮',
                options: [
                    { label: 'Il Codice di Avviamento Postale (5 cifre)', ok: true, msg: 'Bravissimo! Il CAP ha sempre 5 cifre e identifica la zona postale!' },
                    { label: 'Il numero di telefono cellulare', ok: false, msg: 'Il cellulare ha di solito 10 cifre, il CAP ne ha 5!' }
                ]
            },
            {
                prompt: 'Quale documento italiano contiene un codice di 16 caratteri (lettere e numeri) usato per lavoro, banca e sanità?',
                emoji: '💳',
                options: [
                    { label: 'IL CODICE FISCALE', ok: true, msg: 'Perfetto! Il Codice Fiscale identifica ogni cittadino e residente in Italia!' },
                    { label: 'LO SCONTRINO', ok: false, msg: 'Lo scontrino è la ricevuta di un acquisto in negozio.' }
                ]
            },
            {
                prompt: 'Alla voce "LUOGO DI NASCITA" di un modulo devi indicare:',
                emoji: '🌍',
                options: [
                    { label: 'La città o lo Stato in cui sei nato', ok: true, msg: 'Esatto! "Luogo di nascita" significa dove sei nato; "Residenza" è dove vivi ora!' },
                    { label: 'L\'indirizzo della tua scuola attuale', ok: false, msg: 'Quello è l\'indirizzo della scuola, non il luogo di nascita.' }
                ]
            },
            {
                prompt: 'Prima di consegnare un modulo allo sportello, che cosa devi mettere nello spazio in basso a destra?',
                emoji: '🖊️',
                options: [
                    { label: 'LA FIRMA', ok: true, msg: 'Ottimo! Senza la firma il modulo non è valido!' },
                    { label: 'IL PREZZO', ok: false, msg: 'In fondo al modulo si scrivono data e firma.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1064,
        unit: 6,
        unitName: 'La Città & I Servizi',
        title: 'GRAMMATICA: L\'IMPERATIVO (ISTRUZIONI E DIVIETI)',
        headerTitle: 'Grammatica: L\'Imperativo (Istruzioni e Divieti)',
        label: 'Grammatica: L\'Imperativo (Istruzioni e Divieti)',
        accent: '#c2410c',
        subheadline: 'Usiamo l\'imperativo per dare istruzioni, indicazioni stradali o regole negli uffici pubblici:',
        infoBoxes: [
            {
                title: '👉 Imperativo informale (TU) e formale (LEI)',
                color: '#c2410c',
                lines: [
                    { text: 'Verbi in -ARE: tu GIR-A / FIRMA! · Lei GIR-I / FIRMI! (es. "Firmi qui, per favore")', speak: 'Gira, firmi. Firmi qui, per favore.' },
                    { text: 'Verbi in -ERE / -IRE: tu PREND-I / APR-I! · Lei PREND-A / APR-A! (es. "Prenda il numero")', speak: 'Prendi, apra. Prenda il numero per la fila.' },
                    { text: 'Imperativo NEGATIVO (TU) = NON + INFINITO: "Non correre!" · "Non fumare!" · "Non parcheggiare!"', speak: 'Non correre! Non fumare! Non parcheggiare!' }
                ]
            },
            {
                title: '🚦 Permesso o Vietato?',
                color: '#0284c7',
                lines: [
                    { text: 'È VIETATO (= proibito): "È vietato fumare negli uffici e nei bar al chiuso."', speak: 'È vietato fumare negli uffici e nei bar al chiuso.' },
                    { text: 'È PERMESSO (= si può fare): "È permesso chiedere informazioni allo sportello."', speak: 'È permesso chiedere informazioni allo sportello.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Come trasformi in divieto (tu) il verbo FUMARE?',
                emoji: '🚭',
                options: [
                    { label: 'NON FUMARE!', ok: true, msg: 'Esatto! L\'imperativo negativo con "tu" usa sempre NON + INFINITO!' },
                    { label: 'NON FUMA!', ok: false, msg: 'Attenzione: con "tu" al negativo si usa l\'infinito (NON + FUMARE)!' }
                ]
            },
            {
                prompt: 'L\'impiegato allo sportello parla dando del "Lei". Quale istruzione è corretta?',
                emoji: '🏢',
                options: [
                    { label: 'Compili questo modulo e firmi in basso, per favore.', ok: true, msg: 'Perfetto! Con "Lei" i verbi in -ARE terminano in -I: compili, firmi!' },
                    { label: 'Compila questo modulo subito!', ok: false, msg: '"Compila" è informale (tu), non formale (Lei)!' }
                ]
            },
            {
                prompt: 'Dai un\'indicazione stradale a un tuo amico (tu): "___ dritto e poi ___ a sinistra!"',
                emoji: '🧭',
                options: [
                    { label: 'VAI · GIRA', ok: true, msg: 'Bravissimo! Con "tu" diciamo: Vai dritto e gira a sinistra!' },
                    { label: 'VADA · GIRI', ok: false, msg: '"Vada" e "giri" si usano con il "Lei" formale!' }
                ]
            },
            {
                prompt: 'In Italia fumare dentro un bar o un ufficio pubblico è:',
                emoji: '⚖️',
                options: [
                    { label: 'VIETATO dalla legge', ok: true, msg: 'Esatto! Nei locali pubblici al chiuso in Italia è vietato fumare!' },
                    { label: 'PERMESSO sempre', ok: false, msg: 'No, nei luoghi pubblici chiusi fumare è vietato!' }
                ]
            },
            {
                prompt: 'Completa il cartello all\'ingresso dell\'ufficio postale (Lei): "___ il biglietto e ___ il Suo turno."',
                emoji: '🎟️',
                options: [
                    { label: 'PRENDA · ASPETTI', ok: true, msg: 'Ottimo! PRENDERE → PRENDA, ASPETTARE → ASPETTI con il Lei!' },
                    { label: 'PRENDI · ASPETTA', ok: false, msg: 'Queste sono le forme informali del "tu", sul cartello pubblico si usa il "Lei"!' }
                ]
            }
        ]
    });

    // =========================================================================
    // QUADERNO 2 · UNITÀ 7 (LE INDICAZIONI STRADALI) — Strada, Segnali, Cartina
    // =========================================================================

    registerSheet({
        id: 1065,
        unit: 7,
        unitName: 'Le Indicazioni Stradali',
        title: 'IN STRADA: PAROLE DEL TRAFFICO E DELLA CITTÀ',
        headerTitle: 'In Strada: Parole del Traffico e della Città',
        label: 'In Strada: Parole del Traffico e della Città',
        accent: '#c2410c',
        subheadline: 'Ascolta le parole fondamentali per muoverti in sicurezza nelle strade italiane:',
        wordCards: [
            { label: 'IL PEDONE', sub: 'Chi cammina a piedi', icon: '🚶', speak: 'Il pedone cammina sul marciapiede' },
            { label: 'LE STRISCE PEDONALI', sub: 'Per attraversare', icon: '🦓', speak: 'Le strisce pedonali servono per attraversare la strada' },
            { label: 'IL MARCIAPIEDE', sub: 'Spazio sicuro ai lati', icon: '🛣️', speak: 'Il marciapiede è riservato ai pedoni' },
            { label: 'L\'INCROCIO', sub: 'Dove si incontrano vie', icon: '➕', speak: 'L\'incrocio è il punto dove si incrociano due strade' },
            { label: 'IL SEMAFORO', sub: 'Rosso, giallo, verde', icon: '🚦', speak: 'Il semaforo regola il traffico con rosso, giallo e verde' },
            { label: 'IL VIGILE', sub: 'Polizia locale', icon: '👮', speak: 'Il vigile urbano controlla il traffico in città' },
            { label: 'LA PIAZZA', sub: 'Spazio aperto centrale', icon: '⛲', speak: 'La piazza è il cuore della città' },
            { label: 'L\'ANGOLO', sub: 'Dove gira la strada', icon: '📐', speak: 'All\'angolo della strada c\'è una farmacia' }
        ],
        questions: [
            {
                prompt: 'Dove deve camminare il pedone per essere al sicuro dalle automobili?',
                emoji: '🚶',
                options: [
                    { label: 'SUL MARCIAPIEDE', ok: true, msg: 'Esatto! I pedoni camminano sul marciapiede, mentre le auto circolano sulla carreggiata!' },
                    { label: 'IN MEZZO ALLA CARREGGIATA', ok: false, msg: 'La carreggiata è la parte riservata ai veicoli: camminarci è pericoloso!' }
                ]
            },
            {
                prompt: 'Quale parte della strada è dipinta con righe bianche per far attraversare i pedoni?',
                emoji: '🦓',
                options: [
                    { label: 'LE STRISCE PEDONALI', ok: true, msg: 'Bravissimo! Si attraversa sempre sulle strisce pedonali!' },
                    { label: 'IL PARCHEGGIO', ok: false, msg: 'Nel parcheggio si lasciano ferme le automobili.' }
                ]
            },
            {
                prompt: 'Come si chiama il punto in cui due o più strade si incontrano?',
                emoji: '🚦',
                options: [
                    { label: 'L\'INCROCIO', ok: true, msg: 'Perfetto! All\'incrocio bisogna fare molta attenzione al semaforo o allo stop!' },
                    { label: 'LA FERMATA', ok: false, msg: 'La fermata è il punto in cui si aspetta l\'autobus.' }
                ]
            },
            {
                prompt: 'Qual è la differenza tra "una via" e "un corso" in una città italiana?',
                emoji: '🏙️',
                options: [
                    { label: 'Il corso è di solito una strada grande e importante, spesso con molti negozi', ok: true, msg: 'Esatto! In Italia trovi vie, viali alberati, corsi principali e piazze!' },
                    { label: 'Il corso è un fiume dove passano solo le barche', ok: false, msg: 'In città "Corso" indica un\'ampia strada principale (es. Corso Italia)!' }
                ]
            },
            {
                prompt: 'Chi è il "vigile urbano" (agente di Polizia Locale)?',
                emoji: '👮',
                options: [
                    { label: 'L\'agente che regola il traffico e aiuta i cittadini in città', ok: true, msg: 'Ottimo! Puoi anche chiedere indicazioni stradali a un vigile urbano!' },
                    { label: 'L\'autista del treno regionale', ok: false, msg: 'Chi guida il treno è il macchinista!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1066,
        unit: 7,
        unitName: 'Le Indicazioni Stradali',
        title: 'SEGNALI STRADALI E REGOLE DI SICUREZZA',
        headerTitle: 'Segnali Stradali e Regole di Sicurezza',
        label: 'Segnali Stradali e Regole di Sicurezza',
        accent: '#c2410c',
        subheadline: 'Impara a riconoscere le forme dei segnali stradali e le regole base del codice della strada:',
        infoBoxes: [
            {
                title: '🛑 Le 4 Forme dei Cartelli Stradali',
                color: '#c2410c',
                lines: [
                    { text: '⚠️ TRIANGOLO con bordo rosso = PERICOLO (es. attraversamento pedoni, curva, scuola).', speak: 'Triangolo rosso: pericolo. Per esempio attraversamento pedoni o scuola.' },
                    { text: '🚫 CERCHIO con bordo rosso = DIVIETO (es. divieto di sosta, senso vietato, limite 50 km/h).', speak: 'Cerchio rosso: divieto. Per esempio divieto di sosta o limite cinquanta.' },
                    { text: '🔵 CERCHIO BLU = OBBLIGO (es. pista ciclabile, direzione obbligatoria a destra).', speak: 'Cerchio blu: obbligo. Per esempio pista ciclabile o direzione obbligatoria.' },
                    { text: '🟦 RETTANGOLO / QUADRATO = INDICAZIONE (es. parcheggio P, ospedale H, senso unico).', speak: 'Rettangolo o quadrato: indicazione. Per esempio parcheggio o ospedale.' }
                ]
            },
            {
                title: '🚗 Sicurezza e Patente',
                color: '#059669',
                lines: [
                    { text: 'In auto è obbligatoria la CINTURA di sicurezza · In moto o scooter è obbligatorio il CASCO.', speak: 'In auto è obbligatoria la cintura di sicurezza. In moto è obbligatorio il casco.' },
                    { text: 'Per guidare un\'automobile in Italia serve la PATENTE B (dai 18 anni).', speak: 'Per guidare un\'automobile serve la patente B.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Vedi un cartello a forma di TRIANGOLO con il bordo rosso: che tipo di segnale è?',
                emoji: '⚠️',
                options: [
                    { label: 'UN SEGNALE DI PERICOLO', ok: true, msg: 'Esatto! Il triangolo rosso avvisa sempre di un pericolo vicino!' },
                    { label: 'UN SEGNALE DI PARCHEGGIO', ok: false, msg: 'Il parcheggio è indicato da un quadrato blu con la lettera P!' }
                ]
            },
            {
                prompt: 'Che cosa devi fare davanti al segnale ottagonale rosso con la scritta "STOP"?',
                emoji: '🛑',
                options: [
                    { label: 'Fermarti completamente e dare la precedenza agli altri veicoli', ok: true, msg: 'Bravissimo! Allo STOP bisogna fermarsi sempre e controllare prima di ripartire!' },
                    { label: 'Accelerare per passare più in fretta', ok: false, msg: 'Mai accelerare allo STOP: è obbligatorio fermarsi!' }
                ]
            },
            {
                prompt: 'Un cartello ROTONDO BLU con il disegno di una bicicletta indica:',
                emoji: '🚲',
                options: [
                    { label: 'OBBLIGO: pista ciclabile riservata alle biciclette', ok: true, msg: 'Perfetto! Il cerchio blu indica sempre un obbligo o un percorso riservato!' },
                    { label: 'DIVIETO di usare la bicicletta', ok: false, msg: 'Il divieto è un cerchio bianco con il bordo rosso!' }
                ]
            },
            {
                prompt: 'Quale protezione è obbligatoria per legge quando viaggi in motorino o in moto?',
                emoji: '🏍️',
                options: [
                    { label: 'IL CASCO ALLACCIATO', ok: true, msg: 'Esatto! Il casco protegge la testa ed è sempre obbligatorio su moto e scooter!' },
                    { label: 'GLI OCCHIALI DA SOLE', ok: false, msg: 'Gli occhiali da sole sono facoltativi, il casco invece è obbligatorio!' }
                ]
            },
            {
                prompt: 'Vedi un segnale rotondo con bordo rosso e il numero "50" al centro. Cosa significa?',
                emoji: '🚗',
                options: [
                    { label: 'Limite massimo di velocità: non superare i 50 km all\'ora', ok: true, msg: 'Ottimo! È il limite di velocità classico nei centri abitati in Italia!' },
                    { label: 'Mancano 50 chilometri alla prossima città', ok: false, msg: 'Il cerchio rosso con un numero indica il limite massimo di velocità!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1067,
        unit: 7,
        unitName: 'Le Indicazioni Stradali',
        title: 'LEGGERE UNA CARTINA E CHIEDERE L\'INDIRIZZO',
        headerTitle: 'Leggere una Cartina e Chiedere l\'Indirizzo',
        label: 'Leggere una Cartina e Chiedere l\'Indirizzo',
        accent: '#c2410c',
        subheadline: 'Leggi e ascolta il percorso sulla cartina del centro e rispondi alle domande di orientamento:',
        infoBoxes: [
            {
                title: '🗺️ Percorso: Dalla Stazione al Comune',
                color: '#c2410c',
                lines: [
                    { text: 'Passante: "Scusi, per andare in Comune (all\'anagrafe) da qui?"', speak: 'Scusi, per andare in Comune da qui?' },
                    { text: 'Cittadino: "È molto semplice! Esca dalla stazione e vada sempre dritto lungo Viale Roma per 200 metri."', speak: 'Esca dalla stazione e vada sempre dritto lungo Viale Roma per duecento metri.' },
                    { text: 'Cittadino: "Al primo semaforo giri a destra in Via Mazzini. Passi davanti alla chiesa e alla farmacia."', speak: 'Al primo semaforo giri a destra in Via Mazzini. Passi davanti alla chiesa e alla farmacia.' },
                    { text: 'Cittadino: "In fondo alla via c\'è Piazza Libertà: il Comune è proprio all\'angolo, di fronte alla banca!"', speak: 'In fondo alla via c\'è Piazza Libertà: il Comune è proprio all\'angolo, di fronte alla banca.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Da dove parte il percorso descritto nelle indicazioni?',
                emoji: '🚉',
                options: [
                    { label: 'Dalla stazione', ok: true, msg: 'Esatto! Si parte uscendo dalla stazione su Viale Roma!' },
                    { label: 'Dall\'ospedale', ok: false, msg: 'Rileggi la prima indicazione del cittadino!' }
                ]
            },
            {
                prompt: 'Che cosa bisogna fare al primo semaforo?',
                emoji: '🚦',
                options: [
                    { label: 'Girare a destra in Via Mazzini', ok: true, msg: 'Bravissimo! Al primo semaforo si gira a destra in Via Mazzini!' },
                    { label: 'Tornare indietro alla stazione', ok: false, msg: 'Rileggi attentamente la seconda indicazione!' }
                ]
            },
            {
                prompt: 'Dove si trova esattamente il Comune rispetto alla banca?',
                emoji: '🏛️',
                options: [
                    { label: 'All\'angolo di Piazza Libertà, di fronte alla banca', ok: true, msg: 'Perfetto! Hai seguito con precisione tutta la mappa mentale!' },
                    { label: 'Fuori città, vicino all\'autostrada', ok: false, msg: 'Rileggi l\'ultima riga del dialogo!' }
                ]
            },
            {
                prompt: 'Quale frase è più educata per chiedere la strada a uno sconosciuto?',
                emoji: '💬',
                options: [
                    { label: 'Scusi, mi sa dire dov\'è la fermata dell\'autobus, per favore?', ok: true, msg: 'Ottimo! "Scusi, mi sa dire..." è la formula italiana più chiara e gentile!' },
                    { label: 'Ehi tu, dimmi la fermata!', ok: false, msg: 'Con gli sconosciuti usiamo "Scusi" e il registro cortese!' }
                ]
            }
        ]
    });

    // =========================================================================
    // QUADERNO 2 · UNITÀ 8 (I TRASPORTI & IN VIAGGIO) — Stazione, Verbi moto, Dialogo
    // =========================================================================

    registerSheet({
        id: 1068,
        unit: 8,
        unitName: 'I Trasporti & In Viaggio',
        title: 'IN STAZIONE E SULL\'AUTOBUS',
        headerTitle: 'In Stazione e sull\'Autobus',
        label: 'In Stazione e sull\'Autobus',
        accent: '#c2410c',
        subheadline: 'Ascolta il lessico pratico per viaggiare con i mezzi pubblici in Italia senza imprevisti:',
        wordCards: [
            { label: 'IL BIGLIETTO', sub: 'Andata o andata e ritorno', icon: '🎫', speak: 'Il biglietto di andata e ritorno' },
            { label: 'L\'ABBONAMENTO', sub: 'Mensile o annuale', icon: '🪪', speak: 'L\'abbonamento mensile per autobus e metro' },
            { label: 'CONVALIDARE', sub: 'Timbrare prima di salire', icon: '✅', speak: 'Convalidare il biglietto alla macchinetta' },
            { label: 'IL BINARIO', sub: 'Dove parte il treno', icon: '🚆', speak: 'Il treno parte dal binario quattro' },
            { label: 'IL RITARDO', sub: 'Quando arriva più tardi', icon: '⏱️', speak: 'Il treno ha dieci minuti di ritardo' },
            { label: 'LA COINCIDENZA', sub: 'Cambio di treno o bus', icon: '🔄', speak: 'Devo cambiare treno: ho una coincidenza a Bologna' },
            { label: 'IL CAPOLINEA', sub: 'Ultima fermata della linea', icon: '🏁', speak: 'Scendo al capolinea dell\'autobus' },
            { label: 'IL CONTROLLORE', sub: 'Verifica i biglietti', icon: '🧑‍✈️', speak: 'Il controllore controlla i biglietti sul treno' }
        ],
        questions: [
            {
                prompt: 'Prima di salire su un treno regionale con un biglietto cartaceo, che cosa devi fare obbligatoriamente?',
                emoji: '🎫',
                options: [
                    { label: 'CONVALIDARLO (timbrarlo) alla macchinetta in stazione', ok: true, msg: 'Esatto! Un biglietto cartaceo non convalidato non è valido e fa rischiare la multa!' },
                    { label: 'Piegarlo in quattro senza timbrarlo', ok: false, msg: 'Bisogna sempre convalidarlo prima della partenza!' }
                ]
            },
            {
                prompt: 'Prendi l\'autobus tutti i giorni per andare a scuola o al lavoro: che cosa ti conviene comprare?',
                emoji: '🪪',
                options: [
                    { label: 'UN ABBONAMENTO MENSILE O ANNUALE', ok: true, msg: 'Bravissimo! L\'abbonamento costa molto meno rispetto a comprare un biglietto ogni giorno!' },
                    { label: 'Un biglietto aereo', ok: false, msg: 'Per gli autobus urbani si fa l\'abbonamento mensile o annuale!' }
                ]
            },
            {
                prompt: 'Sul tabellone luminoso della stazione leggi: "BINARIO 7 · RITARDO 15 MIN". Che cosa significa?',
                emoji: '🚆',
                options: [
                    { label: 'Il treno parte dal binario 7 con 15 minuti di ritardo', ok: true, msg: 'Perfetto! Sai leggere perfettamente i tabelloni delle stazioni italiane!' },
                    { label: 'Il treno è partito 15 minuti in anticipo', ok: false, msg: '"Ritardo" significa che arriva o parte più tardi dell\'orario previsto!' }
                ]
            },
            {
                prompt: 'Che cos\'è il "capolinea" di un autobus o della metropolitana?',
                emoji: '🏁',
                options: [
                    { label: 'La prima o l\'ultima fermata del percorso della linea', ok: true, msg: 'Esatto! Al capolinea il mezzo finisce la corsa e poi riparte nel senso opposto!' },
                    { label: 'Il negozio dove si comprano le valigie', ok: false, msg: 'Il capolinea è la fermata iniziale o finale di una linea.' }
                ]
            },
            {
                prompt: 'Se il tuo viaggio non è diretto e devi cambiare treno in un\'altra stazione, devi prendere:',
                emoji: '🔄',
                options: [
                    { label: 'UNA COINCIDENZA', ok: true, msg: 'Ottimo! La coincidenza è il secondo treno o autobus collegato al primo!' },
                    { label: 'UNA PATENTE', ok: false, msg: 'La patente serve per guidare un veicolo privato.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1069,
        unit: 8,
        unitName: 'I Trasporti & In Viaggio',
        title: 'IN VIAGGIO: ANDARE, VENIRE, TORNARE E VACANZE',
        headerTitle: 'In Viaggio: Andare, Venire, Tornare e Vacanze',
        label: 'In Viaggio: Andare, Venire, Tornare e Vacanze',
        accent: '#c2410c',
        subheadline: 'Impara a distinguere ANDARE, VENIRE e TORNARE e le parole utili per una vacanza:',
        infoBoxes: [
            {
                title: '🧭 ANDARE · VENIRE · TORNARE',
                color: '#c2410c',
                lines: [
                    { text: 'ANDARE = muoversi verso un altro luogo: "Mattia va in vacanza in montagna."', speak: 'Mattia va in vacanza in montagna.' },
                    { text: 'VENIRE = muoversi verso chi parla o chi ascolta: "Domani viene Leonardo a casa mia!"', speak: 'Domani viene Leonardo a casa mia!' },
                    { text: 'TORNARE = rientrare nel posto di partenza: "Lucrezia torna a casa domani sera."', speak: 'Lucrezia torna a casa domani sera.' }
                ]
            },
            {
                title: '🏖️ Parole delle Vacanze',
                color: '#0284c7',
                lines: [
                    { text: 'Mete: al mare · in montagna · in una città d\'arte · al lago · in campagna.', speak: 'Al mare, in montagna, in una città d\'arte, al lago, in campagna.' },
                    { text: 'OMAGGIO = regalo gratuito (non si paga!) · SOUVENIR = ricordo comprato in viaggio.', speak: 'L\'omaggio è gratuito. Il souvenir è un ricordo del viaggio.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Sei a casa tua e inviti un amico. Quale verbo usi?',
                emoji: '🏠',
                options: [
                    { label: 'VIENI a casa mia oggi pomeriggio?', ok: true, msg: 'Esatto! Usiamo VENIRE quando qualcuno si muove verso il luogo in cui siamo!' },
                    { label: 'VAI a casa mia oggi pomeriggio?', ok: false, msg: 'Se sei già a casa tua, verso di te si usa VENIRE!' }
                ]
            },
            {
                prompt: 'Dopo una settimana di vacanza al mare, domenica sera la famiglia rientra nella propria città. Quale verbo è preciso?',
                emoji: '🚗',
                options: [
                    { label: 'TORNA a casa', ok: true, msg: 'Bravissimo! TORNARE significa rientrare al punto di partenza!' },
                    { label: 'NASCE a casa', ok: false, msg: 'Per rientrare da un viaggio si usa TORNARE!' }
                ]
            },
            {
                prompt: 'In albergo o in un negozio trovi un piccolo "omaggio" per i clienti. Che significa?',
                emoji: '🎁',
                options: [
                    { label: 'È gratuito: è un regalo e non devi pagarlo', ok: true, msg: 'Perfetto! "In omaggio" significa sempre gratis!' },
                    { label: 'Costa il doppio del prezzo normale', ok: false, msg: 'Al contrario: l\'omaggio è completamente gratuito!' }
                ]
            },
            {
                prompt: 'Completa correttamente le preposizioni delle vacanze: "Quest\'estate andiamo ___ mare o ___ montagna?"',
                emoji: '⛰️',
                options: [
                    { label: 'AL mare · IN montagna', ok: true, msg: 'Esatto! In italiano si dice sempre AL mare e IN montagna!' },
                    { label: 'IN mare · AL montagna', ok: false, msg: 'Ricorda la coppia fissa: AL mare / IN montagna!' }
                ]
            },
            {
                prompt: 'Che cos\'è un "souvenir" che compri quando visiti una città d\'arte come Venezia o Roma?',
                emoji: '🛍️',
                options: [
                    { label: 'Un piccolo oggetto ricordo del viaggio', ok: true, msg: 'Ottimo! Una calamita, una cartolina o un portachiavi sono classici souvenir!' },
                    { label: 'Il biglietto del tram urbano', ok: false, msg: 'Il souvenir è un oggetto ricordo che si porta a casa da un viaggio.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1070,
        unit: 8,
        unitName: 'I Trasporti & In Viaggio',
        title: 'ASCOLTO E DIALOGO: ALLA BIGLIETTERIA',
        headerTitle: 'Ascolto e Dialogo: Alla Biglietteria',
        label: 'Ascolto e Dialogo: Alla Biglietteria',
        accent: '#c2410c',
        subheadline: 'Ascolta il dialogo tra un viaggiatore e l\'addetto della biglietteria ferroviaria, poi rispondi:',
        infoBoxes: [
            {
                title: '🚆 Dialogo in Stazione',
                color: '#c2410c',
                lines: [
                    { text: 'Viaggiatore: "Buongiorno! A che ora parte il prossimo treno regionale per Firenze?"', speak: 'Buongiorno! A che ora parte il prossimo treno regionale per Firenze?' },
                    { text: 'Addetto: "Il prossimo parte alle 10:25 dal binario 3 ed è diretto, senza cambi."', speak: 'Il prossimo parte alle dieci e venticinque dal binario tre ed è diretto, senza cambi.' },
                    { text: 'Viaggiatore: "Perfetto! Vorrei un biglietto di andata e ritorno in seconda classe, per favore. Quanto costa?"', speak: 'Perfetto! Vorrei un biglietto di andata e ritorno in seconda classe, per favore. Quanto costa?' },
                    { text: 'Addetto: "Sono 18 euro in totale. Ecco il biglietto: ricordi di convalidarlo prima di salire sul treno!"', speak: 'Sono diciotto euro in totale. Ecco il biglietto: ricordi di convalidarlo prima di salire sul treno!' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'A che ora e da quale binario parte il treno per Firenze?',
                emoji: '🕙',
                options: [
                    { label: 'Alle 10:25 dal binario 3', ok: true, msg: 'Esatto! Hai colto sia l\'orario sia il numero del binario!' },
                    { label: 'Alle 18:00 dal binario 10', ok: false, msg: 'Rileggi la seconda battuta dell\'addetto!' }
                ]
            },
            {
                prompt: 'Il viaggiatore deve cambiare treno durante il tragitto?',
                emoji: '🔄',
                options: [
                    { label: 'No, il treno è diretto (senza cambi)', ok: true, msg: 'Bravissimo! Un treno diretto arriva a destinazione senza coincidenze!' },
                    { label: 'Sì, deve fare due cambi', ok: false, msg: 'L\'addetto dice chiaramente che è diretto!' }
                ]
            },
            {
                prompt: 'Che tipo di biglietto compra il viaggiatore e quanto paga?',
                emoji: '💶',
                options: [
                    { label: 'Andata e ritorno in seconda classe, 18 euro', ok: true, msg: 'Perfetto! 18 euro in totale per andata e ritorno!' },
                    { label: 'Solo andata in prima classe, 30 euro', ok: false, msg: 'Rileggi le ultime due battute del dialogo!' }
                ]
            },
            {
                prompt: 'Che cosa ricorda l\'addetto al viaggiatore alla fine del dialogo?',
                emoji: '✅',
                options: [
                    { label: 'Di convalidare il biglietto prima di salire', ok: true, msg: 'Ottimo! Convalidare il biglietto regionale è fondamentale!' },
                    { label: 'Di comprare un ombrello', ok: false, msg: 'Rileggi l\'ultima frase dell\'addetto!' }
                ]
            }
        ]
    });

    // =========================================================================
    // QUADERNO 2 · UNITÀ 9 (LE PREPOSIZIONI) — Semplici, Articolate, Palestra
    // =========================================================================

    registerSheet({
        id: 1071,
        unit: 9,
        unitName: 'Le Preposizioni',
        title: 'PREPOSIZIONI SEMPLICI: DI, A, DA, IN, CON, SU, PER, TRA/FRA',
        headerTitle: 'Preposizioni Semplici: Di, A, Da, In, Con, Su, Per, Tra/Fra',
        label: 'Preposizioni Semplici: Di, A, Da, In, Con, Su, Per, Tra/Fra',
        accent: '#c2410c',
        subheadline: 'Le 9 preposizioni semplici collegano le parole nella frase: impara gli usi principali di ciascuna!',
        infoBoxes: [
            {
                title: '🔗 Le Prime 5: DI · A · DA · IN · CON',
                color: '#c2410c',
                lines: [
                    { text: 'DI (possesso, origine, materia): "Il libro di Sara" · "Sono di Napoli" · "Un tavolo di legno".', speak: 'Il libro di Sara. Sono di Napoli. Un tavolo di legno.' },
                    { text: 'A (città, orario, luogo fisso): "Vivo a Torino" · "Alle otto" · "Vado a scuola / a casa".', speak: 'Vivo a Torino. Vado a scuola. Torno a casa.' },
                    { text: 'DA (provenienza, persona, durata): "Vengo da Milano" · "Vado dal medico" · "Studio italiano da un anno".', speak: 'Vengo da Milano. Studio italiano da un anno.' },
                    { text: 'IN (Stati, regioni, mezzi, luoghi): "Vivo in Italia" · "Vado in treno / in biblioteca / in banca".', speak: 'Vivo in Italia. Vado in treno. Vado in biblioteca.' },
                    { text: 'CON (compagnia, strumento): "Esco con gli amici" · "Scrivo con la penna".', speak: 'Esco con gli amici. Scrivo con la penna.' }
                ]
            },
            {
                title: '🔗 Le Altre 4: SU · PER · TRA / FRA',
                color: '#0284c7',
                lines: [
                    { text: 'SU (posizione sopra / argomento): "Un libro su Roma" · "Sul tavolo".', speak: 'Un libro su Roma.' },
                    { text: 'PER (destinazione con partire, scopo): "Parto per Venezia" · "Studio per imparare".', speak: 'Parto per Venezia. Studio per imparare.' },
                    { text: 'TRA / FRA (posizione in mezzo / tempo futuro): "Tra la casa e il parco" · "Arrivo fra dieci minuti".', speak: 'Tra la casa e il parco. Arrivo fra dieci minuti.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Completa con la preposizione giusta: "Il treno parte ___ Milano alle 9:00."',
                emoji: '🚆',
                options: [
                    { label: 'PER', ok: true, msg: 'Esatto! Con il verbo PARTIRE per una meta si usa sempre PER!' },
                    { label: 'CON', ok: false, msg: 'CON indica compagnia o strumento, per la meta di partenza si usa PER!' },
                    { label: 'SU', ok: false, msg: 'Con "partire" verso una destinazione si usa PER!' }
                ]
            },
            {
                prompt: 'Completa: "Abito in Italia ___ due anni e parlo bene italiano!"',
                emoji: '📅',
                options: [
                    { label: 'DA', ok: true, msg: 'Bravissimo! DA + tempo indica un\'azione iniziata nel passato che continua ancora oggi!' },
                    { label: 'FRA', ok: false, msg: 'FRA indica un tempo futuro ("fra due anni"), non una durata già iniziata!' }
                ]
            },
            {
                prompt: 'Completa: "L\'autobus arriva ___ cinque minuti: aspettiamo qui!"',
                emoji: '⏱️',
                options: [
                    { label: 'FRA (o TRA)', ok: true, msg: 'Perfetto! FRA / TRA + tempo indica quanto manca nel futuro!' },
                    { label: 'DI', ok: false, msg: 'Per indicare un tempo futuro usiamo FRA o TRA!' }
                ]
            },
            {
                prompt: 'Completa: "Questa giacca è ___ lana e appartiene ___ Marco."',
                emoji: '🧥',
                options: [
                    { label: 'DI · A', ok: true, msg: 'Esatto! DI indica il materiale (di lana), A indica a chi appartiene!' },
                    { label: 'CON · IN', ok: false, msg: 'Per il materiale usiamo DI ("di lana") e con "appartenere" usiamo A!' }
                ]
            },
            {
                prompt: 'Completa: "Ogni mattina vado a scuola ___ la mia migliore amica."',
                emoji: '🤝',
                options: [
                    { label: 'CON', ok: true, msg: 'Ottimo! CON indica la compagnia!' },
                    { label: 'SU', ok: false, msg: 'Per la compagnia si usa sempre CON!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1072,
        unit: 9,
        unitName: 'Le Preposizioni',
        title: 'LE PREPOSIZIONI ARTICOLATE (TABELLA COMPLETA)',
        headerTitle: 'Le Preposizioni Articolate (Tabella Completa)',
        label: 'Le Preposizioni Articolate (Tabella Completa)',
        accent: '#c2410c',
        subheadline: 'Quando DI, A, DA, IN, SU incontrano un articolo determinativo, si fondono in una sola parola:',
        infoBoxes: [
            {
                title: '📊 Tabella delle Preposizioni Articolate',
                color: '#c2410c',
                lines: [
                    { text: 'DI + il/lo/l\'/la/i/gli/le → DEL · DELLO · DELL\' · DELLA · DEI · DEGLI · DELLE', speak: 'Del, dello, dell\', della, dei, degli, delle.' },
                    { text: 'A + il/lo/l\'/la/i/gli/le → AL · ALLO · ALL\' · ALLA · AI · AGLI · ALLE', speak: 'Al, allo, all\', alla, ai, agli, alle.' },
                    { text: 'DA + il/lo/l\'/la/i/gli/le → DAL · DALLO · DALL\' · DALLA · DAI · DAGLI · DALLE', speak: 'Dal, dallo, dall\', dalla, dai, dagli, dalle.' },
                    { text: 'IN + il/lo/l\'/la/i/gli/le → NEL · NELLO · NELL\' · NELLA · NEI · NEGLI · NELLE', speak: 'Nel, nello, nell\', nella, nei, negli, nelle.' },
                    { text: 'SU + il/lo/l\'/la/i/gli/le → SUL · SULLO · SULL\' · SULLA · SUI · SUGLI · SULLE', speak: 'Sul, sullo, sull\', sulla, sui, sugli, sulle.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Come si fondono IN + LA in "Metto il quaderno ___ cartella"?',
                emoji: '🎒',
                options: [
                    { label: 'NELLA', ok: true, msg: 'Esatto! IN + LA diventa sempre NELLA!' },
                    { label: 'INLA', ok: false, msg: 'IN si trasforma in NE- quando si unisce all\'articolo: NELLA!' },
                    { label: 'SULLA', ok: false, msg: 'SULLA significa "sopra" (SU + LA), dentro si dice NELLA!' }
                ]
            },
            {
                prompt: 'Completa con A + GLI: "La maestra spiega la lezione ___ studenti."',
                emoji: '👩‍🏫',
                options: [
                    { label: 'AGLI', ok: true, msg: 'Bravissimo! A + GLI = AGLI (davanti a s+consonante: studenti)!' },
                    { label: 'AI', ok: false, msg: 'Davanti a "studenti" l\'articolo è GLI, quindi A + GLI = AGLI!' }
                ]
            },
            {
                prompt: 'Completa con SU + IL: "Le chiavi di casa sono ___ tavolo della cucina."',
                emoji: '🔑',
                options: [
                    { label: 'SUL', ok: true, msg: 'Perfetto! SU + IL = SUL tavolo!' },
                    { label: 'DAL', ok: false, msg: 'DAL indica provenienza (DA + IL), sopra si dice SUL!' }
                ]
            },
            {
                prompt: 'Completa con DA + LO: "Vado ___ zio che abita vicino al parco."',
                emoji: '🚶',
                options: [
                    { label: 'DALLO', ok: true, msg: 'Esatto! Davanti a Z usiamo LO, quindi DA + LO = DALLO zio!' },
                    { label: 'DAL', ok: false, msg: 'Davanti a "zio" l\'articolo è LO (non IL): DALLO zio!' }
                ]
            },
            {
                prompt: 'Completa con DI + LE: "Il colore ___ foglie in autunno è arancione."',
                emoji: '🍂',
                options: [
                    { label: 'DELLE', ok: true, msg: 'Ottimo! DI + LE = DELLE foglie!' },
                    { label: 'DEI', ok: false, msg: '"Foglie" è femminile plurale (LE foglie): quindi DELLE!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1073,
        unit: 9,
        unitName: 'Le Preposizioni',
        title: 'PALESTRA PREPOSIZIONI: A vs IN E LUOGHI QUOTIDIANI',
        headerTitle: 'Palestra Preposizioni: A vs IN e Luoghi Quotidiani',
        label: 'Palestra Preposizioni: A vs IN e Luoghi Quotidiani',
        accent: '#c2410c',
        subheadline: 'Allenati a scegliere senza errori tra A, IN, DA e le preposizioni articolate nei contesti di ogni giorno:',
        infoBoxes: [
            {
                title: '🎯 Regola d\'Oro: A oppure IN?',
                color: '#c2410c',
                lines: [
                    { text: 'Usiamo A (o AL/ALLA) con: CITTÀ (a Roma, a Bari), a casa, a scuola, a letto, al bar, al parco, al supermercato, al cinema.', speak: 'A Roma, a casa, a scuola, al bar, al parco, al supermercato.' },
                    { text: 'Usiamo IN con: STATI e REGIONI (in Italia, in Sicilia), mezzi (in treno, in bici, in auto), in ufficio, in banca, in farmacia, in pizzeria, in vacanza.', speak: 'In Italia, in Sicilia, in treno, in ufficio, in banca, in farmacia, in pizzeria.' },
                    { text: 'Usiamo DA (o DAL/DALLA) con le PERSONE e professioni: da Maria, dal medico, dal dentista, dal panettiere.', speak: 'Da Maria, dal medico, dal dentista, dal panettiere.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Completa: "Mia cugina vive ___ Francia, ___ Parigi."',
                emoji: '🗺️',
                options: [
                    { label: 'IN · A', ok: true, msg: 'Esatto! IN con gli Stati (in Francia), A con le città (a Parigi)!' },
                    { label: 'A · IN', ok: false, msg: 'È il contrario: IN per le nazioni e A per le città!' }
                ]
            },
            {
                prompt: 'Completa: "Oggi pomeriggio devo andare ___ dentista e poi ___ farmacia."',
                emoji: '🦷',
                options: [
                    { label: 'DAL · IN', ok: true, msg: 'Bravissimo! Con le persone/professioni si usa DAL (dal dentista), con i negozi in -IA si usa IN (in farmacia)!' },
                    { label: 'AL · A', ok: false, msg: 'Ricorda: DAL dentista (persona) e IN farmacia (negozio in -ia)!' }
                ]
            },
            {
                prompt: 'Come dici correttamente che usi la bicicletta o il treno per spostarti?',
                emoji: '🚲',
                options: [
                    { label: 'Vado IN bicicletta / IN treno (ma A piedi!)', ok: true, msg: 'Perfetto! Con i mezzi si usa IN, solo "a piedi" usa A!' },
                    { label: 'Vado A bicicletta / A treno', ok: false, msg: 'Con i mezzi di trasporto si usa sempre IN!' }
                ]
            },
            {
                prompt: 'Completa: "Sabato sera mangiamo una pizza ___ pizzeria e poi andiamo ___ cinema."',
                emoji: '🍕',
                options: [
                    { label: 'IN · AL', ok: true, msg: 'Esatto! IN pizzeria (negozio in -ia) e AL cinema!' },
                    { label: 'AL · IN', ok: false, msg: 'Ricorda: IN pizzeria e AL cinema!' }
                ]
            },
            {
                prompt: 'Completa: "Torno ___ casa alle 14:00 e dopo pranzo vado ___ parco con mio fratello."',
                emoji: '🌳',
                options: [
                    { label: 'A · AL', ok: true, msg: 'Ottimo! "A casa" è senza articolo, mentre "al parco" usa A + IL!' },
                    { label: 'IN · NEL', ok: false, msg: 'Con il verbo andare/tornare diciamo "a casa" e "al parco"!' }
                ]
            }
        ]
    });

    // =========================================================================
    // QUADERNO 2 · UNITÀ 10 (PASSATO & TEMPI VERBALI) — 3 tempi, Passato, Imperfetto, Futuro
    // =========================================================================

    registerSheet({
        id: 1074,
        unit: 10,
        unitName: 'Raccontare al Passato & Tempi Verbali',
        title: 'ESSERE E AVERE NEI 3 TEMPI + PAROLE DEL TEMPO',
        headerTitle: 'Essere e Avere nei 3 Tempi + Parole del Tempo',
        label: 'Essere e Avere nei 3 Tempi + Parole del Tempo',
        accent: '#c2410c',
        subheadline: 'Confronta ESSERE e AVERE tra passato, presente e futuro usando gli indicatori temporali:',
        infoBoxes: [
            {
                title: '⏳ Linea del Tempo: Passato · Presente · Futuro',
                color: '#c2410c',
                lines: [
                    { text: 'PASSATO: l\'altro ieri · ieri · la settimana scorsa · l\'anno scorso.', speak: 'L\'altro ieri, ieri, la settimana scorsa, l\'anno scorso.' },
                    { text: 'PRESENTE: oggi · adesso · questo mese · quest\'anno.', speak: 'Oggi, adesso, questo mese, quest\'anno.' },
                    { text: 'FUTURO: domani · dopodomani · la settimana prossima · l\'anno prossimo.', speak: 'Domani, dopodomani, la settimana prossima, l\'anno prossimo.' }
                ]
            },
            {
                title: '🔑 ESSERE e AVERE nei 3 Tempi',
                color: '#0284c7',
                lines: [
                    { text: 'ESSERE: ieri ERO / SONO STATO · oggi SONO · domani SARÒ (ieri era martedì, oggi è mercoledì, domani sarà giovedì).', speak: 'Ieri ero, oggi sono, domani sarò. Ieri era martedì, oggi è mercoledì, domani sarà giovedì.' },
                    { text: 'AVERE: ieri AVEVO / HO AVUTO · oggi HO · domani AVRÒ (ieri avevo febbre, oggi sto bene, domani avrò lezione).', speak: 'Ieri avevo, oggi ho, domani avrò.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Oggi è mercoledì 15. Completa la frase al passato: "Ieri ___ martedì 14."',
                emoji: '📆',
                options: [
                    { label: 'ERA', ok: true, msg: 'Esatto! Al passato diciamo: Ieri ERA martedì!' },
                    { label: 'SARÀ', ok: false, msg: 'SARÀ è futuro (domani), non passato (ieri)!' },
                    { label: 'È', ok: false, msg: 'È indica il presente (oggi)!' }
                ]
            },
            {
                prompt: 'Oggi è il 31 dicembre. Completa al futuro: "Domani ___ il primo gennaio!"',
                emoji: '🎆',
                options: [
                    { label: 'SARÀ', ok: true, msg: 'Bravissimo! Con "domani" usiamo il futuro: SARÀ!' },
                    { label: 'ERA', ok: false, msg: 'ERA è passato, "domani" vuole il futuro SARÀ!' }
                ]
            },
            {
                prompt: 'Come si chiama il giorno PRIMA di ieri?',
                emoji: '⏪',
                options: [
                    { label: 'L\'ALTRO IERI', ok: true, msg: 'Perfetto! L\'altro ieri = 2 giorni fa; dopodomani = fra 2 giorni!' },
                    { label: 'DOPODOMANI', ok: false, msg: 'Dopodomani è il giorno DOPO domani (nel futuro)!' }
                ]
            },
            {
                prompt: 'Completa con AVERE al passato e al futuro: "L\'anno scorso ___ 10 anni, l\'anno prossimo ne ___ 12."',
                emoji: '🎂',
                options: [
                    { label: 'AVEVO · AVRÒ', ok: true, msg: 'Esatto! Passato = AVEVO, presente = HO, futuro = AVRÒ!' },
                    { label: 'AVRÒ · AVEVO', ok: false, msg: 'Attenzione all\'ordine: l\'anno scorso è passato (AVEVO), l\'anno prossimo è futuro (AVRÒ)!' }
                ]
            },
            {
                prompt: 'Qual è l\'infinito della forma passata "io ero"?',
                emoji: '📖',
                options: [
                    { label: 'ESSERE', ok: true, msg: 'Ottimo! "Io ero" è l\'imperfetto del verbo ESSERE!' },
                    { label: 'AVERE', ok: false, msg: 'L\'imperfetto di AVERE è "io avevo"; "io ero" viene da ESSERE!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1075,
        unit: 10,
        unitName: 'Raccontare al Passato & Tempi Verbali',
        title: 'PASSATO PROSSIMO: ESSERE O AVERE? PARTICIPI IRREGOLARI',
        headerTitle: 'Passato Prossimo: Essere o Avere? Participi Irregolari',
        label: 'Passato Prossimo: Essere o Avere? Participi Irregolari',
        accent: '#c2410c',
        subheadline: 'Il passato prossimo si forma con ESSERE o AVERE + il participio passato. Impara le regole e gli irregolari:',
        infoBoxes: [
            {
                title: '⚡ AVERE o ESSERE?',
                color: '#c2410c',
                lines: [
                    { text: 'Con AVERE (la maggior parte dei verbi di azione): ho mangiato · hai parlato · abbiamo studiato.', speak: 'Ho mangiato, hai parlato, abbiamo studiato.' },
                    { text: 'Con ESSERE (movimento, stato, cambiamento): sono andato/a · sei arrivato/a · siamo partiti/e (il participio cambia genere e numero!).', speak: 'Sono andato, sono andata, siamo partiti, siamo partite.' }
                ]
            },
            {
                title: '🌟 Participi Irregolari Indispensabili',
                color: '#7c3aed',
                lines: [
                    { text: 'FARE → FATTO · DIRE → DETTO · SCRIVERE → SCRITTO · LEGGERE → LETTO', speak: 'Fare fatto, dire detto, scrivere scritto, leggere letto.' },
                    { text: 'PRENDERE → PRESO · VEDERE → VISTO · APRIRE → APERTO · VENIRE → VENUTO', speak: 'Prendere preso, vedere visto, aprire aperto, venire venuto.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Sara racconta il suo weekend: "Sabato scorso ___ al mare con la mia famiglia."',
                emoji: '🏖️',
                options: [
                    { label: 'SONO ANDATA', ok: true, msg: 'Esatto! ANDARE vuole ESSERE, e siccome parla Sara (femminile) si accorda: SONO ANDATA!' },
                    { label: 'HO ANDATO', ok: false, msg: 'ANDARE è un verbo di movimento e usa sempre ESSERE!' }
                ]
            },
            {
                prompt: 'Qual è il passato prossimo corretto di SCRIVERE ("Ieri noi ___ una lettera")?',
                emoji: '✉️',
                options: [
                    { label: 'ABBIAMO SCRITTO', ok: true, msg: 'Bravissimo! SCRIVERE ha il participio irregolare SCRITTO!' },
                    { label: 'ABBIAMO SCRIVUTO', ok: false, msg: 'SCRIVERE è irregolare: il participio è SCRITTO!' }
                ]
            },
            {
                prompt: 'Completa con il participio corretto di FARE e PRENDERE: "Ieri ho ___ i compiti e poi ho ___ l\'autobus."',
                emoji: '🚌',
                options: [
                    { label: 'FATTO · PRESO', ok: true, msg: 'Perfetto! FARE → FATTO, PRENDERE → PRESO!' },
                    { label: 'FATO · PRENDUTO', ok: false, msg: 'Ricorda i participi irregolari: FATTO (con due T) e PRESO!' }
                ]
            },
            {
                prompt: 'Completa con l\'accordo corretto: "Giulia e Anna sono ___ presto stamattina." (partire)',
                emoji: '🚆',
                options: [
                    { label: 'PARTITE', ok: true, msg: 'Esatto! Con ESSERE il participio concorda: Giulia e Anna (femminile plurale) → PARTITE!' },
                    { label: 'PARTITO', ok: false, msg: 'Con ESSERE al femminile plurale il participio finisce in -E: PARTITE!' }
                ]
            },
            {
                prompt: 'Quale di queste frasi contiene il participio irregolare corretto di VEDERE?',
                emoji: '🎬',
                options: [
                    { label: 'Ieri sera abbiamo VISTO un bellissimo film.', ok: true, msg: 'Ottimo! Il participio di VEDERE usato ogni giorno è VISTO!' },
                    { label: 'Ieri sera abbiamo VEDITO un bellissimo film.', ok: false, msg: 'VEDERE è irregolare: il participio è VISTO!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1076,
        unit: 10,
        unitName: 'Raccontare al Passato & Tempi Verbali',
        title: 'IMPERFETTO VS PASSATO PROSSIMO',
        headerTitle: 'Imperfetto vs Passato Prossimo',
        label: 'Imperfetto vs Passato Prossimo',
        accent: '#c2410c',
        subheadline: 'Nel racconto al passato i due tempi lavorano insieme come lo sfondo e l\'azione improvvisa:',
        infoBoxes: [
            {
                title: '🎨 IMPERFETTO (Sfondo, Abitudini, Descrizioni)',
                color: '#0284c7',
                lines: [
                    { text: 'Desinenze regolari: -AVO / -EVO / -IVO (parlavo, leggevo, dormivo; facevo, bevevo, dicevo).', speak: 'Parlavo, leggevo, dormivo, facevo.' },
                    { text: 'Si usa per: abitudini ("Da piccolo giocavo sempre"), descrizioni ("Era alto"), tempo/meteo ("Pioveva forte"), azioni in corso ("Mentre camminavo...").', speak: 'Da piccolo giocavo sempre. Pioveva forte. Mentre camminavo.' }
                ]
            },
            {
                title: '⚡ PASSATO PROSSIMO (Azione Puntuale e Conclusa)',
                color: '#c2410c',
                lines: [
                    { text: 'Si usa per: fatti precisi con inizio e fine ("Ieri ho incontrato Luca"), eventi improvvisi ("...all\'improvviso è squillato il telefono!").', speak: 'Mentre camminavo, all\'improvviso ho incontrato Luca!' },
                    { text: 'Frase modello: "Mentre DORMIVO (imperfetto), È SUONATA la sveglia (passato prossimo)!"', speak: 'Mentre dormivo, è suonata la sveglia!' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Completa questa abitudine dell\'infanzia: "Quando ero piccolo, ogni estate ___ dai nonni."',
                emoji: '🏡',
                options: [
                    { label: 'ANDAVO (imperfetto)', ok: true, msg: 'Esatto! Per le abitudini ripetute nel passato ("ogni estate") si usa l\'IMPERFETTO!' },
                    { label: 'SONO ANDATO (passato prossimo)', ok: false, msg: '"Ogni estate" indica un\'abitudine ripetuta: ci vuole l\'imperfetto ANDAVO!' }
                ]
            },
            {
                prompt: 'Completa lo sfondo + l\'evento improvviso: "Mentre ___ a casa, ___ il mio professore!"',
                emoji: '👋',
                options: [
                    { label: 'TORNAVO · HO INCONTRATO', ok: true, msg: 'Bravissimo! Azione in corso = IMPERFETTO (tornavo), evento improvviso = PASSATO PROSSIMO (ho incontrato)!' },
                    { label: 'SONO TORNATO · INCONTRAVO', ok: false, msg: 'Con "mentre" si usa sempre l\'imperfetto per l\'azione in corso!' }
                ]
            },
            {
                prompt: 'Descrivi il tempo atmosferico di ieri mattina: "Ieri mattina ___ molto freddo e ___."',
                emoji: '🌧️',
                options: [
                    { label: 'FACEVA · PIOVEVA', ok: true, msg: 'Perfetto! Per descrivere il meteo come sfondo si usa l\'imperfetto!' },
                    { label: 'HA FATTO · PIOVE', ok: false, msg: 'Per lo sfondo meteorologico al passato usiamo l\'imperfetto (faceva, pioveva)!' }
                ]
            },
            {
                prompt: 'Quale tempo scegli per un fatto preciso accaduto una sola volta ieri alle 18:00?',
                emoji: '🕕',
                options: [
                    { label: 'PASSATO PROSSIMO: "Ieri alle 18:00 ho comprato le scarpe."', ok: true, msg: 'Esatto! Un\'azione unica e conclusa in un momento preciso vuole il passato prossimo!' },
                    { label: 'IMPERFETTO: "Ieri alle 18:00 compravo sempre le scarpe."', ok: false, msg: 'Un singolo evento concluso ieri alle 18:00 richiede il passato prossimo!' }
                ]
            },
            {
                prompt: 'Completa: "Ieri Marco non è venuto a scuola perché ___ mal di gola."',
                emoji: '🤒',
                options: [
                    { label: 'AVEVA (stato fisico nel passato)', ok: true, msg: 'Ottimo! Gli stati fisici o emotivi di sfondo nel passato usano l\'imperfetto (aveva, era stanco)!' },
                    { label: 'AVRÀ', ok: false, msg: 'AVRÀ è futuro, qui raccontiamo un motivo del passato!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1077,
        unit: 10,
        unitName: 'Raccontare al Passato & Tempi Verbali',
        title: 'IL FUTURO SEMPLICE: PROGETTI CON "DOMANI"',
        headerTitle: 'Il Futuro Semplice: Progetti con "Domani"',
        label: 'Il Futuro Semplice: Progetti con "Domani"',
        accent: '#c2410c',
        subheadline: 'Impara a parlare di domani, della prossima settimana e dei tuoi progetti futuri in italiano:',
        infoBoxes: [
            {
                title: '🚀 Futuro Regolare (-ARE / -ERE → -ERÒ · -IRE → -IRÒ)',
                color: '#c2410c',
                lines: [
                    { text: 'PARLARE: io parlerò · tu parlerai · lui/lei parlerà · noi parleremo · voi parlerete · loro parleranno.', speak: 'Parlerò, parlerai, parlerà, parleremo, parlerete, parleranno.' },
                    { text: 'PRENDERE: prenderò · prenderai · prenderà · PARTIRE: partirò · partirai · partirà.', speak: 'Prenderò, prenderai, prenderà. Partirò, partirai, partirà.' }
                ]
            },
            {
                title: '⭐ Futuri Irregolari Più Usati',
                color: '#059669',
                lines: [
                    { text: 'ESSERE → SARÒ · AVERE → AVRÒ · FARE → FARÒ · ANDARE → ANDRÒ', speak: 'Sarò, avrò, farò, andrò.' },
                    { text: 'VENIRE → VERRÒ · POTERE → POTRÒ · VOLERE → VORRÒ · VEDERE → VEDRÒ', speak: 'Verrò, potrò, vorrò, vedrò.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Trasforma al futuro con DOMANI: "Oggi io studio italiano. Domani io ___ storia."',
                emoji: '📚',
                options: [
                    { label: 'STUDIERÒ', ok: true, msg: 'Esatto! I verbi in -ARE al futuro prendono -ERÒ: studierò!' },
                    { label: 'STUDIARÒ', ok: false, msg: 'Attenzione: al futuro la A di -ARE cambia sempre in E: STUDIERÒ!' }
                ]
            },
            {
                prompt: 'Completa il progetto per il weekend: "Domenica prossima noi ___ in montagna." (andare)',
                emoji: '⛰️',
                options: [
                    { label: 'ANDREMO', ok: true, msg: 'Bravissimo! ANDARE è irregolare al futuro: io andrò, noi ANDREMO!' },
                    { label: 'ANDEREMO', ok: false, msg: 'ANDARE perde la E centrale: ANDREMO!' }
                ]
            },
            {
                prompt: 'Completa con il futuro di PARTIRE: "Il treno per Napoli ___ alle 14:30."',
                emoji: '🚆',
                options: [
                    { label: 'PARTIRÀ', ok: true, msg: 'Perfetto! PARTIRE (verbo in -IRE) mantiene la I: PARTIRÀ!' },
                    { label: 'PARTIRÒ', ok: false, msg: '"Il treno" è terza persona singolare (lui/esso): quindi PARTIRÀ!' }
                ]
            },
            {
                prompt: 'Completa con VENIRE al futuro: "Domani sera i miei amici ___ a cena da noi."',
                emoji: '🍝',
                options: [
                    { label: 'VERRANNO', ok: true, msg: 'Esatto! VENIRE al futuro ha la doppia R: verrò, verrai, VERRANNO!' },
                    { label: 'VENIRANNO', ok: false, msg: 'VENIRE è irregolare al futuro: usa la doppia R (VERRANNO)!' }
                ]
            },
            {
                prompt: 'Completa il dialogo sul futuro: "Quando ___ grande, ___ il medico o l\'ingegnere!"',
                emoji: '🌟',
                options: [
                    { label: 'SARÒ · FARÒ', ok: true, msg: 'Ottimo! ESSERE → SARÒ, FARE → FARÒ: frase perfetta!' },
                    { label: 'ERO · FACEVO', ok: false, msg: 'ERO e FACEVO sono passato, qui parliamo di un sogno futuro!' }
                ]
            }
        ]
    });

    // =========================================================================
    // QUADERNO 2 · UNITÀ 11 (RACCONTARE AL PASSATO 2) — Micro-letture & Riflessivi
    // =========================================================================

    registerSheet({
        id: 1078,
        unit: 11,
        unitName: 'Raccontare al Passato (2)',
        title: 'MICRO-LETTURE AL PASSATO: DUE STORIE BREVI',
        headerTitle: 'Micro-Letture al Passato: Due Storie Brevi',
        label: 'Micro-Letture al Passato: Due Storie Brevi',
        accent: '#c2410c',
        subheadline: 'Leggi e ascolta due brevi racconti al passato e dimostra di aver capito fatti, cause e tempi:',
        infoBoxes: [
            {
                title: '📖 Storia 1: Un Incontro sul Treno',
                color: '#c2410c',
                lines: [
                    { text: 'Sabato mattina Nadia ha preso il treno regionale per andare a trovare sua zia a Bologna.', speak: 'Sabato mattina Nadia ha preso il treno regionale per andare a trovare sua zia a Bologna.' },
                    { text: 'Mentre leggeva un libro vicino al finestrino, ha riconosciuto Amir, un vecchio compagno delle scuole elementari.', speak: 'Mentre leggeva un libro vicino al finestrino, ha riconosciuto Amir, un vecchio compagno delle scuole elementari.' },
                    { text: 'Non si vedevano da tre anni! Hanno parlato per tutto il viaggio e si sono scambiati i numeri di telefono.', speak: 'Non si vedevano da tre anni! Hanno parlato per tutto il viaggio e si sono scambiati i numeri di telefono.' }
                ]
            },
            {
                title: '🚲 Storia 2: Un Pomeriggio al Parco',
                color: '#059669',
                lines: [
                    { text: 'Domenica pomeriggio c\'era un bel sole tiepido e Matteo è andato al parco in bicicletta con la sorella.', speak: 'Domenica pomeriggio c\'era un bel sole tiepido e Matteo è andato al parco in bicicletta con la sorella.' },
                    { text: 'Verso le cinque però sono arrivate nuvole scure e ha iniziato a piovere forte, così sono tornati di corsa a casa.', speak: 'Verso le cinque però sono arrivate nuvole scure e ha iniziato a piovere forte, così sono tornati di corsa a casa.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Nella Storia 1, perché Nadia ha preso il treno sabato mattina?',
                emoji: '🚆',
                options: [
                    { label: 'Per andare a trovare sua zia a Bologna', ok: true, msg: 'Esatto! Hai individuato subito lo scopo del viaggio!' },
                    { label: 'Per andare al mare in vacanza', ok: false, msg: 'Rileggi la prima frase della Storia 1!' }
                ]
            },
            {
                prompt: 'Che cosa stava facendo Nadia quando ha riconosciuto Amir?',
                emoji: '📚',
                options: [
                    { label: 'Leggeva un libro vicino al finestrino', ok: true, msg: 'Bravissimo! "Mentre leggeva" è l\'azione di sfondo all\'imperfetto!' },
                    { label: 'Dormiva profondamente', ok: false, msg: 'Rileggi la seconda frase della Storia 1!' }
                ]
            },
            {
                prompt: 'Da quanto tempo Nadia e Amir non si incontravano?',
                emoji: '⏳',
                options: [
                    { label: 'Da tre anni', ok: true, msg: 'Perfetto! Non si vedevano da tre anni e si sono scambiati i numeri!' },
                    { label: 'Da ieri sera', ok: false, msg: 'Rileggi l\'ultima frase della Storia 1!' }
                ]
            },
            {
                prompt: 'Nella Storia 2, come era il tempo all\'inizio del pomeriggio?',
                emoji: '☀️',
                options: [
                    { label: 'C\'era un bel sole tiepido', ok: true, msg: 'Esatto! All\'inizio c\'era il sole, poi verso le cinque ha iniziato a piovere!' },
                    { label: 'Nevicava molto forte', ok: false, msg: 'Rileggi la prima frase della Storia 2!' }
                ]
            },
            {
                prompt: 'Perché Matteo e sua sorella sono tornati di corsa a casa verso le cinque?',
                emoji: '🌧️',
                options: [
                    { label: 'Perché sono arrivate nuvole scure e ha iniziato a piovere forte', ok: true, msg: 'Ottimo! Hai collegato perfettamente causa ed effetto nel racconto!' },
                    { label: 'Perché avevano perso le chiavi della bici', ok: false, msg: 'Rileggi l\'ultima frase della Storia 2!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1079,
        unit: 11,
        unitName: 'Raccontare al Passato (2)',
        title: 'GRAMMATICA: VERBI RIFLESSIVI (PRESENTE E PASSATO)',
        headerTitle: 'Grammatica: Verbi Riflessivi (Presente e Passato)',
        label: 'Grammatica: Verbi Riflessivi (Presente e Passato)',
        accent: '#c2410c',
        subheadline: 'Nei verbi riflessivi (-ARSI, -ERSI, -IRSI) l\'azione ricade sul soggetto e al passato usano sempre ESSERE:',
        infoBoxes: [
            {
                title: '🪞 Presente Riflessivo (SVEGLIARSI · VESTIRSI)',
                color: '#c2410c',
                lines: [
                    { text: 'io MI sveglio · tu TI svegli · lui/lei SI sveglia · noi CI svegliamo · voi VI svegliate · loro SI svegliano.', speak: 'Mi sveglio, ti svegli, si sveglia, ci svegliamo, vi svegliate, si svegliano.' },
                    { text: 'Altri verbi utili: lavarsi · pettinarsi · vestirsi · prepararsi · divertirsi · sentirsi · incontrarsi.', speak: 'Lavarsi, pettinarsi, vestirsi, prepararsi, divertirsi, sentirsi, incontrarsi.' }
                ]
            },
            {
                title: '⏰ Passato Prossimo Riflessivo = SEMPRE CON ESSERE!',
                color: '#0284c7',
                lines: [
                    { text: 'Regola d\'oro: Pronome + ESSERE + participio accordato! Es.: "Io mi sono svegliato/a alle 7:00."', speak: 'Io mi sono svegliato alle sette. Io mi sono svegliata alle sette.' },
                    { text: 'Plurale: "Ieri noi CI SIAMO DIVERTITI molto alla festa!" · "Le ragazze SI SONO PREPARATE presto."', speak: 'Ieri noi ci siamo divertiti molto alla festa! Le ragazze si sono preparate presto.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Completa al presente: "Ogni mattina noi ___ alle sette e ___ in fretta." (svegliarsi, vestirsi)',
                emoji: '⏰',
                options: [
                    { label: 'CI SVEGLIAMO · CI VESTIAMO', ok: true, msg: 'Esatto! Con "noi" il pronome riflessivo è sempre CI!' },
                    { label: 'MI SVEGLIAMO · SI VESTIAMO', ok: false, msg: 'Con "noi" si usa il pronome CI!' }
                ]
            },
            {
                prompt: 'Quale ausiliare si usa SEMPRE al passato prossimo con i verbi riflessivi?',
                emoji: '🔑',
                options: [
                    { label: 'ESSERE (con accordo del participio)', ok: true, msg: 'Bravissimo! Tutti i verbi riflessivi al passato prossimo vogliono ESSERE!' },
                    { label: 'AVERE (senza accordo)', ok: false, msg: 'I verbi riflessivi non usano mai AVERE: vogliono sempre ESSERE!' }
                ]
            },
            {
                prompt: 'Chiara (femminile) racconta la sua giornata: "Stamattina ___ i denti dopo colazione." (lavarsi)',
                emoji: '🪥',
                options: [
                    { label: 'MI SONO LAVATA', ok: true, msg: 'Perfetto! Pronome MI + SONO + LAVATA (accordo con Chiara)!' },
                    { label: 'MI HO LAVATO', ok: false, msg: 'I riflessivi vogliono sempre ESSERE, mai AVERE!' }
                ]
            },
            {
                prompt: 'Completa al passato prossimo: "Sabato sera alla festa di compleanno voi ___ tantissimo!" (divertirsi)',
                emoji: '🎉',
                options: [
                    { label: 'VI SIETE DIVERTITI', ok: true, msg: 'Esatto! Con "voi" usiamo VI + SIETE + DIVERTITI!' },
                    { label: 'VI AVETE DIVERTITO', ok: false, msg: 'Con i riflessivi si usa sempre l\'ausiliare ESSERE (vi siete divertiti)!' }
                ]
            },
            {
                prompt: 'Completa il dialogo: "Come ___ oggi, Karim?" — "Grazie, oggi ___ molto meglio!" (sentirsi)',
                emoji: '😊',
                options: [
                    { label: 'TI SENTI · MI SENTO', ok: true, msg: 'Ottimo! Tu TI senti / Io MI sento!' },
                    { label: 'SI SENTI · TI SENTO', ok: false, msg: 'Ricorda le coppie: tu → TI, io → MI!' }
                ]
            }
        ]
    });

    // =========================================================================
    // QUADERNO 2 · UNITÀ 12 (LAVORO, AUTONOMIA & PRONOMI) — 4 schede
    // =========================================================================

    registerSheet({
        id: 1080,
        unit: 12,
        unitName: 'Lavoro, Autonomia & Pronomi',
        title: 'IL MONDO DEL LAVORO E I MESTIERI',
        headerTitle: 'Il Mondo del Lavoro e i Mestieri',
        label: 'Il Mondo del Lavoro e i Mestieri',
        accent: '#c2410c',
        subheadline: 'Ascolta i mestieri e le parole chiave per capire diritti, doveri e contratti nel lavoro in Italia:',
        wordCards: [
            { label: 'L\'INSEGNANTE', sub: 'Educa e spiega a scuola', icon: '👩‍🏫', speak: 'L\'insegnante lavora a scuola' },
            { label: 'L\'IDRAULICO', sub: 'Ripara tubi e rubinetti', icon: '🔧', speak: 'L\'idraulico ripara tubi e acqua' },
            { label: 'IL CUOCO', sub: 'Prepara i piatti in cucina', icon: '👨‍🍳', speak: 'Il cuoco prepara i pasti al ristorante' },
            { label: 'IL COMMESSO', sub: 'Aiuta i clienti in negozio', icon: '🛍️', speak: 'Il commesso vende nei negozi' },
            { label: 'L\'INFERMIERE', sub: 'Assiste i pazienti', icon: '🩺', speak: 'L\'infermiere assiste i malati in ospedale' },
            { label: 'IL NETTURBINO', sub: 'Pulisce strade e rifiuti', icon: '🧹', speak: 'Il netturbino tiene pulita la città' },
            { label: 'LO STIPENDIO', sub: 'Paga mensile del lavoro', icon: '💶', speak: 'Lo stipendio è la paga mensile' },
            { label: 'LA PENSIONE', sub: 'Dopo gli anni di lavoro', icon: '🧓', speak: 'La pensione spetta dopo gli anni di lavoro' }
        ],
        infoBoxes: [
            {
                title: '⚖️ Diritti e Regole del Lavoro in Italia',
                color: '#c2410c',
                lines: [
                    { text: 'Lavorare in proprio / libero professionista = lavorare da solo · Dipendente = lavorare per un\'azienda.', speak: 'Il libero professionista lavora da solo. Il dipendente lavora per un\'azienda.' },
                    { text: 'Lavoro regolare (con contratto, ferie, permessi, tasse per i servizi pubblici) vs lavoro in nero (illegale, senza diritti né tutele!).', speak: 'Il lavoro regolare ha un contratto e diritti. Il lavoro in nero è senza diritti e senza tutele.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Erika gestisce uno studio dove cura i denti dei pazienti: che lavoro fa?',
                emoji: '🦷',
                options: [
                    { label: 'LA DENTISTA', ok: true, msg: 'Esatto! La dentista (o odontoiatra) cura i denti!' },
                    { label: 'LA PARRUCCHIERA', ok: false, msg: 'La parrucchiera taglia e cura i capelli!' }
                ]
            },
            {
                prompt: 'Che cosa significa "lavorare in proprio" (o essere un libero professionista)?',
                emoji: '💼',
                options: [
                    { label: 'Lavorare in modo autonomo per sé stessi, non come dipendente di un\'azienda', ok: true, msg: 'Bravissimo! Un lavoratore autonomo organizza la propria attività!' },
                    { label: 'Lavorare solo la domenica', ok: false, msg: '"In proprio" significa lavorare autonomamente senza un datore di lavoro!' }
                ]
            },
            {
                prompt: 'Che cosa significa l\'espressione "lavorare in nero"?',
                emoji: '⚠️',
                options: [
                    { label: 'Lavorare senza contratto regolare, senza diritti, senza sicurezza né contributi', ok: true, msg: 'Perfetto! Il lavoro in nero è illegale e toglie diritti fondamentali al lavoratore!' },
                    { label: 'Indossare una divisa di colore scuro', ok: false, msg: '"In nero" in ambito lavorativo significa irregolare, senza contratto!' }
                ]
            },
            {
                prompt: 'Perché una parte dello stipendio viene pagata allo Stato sotto forma di TASSE?',
                emoji: '🏛️',
                options: [
                    { label: 'Per finanziare i servizi pubblici di tutti (scuole, ospedali, strade, trasporti)', ok: true, msg: 'Esatto! Le tasse permettono a tutti i cittadini di avere scuole, sanità e servizi!' },
                    { label: 'Per comprare regali ai turisti', ok: false, msg: 'Le tasse finanziano i servizi essenziali per tutta la collettività!' }
                ]
            },
            {
                prompt: 'Chi è il professionista che tiene pulite le strade e raccoglie i rifiuti urbani?',
                emoji: '🧹',
                options: [
                    { label: 'IL NETTURBINO (operatore ecologico)', ok: true, msg: 'Ottimo! È un lavoro preziosissimo per la salute e il decoro della città!' },
                    { label: 'L\'AVVOCATO', ok: false, msg: 'L\'avvocato si occupa di leggi e tribunali.' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1081,
        unit: 12,
        unitName: 'Lavoro, Autonomia & Pronomi',
        title: 'FORMAZIONE, COLLOQUIO E "SE + INDICATIVO"',
        headerTitle: 'Formazione, Colloquio e "Se + Indicativo"',
        label: 'Formazione, Colloquio e "Se + Indicativo"',
        accent: '#c2410c',
        subheadline: 'Impara i passi per cercare lavoro o un corso professionale e la struttura reale "SE + presente/futuro":',
        infoBoxes: [
            {
                title: '📄 Cercare Lavoro e Formarsi',
                color: '#c2410c',
                lines: [
                    { text: 'CURRICULUM VITAE (CV) = documento con i tuoi dati, studi, lingue conosciute ed esperienze.', speak: 'Il curriculum vitae raccoglie i tuoi studi, le lingue e le esperienze.' },
                    { text: 'COLLOQUIO = incontro di presentazione con l\'azienda · TIROCINIO / STAGE = pratica guidata per imparare un mestiere.', speak: 'Il colloquio è l\'incontro con l\'azienda. Il tirocinio serve per imparare sul campo.' },
                    { text: 'CORSO DI FORMAZIONE = corso pratico per ottenere una qualifica (es. cuoco, meccanico, informatico).', speak: 'Il corso di formazione offre una qualifica professionale.' }
                ]
            },
            {
                title: '💡 Struttura: SE + PRESENTE → PRESENTE / FUTURO / IMPERATIVO',
                color: '#0284c7',
                lines: [
                    { text: 'Causa e risultato reale: "SE studi l\'italiano ogni giorno, IMPARI (o imparerai) in fretta!"', speak: 'Se studi l\'italiano ogni giorno, imparerai in fretta!' },
                    { text: 'Consiglio: "SE cerchi lavoro, PREPARA un buon curriculum e controlla gli annunci!"', speak: 'Se cerchi lavoro, prepara un buon curriculum!' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Quale documento prepari per presentare i tuoi studi, le lingue e le tue esperienze a un\'azienda?',
                emoji: '📄',
                options: [
                    { label: 'IL CURRICULUM VITAE (CV)', ok: true, msg: 'Esatto! Il CV è il biglietto da visita fondamentale per cercare lavoro!' },
                    { label: 'LA LISTA DELLA SPESA', ok: false, msg: 'Per candidarsi a un lavoro si invia il Curriculum Vitae!' }
                ]
            },
            {
                prompt: 'Che cos\'è un "colloquio di lavoro"?',
                emoji: '🤝',
                options: [
                    { label: 'Un incontro in cui l\'azienda ti conosce e valuta se sei adatto al ruolo', ok: true, msg: 'Bravissimo! Al colloquio è importante arrivare puntuali, vestiti ordinati e preparati!' },
                    { label: 'Una vacanza pagata al mare', ok: false, msg: 'Il colloquio è il momento di selezione prima di essere assunti!' }
                ]
            },
            {
                prompt: 'Completa la frase ipotetica reale: "Se ___ bene a questo corso, ___ subito un certificato."',
                emoji: '🎓',
                options: [
                    { label: 'STUDI · OTTERRAI', ok: true, msg: 'Perfetto! SE + presente (studi) → futuro (otterrai)!' },
                    { label: 'STUDIAVI · OTTENESTI', ok: false, msg: 'Per una condizione reale nel presente/futuro usiamo presente + presente/futuro!' }
                ]
            },
            {
                prompt: 'Che cos\'è un "tirocinio" (o stage) durante la formazione professionale?',
                emoji: '🛠️',
                options: [
                    { label: 'Un periodo di pratica guidata in un\'azienda per imparare il lavoro dal vivo', ok: true, msg: 'Esatto! Il tirocinio unisce studio teorico ed esperienza pratica!' },
                    { label: 'Un esame solo scritto di geografia', ok: false, msg: 'Lo stage è un\'esperienza pratica sul campo in azienda o laboratorio!' }
                ]
            },
            {
                prompt: 'Completa il consiglio pratico: "Se non capisci una domanda al colloquio, ___ gentilmente di ripeterla!"',
                emoji: '💬',
                options: [
                    { label: 'CHIEDI', ok: true, msg: 'Ottimo! SE + presente → imperativo (chiedi): chiaro, onesto ed educato!' },
                    { label: 'SCAPPA', ok: false, msg: 'Chiedere gentilmente di ripetere dimostra attenzione e serietà!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1082,
        unit: 12,
        unitName: 'Lavoro, Autonomia & Pronomi',
        title: 'PRONOMI DIRETTI, INDIRETTI E ACCOPPIATI',
        headerTitle: 'Pronomi Diretti, Indiretti e Accoppiati',
        label: 'Pronomi Diretti, Indiretti e Accoppiati',
        accent: '#c2410c',
        subheadline: 'Sostituisci i nomi per non ripeterli sempre: impara i pronomi diretti, indiretti e le coppie più usate!',
        infoBoxes: [
            {
                title: '🎯 Diretti (CHI? CHE COSA?) vs Indiretti (A CHI?)',
                color: '#c2410c',
                lines: [
                    { text: 'DIRETTI: LO (m.s.) · LA (f.s.) · LI (m.p.) · LE (f.p.) → "Compri il pane?" "Sì, LO compro!"', speak: 'Compri il pane? Sì, lo compro!' },
                    { text: 'INDIRETTI (= a me, a te, a lui, a lei, a noi, a voi): MI · TI · GLI (a lui) · LE (a lei) · CI · VI → "Dai a me il libro" = "MI dai il libro?"', speak: 'Dai a me il libro diventa: mi dai il libro? Parlo a lui diventa: gli parlo.' }
                ]
            },
            {
                title: '🔗 Pronomi Accoppiati (INDIRETTO + DIRETTO)',
                color: '#7c3aed',
                lines: [
                    { text: 'MI/TI/CI/VI + lo/la/li/le → ME LO · TE LA · CE LI · VE LE ("Me lo presti il quaderno?" "Te lo presto!")', speak: 'Me lo presti il quaderno? Sì, te lo presto!' },
                    { text: 'GLI / LE + lo/la/li/le → GLIELO · GLIELA · GLIELI · GLIELE (una sola parola! "Glielo dico domani.")', speak: 'Glielo dico domani. Gliela porto subito.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Sostituisci "le mele" con il pronome diretto: "Mangi le mele?" — "Sì, ___ mangio ogni giorno!"',
                emoji: '🍎',
                options: [
                    { label: 'LE', ok: true, msg: 'Esatto! "Le mele" è femminile plurale → pronome diretto LE!' },
                    { label: 'LI', ok: false, msg: 'LI si usa per il maschile plurale, per il femminile plurale ci vuole LE!' },
                    { label: 'LO', ok: false, msg: 'LO è maschile singolare!' }
                ]
            },
            {
                prompt: 'Trasforma "Telefono a mia sorella (a lei)" usando il pronome indiretto corretto:',
                emoji: '📞',
                options: [
                    { label: 'LE telefono stasera.', ok: true, msg: 'Bravissimo! A lei = LE; a lui = GLI!' },
                    { label: 'GLI telefono stasera.', ok: false, msg: 'GLI significa "a lui", per "a lei" (femminile singolare) si usa LE!' }
                ]
            },
            {
                prompt: 'Come trasformi "Dai a me il biglietto?" usando i pronomi accoppiati?',
                emoji: '🎫',
                options: [
                    { label: 'ME LO dai?', ok: true, msg: 'Perfetto! MI + LO diventa ME LO!' },
                    { label: 'MI LO dai?', ok: false, msg: 'Davanti a lo/la/li/le la I diventa E: ME LO (mai "mi lo")!' }
                ]
            },
            {
                prompt: 'Unisci GLI (a Marco) + LA (la chiave): "Quando restituisci la chiave a Marco?" — "___ restituisco oggi!"',
                emoji: '🔑',
                options: [
                    { label: 'GLIELA', ok: true, msg: 'Esatto! GLI + LA si fondono in una sola parola: GLIELA!' },
                    { label: 'GLI LA', ok: false, msg: 'Con GLI/LE i pronomi accoppiati si uniscono sempre in una sola parola: GLIELA!' }
                ]
            },
            {
                prompt: 'Completa la risposta con TE + LI: "Mi presti i tuoi appunti?" — "Certo, ___ presto subito!"',
                emoji: '📓',
                options: [
                    { label: 'TE LI', ok: true, msg: 'Ottimo! "I tuoi appunti" (m.p.) = LI, "a te" = TE → TE LI presto!' },
                    { label: 'TE LO', ok: false, msg: '"Appunti" è maschile plurale: quindi LI → TE LI!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1083,
        unit: 12,
        unitName: 'Lavoro, Autonomia & Pronomi',
        title: 'PRONOMI RELATIVI, INTERROGATIVI ED ESCLAMATIVI',
        headerTitle: 'Pronomi Relativi, Interrogativi ed Esclamativi',
        label: 'Pronomi Relativi, Interrogativi ed Esclamativi',
        accent: '#c2410c',
        subheadline: 'Collega due frasi con CHE e CUI, fai domande precise e costruisci esclamazioni naturali:',
        infoBoxes: [
            {
                title: '🔗 Pronomi RELATIVI (CHE · CUI)',
                color: '#c2410c',
                lines: [
                    { text: 'CHE (senza preposizione, soggetto o oggetto): "Il film CHE ho visto è bello." · "L\'amica CHE parla italiano."', speak: 'Il film che ho visto è bello. L\'amica che parla italiano.' },
                    { text: 'PREPOSIZIONE + CUI (in cui, con cui, di cui, a cui, per cui): "La città IN CUI vivo" · "Il ragazzo CON CUI studio".', speak: 'La città in cui vivo. Il ragazzo con cui studio.' }
                ]
            },
            {
                title: '❓ Interrogativi & ❗ Esclamativi',
                color: '#0284c7',
                lines: [
                    { text: 'INTERROGATIVI: CHI? (persone) · CHE COSA? (cose) · QUALE/QUALI? (scelta) · QUANTO/A/I/E? (quantità).', speak: 'Chi è? Che cosa fai? Quale preferisci? Quanti anni hai?' },
                    { text: 'ESCLAMATIVI: CHE...! / QUANTO...! ("Che bella sorpresa!" · "Quanti libri hai letto!" · "Che caldo fa oggi!").', speak: 'Che bella sorpresa! Quanti libri hai letto!' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Unisci le due frasi con il relativo giusto: "Ho letto il libro ___ mi hai prestato."',
                emoji: '📖',
                options: [
                    { label: 'CHE', ok: true, msg: 'Esatto! Senza preposizione usiamo sempre il pronome relativo CHE!' },
                    { label: 'CUI', ok: false, msg: 'CUI si usa sempre preceduto da una preposizione (di cui, con cui, in cui)!' }
                ]
            },
            {
                prompt: 'Completa con preposizione + CUI: "Questa è la scuola ___ imparo l\'italiano."',
                emoji: '🏫',
                options: [
                    { label: 'IN CUI', ok: true, msg: 'Bravissimo! "Imparo nella scuola" → "La scuola IN CUI imparo"!' },
                    { label: 'IN CHE', ok: false, msg: 'Dopo una preposizione non si usa CHE, ma sempre CUI: IN CUI!' }
                ]
            },
            {
                prompt: 'Scegli il pronome interrogativo per fare una scelta tra due opzioni: "___ treno prendiamo, quello delle 8 o delle 9?"',
                emoji: '🚆',
                options: [
                    { label: 'QUALE', ok: true, msg: 'Perfetto! QUALE serve per scegliere tra più opzioni!' },
                    { label: 'CHI', ok: false, msg: 'CHI si usa solo per le persone!' }
                ]
            },
            {
                prompt: 'Completa la frase con CON CUI: "Luca è il compagno ___ faccio i compiti di matematica."',
                emoji: '🤝',
                options: [
                    { label: 'CON CUI', ok: true, msg: 'Esatto! "Faccio i compiti con Luca" → "il compagno CON CUI faccio i compiti"!' },
                    { label: 'CHE CON', ok: false, msg: 'La preposizione va sempre PRIMA di CUI: CON CUI!' }
                ]
            },
            {
                prompt: 'Quale frase è un\'ESCLAMAZIONE corretta in italiano?',
                emoji: '✨',
                options: [
                    { label: 'Che bella giornata di sole!', ok: true, msg: 'Ottimo! "Che + aggettivo + nome!" è l\'esclamazione italiana più naturale!' },
                    { label: 'Chi bella giornata di sole!', ok: false, msg: 'CHI è solo per persone; nelle esclamazioni si usa CHE!' }
                ]
            }
        ]
    });

    // =========================================================================
    // QUADERNO 2 · UNITÀ 13 (SCUOLA, COMUNICAZIONE & AVVERBI) — 2 schede
    // =========================================================================

    registerSheet({
        id: 1084,
        unit: 13,
        unitName: 'Scuola, Comunicazione & Media',
        title: 'COMUNICARE: TELEFONO, MEDIA E COMPUTER',
        headerTitle: 'Comunicare: Telefono, Media e Computer',
        label: 'Comunicare: Telefono, Media e Computer',
        accent: '#c2410c',
        subheadline: 'Ascolta le frasi tipiche per telefonare in italiano e il lessico di TV, giornale e computer:',
        infoBoxes: [
            {
                title: '📞 Al Telefono in Italia',
                color: '#c2410c',
                lines: [
                    { text: 'Rispondere: "Pronto?" (parola tipica italiana!) · Presentarsi: "Pronto, sono Sara!"', speak: 'Pronto? Buongiorno, sono Sara.' },
                    { text: 'Chiedere di qualcuno: "C\'è Claudio?" · "Mi passi Mirella, per favore?" · "Posso parlare con Giovanna?"', speak: 'C\'è Claudio? Mi passi Mirella, per favore? Posso parlare con Giovanna?' },
                    { text: 'Risposte utili: "Un attimo, te la passo subito!" · "Mi dispiace, non c\'è: vuole lasciare un messaggio?"', speak: 'Un attimo, te la passo subito! Vuole lasciare un messaggio?' }
                ]
            },
            {
                title: '💻 TV, Radio, Giornale e Computer',
                color: '#0284c7',
                lines: [
                    { text: 'Media: telegiornale (TG) · quotidiano (giornale di ogni giorno) · articolo · programma radiofonico.', speak: 'Il telegiornale, il quotidiano, l\'articolo, la radio.' },
                    { text: 'Digitale: computer · tastiera · schermo · email · allegato (file inviato con l\'email) · password (segreta!).', speak: 'Computer, tastiera, schermo, email, allegato, password.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Qual è la parola tipica che gli italiani dicono appena rispondono al telefono?',
                emoji: '📞',
                options: [
                    { label: 'PRONTO?', ok: true, msg: 'Esatto! In Italia si risponde quasi sempre dicendo "Pronto?"!' },
                    { label: 'ARRIVEDERCI?', ok: false, msg: '"Arrivederci" si dice alla fine della telefonata per salutare!' }
                ]
            },
            {
                prompt: 'Telefoni in un ufficio per parlare con la signora Giovanna: quale frase è educata e corretta?',
                emoji: '🏢',
                options: [
                    { label: 'Buongiorno, posso parlare con la signora Giovanna, per favore?', ok: true, msg: 'Bravissimo! "Posso parlare con...?" è perfetto sia in contesti formali sia gentili!' },
                    { label: 'Dammi Giovanna adesso!', ok: false, msg: 'Al telefono si usano formule cortesi come "Posso parlare con...?" o "Mi passa...?"!' }
                ]
            },
            {
                prompt: 'Quando mandi un\'email alla scuola e aggiungi un documento PDF dentro il messaggio, quel file si chiama:',
                emoji: '📎',
                options: [
                    { label: 'UN ALLEGATO', ok: true, msg: 'Perfetto! "In allegato trova il modulo compilato" è una frase utilissima!' },
                    { label: 'UN QUOTIDIANO', ok: false, msg: 'Il quotidiano è il giornale stampato che esce ogni giorno!' }
                ]
            },
            {
                prompt: 'Come si chiama il programma televisivo che trasmette le notizie del giorno?',
                emoji: '📺',
                options: [
                    { label: 'IL TELEGIORNALE (TG)', ok: true, msg: 'Esatto! Guardare il telegiornale in italiano aiuta tantissimo a migliorare l\'ascolto!' },
                    { label: 'IL FUMETTO', ok: false, msg: 'Il fumetto è una storia disegnata su carta.' }
                ]
            },
            {
                prompt: 'Quale regola di sicurezza è fondamentale per la tua PASSWORD online?',
                emoji: '🔒',
                options: [
                    { label: 'Deve essere segreta, sicura e non va condivisa con sconosciuti', ok: true, msg: 'Ottimo! La password protegge i tuoi dati personali e scolastici!' },
                    { label: 'Va scritta sul muro della classe', ok: false, msg: 'La password è personale e deve restare sempre riservata!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1085,
        unit: 13,
        unitName: 'Scuola, Comunicazione & Media',
        title: 'GRAMMATICA: GLI AVVERBI (MODO, QUANTITÀ, FREQUENZA)',
        headerTitle: 'Grammatica: Gli Avverbi (Modo, Quantità, Frequenza)',
        label: 'Grammatica: Gli Avverbi (Modo, Quantità, Frequenza)',
        accent: '#c2410c',
        subheadline: 'Gli avverbi sono parole invariabili che spiegano COME, QUANTO o QUANTO SPESSO succede un\'azione:',
        infoBoxes: [
            {
                title: '📐 Avverbi di MODO (Aggettivo femminile + -MENTE)',
                color: '#c2410c',
                lines: [
                    { text: 'lento → LENTAMENTE · chiaro → CHIARAMENTE · educato → EDUCATAMENTE · sicuro → SICURAMENTE.', speak: 'Lentamente, chiaramente, educatamente, sicuramente.' },
                    { text: 'In -LE/-RE (senza la E finale): facile → FACILMENTE · veloce → VELOCEMENTE · regolare → REGOLARMENTE.', speak: 'Facilmente, velocemente, regolarmente.' },
                    { text: 'Irregolari essenziali: BENE (contrario: MALE) · MEGLIO (contrario: PEGGIO).', speak: 'Bene, male, meglio, peggio.' }
                ]
            },
            {
                title: '📊 Quantità e Frequenza',
                color: '#059669',
                lines: [
                    { text: 'QUANTITÀ: molto · tanto · abbastanza · un po\' · poco · troppo ("Parla un po\' più lentamente!").', speak: 'Molto, tanto, abbastanza, un po\', poco, troppo.' },
                    { text: 'FREQUENZA: sempre (100%) · spesso · qualche volta · raramente · mai (0%).', speak: 'Sempre, spesso, qualche volta, raramente, mai.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Qual è l\'avverbio di modo formato dall\'aggettivo LENTO?',
                emoji: '🐢',
                options: [
                    { label: 'LENTAMENTE', ok: true, msg: 'Esatto! Femminile LENTA + -MENTE = LENTAMENTE!' },
                    { label: 'LENTOMENTE', ok: false, msg: 'Si parte sempre dalla forma femminile in -A: LENTA + MENTE!' }
                ]
            },
            {
                prompt: 'Come si trasforma in avverbio l\'aggettivo FACILE?',
                emoji: '✨',
                options: [
                    { label: 'FACILMENTE', ok: true, msg: 'Bravissimo! Gli aggettivi in -LE perdono la E finale: FACILMENTE!' },
                    { label: 'FACILEMENTE', ok: false, msg: 'Davanti a -MENTE la E di -LE cade: FACILMENTE!' }
                ]
            },
            {
                prompt: 'Scegli l\'avverbio corretto: "Questo compito è riuscito davvero ___!"',
                emoji: '👍',
                options: [
                    { label: 'BENE', ok: true, msg: 'Perfetto! BENE è l\'avverbio (accompagna il verbo); BUONO è l\'aggettivo (accompagna il nome)!' },
                    { label: 'BUONO', ok: false, msg: 'BUONO è un aggettivo ("un buon piatto"), con un verbo si usa l\'avverbio BENE!' }
                ]
            },
            {
                prompt: 'Quale serie di avverbi di frequenza è ordinata dal 100% allo 0%?',
                emoji: '📊',
                options: [
                    { label: 'SEMPRE → SPESSO → QUALCHE VOLTA → MAI', ok: true, msg: 'Esatto! Hai messo in ordine perfetto tutta la scala della frequenza!' },
                    { label: 'MAI → SEMPRE → SPESSO → QUALCHE VOLTA', ok: false, msg: 'MAI corrisponde allo 0% e SEMPRE al 100%!' }
                ]
            },
            {
                prompt: 'Completa con l\'avverbio di quantità giusto: "Scusi, non ho capito: può parlare ___ più piano?"',
                emoji: '🗣️',
                options: [
                    { label: 'UN PO\'', ok: true, msg: 'Ottimo! "Un po\'" (con l\'apostrofo!) significa "una piccola quantità"!' },
                    { label: 'TROPPI', ok: false, msg: 'Gli avverbi sono invariabili: qui serve "un po\'"!' }
                ]
            }
        ]
    });

    // =========================================================================
    // QUADERNO 2 · UNITÀ 14 (EMOZIONI & CONFRONTI) — Comparativi & Superlativi
    // =========================================================================

    registerSheet({
        id: 1086,
        unit: 14,
        unitName: 'Emozioni, Empatia & Confronti',
        title: 'GRAMMATICA: I COMPARATIVI (PIÙ, MENO, COME)',
        headerTitle: 'Grammatica: I Comparativi (Più, Meno, Come)',
        label: 'Grammatica: I Comparativi (Più, Meno, Come)',
        accent: '#c2410c',
        subheadline: 'Impara a confrontare persone, città, oggetti ed esperienze con i comparativi italiani:',
        infoBoxes: [
            {
                title: '⚖️ I 3 Tipi di Comparativo',
                color: '#c2410c',
                lines: [
                    { text: 'MAGGIORANZA: PIÙ ... DI (tra due nomi/pronomi): "Il treno è PIÙ veloce DELL\'autobus."', speak: 'Il treno è più veloce dell\'autobus.' },
                    { text: 'MINORANZA: MENO ... DI: "Questa giacca è MENO cara DI quella."', speak: 'Questa giacca è meno cara di quella.' },
                    { text: 'UGUAGLIANZA: (TANTO) ... QUANTO / (COSÌ) ... COME: "Sara è alta COME Lucia."', speak: 'Sara è alta come Lucia.' },
                    { text: 'Con due aggettivi o due verbi usiamo CHE: "È più facile leggere CHE scrivere!"', speak: 'È più facile leggere che scrivere!' }
                ]
            },
            {
                title: '⭐ Comparativi Irregolari Speciali',
                color: '#7c3aed',
                lines: [
                    { text: 'buono → MIGLIORE (= più buono) · cattivo → PEGGIORE (= più cattivo)', speak: 'Buono diventa migliore. Cattivo diventa peggiore.' },
                    { text: 'grande → MAGGIORE (es. fratello maggiore) · piccolo → MINORE (es. sorella minore).', speak: 'Fratello maggiore, sorella minore.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Confronta due mezzi di trasporto: "L\'aereo è ___ veloce ___ treno."',
                emoji: '✈️',
                options: [
                    { label: 'PIÙ · DEL', ok: true, msg: 'Esatto! Tra due nomi usiamo PIÙ ... DI (+ articolo: DEL treno)!' },
                    { label: 'PIÙ · COME', ok: false, msg: 'COME si usa per l\'uguaglianza, con PIÙ si usa DI/DEL!' }
                ]
            },
            {
                prompt: 'Confronta due azioni (due verbi): "Per me è più divertente nuotare ___ correre."',
                emoji: '🏊',
                options: [
                    { label: 'CHE', ok: true, msg: 'Bravissimo! Quando confrontiamo due verbi o due aggettivi usiamo CHE!' },
                    { label: 'DI', ok: false, msg: 'Tra due verbi all\'infinito si usa sempre CHE!' }
                ]
            },
            {
                prompt: 'Completa il comparativo di uguaglianza: "Oggi Roma è calda ___ Napoli."',
                emoji: '☀️',
                options: [
                    { label: 'COME (o QUANTO)', ok: true, msg: 'Perfetto! Per l\'uguaglianza usiamo COME o QUANTO!' },
                    { label: 'DI', ok: false, msg: 'DI si usa con PIÙ o MENO, per l\'uguaglianza serve COME/QUANTO!' }
                ]
            },
            {
                prompt: 'Qual è la forma elegante di "più buono" nella frase: "Questo gelato è ___ di quello di ieri!"?',
                emoji: '🍨',
                options: [
                    { label: 'MIGLIORE', ok: true, msg: 'Esatto! MIGLIORE è il comparativo speciale di BUONO!' },
                    { label: 'PEGGIORE', ok: false, msg: 'PEGGIORE significa "più cattivo"!' }
                ]
            },
            {
                prompt: 'Omar ha 16 anni e suo fratello Rami ne ha 12. Quindi Omar è il fratello:',
                emoji: '👦',
                options: [
                    { label: 'MAGGIORE', ok: true, msg: 'Ottimo! Il fratello maggiore è il più grande d\'età; il minore è il più piccolo!' },
                    { label: 'MINORE', ok: false, msg: 'MINORE indica il fratello più giovane (Rami)!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1087,
        unit: 14,
        unitName: 'Emozioni, Empatia & Confronti',
        title: 'SUPERLATIVO RELATIVO E SUPERLATIVO ASSOLUTO',
        headerTitle: 'Superlativo Relativo e Superlativo Assoluto',
        label: 'Superlativo Relativo e Superlativo Assoluto',
        accent: '#c2410c',
        subheadline: 'Impara a esprimere il grado massimo di una qualità in italiano (-ISSIMO e IL PIÙ... DI):',
        infoBoxes: [
            {
                title: '🏆 Superlativo RELATIVO (in un gruppo)',
                color: '#c2410c',
                lines: [
                    { text: 'Articolo + PIÙ / MENO + aggettivo + DI: "Il Monte Bianco è LA montagna PIÙ alta D\'Italia."', speak: 'Il Monte Bianco è la montagna più alta d\'Italia.' },
                    { text: '"Karim è IL PIÙ veloce DELLA classe." · "Questa è LA scarpa MENO costosa DEL negozio."', speak: 'Karim è il più veloce della classe.' }
                ]
            },
            {
                title: '🌟 Superlativo ASSOLUTO (grado massimo senza confronto)',
                color: '#059669',
                lines: [
                    { text: 'Aggettivo senza ultima vocale + -ISSIMO/A/I/E: bello → BELLISSIMO · bravo → BRAVISSIMO · felice → FELICISSIMO.', speak: 'Bellissimo, bravissimo, felicissimo.' },
                    { text: 'Forme speciali: buono → OTTIMO · cattivo → PESSIMO · grande → MASSIMO · piccolo → MINIMO.', speak: 'Buono diventa ottimo. Cattivo diventa pessimo.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Qual è il superlativo assoluto di "BRAVA" (riferito a una studentessa)?',
                emoji: '🌟',
                options: [
                    { label: 'BRAVISSIMA', ok: true, msg: 'Esatto! Il superlativo in -ISSIMO concorda in genere e numero: BRAVISSIMA!' },
                    { label: 'BRAVISSIMO', ok: false, msg: 'Riferito a una studentessa (femminile singolare) concorda in -A: BRAVISSIMA!' }
                ]
            },
            {
                prompt: 'Completa il superlativo relativo: "Il Po è ___ fiume ___ lungo d\'Italia."',
                emoji: '🌊',
                options: [
                    { label: 'IL · PIÙ', ok: true, msg: 'Bravissimo! Articolo (IL) + PIÙ + aggettivo (lungo) + di!' },
                    { label: 'UN · LUNGHISSIMO', ok: false, msg: 'Con "d\'Italia" (un gruppo preciso) si usa il superlativo relativo: IL PIÙ lungo!' }
                ]
            },
            {
                prompt: 'Qual è il superlativo assoluto speciale che significa "molto buono / eccellente"?',
                emoji: '🍽️',
                options: [
                    { label: 'OTTIMO', ok: true, msg: 'Perfetto! OTTIMO (es. "Un ottimo lavoro!" o "Una pizza ottima!")!' },
                    { label: 'PESSIMO', ok: false, msg: 'PESSIMO è il contrario: significa "molto cattivo"!' }
                ]
            },
            {
                prompt: 'Trasforma in superlativo assoluto l\'aggettivo VELOCE (maschile plurale: "treni"):',
                emoji: '🚄',
                options: [
                    { label: 'VELOCISSIMI', ok: true, msg: 'Esatto! I treni ad alta velocità sono VELOCISSIMI!' },
                    { label: 'VELOCEMENTE', ok: false, msg: '"Velocemente" è un avverbio, non un aggettivo superlativo!' }
                ]
            },
            {
                prompt: 'Quale frase usa correttamente il superlativo relativo?',
                emoji: '🏆',
                options: [
                    { label: 'Roma è la città più popolosa d\'Italia.', ok: true, msg: 'Ottimo! "La città più popolosa d\'Italia" è un superlativo relativo perfetto!' },
                    { label: 'Roma è più popolosissima d\'Italia.', ok: false, msg: 'Non si mette mai "più" davanti a "-issimo"!' }
                ]
            }
        ]
    });

    // =========================================================================
    // QUADERNO 2 · UNITÀ 15 (TEMPO LIBERO, CULTURA & FESTE) — 2 schede
    // =========================================================================

    registerSheet({
        id: 1088,
        unit: 15,
        unitName: 'Tempo Libero, Sport & Cultura',
        title: 'MUSICA, CINEMA, SPORT E SPETTACOLI',
        headerTitle: 'Musica, Cinema, Sport e Spettacoli',
        label: 'Musica, Cinema, Sport e Spettacoli',
        accent: '#c2410c',
        subheadline: 'Ascolta il lessico culturale e sportivo per organizzare il tuo tempo libero in città:',
        wordCards: [
            { label: 'LO STADIO', sub: 'Partite di calcio dal vivo', icon: '🏟️', speak: 'La partita di calcio si guarda allo stadio o in TV' },
            { label: 'LA PALESTRA', sub: 'Allenamento e fitness', icon: '🏋️', speak: 'Vado in palestra due volte a settimana' },
            { label: 'LA PISCINA', sub: 'Nuoto in acqua', icon: '🏊', speak: 'Nuoto in piscina con gli amici' },
            { label: 'LA PALLAVOLO', sub: 'Sport di squadra con rete', icon: '🏐', speak: 'Gioco a pallavolo in squadra' },
            { label: 'IL CONCERTO', sub: 'Musica dal vivo sul palco', icon: '🎸', speak: 'Ascolto musica dal vivo a un concerto' },
            { label: 'IL CINEMA', sub: 'Film sul grande schermo', icon: '🎬', speak: 'Vado al cinema a vedere un film' },
            { label: 'IL MUSEO', sub: 'Arte, quadri e storia', icon: '🖼️', speak: 'Visito un museo d\'arte' },
            { label: 'BIGLIETTO RIDOTTO', sub: 'Sconto per studenti/giovani', icon: '🎟️', speak: 'Chiedo il biglietto ridotto per studenti' }
        ],
        questions: [
            {
                prompt: 'Dove si va per guardare dal vivo una grande partita di calcio?',
                emoji: '⚽',
                options: [
                    { label: 'ALLO STADIO (oppure in televisione da casa)', ok: true, msg: 'Esatto! Allo stadio si tifa dal vivo insieme a migliaia di spettatori!' },
                    { label: 'IN BIBLIOTECA', ok: false, msg: 'In biblioteca si legge e si studia in silenzio!' }
                ]
            },
            {
                prompt: 'Sei uno studente e vai al museo o al cinema: quale biglietto ti conviene chiedere alla cassa?',
                emoji: '🎟️',
                options: [
                    { label: 'IL BIGLIETTO RIDOTTO (scontato per studenti)', ok: true, msg: 'Bravissimo! In moltissimi musei, cinema e teatri italiani gli studenti hanno lo sconto!' },
                    { label: 'Il biglietto doppio', ok: false, msg: 'Il biglietto scontato si chiama "biglietto ridotto"!' }
                ]
            },
            {
                prompt: 'Quale verbo usiamo in italiano con uno strumento musicale (es. "___ la chitarra / il pianoforte")?',
                emoji: '🎸',
                options: [
                    { label: 'SUONARE', ok: true, msg: 'Perfetto! In italiano si dice GIOCARE a calcio/pallavolo, ma SUONARE uno strumento!' },
                    { label: 'GIOCARE', ok: false, msg: 'Attenzione: con gli strumenti musicali in italiano si usa SUONARE (non "giocare")!' }
                ]
            },
            {
                prompt: 'In quale luogo pubblico puoi vedere quadri, statue e oggetti antichi?',
                emoji: '🖼️',
                options: [
                    { label: 'AL MUSEO', ok: true, msg: 'Esatto! In Italia la prima domenica del mese molti musei statali sono persino gratuiti!' },
                    { label: 'IN PALESTRA', ok: false, msg: 'In palestra si fa attività fisica e sport!' }
                ]
            },
            {
                prompt: 'Come si chiama uno spettacolo in cui un cantante o un gruppo esegue musica dal vivo?',
                emoji: '🎤',
                options: [
                    { label: 'UN CONCERTO', ok: true, msg: 'Ottimo! Andare a un concerto significa ascoltare musica dal vivo!' },
                    { label: 'UN QUOTIDIANO', ok: false, msg: 'Il quotidiano è un giornale, lo spettacolo musicale dal vivo è il concerto!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1089,
        unit: 15,
        unitName: 'Tempo Libero, Sport & Cultura',
        title: 'LE FESTE, GLI INVITI E GLI AUGURI IN ITALIA',
        headerTitle: 'Le Feste, gli Inviti e gli Auguri in Italia',
        label: 'Le Feste, gli Inviti e gli Auguri in Italia',
        accent: '#c2410c',
        subheadline: 'Impara le feste principali del calendario italiano e le frasi per fare un invito, accettare o fare gli auguri:',
        infoBoxes: [
            {
                title: '🎉 Invitare, Accettare e Rifiutare Gentilmente',
                color: '#c2410c',
                lines: [
                    { text: 'INVITARE: "Ti va di venire alla mia festa sabato?" · "Vuoi venire al parco con noi?"', speak: 'Ti va di venire alla mia festa sabato?' },
                    { text: 'ACCETTARE: "Sì, volentieri! Grazie dell\'invito!" · "Che bella idea, ci sarò!"', speak: 'Sì, volentieri! Grazie dell\'invito!' },
                    { text: 'RIFIUTARE GENTILMENTE: "Mi dispiace molto, ma sabato non posso. Sarà per la prossima volta!"', speak: 'Mi dispiace molto, ma sabato non posso. Sarà per la prossima volta!' }
                ]
            },
            {
                title: '🥂 Auguri e Feste Tipiche',
                color: '#7c3aed',
                lines: [
                    { text: 'Compleanno: "Buon compleanno! Tanti auguri!" · Successo/Esame: "Congratulazioni!" / "Bravissimo!"', speak: 'Buon compleanno! Tanti auguri! Congratulazioni!' },
                    { text: 'Prima di una prova: "In bocca al lupo!" (si risponde: "Crepi il lupo!" oppure "Viva il lupo!").', speak: 'In bocca al lupo! Crepi il lupo!' },
                    { text: 'Feste del calendario: Capodanno (1° gennaio) · Pasqua (primavera) · Ferragosto (15 agosto) · Natale (25 dicembre).', speak: 'Capodanno, Pasqua, Ferragosto, Natale.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Un tuo compagno ti invita alla sua festa di compleanno e sei felice di andare. Come rispondi?',
                emoji: '🎂',
                options: [
                    { label: 'Sì, volentieri! Grazie mille dell\'invito!', ok: true, msg: 'Esatto! "Volentieri" è la parola perfetta per accettare con entusiasmo!' },
                    { label: 'No, mai.', ok: false, msg: 'Per accettare un invito usiamo "Sì, volentieri! Grazie!"' }
                ]
            },
            {
                prompt: 'Prima di un esame importante, un amico italiano ti dice: "In bocca al lupo!". Che cosa significa?',
                emoji: '🍀',
                options: [
                    { label: 'Buona fortuna! (è un augurio affettuoso)', ok: true, msg: 'Bravissimo! È il modo italiano più famoso per augurare buona fortuna!' },
                    { label: 'Attenzione, c\'è un lupo nel corridoio!', ok: false, msg: 'È un modo di dire affettuoso che significa "Buona fortuna!"!' }
                ]
            },
            {
                prompt: 'Quale festa italiana si celebra il 15 agosto, nel cuore dell\'estate?',
                emoji: '🏖️',
                options: [
                    { label: 'FERRAGOSTO', ok: true, msg: 'Perfetto! Il 15 agosto in Italia è Ferragosto, una festa estiva molto sentita!' },
                    { label: 'CAPODANNO', ok: false, msg: 'Capodanno è il 1° gennaio!' }
                ]
            },
            {
                prompt: 'Non puoi partecipare a una cena a cui sei stato invitato. Come rifiuti in modo educato?',
                emoji: '💬',
                options: [
                    { label: 'Grazie dell\'invito, ma mi dispiace: purtroppo ho già un impegno.', ok: true, msg: 'Ottimo! Ringraziare e scusarsi gentilmente è la regola d\'oro della cortesia!' },
                    { label: 'Non mi interessa venire.', ok: false, msg: 'Questa risposta è scortese: meglio dire "Mi dispiace, non posso"!' }
                ]
            }
        ],
        interculturalBox: {
            prompt: 'Qual è la festa più importante nel tuo Paese d\'origine? Come si festeggia e che augurio si dice in quel giorno?',
            starters: [
                { text: 'Nel mio Paese la festa più bella si chiama ... e si festeggia in ...', speak: 'Nel mio Paese la festa più bella si festeggia con tutta la famiglia.' },
                { text: 'In quel giorno ci scambiamo l\'augurio "..."', speak: 'In quel giorno ci facciamo tanti auguri.' }
            ]
        }
    });

    // =========================================================================
    // QUADERNO 2 · UNITÀ 16 (L'ITALIA, TAVOLE VERBI & VERIFICA COMPLETA A2)
    // =========================================================================

    registerSheet({
        id: 1090,
        unit: 16,
        unitName: 'L\'Italia & Consolidamento A2',
        title: 'L\'ITALIA: LE 20 REGIONI E I GRANDI CAPOLUOGHI',
        headerTitle: 'L\'Italia: Le 20 Regioni e i Grandi Capoluoghi',
        label: 'L\'Italia: Le 20 Regioni e i Grandi Capoluoghi',
        accent: '#c2410c',
        subheadline: 'Scopri la geografia dell\'Italia, le sue 20 regioni e i principali capoluoghi da Nord a Sud:',
        infoBoxes: [
            {
                title: '🗺️ Nord · Centro · Sud e Isole',
                color: '#c2410c',
                lines: [
                    { text: 'NORD: Lombardia (Milano) · Piemonte (Torino) · Veneto (Venezia) · Liguria (Genova) · Emilia-Romagna (Bologna).', speak: 'Milano in Lombardia, Torino in Piemonte, Venezia in Veneto, Genova in Liguria, Bologna in Emilia-Romagna.' },
                    { text: 'CENTRO: Lazio (Roma, la capitale!) · Toscana (Firenze) · Umbria (Perugia) · Marche (Ancona).', speak: 'Roma nel Lazio è la capitale d\'Italia. Firenze è in Toscana.' },
                    { text: 'SUD E ISOLE: Campania (Napoli) · Puglia (Bari) · Calabria (Catanzaro) · Sicilia (Palermo) · Sardegna (Cagliari).', speak: 'Napoli in Campania, Bari in Puglia, Palermo in Sicilia, Cagliari in Sardegna.' }
                ]
            },
            {
                title: '⛰️ Montagne e Mari della Penisola',
                color: '#0284c7',
                lines: [
                    { text: 'L\'Italia ha 20 REGIONI · Due grandi catene montuose: le ALPI (a Nord) e gli APPENNINI (lungo tutta la penisola).', speak: 'L\'Italia ha venti regioni, le Alpi a nord e gli Appennini lungo la penisola.' },
                    { text: 'È circondata dal Mar Mediterraneo (Mar Tirreno a ovest, Mar Adriatico a est, Mar Ionio a sud).', speak: 'Il Mar Tirreno, il Mar Adriatico e il Mar Ionio.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Quante sono in totale le regioni dell\'Italia?',
                emoji: '🇮🇹',
                options: [
                    { label: '20 REGIONI', ok: true, msg: 'Esatto! L\'Italia è divisa in 20 regioni (di cui 5 a statuto speciale)!' },
                    { label: '5 REGIONI', ok: false, msg: 'Le regioni italiane sono 20 in tutto!' }
                ]
            },
            {
                prompt: 'Qual è la capitale d\'Italia e in quale regione si trova?',
                emoji: '🏛️',
                options: [
                    { label: 'ROMA, nel LAZIO', ok: true, msg: 'Bravissimo! Roma è la capitale della Repubblica Italiana e capoluogo del Lazio!' },
                    { label: 'MILANO, in TOSCANA', ok: false, msg: 'Milano è il capoluogo della Lombardia; la capitale d\'Italia è Roma nel Lazio!' }
                ]
            },
            {
                prompt: 'Associa correttamente la regione al suo capoluogo:',
                emoji: '🧭',
                options: [
                    { label: 'Toscana → Firenze · Campania → Napoli · Veneto → Venezia', ok: true, msg: 'Perfetto! Tre grandi città d\'arte famose in tutto il mondo!' },
                    { label: 'Toscana → Palermo · Campania → Torino · Veneto → Bari', ok: false, msg: 'Attenzione: Palermo è in Sicilia, Torino in Piemonte e Bari in Puglia!' }
                ]
            },
            {
                prompt: 'Quali sono le due grandi isole italiane che sono anche regioni?',
                emoji: '🏝️',
                options: [
                    { label: 'SICILIA e SARDEGNA', ok: true, msg: 'Esatto! Sicilia (capoluogo Palermo) e Sardegna (capoluogo Cagliari)!' },
                    { label: 'PIEMONTE e LOMBARDIA', ok: false, msg: 'Piemonte e Lombardia sono regioni montuose e pianeggianti del Nord Italia!' }
                ]
            },
            {
                prompt: 'Quale grande catena montuosa si trova al confine Nord dell\'Italia?',
                emoji: '🏔️',
                options: [
                    { label: 'LE ALPI', ok: true, msg: 'Ottimo! Le Alpi a Nord e gli Appennini da Nord a Sud lungo tutta la penisola!' },
                    { label: 'IL MAR ADRIATICO', ok: false, msg: 'L\'Adriatico è un mare, la catena montuosa a Nord sono le Alpi!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1091,
        unit: 16,
        unitName: 'L\'Italia & Consolidamento A2',
        title: 'TAVOLE DEI VERBI FONDAMENTALI (INDICATIVO A2)',
        headerTitle: 'Tavole dei Verbi Fondamentali (Indicativo A2)',
        label: 'Tavole dei Verbi Fondamentali (Indicativo A2)',
        accent: '#c2410c',
        subheadline: 'Consulta lo schema rapido dei verbi irregolari più usati nei 4 tempi del livello A2 e mettiti alla prova:',
        infoBoxes: [
            {
                title: '📋 Tavola Rapida: Presente · Passato Prossimo · Imperfetto · Futuro',
                color: '#c2410c',
                lines: [
                    { text: 'ESSERE: sono · sono stato/a · ero · sarò  |  AVERE: ho · ho avuto · avevo · avrò', speak: 'Essere: sono, sono stato, ero, sarò. Avere: ho, ho avuto, avevo, avrò.' },
                    { text: 'FARE: faccio · ho fatto · facevo · farò  |  ANDARE: vado · sono andato/a · andavo · andrò', speak: 'Fare: faccio, ho fatto, facevo, farò. Andare: vado, sono andato, andavo, andrò.' },
                    { text: 'VENIRE: vengo · sono venuto/a · venivo · verrò  |  DIRE: dico · ho detto · dicevo · dirò', speak: 'Venire: vengo, sono venuto, venivo, verrò. Dire: dico, ho detto, dicevo, dirò.' },
                    { text: 'POTERE: posso · ho potuto · potevo · potrò  |  VOLERE: voglio · ho voluto · volevo · vorrò  |  DOVERE: devo · ho dovuto · dovevo · dovrò', speak: 'Posso, potrò. Voglio, vorrò. Devo, dovrò.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Qual è la sequenza corretta (Presente → Passato Prossimo → Futuro) di FARE alla 1ª persona (io)?',
                emoji: '🛠️',
                options: [
                    { label: 'FACCIO → HO FATTO → FARÒ', ok: true, msg: 'Esatto! Conosci alla perfezione uno dei verbi più usati in italiano!' },
                    { label: 'FACIO → HO FATO → FACERÒ', ok: false, msg: 'Ricorda le forme irregolari di FARE: faccio, ho fatto, farò!' }
                ]
            },
            {
                prompt: 'Qual è l\'imperfetto corretto del verbo DIRE ("Quando ero piccolo, il nonno mi ___ sempre storie")?',
                emoji: '📖',
                options: [
                    { label: 'DICEVA', ok: true, msg: 'Bravissimo! L\'imperfetto di DIRE viene dalla radice antica DIC-: io dicevo, lui DICEVA!' },
                    { label: 'DIRÀ', ok: false, msg: 'DIRÀ è futuro, per il racconto nel passato serve l\'imperfetto DICEVA!' }
                ]
            },
            {
                prompt: 'Completa con il passato prossimo corretto di VENIRE: "Ieri sera le mie cugine ___ a cena da noi."',
                emoji: '🍝',
                options: [
                    { label: 'SONO VENUTE', ok: true, msg: 'Perfetto! VENIRE usa ESSERE e si accorda al femminile plurale: SONO VENUTE!' },
                    { label: 'HANNO VENUTO', ok: false, msg: 'VENIRE è un verbo di movimento e vuole sempre l\'ausiliare ESSERE!' }
                ]
            },
            {
                prompt: 'Quale futuro semplice corrisponde al verbo POTERE ("Domani tu ___ venire al parco?")?',
                emoji: '🗓️',
                options: [
                    { label: 'POTRAI', ok: true, msg: 'Esatto! POTERE perde la E al futuro: potrò, POTRAI, potrà!' },
                    { label: 'POTERAI', ok: false, msg: 'POTERE al futuro si contrae: POTRAI!' }
                ]
            },
            {
                prompt: 'Quale tempo verbale è "VOLEVO" nella frase "Scusi, volevo chiedere un\'informazione"?',
                emoji: '💬',
                options: [
                    { label: 'IMPERFETTO (usato anche come imperfetto di cortesia!)', ok: true, msg: 'Ottimo! In italiano "volevo..." si usa spesso anche per chiedere con gentilezza!' },
                    { label: 'FUTURO SEMPLICE', ok: false, msg: 'Il futuro di volere è "vorrò"; "volevo" è l\'imperfetto!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1092,
        unit: 16,
        unitName: 'Verifica Completa A2',
        title: 'VERIFICA COMPLETA A2 · PARTE 1 (GRAMMATICA)',
        headerTitle: 'Verifica Completa A2 · Parte 1 (Grammatica)',
        label: 'Verifica Completa A2 · Parte 1 (Grammatica)',
        accent: '#c2410c',
        subheadline: 'Prima parte della verifica finale del Quaderno 2: metti alla prova tutte le strutture grammaticali A2!',
        infoBoxes: [
            {
                title: '📝 Istruzioni · Verifica Finale Livello A2 (Grammatica)',
                color: '#c2410c',
                lines: [
                    { text: '5 sfide trasversali su: partitivo, preposizioni articolate, imperfetto vs passato prossimo, pronomi accoppiati e comparativi.', speak: 'Prima parte della verifica finale A2: grammatica e strutture della frase.' }
                ]
            }
        ],
        questions: [
            {
                prompt: '1. Articolo partitivo: "Al mercato compro ___ zucchine e ___ olio extravergine."',
                emoji: '🛒',
                options: [
                    { label: 'DELLE · DELL\'', ok: true, msg: 'Esatto! Zucchine (f.p.) → DELLE; olio (m.s. con vocale) → DELL\'!' },
                    { label: 'DEI · DEL', ok: false, msg: 'Zucchine è femminile plurale (DELLE) e olio inizia per vocale (DELL\')!' }
                ]
            },
            {
                prompt: '2. Preposizioni: "Vengo ___ Marocco, ora abito ___ Italia, ___ Milano, e vado a scuola ___ autobus."',
                emoji: '🌍',
                options: [
                    { label: 'DAL · IN · A · IN', ok: true, msg: 'Bravissimo! DAL Marocco, IN Italia, A Milano, IN autobus: 4 su 4 perfette!' },
                    { label: 'DI · A · IN · A', ok: false, msg: 'Ricorda: IN per gli Stati e i mezzi, A per le città, DA/DAL per la provenienza!' }
                ]
            },
            {
                prompt: '3. Tempi del passato: "Mentre ___ la televisione, all\'improvviso ___ la luce!"',
                emoji: '💡',
                options: [
                    { label: 'GUARDAVO · È ANDATA VIA', ok: true, msg: 'Perfetto! Sfondo in corso all\'imperfetto + evento improvviso al passato prossimo!' },
                    { label: 'HO GUARDATO · ANDAVA VIA', ok: false, msg: 'Con "mentre" l\'azione in corso vuole l\'imperfetto (guardavo)!' }
                ]
            },
            {
                prompt: '4. Pronomi accoppiati: "Quando porti il libro a Sara?" — "___ porto domani mattina!"',
                emoji: '📚',
                options: [
                    { label: 'GLIELO', ok: true, msg: 'Esatto! LE (a Sara) + LO (il libro) si fondono sempre in GLIELO!' },
                    { label: 'LE LO', ok: false, msg: 'Con LE/GLI + lo/la/li/le si forma una sola parola: GLIELO!' }
                ]
            },
            {
                prompt: '5. Cortesia e comparativi: "___ un cappuccino, per favore: qui il caffè è ___ di tutto il quartiere!"',
                emoji: '☕',
                options: [
                    { label: 'VORREI · IL MIGLIORE', ok: true, msg: 'Eccezionale! Condizionale di cortesia + superlativo relativo perfetto!' },
                    { label: 'VOGLIO · PIÙ MIGLIORE', ok: false, msg: 'Al bar si usa VORREI, e non si dice mai "più migliore"!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1093,
        unit: 16,
        unitName: 'Verifica Completa A2',
        title: 'VERIFICA COMPLETA A2 · PARTE 2 (VITA REALE & CULTURA)',
        headerTitle: 'Verifica Completa A2 · Parte 2 (Vita Reale & Cultura)',
        label: 'Verifica Completa A2 · Parte 2 (Vita Reale & Cultura)',
        accent: '#c2410c',
        subheadline: 'Seconda parte della verifica finale del Quaderno 2: orientati con sicurezza nella vita quotidiana in Italia!',
        infoBoxes: [
            {
                title: '🏆 Istruzioni · Verifica Finale Livello A2 (Competenze Comunicative)',
                color: '#059669',
                lines: [
                    { text: '5 situazioni reali: uffici pubblici, emergenze sanitarie, trasporti, mondo del lavoro e geografia dell\'Italia!', speak: 'Seconda parte della verifica finale A2: vita reale, servizi e cultura italiana.' }
                ]
            }
        ],
        questions: [
            {
                prompt: '1. Uffici pubblici: Devi rinnovare la carta d\'identità e chiedere un certificato di residenza. Dove vai?',
                emoji: '🏛️',
                options: [
                    { label: 'ALL\'ANAGRAFE DEL COMUNE', ok: true, msg: 'Esatto! L\'anagrafe del Comune rilascia certificati di residenza e carte d\'identità!' },
                    { label: 'IN TABACCHERIA', ok: false, msg: 'La carta d\'identità e i certificati si fanno all\'anagrafe del Comune!' }
                ]
            },
            {
                prompt: '2. Emergenza sanitaria: Una persona cade e si fa molto male in strada. Quale numero gratuito chiami subito?',
                emoji: '🚑',
                options: [
                    { label: '112 (Numero Unico di Emergenza) o 118, dando subito l\'indirizzo preciso', ok: true, msg: 'Bravissimo! Sai esattamente come reagire in un\'emergenza!' },
                    { label: 'Non chiami nessuno e aspetti il giorno dopo', ok: false, msg: 'In caso di emergenza si chiama subito il 112 o il 118!' }
                ]
            },
            {
                prompt: '3. Trasporti: Compri un biglietto regionale cartaceo in stazione. Che cosa fai prima di salire sul treno?',
                emoji: '🚆',
                options: [
                    { label: 'Lo convalido (timbro) alla macchinetta e controllo il numero del binario', ok: true, msg: 'Perfetto! Così viaggi tranquillo e in regola!' },
                    { label: 'Lo lascio in biglietteria', ok: false, msg: 'Devi portarlo con te sul treno dopo averlo convalidato!' }
                ]
            },
            {
                prompt: '4. Lavoro e diritti: Quale affermazione sul lavoro in Italia è VERA?',
                emoji: '💼',
                options: [
                    { label: 'Un lavoro regolare prevede contratto, stipendio, ferie, sicurezza e tasse per i servizi pubblici', ok: true, msg: 'Esatto! Conosci i diritti e i doveri fondamentali del lavoro!' },
                    { label: 'Il lavoro in nero offre più diritti e una pensione più alta', ok: false, msg: 'Il lavoro in nero è illegale e priva il lavoratore di tutele e pensione!' }
                ]
            },
            {
                prompt: '5. Cultura e Geografia: Completa la carta d\'identità dell\'Italia!',
                emoji: '🇮🇹',
                options: [
                    { label: '20 regioni, capitale Roma (Lazio), Alpi a Nord, due grandi isole: Sicilia e Sardegna', ok: true, msg: 'CONGRATULAZIONI! Hai superato con successo la Verifica Completa del Livello A2!' },
                    { label: '8 regioni, capitale Torino, nessuna isola', ok: false, msg: 'L\'Italia ha 20 regioni, capitale Roma e due grandi isole (Sicilia e Sardegna)!' }
                ]
            }
        ]
    });

    // =========================================================================
    // BLOCCO 7 · ANTOLOGIE 1 (A1), 2 (A2), 3 (B1) — +96 DOMANDE MIRATE (48 SCHEDE)
    // Arricchimento 100% additivo via PARLA_EXTRA_APPEND_TO_SHEET (da 1 a 3 domande)
    // =========================================================================

    function registerAntologiaAppend(pageId, accent, questions) {
        if (!questions || !questions.length) return;
        var sec = 'antologia_a1';
        var rangeStart = 107;
        var levelLbl = 'A1';
        if (pageId >= 203 && pageId <= 234) {
            sec = 'antologia_a2';
            rangeStart = 203;
            levelLbl = 'A2';
        } else if (pageId >= 331 && pageId <= 362) {
            sec = 'antologia_b1';
            rangeStart = 331;
            levelLbl = 'B1';
        }
        var epIdx = Math.floor((pageId - rangeStart) / 2) + 1;
        var newId = 20000 + pageId;
        var basePNum = pageId - rangeStart + 1;

        window.PARLA_EXTRA_SHEETS[newId] = {
            unit: epIdx,
            unitName: 'Antologia ' + levelLbl + ' · Ep. ' + epIdx,
            title: 'EPISODIO ' + epIdx + ' · COMPRENSIONE (PARTE 2)',
            label: 'Episodio ' + epIdx + ': Comprensione (Parte 2)',
            render: function (ctx) {
                ensureZeroScrollStyles();
                var headerTitle = 'Antologia ' + levelLbl + ' · Episodio ' + epIdx + ' - Comprensione (2/2)';
                try {
                    if (typeof _getBaseSectionPageMeta === 'function') {
                        var bm = _getBaseSectionPageMeta(sec, basePNum);
                        if (bm && bm.title) {
                            headerTitle = bm.title + ' (Parte 2)';
                        }
                    }
                } catch (e) {}
                var out = ctx.renderSheetHeader(headerTitle, ctx.sectionPage);
                out += '<p class="page-subheadline px-sub">Continua la verifica della comprensione del racconto:</p>';
                out += '<div class="px-body-inner" style="--px-accent:' + accent + ';">' + renderQuizList(questions, accent, 2) + '</div>';
                return out;
            }
        };

        window.PARLA_EXTRA_INSERTS[sec] = window.PARLA_EXTRA_INSERTS[sec] || [];
        window.PARLA_EXTRA_INSERTS[sec].push({ after: pageId, ids: [newId] });
    }

    // --- ANTOLOGIA 1 · LIVELLO A1 (16 schede: 108..138, accento #047857) ---
    var ANT1_ACC = '#047857';
    registerAntologiaAppend(108, ANT1_ACC, [
        {
            prompt: 'Dove si trova il grappolo d\'uva che vede la volpe?',
            emoji: '🍇',
            options: [
                { label: 'Sopra un pergolato nel cortile della scuola', ok: true, msg: 'Esatto! Il grappolo è in alto sopra un pergolato nel cortile!' },
                { label: 'Dentro una cesta sul pavimento', ok: false, msg: 'Rileggi il primo paragrafo: l\'uva era molto in alto!' }
            ]
        },
        {
            prompt: 'Nel testo, che cosa significa la parola "ACERBA"?',
            emoji: '🌿',
            options: [
                { label: 'Troppo calda da mangiare', ok: false, msg: '"Acerba" si usa per la frutta che non è ancora matura.' },
                { label: 'Non ancora matura', ok: true, msg: 'Bravissimo! Acerba è il contrario di matura!' }
            ]
        }
    ]);
    registerAntologiaAppend(110, ANT1_ACC, [
        {
            prompt: 'Che cosa fa la lepre durante la gara, sicura di vincere?',
            emoji: '💤',
            options: [
                { label: 'Chiede aiuto agli altri animali', ok: false, msg: 'Rileggi il secondo paragrafo: la lepre era troppo sicura di sé!' },
                { label: 'Si ferma a dormire all\'ombra', ok: true, msg: 'Esatto! La lepre si addormenta e intanto la tartaruga la supera!' }
            ]
        },
        {
            prompt: 'Quale punto del bosco devono raggiungere per vincere la corsa?',
            emoji: '🌳',
            options: [
                { label: 'Il grande albero', ok: true, msg: 'Perfetto! Il traguardo della gara è il grande albero!' },
                { label: 'Il fiume azzurro', ok: false, msg: 'Rileggi la sfida proposta dalla tartaruga!' }
            ]
        }
    ]);
    registerAntologiaAppend(112, ANT1_ACC, [
        {
            prompt: 'Come fanno Amir e Sara a scoprire il foglio arrotolato?',
            emoji: '⚽',
            options: [
                { label: 'La loro palla rotola dietro una panchina di pietra', ok: true, msg: 'Esatto! Mentre Amir si abbassa per prendere la palla, trova il foglio!' },
                { label: 'Lo ricevono dal preside in classe', ok: false, msg: 'Rileggi il primo paragrafo: erano in cortile durante la ricreazione!' }
            ]
        },
        {
            prompt: 'Che cosa indica la grande X rossa disegnata sulla mappa?',
            emoji: '❌',
            options: [
                { label: 'L\'uscita della palestra', ok: false, msg: 'Guarda l\'ultimo paragrafo: la X rossa è vicino a un grande albero!' },
                { label: 'Un punto segreto vicino alla grande quercia', ok: true, msg: 'Bravissimo! Le frecce blu portano proprio alla X rossa vicino alla quercia!' }
            ]
        }
    ]);
    registerAntologiaAppend(114, ANT1_ACC, [
        {
            prompt: 'Di che colore è la scatola di metallo che Amir scopre sotto la pietra piatta?',
            emoji: '📦',
            options: [
                { label: 'Verde, chiusa con un gancio', ok: true, msg: 'Esatto! È una scatola di metallo verde vicino alle radici della quercia!' },
                { label: 'Gialla di plastica', ok: false, msg: 'Rileggi il secondo paragrafo del racconto!' }
            ]
        },
        {
            prompt: 'Quale oggetto brillante trovano nella scatola oltre alle fotografie e al messaggio?',
            emoji: '🪙',
            options: [
                { label: 'Una chiave d\'argento', ok: false, msg: 'Rileggi l\'ultimo paragrafo della storia!' },
                { label: 'Una moneta brillante', ok: true, msg: 'Perfetto! Dentro ci sono vecchie foto, una moneta brillante e il messaggio!' }
            ]
        }
    ]);
    registerAntologiaAppend(116, ANT1_ACC, [
        {
            prompt: 'Quando sparisce l\'astuccio rosso di Luca?',
            emoji: '🔔',
            options: [
                { label: 'Durante la ricreazione, mentre la classe è in corridoio', ok: true, msg: 'Esatto! I banchi erano vuoti perché tutti mangiavano la merenda in corridoio!' },
                { label: 'Di notte, dopo la chiusura della scuola', ok: false, msg: 'Rileggi il primo paragrafo: era suonata la campanella della ricreazione!' }
            ]
        },
        {
            prompt: 'Nel testo, che cosa significa il verbo "INDAGARE"?',
            emoji: '🕵️',
            options: [
                { label: 'Disegnare sulla lavagna', ok: false, msg: 'Sara e Amir fanno i detective per scoprire chi ha preso l\'astuccio!' },
                { label: 'Cercare indizi per risolvere un mistero', ok: true, msg: 'Bravissimo! Indagare significa proprio cercare indizi!' }
            ]
        }
    ]);
    registerAntologiaAppend(118, ANT1_ACC, [
        {
            prompt: 'Quale indizio nota Sara sul davanzale bianco della finestra aperta?',
            emoji: '🐾',
            options: [
                { label: 'Un biglietto firmato', ok: false, msg: 'Rileggi il primo paragrafo: l\'indizio porta verso un piccolo animale!' },
                { label: 'Piccole impronte di zampe', ok: true, msg: 'Esatto! Le piccole impronte di zampe sul davanzale rivelano l\'ingresso del gattino!' }
            ]
        },
        {
            prompt: 'Dove si nascondeva Pallina e come usava l\'astuccio di Luca?',
            emoji: '🐈',
            options: [
                { label: 'Dietro il calorifero, usandolo come soffice cuscino', ok: true, msg: 'Perfetto! Pallina dormiva beata abbracciata all\'astuccio!' },
                { label: 'Sopra l\'armadio, giocando con i pennarelli', ok: false, msg: 'Rileggi il secondo e il terzo paragrafo!' }
            ]
        }
    ]);
    registerAntologiaAppend(120, ANT1_ACC, [
        {
            prompt: 'Chi ha costruito il piccolo robot blu Roby?',
            emoji: '🤖',
            options: [
                { label: 'Gli studenti più grandi della scuola', ok: true, msg: 'Esatto! Roby è stato costruito dagli studenti più grandi nel laboratorio di tecnologia!' },
                { label: 'Un astronauta venuto dalla Luna', ok: false, msg: 'Rileggi la prima frase del racconto!' }
            ]
        },
        {
            prompt: 'Di che colore diventano gli occhi di Roby quando impara le parole gentili?',
            emoji: '💡',
            options: [
                { label: 'Rossi e spenti', ok: false, msg: 'Rileggi l\'ultimo paragrafo: Roby è felicissimo!' },
                { label: 'Verdi e felici', ok: true, msg: 'Bravissimo! Gli occhi di Roby diventano verdi per mostrare gioia!' }
            ]
        }
    ]);
    registerAntologiaAppend(122, ANT1_ACC, [
        {
            prompt: 'Perché all\'improvviso diventa tutto buio nella scuola?',
            emoji: '⛈️',
            options: [
                { label: 'Perché scoppia un forte temporale e va via la corrente', ok: true, msg: 'Esatto! Il temporale fa saltare la corrente elettrica!' },
                { label: 'Perché qualcuno spegne gli interruttori per scherzo', ok: false, msg: 'Rileggi la prima frase del brano!' }
            ]
        },
        {
            prompt: 'Che cosa regala la preside a Roby per ringraziarlo del suo aiuto?',
            emoji: '🏅',
            options: [
                { label: 'Una nuova batteria blu', ok: false, msg: 'Rileggi l\'ultima frase: è un premio speciale per il coraggio!' },
                { label: 'Una medaglia d\'onore', ok: true, msg: 'Perfetto! La preside premia il coraggio di Roby con una medaglia d\'onore!' }
            ]
        }
    ]);
    registerAntologiaAppend(124, ANT1_ACC, [
        {
            prompt: 'Come si presenta Leo quando entra per la prima volta nella nuova classe?',
            emoji: '🎒',
            options: [
                { label: 'Indossa una maglietta rossa e tiene stretta la cartella', ok: true, msg: 'Esatto! È un po\' emozionato e stringe la cartella con due mani!' },
                { label: 'Entra correndo con un pallone', ok: false, msg: 'Rileggi il primo paragrafo del racconto!' }
            ]
        },
        {
            prompt: 'Come si sente Leo dopo l\'invito affettuoso di Sara?',
            emoji: '😊',
            options: [
                { label: 'Arrabbiato e stanco', ok: false, msg: 'Al contrario, il gesto di Sara lo fa stare subito meglio!' },
                { label: 'Sollevato, e ricambia con un sorriso', ok: true, msg: 'Bravissimo! L\'accoglienza di Sara fa sparire subito la paura!' }
            ]
        }
    ]);
    registerAntologiaAppend(126, ANT1_ACC, [
        {
            prompt: 'Perché Leo diventa triste al suono della campanella della ricreazione?',
            emoji: '🥪',
            options: [
                { label: 'Perché ha dimenticato il suo panino a casa', ok: true, msg: 'Esatto! Cerca nella tasca dello zaino ma la merenda non c\'è!' },
                { label: 'Perché ha perso il quaderno di italiano', ok: false, msg: 'Rileggi il secondo paragrafo!' }
            ]
        },
        {
            prompt: 'Che tipo di merenda condivide Amina con Leo?',
            emoji: '🍎',
            options: [
                { label: 'Una fetta di pizza', ok: false, msg: 'Rileggi l\'ultimo paragrafo del racconto!' },
                { label: 'Una fetta di torta alle mele spezzata a metà', ok: true, msg: 'Perfetto! "Metà per me e metà per te": un bellissimo gesto di condivisione!' }
            ]
        }
    ]);
    registerAntologiaAppend(128, ANT1_ACC, [
        {
            prompt: 'Durante quale ora di lezione la classe esce in cortile con il maestro Carlo?',
            emoji: '🏐',
            options: [
                { label: 'Durante l\'ora di motoria', ok: true, msg: 'Esatto! Il maestro Carlo porta un pallone morbido per l\'ora di motoria!' },
                { label: 'Durante l\'ora di matematica', ok: false, msg: 'Rileggi la prima frase della storia!' }
            ]
        },
        {
            prompt: 'Quale complimento dice Marco a Leo mentre gli lancia la palla?',
            emoji: '🐇',
            options: [
                { label: 'Che disegna come un pittore', ok: false, msg: 'Rileggi l\'ultimo paragrafo: Marco nomina un animale molto veloce!' },
                { label: 'Che corre veloce come una lepre', ok: true, msg: 'Bravissimo! Marco grida: "Bravo Leo, corri veloce come una lepre!"' }
            ]
        }
    ]);
    registerAntologiaAppend(130, ANT1_ACC, [
        {
            prompt: 'Che cosa scrivono i bambini accanto alle impronte delle loro mani colorate?',
            emoji: '💬',
            options: [
                { label: 'Parole d\'oro come "Grazie", "Ti aiuto" e "Sorridi!"', ok: true, msg: 'Esatto! Creano un murale pieno di parole gentili e incoraggianti!' },
                { label: 'I numeri delle tabelline', ok: false, msg: 'Rileggi l\'ultimo paragrafo del brano!' }
            ]
        },
        {
            prompt: 'Dove finisce il grande cartellone alla fine del lavoro di gruppo?',
            emoji: '🖼️',
            options: [
                { label: 'Chiuso dentro un cassetto', ok: false, msg: 'La maestra vuole che tutti possano ammirarlo ogni giorno!' },
                { label: 'Appeso alla parete dell\'aula dalla maestra', ok: true, msg: 'Perfetto! Diventa un meraviglioso murale sulla parete!' }
            ]
        }
    ]);
    registerAntologiaAppend(132, ANT1_ACC, [
        {
            prompt: 'Chi ha regalato la penna blu luccicante al protagonista?',
            emoji: '🖊️',
            options: [
                { label: 'Il papà', ok: true, msg: 'Esatto! Il papà gli ha regalato una penna blu che luccica al sole!' },
                { label: 'La maestra di arte', ok: false, msg: 'Rileggi il primo paragrafo della pagina di diario!' }
            ]
        },
        {
            prompt: 'Quale piccolo successo ottiene il protagonista a scuola quel giorno?',
            emoji: '👏',
            options: [
                { label: 'Vince una gara di nuoto', ok: false, msg: 'Rileggi il secondo paragrafo: è un traguardo di scrittura!' },
                { label: 'Scrive il suo nome in corsivo sulla lavagna tra gli applausi', ok: true, msg: 'Bravissimo! Tutti i compagni gli applaudono e si sente grande!' }
            ]
        }
    ]);
    registerAntologiaAppend(134, ANT1_ACC, [
        {
            prompt: 'Chi prepara la cioccolata calda profumata con i biscotti alla cannella?',
            emoji: '☕',
            options: [
                { label: 'La nonna', ok: true, msg: 'Esatto! La nonna scalda il pomeriggio di pioggia con cioccolata e biscotti!' },
                { label: 'Il fratellino più piccolo', ok: false, msg: 'Rileggi il secondo paragrafo!' }
            ]
        },
        {
            prompt: 'Che cosa significa l\'espressione "PIOVE A DIROTTO" usata nel diario?',
            emoji: '🌧️',
            options: [
                { label: 'Cade appena una goccia di pioggia', ok: false, msg: 'Al contrario, le gocce battono forte sui vetri!' },
                { label: 'Piove in modo molto forte e continuo', ok: true, msg: 'Perfetto! "A dirotto" descrive una pioggia intensa e fitta!' }
            ]
        }
    ]);
    registerAntologiaAppend(136, ANT1_ACC, [
        {
            prompt: 'Perché il protagonista mette un dito sulle labbra dicendo "piano!" a Toby?',
            emoji: '🤫',
            options: [
                { label: 'Perché Toby voleva abbaiare e avrebbe spaventato lo scoiattolo', ok: true, msg: 'Esatto! Il silenzio permette di osservare gli animali del bosco con rispetto!' },
                { label: 'Perché stavano entrando in biblioteca', ok: false, msg: 'Rileggi il terzo paragrafo: erano su un sentiero nel bosco!' }
            ]
        },
        {
            prompt: 'Che cosa stava mangiando lo scoiattolo sopra il ramo?',
            emoji: '🌰',
            options: [
                { label: 'Una mela rossa', ok: false, msg: 'Rileggi l\'ultima frase: è il seme della quercia!' },
                { label: 'Una ghianda', ok: true, msg: 'Bravissimo! Lo scoiattolo sgranocchiava una ghianda guardandoli curioso!' }
            ]
        }
    ]);
    registerAntologiaAppend(138, ANT1_ACC, [
        {
            prompt: 'Che cosa ha disegnato Leo nel regalo portato all\'uscita da scuola?',
            emoji: '🌈',
            options: [
                { label: 'Loro due per mano sotto un arcobaleno con una dedica', ok: true, msg: 'Esatto! Con la scritta "Grazie di essere mio amico!"' },
                { label: 'Un castello nel bosco con uno scoiattolo', ok: false, msg: 'Rileggi il secondo paragrafo della pagina di diario!' }
            ]
        },
        {
            prompt: 'Dove decide di conservare quel disegno prezioso il protagonista?',
            emoji: '📖',
            options: [
                { label: 'Lo lascia sul banco di scuola', ok: false, msg: 'Vuole tenerlo sempre con sé tra i ricordi più cari!' },
                { label: 'Lo incolla direttamente sul suo diario', ok: true, msg: 'Perfetto! Così il ricordo di quell\'amicizia resterà per sempre nel diario!' }
            ]
        }
    ]);

    // --- ANTOLOGIA 2 · LIVELLO A2 (16 schede: 204..234, accento #b91c1c) ---
    var ANT2_ACC = '#b91c1c';
    registerAntologiaAppend(204, ANT2_ACC, [
        {
            prompt: 'In quale aula entrano Marco e Chiara quando si accorgono che il quadro è sparito?',
            emoji: '🎨',
            options: [
                { label: 'Nell\'aula di arte', ok: true, msg: 'Esatto! Il quadro per il concorso scolastico era appeso nell\'aula di arte!' },
                { label: 'In palestra', ok: false, msg: 'Rileggi la prima frase dell\'episodio!' }
            ]
        },
        {
            prompt: 'Perché il comportamento del professor Rossi sembra misterioso al bidello Luigi?',
            emoji: '💼',
            options: [
                { label: 'Perché camminava molto lentamente cantando', ok: false, msg: 'Rileggi l\'ultima battuta di Luigi!' },
                { label: 'Perché è uscito in fretta dall\'aula con una grande cartella blu sotto il braccio', ok: true, msg: 'Bravissimo! È proprio quel dettaglio ad aprire l\'indagine!' }
            ]
        }
    ]);
    registerAntologiaAppend(206, ANT2_ACC, [
        {
            prompt: 'Dove si trova il vecchio laboratorio di falegnameria in cui arrivano i due amici?',
            emoji: '🚪',
            options: [
                { label: 'Nel seminterrato della scuola', ok: true, msg: 'Esatto! I vecchi laboratori si trovano al piano seminterrato!' },
                { label: 'Sulla terrazza all\'ultimo piano', ok: false, msg: 'Rileggi il primo paragrafo!' }
            ]
        },
        {
            prompt: 'Che cosa attira l\'attenzione di Chiara sul pavimento di piastrelle grigie?',
            emoji: '✨',
            options: [
                { label: 'Una macchia di vernice blu', ok: false, msg: 'Rileggi il secondo paragrafo: vede qualcosa che brilla!' },
                { label: 'Un riflesso dorato e luccicante', ok: true, msg: 'Perfetto! Quel riflesso dorato era proprio la chiave d\'ottone!' }
            ]
        }
    ]);
    registerAntologiaAppend(208, ANT2_ACC, [
        {
            prompt: 'Che cosa indossa il professor Rossi quando Marco e Chiara aprono la porta?',
            emoji: '🔨',
            options: [
                { label: 'Un grembiule da lavoro sotto una grande lampada', ok: true, msg: 'Esatto! Stava lavorando al legno nel laboratorio di falegnameria!' },
                { label: 'Un cappotto invernale con la sciarpa', ok: false, msg: 'Rileggi il secondo paragrafo!' }
            ]
        },
        {
            prompt: 'Nel testo, che cosa significa il verbo "VALORIZZARE"?',
            emoji: '🌟',
            options: [
                { label: 'Nascondere un oggetto per sempre', ok: false, msg: 'Il professore voleva fare una bella sorpresa agli studenti!' },
                { label: 'Rendere qualcosa più bello, curato e importante', ok: true, msg: 'Bravissimo! La cornice d\'oro serviva proprio a valorizzare il quadro!' }
            ]
        }
    ]);
    registerAntologiaAppend(210, ANT2_ACC, [
        {
            prompt: 'In quale ambiente della scuola si svolge la grande mostra con studenti, genitori e insegnanti?',
            emoji: '🏛️',
            options: [
                { label: 'Nell\'aula magna', ok: true, msg: 'Esatto! Il quadro con la cornice d\'oro splende sulla parete d\'onore dell\'aula magna!' },
                { label: 'Nel seminterrato', ok: false, msg: 'Rileggi la prima frase dell\'episodio!' }
            ]
        },
        {
            prompt: 'Quali qualità di Marco e Chiara elogia la preside davanti a tutta la scuola?',
            emoji: '🏆',
            options: [
                { label: 'Solo la velocità nella corsa', ok: false, msg: 'Rileggi le parole della preside sul palco!' },
                { label: 'Spirito di osservazione, intelligenza e grande lealtà', ok: true, msg: 'Perfetto! Ecco perché ricevono medaglia e titolo di Detective!' }
            ]
        }
    ]);
    registerAntologiaAppend(212, ANT2_ACC, [
        {
            prompt: 'Durante quale attività pomeridiana Marco e Chiara fanno la loro scoperta?',
            emoji: '🌿',
            options: [
                { label: 'Durante il laboratorio di botanica nell\'orto della scuola', ok: true, msg: 'Esatto! Stavano rastrellando foglie secche vicino al vecchio muro di pietra!' },
                { label: 'Durante una partita di calcio in cortile', ok: false, msg: 'Rileggi la prima frase dell\'episodio!' }
            ]
        },
        {
            prompt: 'Come si accorge Marco che c\'è qualcosa di insolito sotto le foglie e l\'edera?',
            emoji: '🔔',
            options: [
                { label: 'Vede una luce rossa lampeggiare', ok: false, msg: 'Rileggi il secondo paragrafo: è un suono preciso!' },
                { label: 'Il rastrello sbatte contro un ostacolo duro producendo un suono metallico', ok: true, msg: 'Bravissimo! Quel suono metallico apparteneva alla vecchia botola di ferro!' }
            ]
        }
    ]);
    registerAntologiaAppend(214, ANT2_ACC, [
        {
            prompt: 'Che cosa usano Marco e Chiara per illuminare la scala di pietra e il corridoio sotterraneo?',
            emoji: '🔦',
            options: [
                { label: 'La torcia luminosa dello smartphone', ok: true, msg: 'Esatto! Accendono la torcia dello smartphone per scendere con prudenza!' },
                { label: 'Una candela trovata nell\'orto', ok: false, msg: 'Rileggi la prima frase del brano!' }
            ]
        },
        {
            prompt: 'Com\'è l\'atmosfera nella galleria sotterranea che attraversa le fondamenta dell\'edificio?',
            emoji: '🏛️',
            options: [
                { label: 'Calda e piena di fumo', ok: false, msg: 'Rileggi il secondo paragrafo: è un luogo sotterraneo antico!' },
                { label: 'L\'aria è fresca e profuma di muschio antico', ok: true, msg: 'Perfetto! Un dettaglio descrittivo che rende viva l\'avventura!' }
            ]
        }
    ]);
    registerAntologiaAppend(216, ANT2_ACC, [
        {
            prompt: 'Da dove arriva la luce nella piccola stanza circolare alla fine del corridoio?',
            emoji: '🌤️',
            options: [
                { label: 'Da una grata in ferro posta in alto', ok: true, msg: 'Esatto! La stanza è rischiarata dall\'alto da una grata in ferro!' },
                { label: 'Da una grande finestra sul giardino', ok: false, msg: 'Rileggi la prima frase dell\'episodio!' }
            ]
        },
        {
            prompt: 'A quale anno risale il diario storico del maestro Giovanni avvolto nel panno di lino?',
            emoji: '📅',
            options: [
                { label: 'Al 2010', ok: false, msg: 'Rileggi l\'ultima frase: è un documento di oltre un secolo fa!' },
                { label: 'Al 1920', ok: true, msg: 'Bravissimo! Il diario storico del maestro Giovanni è del 1920!' }
            ]
        }
    ]);
    registerAntologiaAppend(218, ANT2_ACC, [
        {
            prompt: 'Chi viene chiamato dalla dirigente scolastica per proteggere le pagine ingiallite del diario?',
            emoji: '🖌️',
            options: [
                { label: 'Un maestro restauratore', ok: true, msg: 'Esatto! Il restauratore sa come proteggere e sfogliare documenti antichi senza rovinarli!' },
                { label: 'Un fotografo sportivo', ok: false, msg: 'Rileggi la prima frase dell\'episodio!' }
            ]
        },
        {
            prompt: 'Che cosa contiene il diario del maestro Giovanni oltre ai racconti commoventi?',
            emoji: '✒️',
            options: [
                { label: 'Solo ricevute della mensa', ok: false, msg: 'Rileggi il secondo paragrafo del racconto!' },
                { label: 'Lettere e disegni a china della scuola di cento anni fa', ok: true, msg: 'Perfetto! È una testimonianza preziosa della storia della scuola!' }
            ]
        }
    ]);
    registerAntologiaAppend(220, ANT2_ACC, [
        {
            prompt: 'Perché la classe era salita sulla terrazza dell\'osservatorio durante la lezione di scienze?',
            emoji: '☁️',
            options: [
                { label: 'Per osservare le formazioni nuvolose', ok: true, msg: 'Esatto! Erano lì per una lezione di scienze sulle nuvole!' },
                { label: 'Per fare una festa di fine anno', ok: false, msg: 'Rileggi la prima frase dell\'episodio!' }
            ]
        },
        {
            prompt: 'Quale forma particolare ha il piccolo drone argentato scoperto dietro le antenne?',
            emoji: '⭐',
            options: [
                { label: 'A forma di cubo nero', ok: false, msg: 'Rileggi l\'ultima frase del racconto!' },
                { label: 'A forma di stella, con circuiti sottili e ali trasparenti', ok: true, msg: 'Bravissimo! Un piccolo ospite davvero speciale!' }
            ]
        }
    ]);
    registerAntologiaAppend(222, ANT2_ACC, [
        {
            prompt: 'Come comunica il piccolo drone dal momento che non usa parole umane?',
            emoji: '🎵',
            options: [
                { label: 'Vibra ed emette una sequenza melodica di note musicali', ok: true, msg: 'Esatto! Usa un vero linguaggio musicale di suoni cristallini!' },
                { label: 'Scrive frasi in italiano su un foglio', ok: false, msg: 'Rileggi il primo paragrafo dell\'episodio!' }
            ]
        },
        {
            prompt: 'Quale celebre costellazione brilla al centro della mappa stellare sul tablet?',
            emoji: '🌌',
            options: [
                { label: 'La costellazione di Orione', ok: true, msg: 'Perfetto! Al centro della mappa luminosa appare proprio Orione!' },
                { label: 'Il pianeta Saturno', ok: false, msg: 'Rileggi l\'ultima frase del brano!' }
            ]
        }
    ]);
    registerAntologiaAppend(224, ANT2_ACC, [
        {
            prompt: 'Perché la luce azzurra del drone comincia ad affievolirsi?',
            emoji: '🔋',
            options: [
                { label: 'Perché la micro-batteria è quasi scarica e l\'antenna si è piegata nella tempesta', ok: true, msg: 'Esatto! Aveva subito danni durante la tempesta ed era rimasto senza energia!' },
                { label: 'Perché il drone voleva dormire', ok: false, msg: 'Rileggi la prima frase dell\'episodio!' }
            ]
        },
        {
            prompt: 'Quale materiale usano Marco e Chiara nel laboratorio di tecnologia per riparare l\'antenna?',
            emoji: '🟠',
            options: [
                { label: 'Un pezzo di carta colorata', ok: false, msg: 'Serve un metallo che conduca bene la corrente elettrica!' },
                { label: 'Un sottile filo di rame', ok: true, msg: 'Bravissimo! Il rame è un ottimo conduttore elettrico!' }
            ]
        }
    ]);
    registerAntologiaAppend(226, ANT2_ACC, [
        {
            prompt: 'In quale momento della giornata e grazie a quale energia il drone torna a volare?',
            emoji: '🌅',
            options: [
                { label: 'Al tramonto, dopo essersi ricaricato con il calore del sole', ok: true, msg: 'Esatto! Le micro-celle del pannello solare lo hanno ricaricato del tutto!' },
                { label: 'All\'alba, collegato a una presa elettrica', ok: false, msg: 'Rileggi la prima frase dell\'episodio!' }
            ]
        },
        {
            prompt: 'Quale simbolo luminoso accompagna la scritta di saluto del robot nel cielo?',
            emoji: '💙',
            options: [
                { label: 'Un grande cuore azzurro luminoso', ok: true, msg: 'Perfetto! Un gesto di gratitudine e amicizia prima di tornare tra le stelle!' },
                { label: 'Una freccia rossa', ok: false, msg: 'Rileggi l\'ultima frase del brano!' }
            ]
        }
    ]);
    registerAntologiaAppend(228, ANT2_ACC, [
        {
            prompt: 'Come si sente Samir nei primi minuti dentro la nuova classe?',
            emoji: '🎒',
            options: [
                { label: 'Timido e un po\' sperduto, con lo sguardo verso il pavimento', ok: true, msg: 'Esatto! Arrivare in una scuola nuova e grande mette sempre un po\' di timidezza!' },
                { label: 'Già esperto di tutte le aule della scuola', ok: false, msg: 'Rileggi il secondo paragrafo: era arrivato in città solo il giorno prima!' }
            ]
        },
        {
            prompt: 'Che cosa fanno subito Marco e Chiara per farlo sentire accolto?',
            emoji: '🤝',
            options: [
                { label: 'Gli fanno cenno di sedersi vicino a loro e gli offrono di fargli vedere la scuola', ok: true, msg: 'Bravissimo! Un piccolo gesto di accoglienza cambia subito la giornata!' },
                { label: 'Aspettano la fine della settimana per parlargli', ok: false, msg: 'Rileggi l\'ultimo paragrafo del brano!' }
            ]
        }
    ]);
    registerAntologiaAppend(230, ANT2_ACC, [
        {
            prompt: 'Quale consegna speciale assegna il professore durante la lezione di arte?',
            emoji: '🖍️',
            options: [
                { label: 'Disegnare a colori un luogo importante che portano nel cuore', ok: true, msg: 'Esatto! Per questo Samir sceglie un luogo pieno di ricordi speciali!' },
                { label: 'Copiare una carta geografica in bianco e nero', ok: false, msg: 'Rileggi la prima frase dell\'episodio!' }
            ]
        },
        {
            prompt: 'Quali dettagli colpiscono i compagni che si radunano intorno al banco di Samir?',
            emoji: '🏰',
            options: [
                { label: 'Solo uno schizzo veloce a matita', ok: false, msg: 'Samir ha usato i pastelli con grande bravura!' },
                { label: 'Le alte torri del castello sul mare blu e i riflessi d\'oro sull\'acqua', ok: true, msg: 'Perfetto! Il talento artistico di Samir conquista tutta la classe!' }
            ]
        }
    ]);
    registerAntologiaAppend(232, ANT2_ACC, [
        {
            prompt: 'Tra quali classi si gioca la finalissima del torneo di pallavolo in palestra?',
            emoji: '🏐',
            options: [
                { label: 'Tra le classi seconde', ok: true, msg: 'Esatto! Venerdì pomeriggio la palestra è piena di striscioni per le seconde!' },
                { label: 'Tra i professori e i genitori', ok: false, msg: 'Rileggi la prima frase del brano!' }
            ]
        },
        {
            prompt: 'Come reagisce Samir quando all\'inizio la squadra sbaglia qualche ricezione?',
            emoji: '🏆',
            options: [
                { label: 'Si arrabbia ed esce dal campo', ok: false, msg: 'Al contrario, Samir dà grande forza a tutta la squadra!' },
                { label: 'Incita tutti con coraggio e distribuisce passaggi precisi ai compagni', ok: true, msg: 'Bravissimo! Il suo incoraggiamento guida la squadra alla vittoria!' }
            ]
        }
    ]);
    registerAntologiaAppend(234, ANT2_ACC, [
        {
            prompt: 'Quale grande scritta appare al centro del murale inaugurato l\'ultimo giorno di scuola?',
            emoji: '🎨',
            options: [
                { label: '"Tutti diversi, ma tutti uniti!"', ok: true, msg: 'Esatto! Accanto al castello di Samir e ai ritratti di tutta la classe!' },
                { label: '"Vietato giocare nel cortile!"', ok: false, msg: 'Rileggi il secondo paragrafo del racconto!' }
            ]
        },
        {
            prompt: 'Nel testo, che cosa significa la parola "INCLUSIONE"?',
            emoji: '❤️',
            options: [
                { label: 'Chiudere le porte a chi viene da fuori', ok: false, msg: 'Inclusione è l\'esatto contrario dell\'esclusione!' },
                { label: 'Accogliere e valorizzare ogni persona nella comunità', ok: true, msg: 'Perfetto! È il cuore di tutta la storia di Samir!' }
            ]
        }
    ]);

    // --- ANTOLOGIA 3 · LIVELLO B1 (16 schede: 332..362, accento #0e7490) ---
    var ANT3_ACC = '#0e7490';
    registerAntologiaAppend(332, ANT3_ACC, [
        {
            prompt: 'Quale immagine poetica usa il protagonista per descrivere il suo rapporto con la nuova lingua?',
            emoji: '🌱',
            options: [
                { label: 'Dice che prima sembrava difficile e ora la sente "fiorire sulle sue labbra"', ok: true, msg: 'Esatto! La metafora del "fiorire" esprime la gioia di padroneggiare la lingua!' },
                { label: 'Dice che è pesante come un macigno di ferro', ok: false, msg: 'Rileggi il secondo paragrafo: è un\'immagine positiva di crescita!' }
            ]
        },
        {
            prompt: 'Che cosa significa il verbo "AFFIEVOLIRSI" riferito ai rumori del traffico la sera?',
            emoji: '🪟',
            options: [
                { label: 'Diventare sempre più assordanti', ok: false, msg: 'La sera i rumori della città si calmano gradualmente!' },
                { label: 'Diminuire lentamente d\'intensità fino a diventare più deboli', ok: true, msg: 'Bravissimo! Affievolirsi indica un suono o una luce che cala piano!' }
            ]
        }
    ]);
    registerAntologiaAppend(334, ANT3_ACC, [
        {
            prompt: 'Perché il protagonista descrive quella giornata di novembre come "grigia e faticosa"?',
            emoji: '🌧️',
            options: [
                { label: 'Per una verifica andata così così e un po\' di nostalgia per chi è lontano', ok: true, msg: 'Esatto! Un momento di stanchezza emotiva che il germoglio riesce a illuminare!' },
                { label: 'Perché aveva litigato con tutti gli amici', ok: false, msg: 'Rileggi la prima frase della pagina di diario!' }
            ]
        },
        {
            prompt: 'Nel testo, quale significato ha il sostantivo "TENACIA"?',
            emoji: '💪',
            options: [
                { label: 'La paura di provare cose nuove', ok: false, msg: 'Il piccolo germoglio che rompe l\'asfalto rappresenta grande determinazione!' },
                { label: 'La forza costante di resistere e non arrendersi davanti agli ostacoli', ok: true, msg: 'Perfetto! Tenacia è proprio la costanza nel superare le difficoltà!' }
            ]
        }
    ]);
    registerAntologiaAppend(336, ANT3_ACC, [
        {
            prompt: 'Quali due passioni del presente spera di aver mantenuto vive da adulto?',
            emoji: '🎨',
            options: [
                { label: 'La passione per il disegno e per le storie', ok: true, msg: 'Esatto! Chiede al sé futuro se ama ancora disegnare e raccontare storie!' },
                { label: 'La passione per le automobili da corsa e gli scacchi', ok: false, msg: 'Rileggi il secondo paragrafo della lettera!' }
            ]
        },
        {
            prompt: 'Quale promessa finale chiede il protagonista al proprio futuro sé?',
            emoji: '🛡️',
            options: [
                { label: 'Di dimenticare i compagni di scuola', ok: false, msg: 'Rileggi l\'ultimo paragrafo: vuole restare coerente con i suoi valori!' },
                { label: 'Di non perdere curiosità e solidarietà e di restare sempre fedele al proprio cuore', ok: true, msg: 'Bravissimo! Un vero patto di fedeltà ai propri ideali!' }
            ]
        }
    ]);
    registerAntologiaAppend(338, ANT3_ACC, [
        {
            prompt: 'Quale celebre diario storico viene citato nel brano come "faro di memoria per l\'umanità"?',
            emoji: '🕯️',
            options: [
                { label: 'Il diario di Anna Frank', ok: true, msg: 'Esatto! Il diario di Anna Frank è una testimonianza universale di memoria!' },
                { label: 'Il diario di Cristoforo Colombo', ok: false, msg: 'Rileggi il secondo paragrafo del brano!' }
            ]
        },
        {
            prompt: 'Che cosa nota il protagonista sfogliando le prime pagine che aveva scritto mesi prima?',
            emoji: '📖',
            options: [
                { label: 'Che non è cambiato assolutamente nulla', ok: false, msg: 'Al contrario, rileggersi permette di vedere il proprio percorso!' },
                { label: 'Si accorge di quanto è cresciuto e cambiato nel tempo', ok: true, msg: 'Perfetto! Il diario funge da specchio della propria crescita!' }
            ]
        }
    ]);
    registerAntologiaAppend(340, ANT3_ACC, [
        {
            prompt: 'Quali ricordi sensoriali della casa natale riaffiorano nel racconto autobiografico?',
            emoji: '🏡',
            options: [
                { label: 'Il cortile assolato, il profumo del pane appena sfornato e la voce del nonno', ok: true, msg: 'Esatto! Vista, olfatto e udito rendono vivissima la memoria dell\'infanzia!' },
                { label: 'Il rumore della metropolitana e i grattacieli di vetro', ok: false, msg: 'Rileggi il secondo paragrafo del brano!' }
            ]
        },
        {
            prompt: 'Nel contesto del brano, che cosa simboleggiano le "RADICI"?',
            emoji: '🌳',
            options: [
                { label: 'Solo le piante del giardino di casa', ok: false, msg: 'Qui "radici" è usato in senso figurato per parlare dell\'identità!' },
                { label: 'Le origini familiari, i canti, le tradizioni e gli affetti che ci fanno crescere', ok: true, msg: 'Bravissimo! Le radici sono il legame vivo con la nostra storia!' }
            ]
        }
    ]);
    registerAntologiaAppend(342, ANT3_ACC, [
        {
            prompt: 'Con quale mezzo di trasporto compie il grande viaggio verso l\'Italia il protagonista?',
            emoji: '✈️',
            options: [
                { label: 'In aereo, guardando dal finestrino la terra allontanarsi sotto le nuvole', ok: true, msg: 'Esatto! Il dettaglio delle nuvole sotto il finestrino fa capire subito che è in volo!' },
                { label: 'In bicicletta lungo la costa', ok: false, msg: 'Rileggi il secondo paragrafo del testo!' }
            ]
        },
        {
            prompt: 'Quali tre elementi colpiscono il protagonista appena arrivato in Italia?',
            emoji: '❄️',
            options: [
                { label: 'I tetti di tegole rosse, i cartelli in una lingua sconosciuta e il freddo pungente', ok: true, msg: 'Perfetto! Hai colto tutti i contrasti visivi e sensoriali dell\'arrivo!' },
                { label: 'Le spiagge tropicali e il caldo estivo', ok: false, msg: 'Rileggi l\'ultimo paragrafo del racconto!' }
            ]
        }
    ]);
    registerAntologiaAppend(344, ANT3_ACC, [
        {
            prompt: 'In quale momento preciso il protagonista capisce che il "vetro" dell\'isolamento si è finalmente infranto?',
            emoji: '😂',
            options: [
                { label: 'Quando riesce a raccontare la sua prima barzelletta in italiano e tutti ridono di cuore', ok: true, msg: 'Esatto! Far ridere in una seconda lingua è il segnale più bello di piena integrazione!' },
                { label: 'Quando ottiene un voto alto in matematica senza parlare', ok: false, msg: 'Rileggi l\'ultimo paragrafo del racconto!' }
            ]
        },
        {
            prompt: 'Nel testo, che cosa significa il verbo "INFRANGERSI"?',
            emoji: '💥',
            options: [
                { label: 'Rinforzarsi e diventare più duro', ok: false, msg: 'Qui indica la barriera che finalmente cade!' },
                { label: 'Rompersi in mille pezzi aprendo finalmente il passaggio', ok: true, msg: 'Bravissimo! Infrangersi descrive bene il vetro simbolico che sparisce!' }
            ]
        }
    ]);
    registerAntologiaAppend(346, ANT3_ACC, [
        {
            prompt: 'Con quale immagine naturale il protagonista spiega che non deve scegliere tra origini e presente?',
            emoji: '🌳',
            options: [
                { label: 'Un albero che affonda le radici nella memoria e allunga i rami verso il cielo italiano', ok: true, msg: 'Esatto! Radici e rami lavorano insieme per far crescere l\'albero!' },
                { label: 'Una barca che brucia la propria mappa', ok: false, msg: 'Rileggi il secondo paragrafo del brano!' }
            ]
        },
        {
            prompt: 'Perché il protagonista paragona la propria storia a un "ponte solido"?',
            emoji: '🌉',
            options: [
                { label: 'Perché un ponte unisce due sponde diverse permettendo alle persone di incontrarsi in pace', ok: true, msg: 'Perfetto! Conoscere due culture diventa una ricchezza per tutta la società!' },
                { label: 'Perché serve a tenere separate le persone', ok: false, msg: 'Al contrario: un ponte unisce, non separa!' }
            ]
        }
    ]);
    registerAntologiaAppend(348, ANT3_ACC, [
        {
            prompt: 'In quale città e in quale celebre università studiò fisica e chimica Marie Curie?',
            emoji: '🎓',
            options: [
                { label: 'A Parigi, alla Sorbona', ok: true, msg: 'Esatto! Si trasferì dalla Polonia a Parigi affrontando grandi sacrifici!' },
                { label: 'A Roma, in Campidoglio', ok: false, msg: 'Rileggi il secondo paragrafo della biografia!' }
            ]
        },
        {
            prompt: 'Quali due elementi chimici scoprì insieme al marito Pierre, aprendo la strada a cure mediche importanti?',
            emoji: '🔬',
            options: [
                { label: 'L\'oro e l\'argento', ok: false, msg: 'Rileggi l\'ultimo paragrafo: erano due elementi radioattivi!' },
                { label: 'Il polonio e il radio', ok: true, msg: 'Bravissimo! Queste scoperte le valsero ben due Premi Nobel!' }
            ]
        }
    ]);
    registerAntologiaAppend(350, ANT3_ACC, [
        {
            prompt: 'Quali ingiustizie quotidiane subivano le persone nere negli Stati Uniti del Novecento secondo il testo?',
            emoji: '🚫',
            options: [
                { label: 'Non potevano sedersi vicino ai bianchi sugli autobus né bere alle stesse fontanelle', ok: true, msg: 'Esatto! Erano le leggi razziste di segregazione contro cui lottò King!' },
                { label: 'Non potevano ascoltare la musica alla radio', ok: false, msg: 'Rileggi la prima frase della biografia!' }
            ]
        },
        {
            prompt: 'Nel celebre discorso del 1963, su che cosa spera Martin Luther King che vengano giudicati i suoi figli?',
            emoji: '🕊️',
            options: [
                { label: 'Sulla ricchezza della loro famiglia', ok: false, msg: 'Rileggi la citazione "Io ho un sogno" nel terzo paragrafo!' },
                { label: 'Non per il colore della pelle, ma per il loro carattere', ok: true, msg: 'Perfetto! È una delle frasi più potenti della storia dei diritti civili!' }
            ]
        }
    ]);
    registerAntologiaAppend(352, ANT3_ACC, [
        {
            prompt: 'Perché Rita Levi-Montalcini fu costretta a lasciare l\'università e a lavorare in segreto?',
            emoji: '⚖️',
            options: [
                { label: 'A causa delle persecuzioni delle leggi razziali fasciste, perché era ebrea', ok: true, msg: 'Esatto! Nonostante quella legge ingiusta, non smise mai di fare ricerca!' },
                { label: 'Perché preferiva trasferirsi in campagna', ok: false, msg: 'Rileggi la prima frase della biografia!' }
            ]
        },
        {
            prompt: 'Che cos\'è l\'NGF, la scoperta per cui vinse il Premio Nobel per la Medicina?',
            emoji: '🧠',
            options: [
                { label: 'Un nuovo tipo di telescopio spaziale', ok: false, msg: 'Rileggi il terzo paragrafo e il glossario del brano!' },
                { label: 'Il fattore di crescita delle cellule nervose (neuroni)', ok: true, msg: 'Bravissimo! Una scoperta fondamentale per le neuroscienze!' }
            ]
        }
    ]);
    registerAntologiaAppend(354, ANT3_ACC, [
        {
            prompt: 'A quanti anni e in che modo Malala iniziò a difendere pubblicamente il diritto allo studio?',
            emoji: '✍️',
            options: [
                { label: 'A soli undici anni, scrivendo un diario per far sapere al mondo la situazione', ok: true, msg: 'Esatto! La sua penna divenne una voce fortissima per tutte le bambine!' },
                { label: 'A trent\'anni, fondando una casa editrice a Londra', ok: false, msg: 'Rileggi il secondo paragrafo della biografia!' }
            ]
        },
        {
            prompt: 'Quale primato storico ha raggiunto Malala nel 2014?',
            emoji: '🕊️',
            options: [
                { label: 'È diventata la più giovane vincitrice del Premio Nobel per la Pace', ok: true, msg: 'Perfetto! Un riconoscimento mondiale al suo coraggio pacifico!' },
                { label: 'È diventata la prima astronauta del suo Paese', ok: false, msg: 'Rileggi l\'ultimo paragrafo del testo!' }
            ]
        }
    ]);
    registerAntologiaAppend(356, ANT3_ACC, [
        {
            prompt: 'Chi incontra il Piccolo Principe nel deserto, e da dove proviene il bambino biondo?',
            emoji: '🪐',
            options: [
                { label: 'Incontra un aviatore precipitato nel deserto; il Piccolo Principe viene da un piccolo asteroide', ok: true, msg: 'Esatto! È l\'incipit indimenticabile del libro di Saint-Exupéry!' },
                { label: 'Incontra un marinaio su un\'isola del Pacifico', ok: false, msg: 'Rileggi la prima frase del brano!' }
            ]
        },
        {
            prompt: 'Che cosa significa "ADDOMESTICARE" secondo le parole della volpe nel testo?',
            emoji: '🦊',
            options: [
                { label: 'Chiudere un animale dentro una gabbia', ok: false, msg: 'Nel Piccolo Principe "addomesticare" ha un significato profondo e affettuoso!' },
                { label: 'Creare un legame di cura e affetto che rende l\'altro unico al mondo', ok: true, msg: 'Bravissimo! "Noi avremo bisogno l\'uno dell\'altro"!' }
            ]
        }
    ]);
    registerAntologiaAppend(358, ANT3_ACC, [
        {
            prompt: 'Chi è l\'autore italiano della celebre fiaba di Pinocchio e chi scolpisce il burattino?',
            emoji: '🪵',
            options: [
                { label: 'L\'autore è Carlo Collodi e il padre che lo scolpisce è Geppetto', ok: true, msg: 'Esatto! Un grande classico della letteratura italiana conosciuto ovunque!' },
                { label: 'L\'autore è Jules Verne e il falegname è Passepartout', ok: false, msg: 'Rileggi la prima frase del brano!' }
            ]
        },
        {
            prompt: 'Quale lezione scopre Pinocchio dopo aver seguito il Paese dei Balocchi?',
            emoji: '🐋',
            options: [
                { label: 'Che la pigrizia e il rifiuto dello studio trasformano in asini, mentre la cura salva', ok: true, msg: 'Perfetto! Pinocchio cresce proprio quando impara responsabilità e altruismo!' },
                { label: 'Che non studiare mai porta fortuna per tutta la vita', ok: false, msg: 'Rileggi il secondo paragrafo del racconto!' }
            ]
        }
    ]);
    registerAntologiaAppend(360, ANT3_ACC, [
        {
            prompt: 'Chi accompagna il gentiluomo londinese Phileas Fogg nella sua scommessa di 80 giorni?',
            emoji: '🚂',
            options: [
                { label: 'Il suo fedele maggiordomo Passepartout', ok: true, msg: 'Esatto! Fogg e Passepartout affrontano insieme tutto il giro del mondo!' },
                { label: 'Un aviatore del deserto', ok: false, msg: 'Rileggi il secondo paragrafo del brano!' }
            ]
        },
        {
            prompt: 'Quali tappe e mezzi di trasporto spettacolari vengono citati nel racconto del viaggio?',
            emoji: '🐘',
            options: [
                { label: 'Canale di Suez, dorso d\'elefante in India, mari della Cina e treni a vapore in America', ok: true, msg: 'Bravissimo! Un concentrato di avventura ottocentesca!' },
                { label: 'Solo un volo diretto in jet da Londra a Tokyo', ok: false, msg: 'Nell\'Ottocento di Jules Verne si viaggiava su navi, treni a vapore e persino elefanti!' }
            ]
        }
    ]);
    registerAntologiaAppend(362, ANT3_ACC, [
        {
            prompt: 'Chi è l\'autore de "I Promessi Sposi" e in quale regione ed epoca è ambientato il romanzo?',
            emoji: '🏔️',
            options: [
                { label: 'Alessandro Manzoni, nella Lombardia del Seicento', ok: true, msg: 'Esatto! È il romanzo fondativo della lingua italiana moderna!' },
                { label: 'Carlo Collodi, nella Sicilia del Novecento', ok: false, msg: 'Rileggi la prima frase del brano!' }
            ]
        },
        {
            prompt: 'Quali forze aiutano Renzo e Lucia a ritrovarsi nonostante guerre, peste e ingiustizie?',
            emoji: '🕊️',
            options: [
                { label: 'La solidarietà dei giusti e la fede nella Provvidenza', ok: true, msg: 'Perfetto! Il romanzo dimostra che la solidarietà e il bene sono più forti delle prepotenze!' },
                { label: 'La fuga solitaria senza l\'aiuto di nessuno', ok: false, msg: 'Rileggi l\'ultima frase del brano!' }
            ]
        }
    ]);

    // =========================================================================
    // BLOCCO 8 · QUADERNO 3 (B1) — Congiuntivo, Repubblica, Conversazione 3°/4° tipo, Verifica B1
    // 10 nuove schede (ID 1094–1103, +50 quesiti, accento Q3 #6d28d9)
    // =========================================================================

    registerSheet({
        id: 1094,
        unit: 1,
        unitName: 'Lingua dello Studio & Grammatica B1',
        title: 'CONGIUNTIVO PRESENTE BASE: OPINIONI, DUBBI E SPERANZE',
        headerTitle: 'Congiuntivo Presente Base: Opinioni, Dubbi e Speranze',
        label: 'Congiuntivo Presente Base: Opinioni, Dubbi e Speranze',
        accent: '#6d28d9',
        subheadline: 'Nel livello B1 usiamo il congiuntivo presente dopo verbi di opinione, speranza, dubbio o necessità (penso che, spero che, bisogna che):',
        infoBoxes: [
            {
                title: '💜 ESSERE e AVERE al Congiuntivo Presente',
                color: '#6d28d9',
                lines: [
                    { text: 'ESSERE: che io SIA · che tu SIA · che lui/lei SIA · che noi SIAMO · che voi SIATE · che loro SIANO.', speak: 'Che io sia, che tu sia, che lui sia, che noi siamo, che voi siate, che loro siano.' },
                    { text: 'AVERE: che io ABBIA · che tu ABBIA · che lui/lei ABBIA · che noi ABBIAMO · che voi ABBIATE · che loro ABBIANO.', speak: 'Che io abbia, che tu abbia, che lui abbia, che noi abbiamo, che voi abbiate, che loro abbiano.' }
                ]
            },
            {
                title: '📌 Quando si usa? + Verbi Regolari',
                color: '#0284c7',
                lines: [
                    { text: 'Dopo: PENSO CHE · CREDO CHE · SPERO CHE · MI SEMBRA CHE · È IMPORTANTE CHE · BISOGNA CHE.', speak: 'Penso che sia giusto. Spero che tu abbia tempo. È importante che tutti studino.' },
                    { text: 'Regolari al singolare: -ARE → -I (che lui parli) · -ERE / -IRE → -A (che lui scriva, che lei parta).', speak: 'Credo che Marco parli bene italiano. Spero che Chiara parta presto.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Completa con il congiuntivo presente di ESSERE: "Penso che questa idea ___ davvero ottima!"',
                emoji: '💡',
                options: [
                    { label: 'SIA', ok: true, msg: 'Esatto! Dopo "penso che" usiamo il congiuntivo presente: SIA!' },
                    { label: 'SONO', ok: false, msg: 'SONO è indicativo (1ª persona), qui serve il congiuntivo di ESSERE: SIA!' },
                    { label: 'ERA', ok: false, msg: 'ERA è imperfetto indicativo, dopo "penso che" ci vuole il congiuntivo SIA!' }
                ]
            },
            {
                prompt: 'Completa con AVERE al congiuntivo presente: "Spero che tu ___ capito tutta la lezione di storia!"',
                emoji: '📚',
                options: [
                    { label: 'ABBIA', ok: true, msg: 'Bravissimo! Con "spero che tu..." usiamo ABBIA (congiuntivo di AVERE)!' },
                    { label: 'AVRAI', ok: false, msg: 'AVRAI è futuro indicativo, dopo "spero che" usiamo il congiuntivo ABBIA!' }
                ]
            },
            {
                prompt: 'Completa con il congiuntivo di ESSERE al plurale: "È importante che tutti gli studenti ___ puntuali."',
                emoji: '⏰',
                options: [
                    { label: 'SIANO', ok: true, msg: 'Perfetto! "Tutti gli studenti" (loro) → che loro SIANO!' },
                    { label: 'SIAMO', ok: false, msg: 'SIAMO è per "noi"; per "loro" (tutti gli studenti) si usa SIANO!' }
                ]
            },
            {
                prompt: 'Completa con il congiuntivo di PARLARE (-ARE): "Credo che il nuovo compagno ___ già bene l\'italiano."',
                emoji: '🗣️',
                options: [
                    { label: 'PARLI', ok: true, msg: 'Esatto! Al congiuntivo presente i verbi in -ARE prendono la desinenza -I: PARLI!' },
                    { label: 'PARLA', ok: false, msg: 'PARLA è indicativo; al congiuntivo i verbi in -ARE terminano in -I: PARLI!' }
                ]
            },
            {
                prompt: 'Completa con il congiuntivo di SCRIVERE (-ERE): "Il professore vuole che Sara ___ un riassunto chiaro."',
                emoji: '✍️',
                options: [
                    { label: 'SCRIVA', ok: true, msg: 'Ottimo! I verbi in -ERE al congiuntivo presente singolare terminano in -A: SCRIVA!' },
                    { label: 'SCRIVE', ok: false, msg: 'SCRIVE è indicativo; al congiuntivo diventa SCRIVA!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1095,
        unit: 1,
        unitName: 'Lingua dello Studio & Grammatica B1',
        title: 'CONGIUNTIVO IMPERFETTO E IPOTESI ("SE FOSSI...")',
        headerTitle: 'Congiuntivo Imperfetto e Ipotesi ("Se Fossi...")',
        label: 'Congiuntivo Imperfetto e Ipotesi ("Se Fossi...")',
        accent: '#6d28d9',
        subheadline: 'Impara a immaginare ipotesi e desideri con "SE + congiuntivo imperfetto → condizionale":',
        infoBoxes: [
            {
                title: '🌟 Congiuntivo Imperfetto (Desinenza -SS-)',
                color: '#6d28d9',
                lines: [
                    { text: 'ESSERE: se io FOSSI · se tu FOSSI · se lui/lei FOSSE · se noi FOSSIMO · se voi FOSTE · se loro FOSSERO.', speak: 'Se io fossi, se tu fossi, se lui fosse, se noi fossimo, se voi foste, se loro fossero.' },
                    { text: 'AVERE: se io AVESSI · se tu AVESSI · se lui AVESSE · se noi AVESSIMO · se voi AVESTE · se loro AVESSERO.', speak: 'Se io avessi, se tu avessi, se lui avesse, se noi avessimo.' },
                    { text: 'Altri verbi: parlare → parlassi · potere → potessi · fare → facessi · andare → andassi.', speak: 'Se potessi, se facessi, se andassi.' }
                ]
            },
            {
                title: '💭 Formula d\'Oro dell\'Ipotesi',
                color: '#059669',
                lines: [
                    { text: 'SE + Congiuntivo Imperfetto → Condizionale Presente! Es.: "Se AVESSI più tempo, VIAGGEREI in tutta Italia!"', speak: 'Se avessi più tempo, viaggerei in tutta Italia!' },
                    { text: 'Mai usare due condizionali insieme: si dice "Se FOSSI in te, studierei", NON "Se sarei in te"!', speak: 'Se fossi in te, studierei di più!' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Completa correttamente la frase ipotetica: "Se ___ più tempo libero, imparerei a suonare il violino."',
                emoji: '🎻',
                options: [
                    { label: 'AVESSI', ok: true, msg: 'Esatto! Dopo SE nell\'ipotesi si usa sempre il congiuntivo imperfetto: AVESSI!' },
                    { label: 'AVREI', ok: false, msg: 'Attenzione: dopo SE non si mette mai il condizionale ("se avrei"), ma il congiuntivo AVESSI!' }
                ]
            },
            {
                prompt: 'Quale frase usa correttamente la formula del consiglio "al tuo posto"?',
                emoji: '💬',
                options: [
                    { label: 'Se FOSSI in te, chiederei aiuto al professore.', ok: true, msg: 'Bravissimo! "Se fossi in te, + condizionale" è un\'espressione B1 impeccabile!' },
                    { label: 'Se SAREI in te, chiederei aiuto al professore.', ok: false, msg: 'Ricorda la regola d\'oro: dopo SE ci vuole FOSSI (congiuntivo), mai SAREI!' }
                ]
            },
            {
                prompt: 'Completa con POTERE al congiuntivo imperfetto: "Se noi ___ scegliere la meta della gita, andremmo a Venezia!"',
                emoji: '🚤',
                options: [
                    { label: 'POTESSIMO', ok: true, msg: 'Perfetto! "Se noi POTESSIMO... andremmo": accordo perfetto alla 1ª persona plurale!' },
                    { label: 'POTREMMO', ok: false, msg: 'Dopo SE usiamo il congiuntivo imperfetto POTESSIMO, non il condizionale!' }
                ]
            },
            {
                prompt: 'Completa il desiderio: "Magari domani ___ una bella giornata di sole!" (essere)',
                emoji: '☀️',
                options: [
                    { label: 'FOSSE', ok: true, msg: 'Esatto! Dopo "magari" (desiderio) si usa il congiuntivo imperfetto: FOSSE!' },
                    { label: 'SIA', ok: false, msg: 'Con "magari" per esprimere un desiderio usiamo il congiuntivo imperfetto: FOSSE!' }
                ]
            },
            {
                prompt: 'Quale di queste coppie completa la frase: "Se tu ___ attentamente, ___ subito la risposta!"?',
                emoji: '🧠',
                options: [
                    { label: 'LEGGESSI · TROVERESTI', ok: true, msg: 'Ottimo! SE + congiuntivo imperfetto (leggessi) → condizionale presente (troveresti)!' },
                    { label: 'LEGGERESTI · TROVASSI', ok: false, msg: 'L\'ordine è invertito: il congiuntivo va subito dopo SE, il condizionale nella frase principale!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1096,
        unit: 13,
        unitName: 'Cittadinanza & Costituzione',
        title: 'L\'ORDINAMENTO DELLA REPUBBLICA ITALIANA',
        headerTitle: 'L\'Ordinamento della Repubblica Italiana',
        label: 'L\'Ordinamento della Repubblica Italiana',
        accent: '#6d28d9',
        subheadline: 'Scopri come è organizzato lo Stato italiano secondo la Costituzione e la separazione dei tre poteri:',
        infoBoxes: [
            {
                title: '🏛️ I Tre Poteri dello Stato Democratico',
                color: '#6d28d9',
                lines: [
                    { text: 'POTERE LEGISLATIVO (fa le leggi) → IL PARLAMENTO, diviso in due Camere elette dai cittadini: Camera dei Deputati e Senato della Repubblica.', speak: 'Il Parlamento ha il potere legislativo e si divide in Camera dei Deputati e Senato della Repubblica.' },
                    { text: 'POTERE ESECUTIVO (applica le leggi e governa) → IL GOVERNO, guidato dal Presidente del Consiglio e dai Ministri.', speak: 'Il Governo ha il potere esecutivo ed è formato dal Presidente del Consiglio e dai Ministri.' },
                    { text: 'POTERE GIUDIZIARIO (fa rispettare le leggi e giudica) → LA MAGISTRATURA, autonoma e indipendente.', speak: 'La Magistratura esercita il potere giudiziario in modo indipendente.' }
                ]
            },
            {
                title: '🇮🇹 I Garanti della Costituzione',
                color: '#059669',
                lines: [
                    { text: 'IL PRESIDENTE DELLA REPUBBLICA: è il Capo dello Stato, rappresenta l\'unità nazionale, vive al Quirinale e resta in carica 7 anni.', speak: 'Il Presidente della Repubblica è il Capo dello Stato e rappresenta l\'unità nazionale.' },
                    { text: 'LA CORTE COSTITUZIONALE: controlla che tutte le leggi rispettino sempre la Costituzione italiana!', speak: 'La Corte Costituzionale vigila sul rispetto della Costituzione.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Quale organo della Repubblica Italiana ha il compito di discutere e approvare le LEGGI (potere legislativo)?',
                emoji: '📜',
                options: [
                    { label: 'IL PARLAMENTO (Camera dei Deputati e Senato)', ok: true, msg: 'Esatto! Il Parlamento eletto dai cittadini esercita il potere legislativo!' },
                    { label: 'LA MAGISTRATURA', ok: false, msg: 'La Magistratura applica la giustizia nei tribunali (potere giudiziario)!' }
                ]
            },
            {
                prompt: 'Chi guida il GOVERNO italiano (potere esecutivo) insieme ai Ministri?',
                emoji: '🏛️',
                options: [
                    { label: 'IL PRESIDENTE DEL CONSIGLIO DEI MINISTRI', ok: true, msg: 'Bravissimo! Il Presidente del Consiglio e i Ministri formano il Governo!' },
                    { label: 'Il sindaco di una singola città', ok: false, msg: 'Il sindaco governa il singolo Comune; lo Stato è governato dal Presidente del Consiglio e dai Ministri!' }
                ]
            },
            {
                prompt: 'Qual è il ruolo del PRESIDENTE DELLA REPUBBLICA secondo la Costituzione?',
                emoji: '🇮🇹',
                options: [
                    { label: 'È il Capo dello Stato, garante della Costituzione e simbolo dell\'unità nazionale (in carica 7 anni)', ok: true, msg: 'Perfetto! Il Presidente della Repubblica è eletto dal Parlamento in seduta comune!' },
                    { label: 'Scrive da solo tutte le leggi senza votazioni', ok: false, msg: 'In una democrazia le leggi sono votate dal Parlamento eletto dal popolo!' }
                ]
            },
            {
                prompt: 'Perché la MAGISTRATURA deve essere autonoma e indipendente dagli altri poteri?',
                emoji: '⚖️',
                options: [
                    { label: 'Perché i giudici devono applicare la legge in modo imparziale e uguale per tutti', ok: true, msg: 'Esatto! L\'indipendenza dei giudici tutela i diritti di ogni cittadino!' },
                    { label: 'Perché deve organizzare le elezioni sportive', ok: false, msg: 'La Magistratura amministra la giustizia in nome del popolo!' }
                ]
            },
            {
                prompt: 'Quale organo speciale controlla che una nuova legge non violi i principi della Costituzione?',
                emoji: '🛡️',
                options: [
                    { label: 'LA CORTE COSTITUZIONALE', ok: true, msg: 'Ottimo! La Corte Costituzionale è la custode della nostra Costituzione!' },
                    { label: 'La Questura', ok: false, msg: 'La Questura si occupa di pubblica sicurezza e documenti, non della costituzionalità delle leggi!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1097,
        unit: 13,
        unitName: 'Cittadinanza & Costituzione',
        title: 'LE FESTE CIVILI E LA MEMORIA DELLA REPUBBLICA',
        headerTitle: 'Le Feste Civili e la Memoria della Repubblica',
        label: 'Le Feste Civili e la Memoria della Repubblica',
        accent: '#6d28d9',
        subheadline: 'Conosci le date civili più importanti del calendario italiano che ricordano libertà, lavoro e democrazia:',
        infoBoxes: [
            {
                title: '📅 Le Date Fondamentali della Repubblica Italiana',
                color: '#6d28d9',
                lines: [
                    { text: '🕯️ 27 GENNAIO — Giorno della Memoria: si ricordano le vittime della Shoah e delle persecuzioni per difendere i diritti umani.', speak: 'Ventisette gennaio: Giorno della Memoria.' },
                    { text: '🕊️ 25 APRILE — Festa della Liberazione: celebra la fine della dittatura e della guerra nel 1945 e il ritorno alla libertà.', speak: 'Venticinque aprile: Festa della Liberazione.' },
                    { text: '🛠️ 1° MAGGIO — Festa dei Lavoratori: dedicata ai diritti, alla dignità e alla sicurezza di chi lavora.', speak: 'Primo maggio: Festa dei Lavoratori.' },
                    { text: '🇮🇹 2 GIUGNO — Festa della Repubblica: ricorda il referendum del 2 giugno 1946 in cui gli italiani (per la prima volta anche le donne!) scelsero la Repubblica.', speak: 'Due giugno: Festa della Repubblica.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Che cosa si celebra in Italia il 2 GIUGNO di ogni anno?',
                emoji: '🇮🇹',
                options: [
                    { label: 'LA FESTA DELLA REPUBBLICA (referendum del 1946)', ok: true, msg: 'Esatto! Il 2 giugno 1946 nacque la Repubblica Italiana con il voto di uomini e donne!' },
                    { label: 'La festa dell\'inizio dell\'autunno', ok: false, msg: 'Il 2 giugno è la Festa Nazionale della Repubblica Italiana!' }
                ]
            },
            {
                prompt: 'Quale grande novità storica avvenne nelle votazioni del 2 giugno 1946 in Italia?',
                emoji: '🗳️',
                options: [
                    { label: 'Per la prima volta nella storia nazionale votarono anche tutte le DONNE (suffragio universale)', ok: true, msg: 'Bravissimo! Fu una conquista storica fondamentale per l\'uguaglianza e la democrazia!' },
                    { label: 'Votarono solo i cittadini con più di 60 anni', ok: false, msg: 'Nel 1946 si votò finalmente a suffragio universale, includendo tutte le donne!' }
                ]
            },
            {
                prompt: 'Quale ricorrenza si celebra il 25 APRILE in tutta Italia?',
                emoji: '🕊️',
                options: [
                    { label: 'LA FESTA DELLA LIBERAZIONE (1945)', ok: true, msg: 'Perfetto! Il 25 aprile celebra la liberazione dalla dittatura e il ritorno della libertà!' },
                    { label: 'La Festa dei Lavoratori', ok: false, msg: 'La Festa dei Lavoratori si celebra il 1° maggio!' }
                ]
            },
            {
                prompt: 'A che cosa è dedicato il 1° MAGGIO in Italia e in molti Paesi del mondo?',
                emoji: '🛠️',
                options: [
                    { label: 'Ai diritti, alla dignità e alla sicurezza delle lavoratrici e dei lavoratori', ok: true, msg: 'Esatto! Anche l\'articolo 1 della Costituzione dice: "L\'Italia è una Repubblica democratica, fondata sul lavoro"!' },
                    { label: 'All\'apertura delle spiagge estive', ok: false, msg: 'Il 1° maggio è la Festa Internazionale dei Lavoratori!' }
                ]
            },
            {
                prompt: 'Perché il 27 GENNAIO si celebra il Giorno della Memoria nelle scuole e nelle piazze?',
                emoji: '🕯️',
                options: [
                    { label: 'Per ricordare le vittime della Shoah e difendere ogni giorno il rispetto e i diritti umani', ok: true, msg: 'Ottimo! Ricordare la storia aiuta a costruire un presente di pace e rispetto!' },
                    { label: 'Per festeggiare la fine dell\'inverno', ok: false, msg: 'Il 27 gennaio è dedicato alla memoria storica della Shoah e contro ogni discriminazione!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1098,
        unit: 15,
        unitName: 'Esposizione Orale & Conversazione B1',
        title: 'CONVERSAZIONE 3° TIPO: COSTRUIRE DOMANDE CON LO SLASH (/)',
        headerTitle: 'Conversazione 3° Tipo: Costruire Domande con lo Slash (/)',
        label: 'Conversazione 3° Tipo: Costruire Domande con lo Slash (/)',
        accent: '#6d28d9',
        subheadline: 'Allenati con il metodo del 3° tipo: trasforma le parole separate da "/" in domande italiane naturali e con la giusta intonazione!',
        infoBoxes: [
            {
                title: '❓ Come Trasformare una Traccia "/" in una Domanda Perfetta',
                color: '#6d28d9',
                lines: [
                    { text: '1. Coniuga il verbo alla persona e al tempo giusti ("tu / andare / scuola" → "Vai a scuola?").', speak: 'Vai a scuola?' },
                    { text: '2. Aggiungi preposizioni e articoli mancanti ("quando / partire / treno / Roma" → "Quando parte il treno per Roma?").', speak: 'Quando parte il treno per Roma?' },
                    { text: '3. Usa l\'intonazione crescente alla fine della domanda: in italiano basta il tono della voce per fare una domanda!', speak: 'Hai già preparato il discorso per domani?' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Trasforma in domanda corretta (tu, presente): "tu / abitare / vicino / stazione"',
                emoji: '🚉',
                options: [
                    { label: 'Abiti vicino alla stazione?', ok: true, msg: 'Esatto! Hai coniugato "abitare" (abiti) e aggiunto la preposizione articolata "alla"!' },
                    { label: 'Tu abitare vicino stazione?', ok: false, msg: 'Bisogna coniugare il verbo (abiti) e inserire la preposizione articolata (alla)!' }
                ]
            },
            {
                prompt: 'Trasforma in domanda corretta (passato prossimo): "voi / visitare / già / museo / storia"',
                emoji: '🏛️',
                options: [
                    { label: 'Avete già visitato il museo di storia?', ok: true, msg: 'Bravissimo! Tempo passato prossimo corretto, avverbio "già" al posto giusto e preposizione "di"!' },
                    { label: 'Siete visitare museo storia?', ok: false, msg: 'VISITARE usa AVERE (avete visitato) e servono articolo e preposizione!' }
                ]
            },
            {
                prompt: 'Trasforma in domanda formale (Lei, condizionale di cortesia): "Lei / potere / ripetere / domanda / per favore"',
                emoji: '🗣️',
                options: [
                    { label: 'Potrebbe ripetere la domanda, per favore?', ok: true, msg: 'Perfetto! Registro formale impeccabile per una lezione o un ufficio!' },
                    { label: 'Puoi ripetere domanda?', ok: false, msg: 'Con "Lei" e cortesia usiamo POTREBBE + articolo LA!' }
                ]
            },
            {
                prompt: 'Trasforma in domanda al futuro: "a che ora / cominciare / domani / lezione / geografia"',
                emoji: '🌍',
                options: [
                    { label: 'A che ora comincerà domani la lezione di geografia?', ok: true, msg: 'Esatto! Futuro semplice (comincerà) + articolo LA + preposizione DI!' },
                    { label: 'A che ora cominciavo la lezione?', ok: false, msg: 'Con "domani" serve il futuro (comincerà), non il passato!' }
                ]
            },
            {
                prompt: 'Trasforma in domanda corretta: "quanto tempo / studiare / tu / italiano"',
                emoji: '⏳',
                options: [
                    { label: 'Da quanto tempo studi italiano?', ok: true, msg: 'Ottimo! Per chiedere una durata ancora in corso in italiano si inizia con "DA quanto tempo...?"!' },
                    { label: 'Con quanto tempo studiare italiano?', ok: false, msg: 'La formula corretta per la durata è "DA quanto tempo studi...?"!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1099,
        unit: 15,
        unitName: 'Esposizione Orale & Conversazione B1',
        title: 'ASCOLTO, APPUNTO E AZIONE: RICHIESTE CORTESI E RISPOSTE',
        headerTitle: 'Ascolto, Appunto e Azione: Richieste Cortesi e Risposte',
        label: 'Ascolto, Appunto e Azione: Richieste Cortesi e Risposte',
        accent: '#6d28d9',
        subheadline: 'Ascolta le richieste e i comandi cortesi in classe e scegli la risposta o l\'azione più appropriata:',
        infoBoxes: [
            {
                title: '🎧 Laboratorio: Ascolta, Prendi Appunti e Metti in Pratica',
                color: '#6d28d9',
                lines: [
                    { text: 'Richieste gentili di informazioni: "Posso sapere come ti chiami?" · "Posso sapere quando sei nato?" · "Posso sapere se fai sport?"', speak: 'Posso sapere come ti chiami? Posso sapere quando sei nato? Posso sapere se fai sport?' },
                    { text: 'Richieste di azioni in classe: "Puoi aprire la finestra, per favore?" · "Puoi spegnere la luce?" · "Puoi spostarti un attimo?"', speak: 'Puoi aprire la finestra, per favore? Puoi spegnere la luce? Puoi spostarti un attimo?' },
                    { text: 'Risposte naturali: "Sì, certo, lo faccio subito!" · "Volentieri!" · "Mi dispiace, adesso non posso perché..."', speak: 'Sì, certo, lo faccio subito! Mi dispiace, adesso non posso.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'L\'insegnante ti chiede in classe: "Puoi aprire un po\' la finestra, per favore?". Come rispondi e agisci?',
                emoji: '🪟',
                options: [
                    { label: 'Rispondi "Sì, certo, la apro subito!" e ti alzi ad aprire la finestra', ok: true, msg: 'Esatto! Hai capito la richiesta, usato il pronome diretto LA e svolto l\'azione!' },
                    { label: 'Rispondi "No, ho dieci anni" e chiudi il quaderno', ok: false, msg: 'Ascolta bene la domanda: riguarda aprire la finestra!' }
                ]
            },
            {
                prompt: 'Un nuovo compagno ti domanda: "Posso sapere se fai qualche sport nel tempo libero?". Qual è la risposta coerente?',
                emoji: '⚽',
                options: [
                    { label: 'Sì, gioco a pallavolo due volte a settimana (oppure: No, ma mi piace nuotare).', ok: true, msg: 'Bravissimo! Risposta completa, chiara e coerente con la domanda!' },
                    { label: 'Abito al secondo piano con ascensore.', ok: false, msg: 'La domanda chiedeva informazioni sullo sport, non sull\'indirizzo!' }
                ]
            },
            {
                prompt: 'Durante una proiezione alla LIM, il professore chiede: "Puoi spegnere la luce, per favore?". Quale risposta usa il pronome corretto?',
                emoji: '💡',
                options: [
                    { label: 'Sì, prof, LA spengo subito!', ok: true, msg: 'Perfetto! "La luce" (femminile singolare) → pronome diretto LA!' },
                    { label: 'Sì, prof, LO spengo subito!', ok: false, msg: '"Luce" è femminile (la luce), quindi il pronome è LA, non LO!' }
                ]
            },
            {
                prompt: 'In mensa o a scuola ti manca un foglio per prendere appunti. Qual è la richiesta più educata?',
                emoji: '📄',
                options: [
                    { label: 'Professore, posso avere un foglio, per favore?', ok: true, msg: 'Esatto! "Posso avere..., per favore?" è la formula cortese perfetta!' },
                    { label: 'Dammi un foglio adesso!', ok: false, msg: 'Con un insegnante o un compagno usiamo sempre "Posso avere..., per favore?"!' }
                ]
            },
            {
                prompt: 'Qualcuno ti chiede "Torni presto stasera o torni tardi?". Come rispondi in modo completo?',
                emoji: '🕗',
                options: [
                    { label: 'Stasera torno presto, prima delle otto per cena!', ok: true, msg: 'Ottimo! Riprendere il verbo della domanda ("torno") rende la risposta sicura e naturale!' },
                    { label: 'Sì, ieri ho mangiato la pasta.', ok: false, msg: 'Rileggi la domanda: chiede a che ora rientri stasera!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1100,
        unit: 15,
        unitName: 'Esposizione Orale & Conversazione B1',
        title: 'RIFORMULAZIONE E CONNETTIVI PER ESPORRE UN DISCORSO',
        headerTitle: 'Riformulazione e Connettivi per Esporre un Discorso',
        label: 'Riformulazione e Connettivi per Esporre un Discorso',
        accent: '#6d28d9',
        subheadline: 'Per parlare e scrivere bene al livello B1 impara a collegare le idee con i connettivi giusti e a riformulare con parole tue:',
        infoBoxes: [
            {
                title: '🔗 I Connettivi Logici del Livello B1',
                color: '#6d28d9',
                lines: [
                    { text: 'AGGIUNGERE: INOLTRE · ANCHE ("Studio storia; inoltre preparo una mappa concettuale.")', speak: 'Studio storia; inoltre preparo una mappa concettuale.' },
                    { text: 'CAUSA & CONSEGUENZA: PERCHÉ · POICHÉ · QUINDI · PERCIÒ ("Pioveva forte, quindi siamo rimasti a casa.")', speak: 'Pioveva forte, quindi siamo rimasti a casa.' },
                    { text: 'CONTRASTO: MA · PERÒ · TUTTAVIA · INVECE ("Il testo era lungo, tuttavia l\'ho capito benissimo!")', speak: 'Il testo era lungo, tuttavia l\'ho capito benissimo!' },
                    { text: 'SPIEGAZIONE: INFATTI · CIOÈ ("Il lavoro di gruppo aiuta; infatti impariamo l\'uno dall\'altro.")', speak: 'Il lavoro di gruppo aiuta; infatti impariamo l\'uno dall\'altro.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Scegli il connettivo di CONSEGUENZA giusto: "Ho studiato con costanza tutta la settimana, ___ ho preso un ottimo voto!"',
                emoji: '🎯',
                options: [
                    { label: 'QUINDI (o PERCIÒ)', ok: true, msg: 'Esatto! QUINDI introduce la conseguenza logica di ciò che hai fatto!' },
                    { label: 'TUTTAVIA', ok: false, msg: 'TUTTAVIA indica un contrasto, qui invece c\'è una conseguenza positiva!' }
                ]
            },
            {
                prompt: 'Scegli il connettivo di CONTRASTO: "All\'inizio la geografia mi sembrava difficile, ___ ora è la mia materia preferita!"',
                emoji: '🔄',
                options: [
                    { label: 'INVECE (o TUTTAVIA)', ok: true, msg: 'Bravissimo! INVECE e TUTTAVIA collegano due idee in contrasto!' },
                    { label: 'INFATTI', ok: false, msg: 'INFATTI conferma o spiega, non crea contrasto!' }
                ]
            },
            {
                prompt: 'Quale frase RIFORMULA correttamente "La biblioteca chiude alle 18:00" mantenendo lo stesso significato?',
                emoji: '📚',
                options: [
                    { label: 'È possibile restare in biblioteca fino alle sei del pomeriggio.', ok: true, msg: 'Perfetto! Riformulare significa dire lo stesso concetto con parole e struttura diverse!' },
                    { label: 'La biblioteca apre alle sei di mattina.', ok: false, msg: 'Qui hai cambiato completamente il significato originale!' }
                ]
            },
            {
                prompt: 'Quale connettivo introduce una SPIEGAZIONE o conferma: "L\'acqua è preziosa: ___ senza acqua non esiste vita sulla Terra"?',
                emoji: '💧',
                options: [
                    { label: 'INFATTI', ok: true, msg: 'Esatto! INFATTI spiega e conferma l\'affermazione precedente!' },
                    { label: 'OPPURE', ok: false, msg: 'OPPURE presenta un\'alternativa, non una spiegazione!' }
                ]
            },
            {
                prompt: 'Quale connettivo usi per AGGIUNGERE un secondo argomento durante la tua esposizione orale?',
                emoji: '➕',
                options: [
                    { label: 'INOLTRE ("In primo luogo..., inoltre...")', ok: true, msg: 'Ottimo! "In primo luogo... inoltre... infine..." rende ogni discorso ordinato e chiaro!' },
                    { label: 'ALTRIMENTI', ok: false, msg: 'ALTRIMENTI significa "in caso contrario", non serve per aggiungere un punto!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1101,
        unit: 15,
        unitName: 'Esposizione Orale & Conversazione B1',
        title: 'CONFRONTO INTERCULTURALE E RIELABORAZIONE',
        headerTitle: 'Confronto Interculturale e Rielaborazione',
        label: 'Confronto Interculturale e Rielaborazione',
        accent: '#6d28d9',
        subheadline: 'Spiega "come funziona nel mio Paese" confrontando scuola, gesti, saluti e tradizioni in modo aperto e rispettoso:',
        infoBoxes: [
            {
                title: '🌍 Espressioni Utili per Confrontare Due Culture',
                color: '#6d28d9',
                lines: [
                    { text: 'Confrontare: "In Italia si usa..., MENTRE nel mio Paese d\'origine..." · "Anche da noi..., proprio come qui!"', speak: 'In Italia si usa così, mentre nel mio Paese d\'origine si fa in un altro modo.' },
                    { text: 'Tradurre e spiegare: "Nella mia lingua \'Vorrei un caffè\' si dice..." · "La nostra festa più importante si chiama..."', speak: 'Nella mia lingua si dice così. La nostra festa più importante è molto allegra.' },
                    { text: 'Comunicazione non verbale: anche i gesti, il tono di voce e la distanza tra chi parla (prossemica) cambiano tra culture diverse!', speak: 'Anche i gesti e il tono di voce cambiano tra culture diverse: conoscerli aiuta a capirsi meglio.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Vuoi spiegare una differenza tra la scuola italiana e la scuola del tuo Paese d\'origine. Quale frase è più chiara?',
                emoji: '🏫',
                options: [
                    { label: 'In Italia si va a scuola anche di sabato in alcuni istituti, mentre nel mio Paese si va dal lunedì al venerdì.', ok: true, msg: 'Esatto! Usare "mentre" rende il confronto chiaro, preciso e rispettoso!' },
                    { label: 'La scuola è solo uguale ovunque e non si può parlare di differenze.', ok: false, msg: 'Confrontare le differenze culturali arricchisce tutta la classe!' }
                ]
            },
            {
                prompt: 'In Italia parlare con un tono di voce vivace e usare molti gesti con le mani di solito significa:',
                emoji: '👐',
                options: [
                    { label: 'Partecipazione, calore ed espressività culturale (non necessariamente rabbia!)', ok: true, msg: 'Bravissimo! Conoscere i gesti e il tono tipici italiani evita molti malintesi!' },
                    { label: 'Che tutti stanno sempre litigando', ok: false, msg: 'La gestualità italiana è parte naturale dell\'espressività quotidiana!' }
                ]
            },
            {
                prompt: 'Che cosa significa avere uno sguardo di "rispetto interculturale" in classe?',
                emoji: '🤝',
                options: [
                    { label: 'Capire che culture diverse hanno abitudini diverse, tutte degne di ascolto e curiosità', ok: true, msg: 'Perfetto! Il confronto aperto trasforma le differenze in un ponte di amicizia!' },
                    { label: 'Pensare che esista un solo modo giusto di fare colazione o salutarsi', ok: false, msg: 'Ogni cultura ha tradizioni preziose da conoscere e condividere!' }
                ]
            },
            {
                prompt: 'Quale formula usi per segnalare una SOMIGLIANZA tra una tradizione italiana e quella della tua famiglia?',
                emoji: '✨',
                options: [
                    { label: 'Anche nella mia cultura si festeggia stando insieme a tavola, proprio come in Italia!', ok: true, msg: 'Esatto! "Anche..., proprio come..." esprime perfettamente una somiglianza!' },
                    { label: 'Nessuno ha mai festeggiato niente.', ok: false, msg: 'Usare "Anche... proprio come..." valorizza ciò che ci unisce!' }
                ]
            },
            {
                prompt: 'Un compagno ti chiede: "Come si dice \'Grazie mille\' nella tua lingua?". Qual è il valore di questo scambio?',
                emoji: '💬',
                options: [
                    { label: 'Valorizza il plurilinguismo e rafforza l\'amicizia e la curiosità reciproca in classe', ok: true, msg: 'Ottimo! Conoscere più lingue è una vera super-risorsa per il futuro!' },
                    { label: 'Fa dimenticare l\'italiano', ok: false, msg: 'Al contrario: confrontare le lingue aiuta a imparare ancora meglio l\'italiano!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1102,
        unit: 16,
        unitName: 'Verifica Finale B1',
        title: 'VERIFICA FINALE B1 · PARTE 1 (GRAMMATICA & DISCORSO)',
        headerTitle: 'Verifica Finale B1 · Parte 1 (Grammatica & Discorso)',
        label: 'Verifica Finale B1 · Parte 1 (Grammatica & Discorso)',
        accent: '#6d28d9',
        subheadline: 'Prima parte della verifica finale del Quaderno 3: dimostra la tua padronanza della grammatica e del discorso B1!',
        infoBoxes: [
            {
                title: '📝 Verifica Finale Livello B1 · Parte 1',
                color: '#6d28d9',
                lines: [
                    { text: '5 quesiti trasversali su: congiuntivo presente, congiuntivo imperfetto/ipotesi, connettivi logici, domande 3° tipo e riformulazione.', speak: 'Prima parte della verifica finale B1: grammatica, congiuntivo e organizzazione del discorso.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Congiuntivo presente: "Penso che conoscere due lingue ___ una grande ricchezza e spero che tutti ___ curiosità."',
                emoji: '💜',
                options: [
                    { label: 'SIA · ABBIANO', ok: true, msg: 'Esatto! ESSERE (3ª sing.) → SIA; AVERE (3ª plur.) → ABBIANO!' },
                    { label: 'È · HANNO', ok: false, msg: 'Dopo "penso che" e "spero che" al livello B1 usiamo il congiuntivo: SIA / ABBIANO!' }
                ]
            },
            {
                prompt: 'Periodo ipotetico: "Se io ___ il sindaco della città, ___ tante piste ciclabili e parchi verdi!"',
                emoji: '🌳',
                options: [
                    { label: 'FOSSI · CREEREI', ok: true, msg: 'Bravissimo! SE + congiuntivo imperfetto (fossi) → condizionale presente (creerei)!' },
                    { label: 'SAREI · CREASSI', ok: false, msg: 'Dopo SE non si mette mai il condizionale: ci vuole FOSSI → CREEREI!' }
                ]
            },
            {
                prompt: 'Connettivi logici: "La ricerca di storia era impegnativa; ___, lavorando insieme siamo riusciti a finirla benissimo!"',
                emoji: '🔗',
                options: [
                    { label: 'TUTTAVIA', ok: true, msg: 'Perfetto! TUTTAVIA esprime il contrasto tra la difficoltà iniziale e il successo finale!' },
                    { label: 'PERCHÉ', ok: false, msg: 'Qui c\'è un contrasto, non una causa: ci vuole TUTTAVIA!' }
                ]
            },
            {
                prompt: 'Costruzione domanda (3° tipo): Trasforma "Lei / sapere / dove / trovare / biblioteca / comunale":',
                emoji: '❓',
                options: [
                    { label: 'Sa dirmi dove si trova la biblioteca comunale?', ok: true, msg: 'Esatto! Domanda formale naturale, chiara e grammaticalmente perfetta!' },
                    { label: 'Lei sapere dove trovare biblioteca?', ok: false, msg: 'Bisogna coniugare i verbi e inserire l\'articolo!' }
                ]
            },
            {
                prompt: 'Metodo di studio: Quale strumento grafico collega i concetti chiave con frecce e parole-legame?',
                emoji: '🗺️',
                options: [
                    { label: 'LA MAPPA CONCETTUALE', ok: true, msg: 'Ottimo! La mappa concettuale aiuta a studiare, ricordare ed esporre qualsiasi materia!' },
                    { label: 'Lo scontrino fiscale', ok: false, msg: 'Lo strumento di studio con nodi e frecce è la mappa concettuale!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1103,
        unit: 16,
        unitName: 'Verifica Finale B1',
        title: 'VERIFICA FINALE B1 · PARTE 2 (CITTADINANZA, STORIA & INTERCULTURA)',
        headerTitle: 'Verifica Finale B1 · Parte 2 (Cittadinanza, Storia & Intercultura)',
        label: 'Verifica Finale B1 · Parte 2 (Cittadinanza, Storia & Intercultura)',
        accent: '#6d28d9',
        subheadline: 'Seconda e ultima parte della verifica B1: unisci conoscenze di cittadinanza, storia, geografia e dialogo tra culture!',
        infoBoxes: [
            {
                title: '🏆 Verifica Finale Livello B1 · Parte 2',
                color: '#059669',
                lines: [
                    { text: '5 sfide conclusive su: ordinamento della Repubblica, feste civili, fonti storiche, geografia e cittadinanza attiva!', speak: 'Seconda parte della verifica finale B1: cittadinanza, storia, geografia e dialogo interculturale.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Separazione dei poteri: Quale abbinamento dell\'ordinamento della Repubblica Italiana è ESATTO?',
                emoji: '🏛️',
                options: [
                    { label: 'Parlamento = leggi · Governo = esecutivo · Magistratura = giustizia', ok: true, msg: 'Esatto! Hai chiari tutti e tre i pilastri dello Stato democratico!' },
                    { label: 'Parlamento = sport · Governo = solo scuole · Magistratura = trasporti', ok: false, msg: 'Rivedi i tre poteri: legislativo (Parlamento), esecutivo (Governo), giudiziario (Magistratura)!' }
                ]
            },
            {
                prompt: 'Feste civili: Quale coppia data–significato è corretta nella storia italiana?',
                emoji: '🇮🇹',
                options: [
                    { label: '25 aprile = Liberazione · 1° maggio = Lavoratori · 2 giugno = Repubblica', ok: true, msg: 'Bravissimo! Tre date pilastro della storia democratica italiana!' },
                    { label: '25 aprile = Capodanno · 1° maggio = Ferragosto · 2 giugno = Natale', ok: false, msg: 'Ricorda: 25 aprile Liberazione, 1° maggio Lavoratori, 2 giugno Repubblica!' }
                ]
            },
            {
                prompt: 'Storia: Quali sono le 4 grandi categorie di fonti storiche usate dallo storico per ricostruire il passato?',
                emoji: '🏺',
                options: [
                    { label: 'Fonti materiali, scritte, visive (iconografiche) e orali', ok: true, msg: 'Perfetto! Tutte e quattro le fonti insieme ricostruiscono la memoria storica!' },
                    { label: 'Solo i romanzi di fantascienza', ok: false, msg: 'Gli storici incrociano fonti materiali, scritte, visive e orali!' }
                ]
            },
            {
                prompt: 'Cittadinanza attiva: Che cosa significa essere un cittadino digitale e civile responsabile?',
                emoji: '🤝',
                options: [
                    { label: 'Rispettare le leggi e gli altri online e offline, verificare le notizie e partecipare al bene comune', ok: true, msg: 'Esatto! Diritti e doveri camminano sempre insieme nella vita reale e digitale!' },
                    { label: 'Diffondere notizie false e ignorare le regole', ok: false, msg: 'Un cittadino responsabile verifica le fonti e rispetta la dignità di tutti!' }
                ]
            },
            {
                prompt: 'Dialogo interculturale: Qual è il valore più grande di una classe in cui convivono lingue e culture diverse?',
                emoji: '🌈',
                options: [
                    { label: 'Ogni persona porta un ponte di conoscenze, storie ed esperienze che arricchisce tutti', ok: true, msg: 'COMPLIMENTI! Hai superato con successo la Verifica Finale B1 di tutto il percorso Parla con me!' },
                    { label: 'Nessuno può imparare nulla dagli altri', ok: false, msg: 'Il dialogo tra culture rende la classe più ricca, curiosa e solidale!' }
                ]
            }
        ]
    });

    // =========================================================================
    // BLOCCO 9 · INNESTI CHIRURGICI ORIGINALI (ID 1104–1107)
    // 10 Parole-Consegna (Q1), Suoni Trappola (Q1 & Q2), Le Parole dello Studio (Q3)
    // =========================================================================

    registerSheet({
        id: 1104,
        unit: 1,
        unitName: 'Accoglienza e Alfabeto',
        title: 'LE 10 PAROLE-CONSEGNA DELLA SCUOLA',
        headerTitle: 'Le 10 Parole-Consegna della Scuola',
        label: 'Le 10 Parole-Consegna della Scuola',
        accent: '#0369a1',
        subheadline: 'Tocca ogni icona per ascoltare i 10 verbi che trovi sempre negli esercizi e nelle verifiche di classe:',
        audioChips: [
            { label: 'OSSERVA', sub: 'Guarda con attenzione', icon: '👀', speak: 'Osserva: guarda bene la figura o il testo' },
            { label: 'ASCOLTA', sub: 'Senti la voce o l\'audio', icon: '🎧', speak: 'Ascolta con attenzione' },
            { label: 'LEGGI', sub: 'Scorri le parole del testo', icon: '📖', speak: 'Leggi il testo ad alta voce o in silenzio' },
            { label: 'RIPETI', sub: 'Di\' di nuovo la parola', icon: '🗣️', speak: 'Ripeti la parola dopo il docente' },
            { label: 'COMPLETA', sub: 'Riempi lo spazio vuoto', icon: '🧩', speak: 'Completa la frase con la parola mancante' },
            { label: 'COLLEGA', sub: 'Unisci due elementi', icon: '🔗', speak: 'Collega ogni parola alla sua immagine' },
            { label: 'SOTTOLINEA', sub: 'Traccia una riga sotto', icon: '🖍️', speak: 'Sottolinea le parole importanti nel testo' },
            { label: 'METTI UNA X', sub: 'Segna la casella giusta', icon: '❎', speak: 'Metti una croce sulla risposta corretta' },
            { label: 'SCRIVI', sub: 'Usa penna o tastiera', icon: '✍️', speak: 'Scrivi la risposta sul quaderno' },
            { label: 'DISEGNA', sub: 'Rappresenta con un tratto', icon: '🎨', speak: 'Disegna l\'oggetto nel riquadro' }
        ],
        questions: [
            {
                prompt: 'Sul foglio c\'è una frase con uno spazio vuoto: "Io ___ italiano." Quale consegna ti chiede di riempirlo?',
                emoji: '🧩',
                options: [
                    { label: 'COMPLETA', ok: true, msg: 'Esatto! COMPLETARE significa inserire la parola che manca!' },
                    { label: 'DISEGNA', ok: false, msg: 'Disegnare serve per fare un disegno, non per riempire una frase!' },
                    { label: 'ASCOLTA', ok: false, msg: 'Ascoltare usa le orecchie: per lo spazio vuoto ci vuole COMPLETA!' }
                ]
            },
            {
                prompt: 'L\'insegnante dice: "Traccia una riga sotto tutti i verbi del brano." Quale consegna stai facendo?',
                emoji: '🖍️',
                options: [
                    { label: 'SOTTOLINEA', ok: true, msg: 'Bravissimo! SOTTOLINEARE significa tracciare una linea sotto una parola!' },
                    { label: 'RIPETI', ok: false, msg: 'Ripetere si fa con la voce: tracciare una riga sotto è SOTTOLINEA!' },
                    { label: 'COLLEGA', ok: false, msg: 'Collegare unisce due colonne: una riga sotto è SOTTOLINEA!' }
                ]
            },
            {
                prompt: 'A sinistra ci sono 4 parole e a destra 4 figure da unire con una freccia. Quale consegna è?',
                emoji: '🔗',
                options: [
                    { label: 'COLLEGA', ok: true, msg: 'Perfetto! COLLEGARE significa abbinare gli elementi corrispondenti!' },
                    { label: 'OSSERVA', ok: false, msg: 'Prima osservi, poi per unire con una freccia devi COLLEGARE!' },
                    { label: 'METTI UNA X', ok: false, msg: 'Mettere una X serve per scegliere una casella, non per unire due colonne!' }
                ]
            },
            {
                prompt: 'Prima di rispondere a una domanda di comprensione, quale coppia di consegne fai sempre per prima?',
                emoji: '📖',
                options: [
                    { label: 'OSSERVA E LEGGI', ok: true, msg: 'Ottimo! Prima si osserva bene la pagina e si legge con calma la consegna!' },
                    { label: 'DISEGNA E CANCELLA', ok: false, msg: 'Per capire un esercizio bisogna prima osservare e leggere!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1105,
        unit: 4,
        unitName: 'Lettere e Sillabe',
        title: 'SUONI DIFFICILI: C/G DOLCI E DURI (CHE, CHI, GHE, GHI)',
        headerTitle: 'Suoni Difficili: C e G Dolci e Duri',
        label: 'Suoni Difficili: C e G (CE/CI vs CHE/CHI)',
        accent: '#0369a1',
        subheadline: 'La lettera H cambia il suono di C e G! Tocca ogni riga per sentire la differenza e allenati:',
        infoBoxes: [
            {
                title: '🔔 Suono DOLCE (senza H) vs Suono DURO (con H) · Lettera C',
                color: '#0369a1',
                lines: [
                    { text: 'DOLCE → CE / CI: cena, cinema, amici, bicicletta', speak: 'Suono dolce: cena, cinema, amici, bicicletta.' },
                    { text: 'DURO → CHE / CHI: forchetta, chiave, chiesa, amiche', speak: 'Suono duro con la H: forchetta, chiave, chiesa, amiche.' }
                ]
            },
            {
                title: '🔔 Suono DOLCE (senza H) vs Suono DURO (con H) · Lettera G',
                color: '#0d9488',
                lines: [
                    { text: 'DOLCE → GE / GI: gelato, gita, pagina, giro', speak: 'Suono dolce: gelato, gita, pagina, giro.' },
                    { text: 'DURO → GHE / GHI: spaghetti, ghiaccio, margherita, funghi', speak: 'Suono duro con la H: spaghetti, ghiaccio, margherita, funghi.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Come si scrive correttamente l\'oggetto che usi per aprire la porta di casa (suono duro)?',
                emoji: '🔑',
                options: [
                    { label: 'CHIAVE', ok: true, msg: 'Esatto! Con la H si legge suono duro: CHIAVE!' },
                    { label: 'CIAVE', ok: false, msg: 'Senza H si leggerebbe dolce "ciave": serve la H → CHIAVE!' }
                ]
            },
            {
                prompt: 'Quale parola si scrive SENZA la lettera H perché ha il suono dolce?',
                emoji: '🍦',
                options: [
                    { label: 'GELATO', ok: true, msg: 'Bravissimo! GE ha il suono dolce, quindi nessuna H!' },
                    { label: 'GHELATO', ok: false, msg: 'La H renderebbe il suono duro: si scrive GELATO!' }
                ]
            },
            {
                prompt: 'Completa il piatto italiano famoso (suono duro): "A pranzo mangio gli SPA___TTI."',
                emoji: '🍝',
                options: [
                    { label: 'GHE (SPAGHETTI)', ok: true, msg: 'Perfetto! GHE ha il suono duro: SPAGHETTI!' },
                    { label: 'GE (SPAGETTI)', ok: false, msg: 'Senza H si leggerebbe dolce: ci vuole GHE → SPAGHETTI!' }
                ]
            },
            {
                prompt: 'Un solo fungo → tanti ___. Quale plurale conserva il suono duro?',
                emoji: '🍄',
                options: [
                    { label: 'FUNGHI', ok: true, msg: 'Esatto! Per tenere il suono duro davanti alla I serve la H: FUNGHI!' },
                    { label: 'FUNGI', ok: false, msg: 'Senza H il suono diventerebbe dolce: il plurale corretto è FUNGHI!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1106,
        unit: 1,
        unitName: 'Consolidamento & Ortografia',
        title: 'ORTOGRAFIA SENZA TRAPPOLE: GN, GL, SC, CQ E DOPPIE',
        headerTitle: 'Ortografia senza Trappole: GN, GL, SC, CQ e Doppie',
        label: 'Ortografia: GN, GL, SC, CQ e Doppie',
        accent: '#c2410c',
        subheadline: 'Ascolta i 4 gruppi di lettere più insidiosi dell\'italiano e il potere delle consonanti doppie:',
        infoBoxes: [
            {
                title: '🎯 I Gruppi GN · GL · SC · CQ',
                color: '#c2410c',
                lines: [
                    { text: 'GN: bagno, montagna, lavagna, compagno · GL: famiglia, foglia, bottiglia', speak: 'Bagno, montagna, lavagna, compagno. Famiglia, foglia, bottiglia.' },
                    { text: 'SC dolce (SCE/SCI): pesce, piscina, uscita · CQ: acqua, acquario, acquistare', speak: 'Pesce, piscina, uscita. Acqua, acquario, acquistare.' }
                ]
            },
            {
                title: '⚡ Le Doppie Cambiano il Significato!',
                color: '#0369a1',
                lines: [
                    { text: 'PALA (per scavare) ≠ PALLA (per giocare) · CASA (abitazione) ≠ CASSA (dove si paga)', speak: 'Pala e palla. Casa e cassa.' },
                    { text: 'NOTE (di musica) ≠ NOTTE (buio) · CARO (costoso/amato) ≠ CARRO (veicolo)', speak: 'Note e notte. Caro e carro.' }
                ]
            }
        ],
        questions: [
            {
                prompt: 'Scegli la parola scritta nel modo ESATTO per la famiglia di parole di ACQUA:',
                emoji: '💧',
                options: [
                    { label: 'ACQUARIO', ok: true, msg: 'Esatto! Tutti i derivati di acqua si scrivono con CQ!' },
                    { label: 'AQUARIO', ok: false, msg: 'Manca la C! Ricorda la famiglia di ACQUA: sempre CQ!' },
                    { label: 'ACCUARIO', ok: false, msg: 'Non si usa CCU ma CQ: ACQUARIO!' }
                ]
            },
            {
                prompt: 'Completa la frase con la parola giusta: "Dopo il tramonto arriva la ___ e vediamo le stelle."',
                emoji: '🌙',
                options: [
                    { label: 'NOTTE (doppia T)', ok: true, msg: 'Bravissimo! Con due T è NOTTE; con una sola T sono le NOTE musicali!' },
                    { label: 'NOTE (una T)', ok: false, msg: 'Le NOTE sono quelle della musica: con le stelle serve NOTTE con due T!' }
                ]
            },
            {
                prompt: 'Quale parola contiene il suono corretto GLI come in FAMIGLIA?',
                emoji: '🍃',
                options: [
                    { label: 'FOGLIA', ok: true, msg: 'Perfetto! FOGLIA si scrive con GLI proprio come famiglia e bottiglia!' },
                    { label: 'FOLIA', ok: false, msg: 'Manca la G: il suono morbido è GLI → FOGLIA!' }
                ]
            },
            {
                prompt: 'In aula scrivi sulla ___ con il gesso o il pennarello. Come si scrive?',
                emoji: '🧑‍🏫',
                options: [
                    { label: 'LAVAGNA', ok: true, msg: 'Esatto! Il suono è GN: LAVAGNA!' },
                    { label: 'LAVANIA', ok: false, msg: 'Non si scrive con NI ma con GN: LAVAGNA!' }
                ]
            }
        ]
    });

    registerSheet({
        id: 1107,
        unit: 1,
        unitName: 'Metodo: Il Testo Disciplinare',
        title: 'LE PAROLE DELLO STUDIO (SCUOLA SECONDARIA DI I GRADO)',
        headerTitle: 'Le Parole dello Studio',
        label: 'Le Parole dello Studio (Glossario Visivo)',
        accent: '#6d28d9',
        subheadline: 'Le 10 parole chiave indispensabili per capire le consegne, studiare le materie ed esporre in classe:',
        audioChips: [
            { label: 'CONSEGNA', sub: 'Istruzione dell\'esercizio', icon: '📋', speak: 'Consegna: è la richiesta che spiega cosa devi fare nell\'esercizio' },
            { label: 'PAROLA CHIAVE', sub: 'Termine più importante', icon: '🔑', speak: 'Parola chiave: è la parola centrale che riassume un concetto' },
            { label: 'PARAGRAFO', sub: 'Blocco di testo su 1 idea', icon: '📑', speak: 'Paragrafo: è una parte del testo dedicata a un singolo argomento' },
            { label: 'MAPPA CONCETTUALE', sub: 'Rete di nodi e frecce', icon: '🗺️', speak: 'Mappa concettuale: collega le idee principali con frecce e parole legame' },
            { label: 'RIASSUNTO', sub: 'Testo breve con l\'essenziale', icon: '✂️', speak: 'Riassunto: racconta solo le informazioni fondamentali in modo breve' },
            { label: 'SCALETTA', sub: 'Elenco ordinato di punti', icon: '🪜', speak: 'Scaletta: è l\'elenco dei punti da seguire prima di scrivere o parlare' },
            { label: 'SCHEMA', sub: 'Sintesi visiva ordinata', icon: '📊', speak: 'Schema: organizza date, cause o regole in modo chiaro a colpo d\'occhio' },
            { label: 'SINONIMO', sub: 'Parola con significato simile', icon: '🔄', speak: 'Sinonimo: è una parola diversa con significato molto simile, come veloce e rapido' },
            { label: 'VERIFICA', sub: 'Prova per controllare cosa sai', icon: '📝', speak: 'Verifica: serve a controllare cosa hai imparato in un argomento' },
            { label: 'ESPOSIZIONE', sub: 'Spiegare a voce in classe', icon: '🎤', speak: 'Esposizione orale: è spiegare un argomento ad alta voce davanti alla classe' }
        ],
        questions: [
            {
                prompt: 'Prima di scrivere un testo o preparare un\'interrogazione, prepari un elenco ordinato dei punti da trattare. Come si chiama?',
                emoji: '🪜',
                options: [
                    { label: 'SCALETTA', ok: true, msg: 'Esatto! La SCALETTA mette in ordine le idee prima di scrivere o esporre!' },
                    { label: 'SINONIMO', ok: false, msg: 'Il sinonimo è una parola simile: l\'elenco ordinato di punti è la SCALETTA!' },
                    { label: 'VERIFICA', ok: false, msg: 'La verifica è la prova finale: la guida a punti si chiama SCALETTA!' }
                ]
            },
            {
                prompt: 'Devi ridurre un testo di 30 righe in 8 righe tenendo solo le informazioni essenziali. Cosa stai facendo?',
                emoji: '✂️',
                options: [
                    { label: 'UN RIASSUNTO', ok: true, msg: 'Bravissimo! Il RIASSUNTO condensa un testo mantenendo solo i fatti fondamentali!' },
                    { label: 'UNA CONSEGNA', ok: false, msg: 'La consegna è la domanda del docente: ridurre un testo è un RIASSUNTO!' }
                ]
            },
            {
                prompt: 'Per evitare di ripetere sempre la parola "felice", usi "contento". Che cos\'è "contento" rispetto a "felice"?',
                emoji: '🔄',
                options: [
                    { label: 'UN SINONIMO', ok: true, msg: 'Perfetto! Due parole con significato simile sono SINONIMI!' },
                    { label: 'UN PARAGRAFO', ok: false, msg: 'Il paragrafo è un blocco di testo: una parola simile è un SINONIMO!' }
                ]
            },
            {
                prompt: 'Mentre studi una pagina di storia o geografia, sottolinei 5 termini centrali per ricordare tutto. Come si chiamano?',
                emoji: '🔑',
                options: [
                    { label: 'PAROLE CHIAVE', ok: true, msg: 'Ottimo! Le PAROLE CHIAVE aprono il significato di ogni paragrafo!' },
                    { label: 'ESPOSIZIONI', ok: false, msg: 'L\'esposizione è parlare a voce: i termini centrali sono le PAROLE CHIAVE!' }
                ]
            }
        ]
    });

    // Registro degli innesti nel percorso di Quaderno 3 (B1) — espanso in schede reali Zero-Scroll
    window.PARLA_EXTRA_INSERTS.q3 = expandSectionInserts([
        { after: 236, ids: [1107] },                         // Tappa 1 · Le Parole dello Studio (ponte Q2 -> Q3)
        { after: 239, ids: [1094, 1095] },                   // Tappa 1 · Congiuntivo Presente & Imperfetto/Ipotesi
        { after: 311, ids: [1096, 1097] },                   // Tappa 13 · Ordinamento Repubblica & Feste Civili
        { after: 323, ids: [1098, 1099, 1100, 1101] },       // Tappa 15 · Conversazione 3°/4° tipo, Riformulazione & Intercultura
        { after: 329, ids: [1102, 1103] }                    // Tappa 16 · Verifica Finale B1 (prima di 330 Gran Traguardo Q3)
    ]);

    // Registro degli innesti nel percorso di Quaderno 2 (A2) — espanso in schede reali Zero-Scroll
    window.PARLA_EXTRA_INSERTS.q2 = expandSectionInserts([
        { after: 140, ids: [1047, 1106, 1048] },             // Unità 1 · Consolidamento & Ortografia (+ GN/GL/SC/CQ/Doppie)
        { after: 144, ids: [1049, 1050, 1051] },             // Unità 2 · La Casa & C'è / Ci sono
        { after: 148, ids: [1052, 1053] },                   // Unità 3 · Fare la Spesa & Il Mercato
        { after: 152, ids: [1054, 1055, 1056] },             // Unità 4 · Al Bar, a Mensa & Cortesia
        { after: 156, ids: [1057, 1058, 1059, 1060, 1061] }, // Unità 5 · Salute, Corpo & Dal Medico
        { after: 160, ids: [1062, 1063, 1064] },             // Unità 6 · La Città & I Servizi
        { after: 164, ids: [1065, 1066, 1067] },             // Unità 7 · Le Indicazioni Stradali
        { after: 168, ids: [1068, 1069, 1070] },             // Unità 8 · I Trasporti & In Viaggio
        { after: 172, ids: [1071, 1072, 1073] },             // Unità 9 · Le Preposizioni
        { after: 176, ids: [1074, 1075, 1076, 1077] },       // Unità 10 · Passato, Imperfetto & Futuro
        { after: 180, ids: [1078, 1079] },                   // Unità 11 · Raccontare al Passato (2) & Riflessivi
        { after: 184, ids: [1080, 1081, 1082, 1083] },       // Unità 12 · Lavoro, Formazione & Pronomi
        { after: 188, ids: [1084, 1085] },                   // Unità 13 · Comunicazione, Media & Avverbi
        { after: 192, ids: [1086, 1087] },                   // Unità 14 · Comparativi & Superlativi
        { after: 196, ids: [1088, 1089] },                   // Unità 15 · Musica, Cinema, Sport & Feste
        { after: 200, ids: [1090, 1091] },                   // Unità 16 · L'Italia & Tavole Verbi A2
        { after: 201, ids: [1092, 1093] }                    // Unità 16 · Verifica Completa A2 (prima del Gran Traguardo 202)
    ]);

    // Registro degli innesti nel percorso di Quaderno 1 (A1) — espanso in schede reali Zero-Scroll
    window.PARLA_EXTRA_INSERTS.q1 = expandSectionInserts([
        { after: 4,   ids: [1104] },                         // Unità 1 · Le 10 Parole-Consegna della Scuola
        { after: 9,   ids: [1001, 1002, 1003] },             // Unità 1 · Accoglienza e Alfabeto
        { after: 22,  ids: [1004, 1005, 1006, 1007, 1008] }, // Unità 2 · Comunicare e Conoscere
        { after: 30,  ids: [1009, 1010, 1011, 1012, 1013] }, // Unità 3 · La Nostra Scuola
        { after: 45,  ids: [1014, 1105, 1015, 1016] },       // Unità 4 · Lettere e Sillabe (+ Suoni C/G Dolci e Duri)
        { after: 53,  ids: [1017, 1018, 1019, 1020] },       // Unità 5 · Il Corpo e la Vita Quotidiana
        { after: 60,  ids: [1021, 1022, 1023, 1024, 1025] }, // Unità 6 · La Famiglia e la Casa
        { after: 67,  ids: [1026, 1027, 1028, 1029] },       // Unità 7 · Il Cibo e la Mensa
        { after: 74,  ids: [1030, 1031, 1032] },             // Unità 8 · I Vestiti e l'Abbigliamento
        { after: 81,  ids: [1033, 1034, 1035, 1036] },       // Unità 9 · I Giorni e il Tempo
        { after: 88,  ids: [1037, 1038] },                   // Unità 10 · Gli Animali
        { after: 95,  ids: [1039, 1040, 1041] },             // Unità 11 · Le Emozioni
        { after: 102, ids: [1042, 1043, 1044] },             // Unità 12 · Prime Frasi e Creatività
        { after: 105, ids: [1045, 1046] }                    // Unità 12 · Verifica Completa A1
    ]);
})();
