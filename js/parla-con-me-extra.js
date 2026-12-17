/* ==========================================================================
   Parla con me — Additive Extra Sheets & Interleaved Flow Registry
   Blocco 0: infrastruttura additiva vuota (le 362 schede base restano intatte).
   I blocchi 1-8 popoleranno:
     - window.PARLA_EXTRA_SHEETS[id]           -> metadati + render(ctx)
     - window.PARLA_EXTRA_INSERTS[sec]         -> [{ after: baseId, ids: [...] }]
     - window.PARLA_EXTRA_APPEND_TO_SHEET[id]  -> function(bodyEl, ctx)
   ========================================================================== */
(function () {
    'use strict';
    window.PARLA_EXTRA_SHEETS = window.PARLA_EXTRA_SHEETS || {};
    window.PARLA_EXTRA_INSERTS = window.PARLA_EXTRA_INSERTS || {};
    window.PARLA_EXTRA_APPEND_TO_SHEET = window.PARLA_EXTRA_APPEND_TO_SHEET || {};
})();
