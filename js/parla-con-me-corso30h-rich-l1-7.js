/* ==========================================================================
   Parla con me — Corso 30 Ore (90 min) · Potenziamento Lezioni 1–7 (5 Slide)
   Scuola Secondaria di I grado · Livello Misto CAD (Base ⭐ / Sfida ⭐⭐)
   Ogni lezione include:
   - Slide 1/5: Gioco 50/50 LIM integrato a tema esatto della lezione (15 min)
   - Slide 2/5: 8 Parole Visive + Dialogo esteso a 6 battute (20 min)
   - Slide 3/5: 4 Esercizi a 3 opzioni — Comprensione & Lessico (20 min)
   - Slide 4/5: 4 Esercizi a 3 opzioni — Grammatica & Frasi + Quaderno (20 min)
   - Slide 5/5: Role-Play a coppie + 🌍 E tu nel tuo Paese? + Svolta (15 min)
   ========================================================================== */
(function () {
    'use strict';

    window.PARLA_C30_RICH = window.PARLA_C30_RICH || {};

    /* ========================== LEZIONE 1 ========================== */
    window.PARLA_C30_RICH[1] = {
        game: {
            type: 'bomba',
            title: 'Bomba 50/50 · Saluti, Nomi e Classe',
            sub: 'Giocate insieme alla LIM: toccate le parole di saluto e accoglienza (o scrivete parole libere) prima che scada il tempo!',
            rounds: [
                {
                    icon: '👋', topic: 'Saluti e parole dell\'accoglienza',
                    bluTiles: [{ w: 'Buongiorno', ok: true }, { w: 'Forchetta', ok: false }, { w: 'Piacere', ok: true }, { w: 'Benvenuto', ok: true }, { w: 'Autobus', ok: false }, { w: 'Ciao', ok: true }],
                    redTiles: [{ w: 'Arrivederci', ok: true }, { w: 'Banana', ok: false }, { w: 'Buonasera', ok: true }, { w: 'A domani', ok: true }, { w: 'Divano', ok: false }, { w: 'Grazie', ok: true }]
                },
                {
                    icon: '🔤', topic: 'Parole di classe che iniziano con VOCALE (A, E, I, O, U)',
                    bluTiles: [{ w: 'Aula', ok: true }, { w: 'Banco', ok: false }, { w: 'Amico', ok: true }, { w: 'Italiano', ok: true }, { w: 'Sedia', ok: false }, { w: 'Orario', ok: true }],
                    redTiles: [{ w: 'Astuccio', ok: true }, { w: 'Quaderno', ok: false }, { w: 'Alunno', ok: true }, { w: 'Esercizio', ok: true }, { w: 'Matita', ok: false }, { w: 'Uscita', ok: true }]
                }
            ]
        },
        extraVocab: [
            { icon: '🗣️', word: 'Puoi ripetere?', sub: 'Chiedere aiuto in classe', speak: 'Scusa, puoi ripetere più piano?' },
            { icon: '📝', word: 'Nome e cognome', sub: 'Dati sull\'appello', speak: 'Scrivi nome e cognome sul quaderno.' }
        ],
        extraDialogue: [
            { who: 'Matteo', text: 'Certo! M-A-T-T-E-O. E tu da quanti mesi abiti in questa città?' },
            { who: 'Nadia', text: 'Sono arrivata due mesi fa: parlo arabo, francese e ora imparo l\'italiano!' }
        ],
        ex1Base: [
            {
                prompt: 'Nel dialogo, come si chiama la nuova compagna di classe e da dove viene?',
                opts: [
                    { label: 'Nadia, dalla Tunisia', ok: true, msg: 'Esatto! Nadia viene dalla Tunisia!' },
                    { label: 'Elena, dalla Spagna', ok: false, msg: 'Rileggi la seconda battuta: è Nadia, dalla Tunisia!' },
                    { label: 'Matteo, dal Marocco', ok: false, msg: 'Matteo è il compagno che abita vicino alla scuola!' }
                ]
            },
            {
                prompt: 'Quale saluto è più adatto quando entri in aula alle 8:00 e saluti il docente?',
                opts: [
                    { label: 'Buongiorno, prof!', ok: true, msg: 'Bravissimo! Con i docenti al mattino si usa Buongiorno!' },
                    { label: 'Buonanotte, prof!', ok: false, msg: 'Buonanotte si dice solo prima di andare a dormire!' },
                    { label: 'Ehi, dimmi!', ok: false, msg: 'Con il docente serve un saluto gentile: Buongiorno, prof!' }
                ]
            }
        ],
        ex1Sfida: [
            {
                prompt: 'Nel dialogo, perché Matteo fa lo spelling del proprio nome (M-A-T-T-E-O)?',
                opts: [
                    { label: 'Perché Nadia gli ha chiesto di ripeterlo lentamente', ok: true, msg: 'Perfetto! Lo spelling aiuta a capire e scrivere bene i nomi nuovi!' },
                    { label: 'Perché ha dimenticato il proprio cognome', ok: false, msg: 'Matteo aiuta Nadia che gli ha chiesto di ripetere lentamente!' },
                    { label: 'Perché sta facendo un\'interrogazione di storia', ok: false, msg: 'Si stanno conoscendo per la prima volta nel laboratorio!' }
                ]
            },
            {
                prompt: 'Quante lingue conosce o sta studiando Nadia secondo il dialogo?',
                opts: [
                    { label: 'Tre: arabo, francese e italiano', ok: true, msg: 'Ottimo! Parlare più lingue è una grande ricchezza!' },
                    { label: 'Solo una: l\'italiano', ok: false, msg: 'Rileggi l\'ultima battuta: parla arabo, francese e impara l\'italiano!' },
                    { label: 'Due: inglese e tedesco', ok: false, msg: 'Nel dialogo nomina arabo, francese e italiano!' }
                ]
            }
        ],
        ex2Base: [
            {
                prompt: 'Completa correttamente la presentazione: «Ciao! Io ___ Youssef e ___ dal Marocco.»',
                opts: [
                    { label: 'sono / vengo', ok: true, msg: 'Esatto! Io sono Youssef e vengo dal Marocco!' },
                    { label: 'sei / viene', ok: false, msg: 'Con IO si usano le forme alla 1ª persona: sono / vengo!' },
                    { label: 'è / veniamo', ok: false, msg: 'Con IO si dice: io sono, io vengo!' }
                ]
            },
            {
                prompt: 'Quale tra queste parole inizia con una VOCALE?',
                opts: [
                    { label: 'AMICO', ok: true, msg: 'Bravissimo! La A è una delle 5 vocali (A, E, I, O, U)!' },
                    { label: 'BANCO', ok: false, msg: 'La B è una consonante: AMICO inizia con la vocale A!' },
                    { label: 'LIBRO', ok: false, msg: 'La L è una consonante: cerca A, E, I, O, U!' }
                ]
            }
        ],
        ex2Sfida: [
            {
                prompt: 'Presenti il tuo compagno di banco alla professoressa. Quale frase è grammaticalmente esatta?',
                opts: [
                    { label: 'Lui si chiama Karim e viene dall\'Egitto.', ok: true, msg: 'Perfetto! 3ª persona singolare (si chiama / viene) impeccabile!' },
                    { label: 'Lui mi chiamo Karim e vengo Egitto.', ok: false, msg: 'Con LUI si usa SI CHIAMA e VIENE DALL\'EGITTO!' },
                    { label: 'Lui ti chiami Karim e vengono Egitto.', ok: false, msg: 'Con LUI serve la 3ª persona singolare: si chiama / viene!' }
                ]
            },
            {
                prompt: 'Scegli la domanda corretta per chiedere la provenienza a un nuovo compagno:',
                opts: [
                    { label: 'Da dove vieni?', ok: true, msg: 'Esatto! "Da dove vieni?" chiede il Paese o la città d\'origine!' },
                    { label: 'Dove mangi?', ok: false, msg: 'Quello chiede il luogo del pasto: per l\'origine si dice "Da dove vieni?"!' },
                    { label: 'Come ti chiami vieni?', ok: false, msg: 'La forma corretta e naturale è: Da dove vieni?' }
                ]
            }
        ],
        roleplay: {
            title: '🗣️ Parlato a Coppie · Prima presentazione in classe',
            a: ['Ciao! Mi chiamo ___ e vengo da ___.', 'Come ti chiami? Puoi fare lo spelling del tuo nome?'],
            b: ['Ciao, piacere! Io sono ___ e abito a ___.', 'Certo, si scrive così! Che lingue parli a casa?']
        }
    };

    /* ========================== LEZIONE 2 ========================== */
    window.PARLA_C30_RICH[2] = {
        game: {
            type: 'lampo',
            title: 'Lampo 50/50 · Numeri, Età e Mesi',
            sub: 'Sfida simultanea alla LIM: chi tocca per primo la risposta esatta sul proprio lato conquista +2 punti!',
            items: [
                { type: 'intruso', prompt: 'Trova l\'INTRUSO tra i numeri!', cards: [{ icon: '1️⃣2️⃣', label: 'Dodici' }, { icon: '2️⃣0️⃣', label: 'Venti' }, { icon: '🍎', label: 'Mela', ok: true }, { icon: '5️⃣0️⃣', label: 'Cinquanta' }], explain: 'La mela è un frutto, non un numero!' },
                { type: 'vf', icons: '🎂 1️⃣2️⃣ 🏫', statement: 'In italiano per dire l\'età si usa il verbo AVERE: «Io ho dodici anni».', isTrue: true, explain: 'VERO! In italiano si dice sempre IO HO ... anni!' },
                { type: 'intruso', prompt: 'Trova l\'INTRUSO tra i mesi dell\'anno!', cards: [{ icon: '🌸', label: 'Aprile' }, { icon: '☀️', label: 'Luglio' }, { icon: '🎒', label: 'Zaino', ok: true }, { icon: '❄️', label: 'Gennaio' }], explain: 'Lo zaino è un oggetto scolastico, non un mese!' },
                { type: 'vf', icons: '📅 0️⃣3️⃣/1️⃣1️⃣', statement: 'La data 03/11 in Italia si legge «undici marzo».', isTrue: false, explain: 'FALSO! In Italia viene prima il giorno e poi il mese: 3 novembre!' }
            ]
        },
        extraVocab: [
            { icon: '📞', word: 'Numero di telefono', sub: 'Cifre da 0 a 9', speak: 'Il numero della scuola è zero, sei, cinque, quattro.' },
            { icon: '🗓️', word: 'I 12 mesi dell\'anno', sub: 'Gennaio → Dicembre', speak: 'Gennaio, febbraio, marzo, aprile, maggio, giugno.' }
        ],
        extraDialogue: [
            { who: 'Omar', text: 'Prof, quanti studenti partecipano al torneo della Scuola Secondaria?' },
            { who: 'Prof', text: 'Siamo ventiquattro in tutto: dodici nella Squadra Blu e dodici nella Squadra Rossa!' }
        ],
        ex1Base: [
            {
                prompt: 'Nel dialogo, quanti anni ha Omar e che classe frequenta?',
                opts: [
                    { label: '13 anni, seconda B', ok: true, msg: 'Esatto! Omar ha tredici anni e fa la seconda B!' },
                    { label: '11 anni, prima A', ok: false, msg: 'Rileggi la battuta di Omar: 13 anni, seconda B!' },
                    { label: '15 anni, terza C', ok: false, msg: 'Omar dice di avere tredici anni e frequentare la seconda B!' }
                ]
            },
            {
                prompt: 'A quale numero corrisponde la parola «QUINDICI»?',
                opts: [
                    { label: '15', ok: true, msg: 'Bravissimo! Quindici = 15!' },
                    { label: '50', ok: false, msg: '50 si dice cinquanta!' },
                    { label: '51', ok: false, msg: '51 si dice cinquantuno: 15 è quindici!' }
                ]
            }
        ],
        ex1Sfida: [
            {
                prompt: 'Quanti studenti partecipano in totale al torneo scolastico descritto nel dialogo?',
                opts: [
                    { label: '24 studenti (12 Blu e 12 Rossa)', ok: true, msg: 'Perfetto! 12 + 12 = ventiquattro studenti!' },
                    { label: '14 studenti in aula 24', ok: false, msg: 'Attenzione: 14 è il numero dell\'aula, gli studenti sono 24!' },
                    { label: '40 studenti al secondo piano', ok: false, msg: 'Rileggi l\'ultima battuta: ventiquattro studenti al primo piano!' }
                ]
            },
            {
                prompt: 'Quando compie gli anni Elena nel dialogo?',
                opts: [
                    { label: 'Il 15 maggio', ok: true, msg: 'Ottimo! Elena dice: il quindici maggio!' },
                    { label: 'Il 14 ottobre', ok: false, msg: 'Elena compie gli anni il quindici maggio!' },
                    { label: 'Il 12 dicembre', ok: false, msg: 'Controlla la battuta di Elena: quindici maggio!' }
                ]
            }
        ],
        ex2Base: [
            {
                prompt: 'Completa correttamente la frase sull\'età: «Mia sorella ___ undici anni.»',
                opts: [
                    { label: 'HA', ok: true, msg: 'Esatto! Con lei/lui per l\'età si usa HA (verbo avere)!' },
                    { label: 'È', ok: false, msg: 'In italiano l\'età si esprime con AVERE: lei HA undici anni!' },
                    { label: 'HO', ok: false, msg: 'HO si usa con IO: con mia sorella (lei) si usa HA!' }
                ]
            },
            {
                prompt: 'Quale numero viene subito DOPO trentanove (39)?',
                opts: [
                    { label: 'Quaranta (40)', ok: true, msg: 'Bravissimo! 39 → 40 (quaranta)!' },
                    { label: 'Quattordici (14)', ok: false, msg: 'Quattordici è 14: dopo 39 viene quaranta (40)!' },
                    { label: 'Cinquanta (50)', ok: false, msg: 'Prima di 50 viene quaranta (40)!' }
                ]
            }
        ],
        ex2Sfida: [
            {
                prompt: 'Come si legge correttamente la data italiana «08/03»?',
                opts: [
                    { label: 'L\'otto marzo', ok: true, msg: 'Perfetto! Giorno (8) prima del mese (marzo)!' },
                    { label: 'Il tre agosto', ok: false, msg: 'In italiano il formato è Giorno/Mese: 08/03 = otto marzo!' },
                    { label: 'L\'ottavo mese di marzo', ok: false, msg: 'Si legge semplicemente: l\'otto marzo!' }
                ]
            },
            {
                prompt: 'Scegli la sequenza di numeri ordinata correttamente dal più piccolo al più grande:',
                opts: [
                    { label: 'dodici · ventisette · sessanta · novanta', ok: true, msg: 'Esatto! 12 < 27 < 60 < 90!' },
                    { label: 'settanta · dodici · novanta · venti', ok: false, msg: '70 è più grande di 12: controlla l\'ordine crescente!' },
                    { label: 'cento · cinquanta · quindici · otto', ok: false, msg: 'Questa è decrescente (dal più grande al più piccolo)!' }
                ]
            }
        ],
        roleplay: {
            title: '🗣️ Parlato a Coppie · Scheda d\'iscrizione al torneo',
            a: ['Ciao! Quanti anni hai e che classe frequenti?', 'Quando è il tuo compleanno?'],
            b: ['Ho ___ anni e frequento la classe ___.', 'Compio gli anni il ___ di ___. E tu?']
        }
    };

    /* ========================== LEZIONE 3 ========================== */
    window.PARLA_C30_RICH[3] = {
        game: {
            type: 'bomba',
            title: 'Bomba 50/50 · Scuola Secondaria, Materie e Consegne',
            sub: 'Toccate alla LIM solo le parole della scuola e delle consegne (o scrivete parole libere) prima del tempo!',
            rounds: [
                {
                    icon: '🏫', topic: 'Spazi e materie della Scuola Secondaria di I grado',
                    bluTiles: [{ w: 'Palestra', ok: true }, { w: 'Cuscino', ok: false }, { w: 'Storia', ok: true }, { w: 'Biblioteca', ok: true }, { w: 'Frigorifero', ok: false }, { w: 'Scienze', ok: true }],
                    redTiles: [{ w: 'Geografia', ok: true }, { w: 'Padella', ok: false }, { w: 'Segreteria', ok: true }, { w: 'Matematica', ok: true }, { w: 'Spiaggia', ok: false }, { w: 'Laboratorio', ok: true }]
                },
                {
                    icon: '📋', topic: 'Parole-Consegna degli esercizi e delle verifiche',
                    bluTiles: [{ w: 'Sottolinea', ok: true }, { w: 'Bicicletta', ok: false }, { w: 'Completa', ok: true }, { w: 'Osserva', ok: true }, { w: 'Arancia', ok: false }, { w: 'Collega', ok: true }],
                    redTiles: [{ w: 'Leggi', ok: true }, { w: 'Giacca', ok: false }, { w: 'Scrivi', ok: true }, { w: 'Ascolta', ok: true }, { w: 'Divano', ok: false }, { w: 'Disegna', ok: true }]
                }
            ]
        },
        extraVocab: [
            { icon: '🖍️', word: 'Sottolinea · Completa · Collega', sub: 'Consegne chiave', speak: 'Sottolinea, completa, collega, osserva.' },
            { icon: '📄', word: 'Avviso della segreteria', sub: 'Comunicazioni scuola', speak: 'Leggiamo insieme l\'avviso della segreteria.' }
        ],
        extraDialogue: [
            { who: 'Sara', text: 'Alla quinta ora abbiamo italiano: ricordi se dobbiamo portare il libro di antologia?' },
            { who: 'Lin', text: 'Sì, c\'è scritto sul diario: lettura ad alta voce e quattro esercizi di comprensione!' }
        ],
        ex1Base: [
            {
                prompt: 'Nel dialogo, quali materie hanno Sara e Lin alle prime due ore di domani?',
                opts: [
                    { label: 'Arte e geografia', ok: true, msg: 'Esatto! Prima ora arte, seconda ora geografia!' },
                    { label: 'Musica e inglese', ok: false, msg: 'Rileggi la battuta di Lin: prima arte, poi geografia!' },
                    { label: 'Storia e matematica', ok: false, msg: 'Domani alle prime due ore hanno arte e geografia!' }
                ]
            },
            {
                prompt: 'Dove vanno Sara e Lin dopo la ricreazione?',
                opts: [
                    { label: 'In palestra per educazione fisica', ok: true, msg: 'Bravissimo! E portano le scarpe da ginnastica!' },
                    { label: 'In segreteria per iscriversi', ok: false, msg: 'Dopo la ricreazione vanno in palestra!' },
                    { label: 'In biblioteca a dormire', ok: false, msg: 'In biblioteca si legge; loro vanno in palestra!' }
                ]
            }
        ],
        ex1Sfida: [
            {
                prompt: 'Che cosa devono portare Sara e Lin per la lezione di italiano alla quinta ora?',
                opts: [
                    { label: 'Il libro di antologia', ok: true, msg: 'Perfetto! Per leggere ad alta voce e fare comprensione!' },
                    { label: 'Il righello e il compasso', ok: false, msg: 'Rileggi le ultime due battute: serve il libro di antologia!' },
                    { label: 'Solo la borraccia', ok: false, msg: 'La borraccia serve per palestra: per italiano serve l\'antologia!' }
                ]
            },
            {
                prompt: 'Un avviso scolastico scrive: «Venerdì le lezioni terminano alle 12:00». Cosa significa?',
                opts: [
                    { label: 'Venerdì si esce da scuola alle 12:00', ok: true, msg: 'Ottimo! "Terminano" significa finiscono!' },
                    { label: 'Venerdì si entra a scuola alle 12:00', ok: false, msg: 'Terminare = finire, non iniziare!' },
                    { label: 'Venerdì la scuola è chiusa tutto il giorno', ok: false, msg: 'Le lezioni ci sono, ma finiscono prima, alle 12:00!' }
                ]
            }
        ],
        ex2Base: [
            {
                prompt: 'La consegna dice: «Traccia una riga sotto tutti i nomi». Quale verbo-consegna stai eseguendo?',
                opts: [
                    { label: 'SOTTOLINEA', ok: true, msg: 'Esatto! Sottolineare = tracciare una riga sotto!' },
                    { label: 'DISEGNA', ok: false, msg: 'Disegnare fa un disegno: tracciare una riga sotto è SOTTOLINEA!' },
                    { label: 'ASCOLTA', ok: false, msg: 'Ascoltare usa le orecchie: con la matita sotto la parola si SOTTOLINEA!' }
                ]
            },
            {
                prompt: 'Scegli l\'articolo giusto davanti a «ZAINO»: «Metto i libri dentro ___ zaino.»',
                opts: [
                    { label: 'LO', ok: true, msg: 'Bravissimo! Davanti a Z si usa sempre LO (lo zaino)!' },
                    { label: 'IL', ok: false, msg: 'Con le parole che iniziano per Z (zaino, zio) si usa LO!' },
                    { label: 'LA', ok: false, msg: 'Zaino è maschile: si dice LO zaino!' }
                ]
            }
        ],
        ex2Sfida: [
            {
                prompt: 'Quale richiesta al docente è formulata in modo corretto e cortese?',
                opts: [
                    { label: 'Scusi prof, può spiegare di nuovo questa consegna?', ok: true, msg: 'Perfetto! Forma di cortesia con "Scusi" + "può"!' },
                    { label: 'Ehi prof, non capisco niente, fallo tu!', ok: false, msg: 'A scuola si chiede aiuto con gentilezza e chiarezza!' },
                    { label: 'Prof, spiegare io consegna adesso.', ok: false, msg: 'Serve il verbo coniugato: "può spiegare di nuovo...?"!' }
                ]
            },
            {
                prompt: 'Scegli la preposizione corretta: «Alla terza ora andiamo ___ biblioteca e poi ___ laboratorio.»',
                opts: [
                    { label: 'in / in', ok: true, msg: 'Esatto! Si dice IN biblioteca, IN palestra, IN laboratorio, IN classe!' },
                    { label: 'a / a', ok: false, msg: 'Con gli ambienti interni della scuola si usa IN!' },
                    { label: 'su / con', ok: false, msg: 'La preposizione corretta per questi luoghi è IN!' }
                ]
            }
        ],
        roleplay: {
            title: '🗣️ Parlato a Coppie · Controlliamo l\'orario insieme',
            a: ['Ciao! Che materie abbiamo domani alla prima e alla seconda ora?', 'Dobbiamo portare qualcosa di speciale?'],
            b: ['Alla prima ora abbiamo ___, poi alla seconda ___.', 'Sì, ricordati di portare ___ e il diario!']
        }
    };

    /* ========================== LEZIONE 4 ========================== */
    window.PARLA_C30_RICH[4] = {
        game: {
            type: 'frase',
            title: 'Costruisci la Frase 50/50 · Famiglia e Amici',
            sub: 'Sfida simultanea a destra e a sinistra: riordinate i sintagmi per costruire frasi corrette su famiglia e amici!',
            duels: [
                {
                    level: 'base', theme: '👨‍👩‍👧‍👦 La mia famiglia',
                    blu: { chunks: [{ t: 'Mia sorella', r: 'subj' }, { t: 'ha', r: 'verb' }, { t: 'dieci anni', r: 'comp' }, { t: 'ed è allegra.', r: 'comp' }], order: [2, 0, 3, 1] },
                    red: { chunks: [{ t: 'Mio fratello', r: 'subj' }, { t: 'gioca', r: 'verb' }, { t: 'con gli amici', r: 'comp' }, { t: 'al parco.', r: 'comp' }], order: [3, 1, 0, 2] }
                },
                {
                    level: 'sfida', theme: '🌍 Lingue e radici',
                    blu: { chunks: [{ t: 'A casa nostra', r: 'comp' }, { t: 'i miei genitori', r: 'subj' }, { t: 'parlano', r: 'verb' }, { t: 'due lingue', r: 'comp' }, { t: 'ogni giorno.', r: 'comp' }], order: [2, 4, 1, 0, 3] },
                    red: { chunks: [{ t: 'La domenica', r: 'comp' }, { t: 'i miei nonni', r: 'subj' }, { t: 'preparano', r: 'verb' }, { t: 'un piatto tipico', r: 'comp' }, { t: 'per tutti noi.', r: 'comp' }], order: [3, 0, 4, 2, 1] }
                }
            ]
        },
        extraVocab: [
            { icon: '📸', word: 'Foto di famiglia', sub: 'Ricordi cari', speak: 'Ti mostro una foto della mia famiglia.' },
            { icon: '❤️', word: 'Andare d\'accordo', sub: 'Volersi bene', speak: 'Io e mio fratello andiamo molto d\'accordo.' }
        ],
        extraDialogue: [
            { who: 'Amina', text: 'Sì! Con i nonni parliamo arabo, mentre a scuola e con gli amici parliamo italiano.' },
            { who: 'Luca', text: 'Che bello! Mi insegni a dire «buongiorno» e «amico» nella tua lingua?' }
        ],
        ex1Base: [
            {
                prompt: 'Nel dialogo, quante persone nomina Amina nella sua foto di famiglia?',
                opts: [
                    { label: 'I genitori e i suoi due fratelli', ok: true, msg: 'Esatto! Mamma, papà e due fratelli!' },
                    { label: 'Solo uno zio e una cugina', ok: false, msg: 'Rileggi la prima battuta di Amina: genitori e due fratelli!' },
                    { label: 'Nessuno, è una foto del parco', ok: false, msg: 'È una foto della sua famiglia!' }
                ]
            },
            {
                prompt: 'Che cosa piace fare al fratello piccolo di Amina (che ha 8 anni)?',
                opts: [
                    { label: 'Disegnare animali', ok: true, msg: 'Bravissimo! Proprio come la sorella di Luca!' },
                    { label: 'Guidare l\'autobus', ok: false, msg: 'Ha otto anni e ama disegnare animali!' },
                    { label: 'Suonare il pianoforte', ok: false, msg: 'Nel dialogo Amina dice che gli piace disegnare animali!' }
                ]
            }
        ],
        ex1Sfida: [
            {
                prompt: 'Con chi parla arabo Amina secondo la continuazione del dialogo?',
                opts: [
                    { label: 'Con i nonni e in famiglia', ok: true, msg: 'Perfetto! Mentre a scuola e con gli amici parla italiano!' },
                    { label: 'Solo con il docente di matematica', ok: false, msg: 'A scuola parla italiano; arabo lo parla con i nonni!' },
                    { label: 'Non parla più arabo', ok: false, msg: 'Mantiene vive entrambe le lingue!' }
                ]
            },
            {
                prompt: 'Chi sono i «cugini» in una famiglia?',
                opts: [
                    { label: 'I figli dello zio o della zia', ok: true, msg: 'Ottimo! I figli degli zii sono i cugini!' },
                    { label: 'I genitori del papà', ok: false, msg: 'I genitori del papà sono i nonni!' },
                    { label: 'I vicini di banco a scuola', ok: false, msg: 'Quelli sono i compagni di classe!' }
                ]
            }
        ],
        ex2Base: [
            {
                prompt: 'Scegli il possessivo esatto: «___ sorella si chiama Sofia e ___ fratello si chiama Omar.»',
                opts: [
                    { label: 'Mia / mio', ok: true, msg: 'Esatto! Femminile singolare MIA, maschile singolare MIO!' },
                    { label: 'Mio / mia', ok: false, msg: 'Hai invertito: sorella è femminile (MIA), fratello è maschile (MIO)!' },
                    { label: 'Miei / mie', ok: false, msg: 'Sono entrambi singolari: MIA sorella e MIO fratello!' }
                ]
            },
            {
                prompt: 'Qual è il plurale corretto di «un fratello»?',
                opts: [
                    { label: 'Due fratelli', ok: true, msg: 'Bravissimo! -o al maschile diventa -i: fratelli!' },
                    { label: 'Due fratelle', ok: false, msg: 'Fratello è maschile: al plurale fa FRATELLI!' },
                    { label: 'Due fratello', ok: false, msg: 'Al plurale la desinenza cambia: due fratelli!' }
                ]
            }
        ],
        ex2Sfida: [
            {
                prompt: 'Scegli la frase con l\'articolo e il possessivo plurale corretti:',
                opts: [
                    { label: 'I miei genitori lavorano in città.', ok: true, msg: 'Perfetto! Al plurale con i parenti serve l\'articolo: I miei genitori!' },
                    { label: 'Miei genitori lavorano in città.', ok: false, msg: 'Con il plurale (genitori, fratelli, nonni) ci vuole l\'articolo: I miei!' },
                    { label: 'La mia genitori lavora in città.', ok: false, msg: 'Genitori è maschile plurale: I miei genitori lavorano!' }
                ]
            },
            {
                prompt: 'Completa gli aggettivi in accordo con il soggetto femminile plurale: «Le mie amiche sono molto ___ e ___.»',
                opts: [
                    { label: 'simpatiche e gentili', ok: true, msg: 'Esatto! Simpatica → simpatiche, gentile → gentili!' },
                    { label: 'simpatici e gentile', ok: false, msg: 'Amiche è femminile plurale: serve SIMPATICHE e GENTILI!' },
                    { label: 'simpatico e gentilo', ok: false, msg: 'Controlla genere e numero: simpatiche e gentili!' }
                ]
            }
        ],
        roleplay: {
            title: '🗣️ Parlato a Coppie · Presento la mia famiglia',
            a: ['Quante persone siete nella tua famiglia? Hai fratelli o sorelle?', 'Che carattere ha il tuo migliore amico?'],
            b: ['Siamo in ___: ci sono ___ e ___.', 'Il mio migliore amico si chiama ___ ed è molto ___!']
        }
    };

    /* ========================== LEZIONE 5 ========================== */
    window.PARLA_C30_RICH[5] = {
        game: {
            type: 'frase',
            title: 'Costruisci la Frase 50/50 · La Giornata e le Ore',
            sub: 'Sfida simultanea alla LIM: riordinate i sintagmi per descrivere correttamente azioni e orari della giornata!',
            duels: [
                {
                    level: 'base', theme: '🌅 Al mattino',
                    blu: { chunks: [{ t: 'Io', r: 'subj' }, { t: 'mi sveglio', r: 'verb' }, { t: 'alle sette', r: 'comp' }, { t: 'ogni mattina.', r: 'comp' }], order: [2, 0, 3, 1] },
                    red: { chunks: [{ t: 'Noi', r: 'subj' }, { t: 'facciamo colazione', r: 'verb' }, { t: 'in cucina', r: 'comp' }, { t: 'alle sette e mezza.', r: 'comp' }], order: [3, 1, 0, 2] }
                },
                {
                    level: 'sfida', theme: '⏰ Pomeriggio e sera',
                    blu: { chunks: [{ t: 'Dopo pranzo', r: 'comp' }, { t: 'Youssef', r: 'subj' }, { t: 'fa i compiti', r: 'verb' }, { t: 'di matematica', r: 'comp' }, { t: 'fino alle quattro.', r: 'comp' }], order: [3, 1, 4, 0, 2] },
                    red: { chunks: [{ t: 'Prima di dormire', r: 'comp' }, { t: 'Marco', r: 'subj' }, { t: 'prepara', r: 'verb' }, { t: 'lo zaino', r: 'comp' }, { t: 'per il giorno dopo.', r: 'comp' }], order: [4, 2, 0, 1, 3] }
                }
            ]
        },
        extraVocab: [
            { icon: '⏱️', word: 'Un quarto · Mezza', sub: 'Minuti sull\'orologio', speak: 'Sono le otto e un quarto, sono le otto e mezza.' },
            { icon: '🔄', word: 'Sempre · Spesso · Mai', sub: 'Avverbi di frequenza', speak: 'Studio sempre il pomeriggio, non arrivo mai in ritardo.' }
        ],
        extraDialogue: [
            { who: 'Marco', text: 'E a che ora cenate a casa tua? Noi di solito ceniamo alle otto.' },
            { who: 'Youssef', text: 'Anche noi alle otto! Poi preparo lo zaino e alle dieci vado a dormire.' }
        ],
        ex1Base: [
            {
                prompt: 'Nel dialogo, a che ora esce di casa Youssef al mattino?',
                opts: [
                    { label: 'Alle sette e mezza (7:30)', ok: true, msg: 'Esatto! Si sveglia alle 7:00 ed esce alle 7:30!' },
                    { label: 'Alle nove in punto (9:00)', ok: false, msg: 'Alle 9:00 è già a scuola! Esce di casa alle sette e mezza!' },
                    { label: 'Alle cinque del pomeriggio', ok: false, msg: 'Alle cinque va ad allenamento!' }
                ]
            },
            {
                prompt: 'Quale azione fa Youssef subito dopo pranzo?',
                opts: [
                    { label: 'Riposa mezz\'ora e poi fa i compiti', ok: true, msg: 'Bravissimo! Un\'ottima organizzazione pomeridiana!' },
                    { label: 'Va subito a dormire fino al giorno dopo', ok: false, msg: 'A dormire ci va alle dieci di sera!' },
                    { label: 'Fa colazione con i biscotti', ok: false, msg: 'La colazione si fa al mattino!' }
                ]
            }
        ],
        ex1Sfida: [
            {
                prompt: 'Che cosa fa Youssef la sera dopo cena prima di andare a letto?',
                opts: [
                    { label: 'Prepara lo zaino per il giorno dopo', ok: true, msg: 'Perfetto! Preparare lo zaino la sera evita la fretta al mattino!' },
                    { label: 'Va ad allenamento alle dieci', ok: false, msg: 'All\'allenamento va alle cinque del pomeriggio!' },
                    { label: 'Esce a prendere l\'autobus', ok: false, msg: 'L\'autobus lo prende la mattina per andare a scuola!' }
                ]
            },
            {
                prompt: 'Come si legge correttamente in italiano l\'orario «08:15»?',
                opts: [
                    { label: 'Le otto e un quarto', ok: true, msg: 'Ottimo! 15 minuti = un quarto d\'ora!' },
                    { label: 'Le otto e mezza', ok: false, msg: 'Le otto e mezza sono le 08:30!' },
                    { label: 'Le otto meno un quarto', ok: false, msg: 'Le otto meno un quarto sono le 07:45!' }
                ]
            }
        ],
        ex2Base: [
            {
                prompt: 'Quale giorno della settimana viene subito DOPO mercoledì?',
                opts: [
                    { label: 'Giovedì', ok: true, msg: 'Esatto! Lunedì, martedì, mercoledì, GIOVEDÌ!' },
                    { label: 'Martedì', ok: false, msg: 'Martedì viene PRIMA di mercoledì!' },
                    { label: 'Sabato', ok: false, msg: 'Dopo mercoledì viene giovedì, poi venerdì e sabato!' }
                ]
            },
            {
                prompt: 'Completa la frase con la preposizione corretta per l\'ora: «La scuola inizia ___ otto.»',
                opts: [
                    { label: 'ALLE', ok: true, msg: 'Bravissimo! Davanti alle ore plurali (2–12) si usa sempre ALLE!' },
                    { label: 'NELLA', ok: false, msg: 'Per indicare l\'orario si usa ALLE (alle otto)!' },
                    { label: 'CON', ok: false, msg: 'Si dice sempre: inizia ALLE otto!' }
                ]
            }
        ],
        ex2Sfida: [
            {
                prompt: 'Scegli la sequenza logica corretta con i connettivi temporali:',
                opts: [
                    { label: 'Prima mi sveglio, poi faccio colazione, infine esco di casa.', ok: true, msg: 'Perfetto! Prima → poi → infine mettono in ordine le azioni!' },
                    { label: 'Prima esco di casa, poi mi sveglio, infine faccio colazione.', ok: false, msg: 'L\'ordine logico è: svegliarsi → colazione → uscire!' },
                    { label: 'Infine mi sveglio, prima dormo, poi alle sette.', ok: false, msg: 'Usa Prima per l\'inizio, Poi nel mezzo e Infine per la conclusione!' }
                ]
            },
            {
                prompt: 'Completa correttamente il verbo riflessivo: «La mattina io ___ sveglio alle sette e mio fratello ___ sveglia alle sette e dieci.»',
                opts: [
                    { label: 'mi / si', ok: true, msg: 'Esatto! Io MI sveglio, lui SI sveglia!' },
                    { label: 'si / mi', ok: false, msg: 'Hai invertito i pronomi: io MI sveglio, lui SI sveglia!' },
                    { label: 'ci / ti', ok: false, msg: 'Con IO serve MI, con lui (mio fratello) serve SI!' }
                ]
            }
        ],
        roleplay: {
            title: '🗣️ Parlato a Coppie · Confrontiamo le nostre giornate',
            a: ['A che ora ti svegli e a che ora arrivi a scuola?', 'Cosa fai di solito nel pomeriggio dopo pranzo?'],
            b: ['Mi sveglio alle ___ e arrivo a scuola alle ___.', 'Prima ___, poi ___ e alla fine ___!']
        }
    };

    /* ========================== LEZIONE 6 ========================== */
    window.PARLA_C30_RICH[6] = {
        game: {
            type: 'bomba',
            title: 'Bomba 50/50 · Cibo, Mensa e Bevande',
            sub: 'Sfida alla LIM: toccate solo i cibi e le bevande del tema (o aggiungete parole libere) prima dello scadere!',
            rounds: [
                {
                    icon: '🍎', topic: 'Frutta, verdura e cibi sani',
                    bluTiles: [{ w: 'Mela', ok: true }, { w: 'Righello', ok: false }, { w: 'Carota', ok: true }, { w: 'Insalata', ok: true }, { w: 'Giacca', ok: false }, { w: 'Arancia', ok: true }],
                    redTiles: [{ w: 'Pomodoro', ok: true }, { w: 'Zaino', ok: false }, { w: 'Banana', ok: true }, { w: 'Fragola', ok: true }, { w: 'Sedia', ok: false }, { w: 'Uva', ok: true }]
                },
                {
                    icon: '🍽️', topic: 'Piatti, bevande e oggetti della mensa',
                    bluTiles: [{ w: 'Pasta', ok: true }, { w: 'Nuvola', ok: false }, { w: 'Acqua', ok: true }, { w: 'Forchetta', ok: true }, { w: 'Autobus', ok: false }, { w: 'Zuppa', ok: true }],
                    redTiles: [{ w: 'Riso', ok: true }, { w: 'Quaderno', ok: false }, { w: 'Bicchiere', ok: true }, { w: 'Succo', ok: true }, { w: 'Finestra', ok: false }, { w: 'Pane', ok: true }]
                }
            ]
        },
        extraVocab: [
            { icon: '😋', word: 'Dolce · Salato · Caldo', sub: 'Sapori dei cibi', speak: 'Dolce, salato, caldo, freddo, fresco.' },
            { icon: '⚠️', word: 'Allergie e scelte', sub: 'Dire cosa non si mangia', speak: 'Non mangio noci perché sono allergico.' }
        ],
        extraDialogue: [
            { who: 'Karim', text: 'Sofia, ti piace la frutta dopo pranzo? Io prendo sempre una mela o una banana.' },
            { who: 'Sofia', text: 'Sì, mi piacciono tantissimo le mele e le arance, ma non mi piace la zuppa bollente!' }
        ],
        ex1Base: [
            {
                prompt: 'Nel dialogo alla mensa, quale primo piatto sceglie Karim?',
                opts: [
                    { label: 'Pasta al pomodoro', ok: true, msg: 'Esatto! Karim dice che gli piace tantissimo!' },
                    { label: 'Riso in bianco', ok: false, msg: 'Il riso con le verdure lo sceglie Sofia!' },
                    { label: 'Un panino al formaggio', ok: false, msg: 'Oggi in mensa c\'è pasta al pomodoro o riso!' }
                ]
            },
            {
                prompt: 'Che cosa chiede Sofia alla cuoca da bere?',
                opts: [
                    { label: 'Un po\' d\'acqua', ok: true, msg: 'Bravissimo! Sofia chiede: Posso avere un po\' d\'acqua?' },
                    { label: 'Un caffè caldo', ok: false, msg: 'Sofia chiede un po\' d\'acqua!' },
                    { label: 'Una tazza di latte', ok: false, msg: 'Il latte si beve a colazione: a mensa chiede acqua!' }
                ]
            }
        ],
        ex1Sfida: [
            {
                prompt: 'Che cosa NON piace a Sofia secondo le ultime battute del dialogo?',
                opts: [
                    { label: 'La zuppa bollente', ok: true, msg: 'Perfetto! Le piacciono mele e arance, ma non la zuppa bollente!' },
                    { label: 'Le mele e le arance', ok: false, msg: 'Al contrario, Sofia dice che le piacciono tantissimo!' },
                    { label: 'Il riso con le verdure', ok: false, msg: 'Il riso con le verdure è proprio ciò che ha scelto!' }
                ]
            },
            {
                prompt: 'Come spieghi in modo chiaro in mensa che un cibo ti fa male per allergia?',
                opts: [
                    { label: 'Scusi, sono allergico alle noci e alle mandorle.', ok: true, msg: 'Ottimo! Comunicare le allergie in modo chiaro è fondamentale!' },
                    { label: 'Ho voglia di tante noci oggi!', ok: false, msg: 'Se hai un\'allergia devi avvisare subito: Sono allergico a...' },
                    { label: 'Non dico niente e lascio il piatto.', ok: false, msg: 'Avvisare la cuoca permette di avere un piatto sicuro!' }
                ]
            }
        ],
        ex2Base: [
            {
                prompt: 'Scegli la formula educata per chiedere qualcosa al bar o in mensa:',
                opts: [
                    { label: 'Vorrei un panino, per favore.', ok: true, msg: 'Esatto! "Vorrei ... per favore" è sempre gentile!' },
                    { label: 'Dammi panino subito!', ok: false, msg: 'Usiamo sempre una formula cortese: Vorrei...' },
                    { label: 'Io volere panino.', ok: false, msg: 'Coniuga il verbo: Vorrei un panino, per favore!' }
                ]
            },
            {
                prompt: 'Completa con «mi piace» (singolare) o «mi piacciono» (plurale): «___ molto la pizza.»',
                opts: [
                    { label: 'Mi piace', ok: true, msg: 'Bravissimo! La pizza è singolare → MI PIACE!' },
                    { label: 'Mi piacciono', ok: false, msg: 'Mi piacciono si usa solo al plurale (le pizze, le mele)!' },
                    { label: 'Mi piaciamo', ok: false, msg: 'Con un cibo singolare si dice sempre MI PIACE!' }
                ]
            }
        ],
        ex2Sfida: [
            {
                prompt: 'Completa correttamente al plurale: «A colazione ___ tantissimo i biscotti e le fragole.»',
                opts: [
                    { label: 'mi piacciono', ok: true, msg: 'Perfetto! Biscotti e fragole sono plurali → MI PIACCIONO!' },
                    { label: 'mi piace', ok: false, msg: 'Con il plurale (i biscotti, le fragole) ci vuole MI PIACCIONO!' },
                    { label: 'io piace', ok: false, msg: 'La costruzione corretta del verbo piacere è MI PIACCIONO!' }
                ]
            },
            {
                prompt: 'Quale frase usa gli articoli corretti davanti ai cibi?',
                opts: [
                    { label: 'Una mela, un panino, l\'acqua e gli spaghetti.', ok: true, msg: 'Esatto! Articoli tutti perfetti!' },
                    { label: 'Un mela, una panino, il acqua e i spaghetti.', ok: false, msg: 'Controlla genere e suono: UNA mela, UN panino, L\'acqua, GLI spaghetti!' },
                    { label: 'Lo mela, la panino, le acqua e lo spaghetti.', ok: false, msg: 'Rivedi gli articoli: una mela, un panino, l\'acqua, gli spaghetti!' }
                ]
            }
        ],
        roleplay: {
            title: '🗣️ Parlato a Coppie · A mensa o al bar della scuola',
            a: ['Buongiorno! Oggi abbiamo pasta, riso e insalata. Cosa preferisci?', 'Vuoi anche frutta o acqua?'],
            b: ['Buongiorno! Vorrei ___, per favore. Mi piace molto!', 'Sì, vorrei ___ e ___. Grazie mille!']
        }
    };

    /* ========================== LEZIONE 7 ========================== */
    window.PARLA_C30_RICH[7] = {
        game: {
            type: 'fabbrica',
            title: 'Fabbrica 50/50 · Corpo, Vestiti e Stagioni',
            sub: 'Sfida simultanea alla LIM: componete parole italiane su vestiti, corpo e natura usando le 8 lettere (+1 Stella d\'Oro ⭐)!',
            sets: [
                { letters: ['S', 'C', 'A', 'R', 'P', 'E', 'O', 'I'], goldIdx: 0, sample: 'SCARPE / SERA / PESCA' },
                { letters: ['G', 'I', 'A', 'C', 'O', 'L', 'E', 'N'], goldIdx: 0, sample: 'GOLA / GELO / LAGO / CANE' }
            ]
        },
        extraVocab: [
            { icon: '☔', word: 'Impermeabile e ombrello', sub: 'Quando piove', speak: 'Se piove prendo l\'impermeabile e l\'ombrello.' },
            { icon: '🩺', word: 'Infermeria / Medico', sub: 'Chiedere cura', speak: 'Se non stai bene avvisa il docente o vai dal medico.' }
        ],
        extraDialogue: [
            { who: 'Mateo', text: 'Perfetto! Io porto anche un cappellino per il sole e i fazzoletti per il raffreddore.' },
            { who: 'Docente', text: 'Ottima idea! Ricordate che in primavera al mattino fa fresco e a mezzogiorno fa caldo.' }
        ],
        ex1Base: [
            {
                prompt: 'Nel dialogo, dove va la classe in gita giovedì?',
                opts: [
                    { label: 'Al parco naturale', ok: true, msg: 'Esatto! Giovedì vanno in gita al parco naturale!' },
                    { label: 'Al supermercato', ok: false, msg: 'Rileggi la prima battuta del docente: al parco naturale!' },
                    { label: 'In piscina al chiuso', ok: false, msg: 'Vanno all\'aperto, al parco naturale!' }
                ]
            },
            {
                prompt: 'Che cosa consiglia il docente per vestirsi bene in gita?',
                opts: [
                    { label: 'Vestirsi a strati (maglietta, felpa e giacca leggera)', ok: true, msg: 'Bravissimo! Così ci si adatta al fresco e al caldo!' },
                    { label: 'Indossare solo una maglietta senza giacca', ok: false, msg: 'Al mattino fa fresco: meglio vestirsi a strati!' },
                    { label: 'Mettere le ciabatte da mare', ok: false, msg: 'Per camminare al parco servono scarpe comode!' }
                ]
            }
        ],
        ex1Sfida: [
            {
                prompt: 'Perché il docente spiega che in primavera conviene vestirsi a strati?',
                opts: [
                    { label: 'Perché al mattino fa fresco e a mezzogiorno fa caldo', ok: true, msg: 'Perfetto! Togliendo o rimettendo la felpa stai sempre bene!' },
                    { label: 'Perché nevica sempre a mezzogiorno', ok: false, msg: 'In primavera cambia la temperatura tra mattina e pomeriggio!' },
                    { label: 'Perché lo zaino deve essere pesantissimo', ok: false, msg: 'Serve per stare comodi con gli sbalzi di temperatura!' }
                ]
            },
            {
                prompt: 'Che cosa fa la classe se durante la gita un compagno ha mal di pancia o è stanco?',
                opts: [
                    { label: 'Si ferma subito per riposare e aiutarlo', ok: true, msg: 'Ottimo! La sicurezza e la cura dei compagni vengono prima!' },
                    { label: 'Continua a correre senza aspettarlo', ok: false, msg: 'Amina ricorda che ci si ferma subito insieme!' },
                    { label: 'Non avvisa il docente', ok: false, msg: 'Bisogna sempre avvisare subito il docente!' }
                ]
            }
        ],
        ex2Base: [
            {
                prompt: 'Senti dolore alla gola durante la lezione. Quale frase usi per avvisare il docente?',
                opts: [
                    { label: 'Prof, ho mal di gola.', ok: true, msg: 'Esatto! "Ho mal di..." + parte del corpo!' },
                    { label: 'Prof, sono mal di gola.', ok: false, msg: 'Con "mal di..." si usa il verbo AVERE: HO mal di gola!' },
                    { label: 'Prof, ho mal di scarpe.', ok: false, msg: 'Si indica la parte del corpo: gola, testa, pancia!' }
                ]
            },
            {
                prompt: 'Fuori nevica e siamo a gennaio. Quali vestiti scegli?',
                opts: [
                    { label: 'Giacca pesante, sciarpa e cappello', ok: true, msg: 'Bravissimo! Abbigliamento perfetto per l\'inverno!' },
                    { label: 'Pantaloncini corti e sandali', ok: false, msg: 'Quelli sono vestiti estivi!' },
                    { label: 'Costume da bagno', ok: false, msg: 'Con la neve a gennaio servono giacca pesante e sciarpa!' }
                ]
            }
        ],
        ex2Sfida: [
            {
                prompt: 'Quale frase usa correttamente il plurale delle parti del corpo e dei vestiti?',
                opts: [
                    { label: 'Ho due mani, due piedi e un paio di scarpe comode.', ok: true, msg: 'Perfetto! Mano → mani, piede → piedi, scarpa → scarpe!' },
                    { label: 'Ho due mane, due piede e due scarpo.', ok: false, msg: 'Attenzione ai plurali: MANI, PIEDI, SCARPE!' },
                    { label: 'Ho due mano, due piedi e una scarpe.', ok: false, msg: 'Controlla il plurale: due mani, due piedi, un paio di scarpe!' }
                ]
            },
            {
                prompt: 'Completa correttamente i verbi del meteo: «In estate ___ caldo, mentre in autunno ___ spesso e ___ vento.»',
                opts: [
                    { label: 'fa / piove / tira', ok: true, msg: 'Esatto! Fa caldo, piove, tira vento!' },
                    { label: 'è / piovono / mangia', ok: false, msg: 'In italiano per il clima si usa FA caldo, PIOVE, TIRA vento!' },
                    { label: 'ho / piove / beve', ok: false, msg: 'Ricorda le espressioni fisse del meteo: fa caldo, piove, tira vento!' }
                ]
            }
        ],
        roleplay: {
            title: '🗣️ Parlato a Coppie · Come stai e cosa indossi oggi?',
            a: ['Ciao! Come stai oggi? Che tempo fa fuori?', 'Cosa hai messo per venire a scuola?'],
            b: ['Oggi sto ___ (oppure: ho un po\' di mal di ___). Fuori fa ___!', 'Ho messo ___, ___ e le scarpe ___!']
        }
    };
})();
