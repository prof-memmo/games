/* ==========================================================================
   Parla con me — Corso 30 Ore (90 min) · Potenziamento Lezioni 8–15 (Milestone B)
   Scuola Secondaria di I grado · Livello Misto CAD (Base ⭐ / Sfida ⭐⭐)
   Ogni lezione include:
   - Scheda Avvia (Pronti al Gioco) + Temi/Set/Sfide sfogliabili con < > (15 min)
   - Lessico Visivo (8 parole) + Dialogo/Testo esteso a 6 battute (20 min)
     (preserva le 3 illustrazioni Stile B in L8/L10/L11 e la Mappa SVG in L10)
   - Esercizi 1 (4 quiz a 3 opzioni — Comprensione & Lessico, 20 min)
   - Esercizi 2 (4 quiz a 3 opzioni — Grammatica & Guida Quaderno, 20 min)
   - Parlato a Coppie (Role-Play A/B) + 🌍 Intercultura / 🎓 Portfolio L2 L15 (15 min)
   ========================================================================== */
(function () {
    'use strict';

    window.PARLA_C30_RICH = window.PARLA_C30_RICH || {};

    /* ========================== LEZIONE 8 ========================== */
    window.PARLA_C30_RICH[8] = {
        game: {
            type: 'bomba',
            title: 'Bomba 50/50 · Casa, Stanze e Oggetti',
            sub: 'Toccate alla LIM le parole della casa (o scrivete parole libere) prima del tempo!',
            rounds: [
                {
                    icon: '🏠', topic: 'Stanze e mobili della casa',
                    bluTiles: [{ w: 'Cucina', ok: true }, { w: 'Palestra', ok: false }, { w: 'Divano', ok: true }, { w: 'Scrivania', ok: true }, { w: 'Semaforo', ok: false }, { w: 'Armadio', ok: true }],
                    redTiles: [{ w: 'Salotto', ok: true }, { w: 'Autobus', ok: false }, { w: 'Camera', ok: true }, { w: 'Libreria', ok: true }, { w: 'Astuccio', ok: false }, { w: 'Balcone', ok: true }]
                },
                {
                    icon: '🛋️', topic: 'Oggetti utili in cucina, camera e bagno',
                    bluTiles: [{ w: 'Lampada', ok: true }, { w: 'Lavagna', ok: false }, { w: 'Specchio', ok: true }, { w: 'Tavolo', ok: true }, { w: 'Binario', ok: false }, { w: 'Cuscino', ok: true }],
                    redTiles: [{ w: 'Frigorifero', ok: true }, { w: 'Campanella', ok: false }, { w: 'Doccia', ok: true }, { w: 'Sedia', ok: true }, { w: 'Biglietto', ok: false }, { w: 'Tappeto', ok: true }]
                }
            ]
        },
        extraVocab: [
            { icon: '🔑', word: 'Chiavi e campanello', sub: 'All\'ingresso di casa', speak: 'Apro la porta con le chiavi e suono il campanello.' },
            { icon: '🪴', word: 'Piante e tende', sub: 'Curare gli spazi', speak: 'Sul balcone ci sono tante piante verdi.' }
        ],
        extraDialogue: [
            { who: 'Elena', text: 'Che bello! E in salotto ci sono piante o un tappeto colorato?' },
            { who: 'Karim', text: 'Sì! Accanto al divano c\'è una libreria grande e sul balcone curiamo fiori e menta.' }
        ],
        ex1Base: [
            {
                prompt: 'Nel dialogo, a quale piano abita Karim nella sua casa nuova?',
                opts: [
                    { label: 'Al terzo piano, vicino al parco', ok: true, msg: 'Esatto! Abita al terzo piano vicino al parco!' },
                    { label: 'In cantina, senza finestre', ok: false, msg: 'Rileggi la battuta di Karim: terzo piano, casa luminosa!' },
                    { label: 'Al decimo piano, in montagna', ok: false, msg: 'Karim abita al terzo piano vicino al parco!' }
                ]
            },
            {
                prompt: 'Dove si trova la scrivania di Karim per fare i compiti?',
                opts: [
                    { label: 'In camera, sotto la finestra', ok: true, msg: 'Bravissimo! Sotto la finestra c\'è tanta luce per studiare!' },
                    { label: 'In bagno, vicino alla doccia', ok: false, msg: 'La scrivania è in camera, sotto la finestra!' },
                    { label: 'In cortile, sotto l\'albero', ok: false, msg: 'Rileggi il dialogo: è in camera sotto la finestra!' }
                ]
            }
        ],
        ex1Sfida: [
            {
                prompt: 'Che cosa coltiva e cura la famiglia di Karim sul balcone?',
                opts: [
                    { label: 'Fiori e piantine di menta', ok: true, msg: 'Perfetto! Sul balcone curano fiori e menta!' },
                    { label: 'Solo vecchi quaderni', ok: false, msg: 'Rileggi l\'ultima battuta: sul balcone curano fiori e menta!' },
                    { label: 'Due biciclette da corsa', ok: false, msg: 'Nel dialogo Karim parla di fiori e menta sul balcone!' }
                ]
            },
            {
                prompt: 'In quale stanza si trovano di solito frigorifero, fornelli e tavolo da pranzo?',
                opts: [
                    { label: 'In cucina', ok: true, msg: 'Ottimo! Sono tutti elementi tipici della cucina!' },
                    { label: 'In corridoio', ok: false, msg: 'Fornelli e frigorifero stanno in cucina!' },
                    { label: 'Sul tetto', ok: false, msg: 'La stanza in cui si prepara il cibo è la cucina!' }
                ]
            }
        ],
        ex2Base: [
            {
                prompt: 'Scegli tra «c\'è» (singolare) e «ci sono» (plurale): «In salotto ___ un divano molto comodo.»',
                opts: [
                    { label: 'c\'è', ok: true, msg: 'Esatto! Un divano è singolare → C\'È!' },
                    { label: 'ci sono', ok: false, msg: 'CI SONO si usa con più oggetti (due divani): con uno si usa C\'È!' },
                    { label: 'sono', ok: false, msg: 'Per indicare presenza in un luogo si usa C\'È!' }
                ]
            },
            {
                prompt: 'Completa la posizione corretta: «La lampada è appoggiata ___ la scrivania.»',
                opts: [
                    { label: 'sopra', ok: true, msg: 'Bravissimo! Appoggiata sul piano = SOPRA la scrivania!' },
                    { label: 'dentro', ok: false, msg: 'Dentro significa all\'interno (es. dentro il cassetto)!' },
                    { label: 'sotto', ok: false, msg: 'Sul piano della scrivania si dice SOPRA!' }
                ]
            }
        ],
        ex2Sfida: [
            {
                prompt: 'Completa correttamente al plurale: «Sullo scaffale ___ molti libri e ___ due quaderni nuovi.»',
                opts: [
                    { label: 'ci sono / ci sono', ok: true, msg: 'Perfetto! Entrambi i soggetti sono plurali → CI SONO!' },
                    { label: 'c\'è / c\'è', ok: false, msg: 'Molti libri e due quaderni sono plurali: serve CI SONO!' },
                    { label: 'c\'è / ci sono', ok: false, msg: 'Anche "molti libri" è plurale: usa CI SONO in entrambi!' }
                ]
            },
            {
                prompt: 'Quale frase descrive con precisione una stanza usando articoli e accordi corretti?',
                opts: [
                    { label: 'La mia camera è luminosa e ha una finestra grande.', ok: true, msg: 'Esatto! Tutti gli accordi al femminile singolare sono perfetti!' },
                    { label: 'Il mio camera è luminoso e ha un finestra grande.', ok: false, msg: 'Camera e finestra sono femminili: LA mia camera luminosa, UNA finestra!' },
                    { label: 'Le mie camera sono luminosa.', ok: false, msg: 'Camera è singolare: LA mia camera è luminosa!' }
                ]
            }
        ],
        roleplay: {
            title: '🗣️ Parlato a Coppie · Descrivo la mia casa e la mia stanza',
            a: ['Dove abiti? Qual è la tua stanza preferita della casa?', 'Che cosa c\'è vicino alla tua scrivania o al tuo letto?'],
            b: ['Abito al ___ piano. La mia stanza preferita è ___ perché è ___.', 'In camera c\'è ___ e sopra/accanto ci sono ___!']
        }
    };

    /* ========================== LEZIONE 9 ========================== */
    window.PARLA_C30_RICH[9] = {
        game: {
            type: 'fabbrica',
            title: 'Fabbrica 50/50 · Sport, Hobby e Feste',
            sub: 'Componete parole su sport, musica e feste con le 8 lettere (+1 Stella d\'Oro ⭐)!',
            sets: [
                { letters: ['S', 'P', 'O', 'R', 'T', 'A', 'I', 'E'], goldIdx: 0, sample: 'SPORT / SERA / PISTA / ARTE' },
                { letters: ['F', 'E', 'S', 'T', 'A', 'L', 'I', 'O'], goldIdx: 0, sample: 'FESTA / FILO / SALE / SOLE' }
            ]
        },
        extraVocab: [
            { icon: '🏆', word: 'Squadra e allenamento', sub: 'Giocare insieme', speak: 'Due volte a settimana vado ad allenamento con la squadra.' },
            { icon: '🎁', word: 'Invito e regalo', sub: 'Giorni di festa', speak: 'Ho ricevuto un invito per la festa di primavera!' }
        ],
        extraDialogue: [
            { who: 'Luca', text: 'Ottima idea! Dopo la partita ci sediamo all\'ombra e ascoltiamo un po\' di musica.' },
            { who: 'Nadia', text: 'Fantastico! Invitiamo anche Elena così facciamo due squadre equilibrate!' }
        ],
        ex1Base: [
            {
                prompt: 'Nel dialogo, a quale sport vuole giocare Luca sabato pomeriggio?',
                opts: [
                    { label: 'A pallavolo, al parco', ok: true, msg: 'Esatto! Giocano a pallavolo al parco alle quattro!' },
                    { label: 'A nuoto, in piscina', ok: false, msg: 'Rileggi la prima battuta di Luca: pallavolo al parco!' },
                    { label: 'A scacchi, in aula', ok: false, msg: 'Si trovano davanti al cancello del parco per pallavolo!' }
                ]
            },
            {
                prompt: 'Che cosa porta Youssef all\'incontro del sabato?',
                opts: [
                    { label: 'Il pallone nuovo', ok: true, msg: 'Bravissimo! E Nadia porta la bottiglia d\'acqua!' },
                    { label: 'La chitarra elettrica', ok: false, msg: 'Luca dice che Youssef porta il pallone nuovo!' },
                    { label: 'I compiti di geografia', ok: false, msg: 'Vanno al parco a giocare con il pallone nuovo!' }
                ]
            }
        ],
        ex1Sfida: [
            {
                prompt: 'Perché Nadia propone di invitare anche Elena alla partita di sabato?',
                opts: [
                    { label: 'Per formare due squadre equilibrate', ok: true, msg: 'Perfetto! In quattro o più si gioca ancora meglio!' },
                    { label: 'Perché nessuno sa dov\'è il parco', ok: false, msg: 'Rileggi l\'ultima battuta: per fare due squadre equilibrate!' },
                    { label: 'Perché vuole annullare la partita', ok: false, msg: 'Al contrario, Nadia è entusiasta di giocare!' }
                ]
            },
            {
                prompt: 'Quale espressione si usa per rifiutare un invito con cortesia quando hai già un impegno?',
                opts: [
                    { label: 'Grazie dell\'invito, mi dispiace ma sabato non posso!', ok: true, msg: 'Ottimo! Formula gentile e chiarissima!' },
                    { label: 'Non mi interessa, ciao.', ok: false, msg: 'Con gli amici si ringrazia sempre e si dice "mi dispiace, non posso"!' },
                    { label: 'Sì, volentieri!', ok: false, msg: '"Sì, volentieri" serve per ACCETTARE, non per rifiutare!' }
                ]
            }
        ],
        ex2Base: [
            {
                prompt: 'Completa correttamente la preposizione dello sport: «Nel tempo libero gioco ___ calcio e ___ pallavolo.»',
                opts: [
                    { label: 'a / a', ok: true, msg: 'Esatto! Si dice sempre GIOCARE A calcio, GIOCARE A pallavolo!' },
                    { label: 'di / con', ok: false, msg: 'Con il verbo giocare + sport si usa sempre la preposizione A!' },
                    { label: 'in / su', ok: false, msg: 'Ricorda: giocare A calcio, A basket, A pallavolo!' }
                ]
            },
            {
                prompt: 'Scegli il verbo giusto per gli hobby: «La sera mi piace ___ musica e ___ fumetti.»',
                opts: [
                    { label: 'ascoltare / leggere', ok: true, msg: 'Bravissimo! Ascoltare musica e leggere fumetti!' },
                    { label: 'mangiare / dormire', ok: false, msg: 'La musica si ascolta e i fumetti si leggono!' },
                    { label: 'correre / nuotare', ok: false, msg: 'Con musica e fumetti si usano ASCOLTARE e LEGGERE!' }
                ]
            }
        ],
        ex2Sfida: [
            {
                prompt: 'Scegli le preposizioni corrette per i luoghi del tempo libero: «Sabato vado ___ parco, domenica vado ___ piscina.»',
                opts: [
                    { label: 'al / in', ok: true, msg: 'Perfetto! AL parco, AL cinema, ma IN piscina, IN biblioteca!' },
                    { label: 'in / al', ok: false, msg: 'Hai invertito: si dice AL parco e IN piscina!' },
                    { label: 'a / a', ok: false, msg: 'Con parco ci vuole l\'articolo (AL parco), con piscina serve IN!' }
                ]
            },
            {
                prompt: 'Quale domanda è perfetta per fare un invito informale a un compagno?',
                opts: [
                    { label: 'Ti va di venire in biblioteca domani pomeriggio?', ok: true, msg: 'Esatto! "Ti va di + infinito" è naturale e amichevole!' },
                    { label: 'Tu andare biblioteca subito.', ok: false, msg: 'Usa una forma gentile di invito: "Ti va di venire...?"!' },
                    { label: 'Vieni quando mangio biblioteca?', ok: false, msg: 'La formula corretta per invitare è: Ti va di venire...?' }
                ]
            }
        ],
        roleplay: {
            title: '🗣️ Parlato a Coppie · Organizziamo il sabato pomeriggio',
            a: ['Ciao! Cosa fai nel tempo libero? Ti va di venire al parco sabato?', 'A che ora ci troviamo e cosa portiamo?'],
            b: ['Nel tempo libero mi piace ___. Sì, volentieri! (oppure: Mi dispiace, sabato...)', 'Ci troviamo alle ___ davanti a ___. Porto ___!']
        }
    };

    /* ========================== LEZIONE 10 ========================== */
    window.PARLA_C30_RICH[10] = {
        game: {
            type: 'frase',
            title: 'Costruisci la Frase 50/50 · Quartiere e Percorsi',
            sub: 'Riordinate i sintagmi alla LIM per dare indicazioni stradali chiare nel quartiere!',
            duels: [
                {
                    level: 'base', theme: '🗺️ Orientarsi in città',
                    blu: { chunks: [{ t: 'La biblioteca', r: 'subj' }, { t: 'è', r: 'verb' }, { t: 'di fronte', r: 'comp' }, { t: 'al parco.', r: 'comp' }], order: [2, 0, 3, 1] },
                    red: { chunks: [{ t: 'La farmacia', r: 'subj' }, { t: 'si trova', r: 'verb' }, { t: 'vicino', r: 'comp' }, { t: 'alla fermata.', r: 'comp' }], order: [3, 1, 0, 2] }
                },
                {
                    level: 'sfida', theme: '🦓 Sicurezza e indicazioni',
                    blu: { chunks: [{ t: 'Dalla scuola', r: 'comp' }, { t: 'vai dritto', r: 'verb' }, { t: 'fino alla piazza', r: 'comp' }, { t: 'e gira', r: 'verb' }, { t: 'a destra.', r: 'comp' }], order: [2, 0, 4, 1, 3] },
                    red: { chunks: [{ t: 'Prima di', r: 'comp' }, { t: 'attraversare', r: 'verb' }, { t: 'sulle strisce', r: 'comp' }, { t: 'guarda sempre', r: 'verb' }, { t: 'a destra e sinistra.', r: 'comp' }], order: [4, 2, 0, 3, 1] }
                }
            ]
        },
        extraVocab: [
            { icon: '🚦', word: 'Semaforo e strisce', sub: 'Attraversare sicuri', speak: 'Aspetto il verde al semaforo e attraverso sulle strisce.' },
            { icon: '🏥', word: 'Posta e ambulatorio', sub: 'Servizi pubblici', speak: 'Nel quartiere ci sono l\'ufficio postale e l\'ambulatorio.' }
        ],
        extraDialogue: [
            { who: 'Sara', text: 'Grazie Marco! È lontana la fermata dell\'autobus numero 12 dalla biblioteca?' },
            { who: 'Marco', text: 'No, è vicinissima: attraversi Piazza Sole sulle strisce e la trovi davanti alla farmacia!' }
        ],
        ex1Base: [
            {
                prompt: 'Nel dialogo sulla mappa, dove deve andare Sara partendo dalla Scuola?',
                opts: [
                    { label: 'Alla biblioteca del quartiere', ok: true, msg: 'Esatto! Sara chiede indicazioni per la biblioteca!' },
                    { label: 'Alla stazione dei treni', ok: false, msg: 'Rileggi la prima battuta di Sara: cerca la biblioteca!' },
                    { label: 'Al supermercato', ok: false, msg: 'Nel dialogo Sara cerca la biblioteca e poi chiede della fermata!' }
                ]
            },
            {
                prompt: 'Secondo la mappa SVG, quale luogo si trova proprio davanti al parco?',
                opts: [
                    { label: 'La biblioteca', ok: true, msg: 'Bravissimo! Dopo il fornaio a destra, davanti al parco!' },
                    { label: 'La piscina comunale', ok: false, msg: 'Guarda la mappa: davanti al parco c\'è la biblioteca!' },
                    { label: 'L\'aeroporto', ok: false, msg: 'Nel quartiere del dialogo la biblioteca è davanti al parco!' }
                ]
            }
        ],
        ex1Sfida: [
            {
                prompt: 'Come si raggiunge la fermata del Bus 12 partendo da Piazza Sole?',
                opts: [
                    { label: 'Attraversando sulle strisce verso la farmacia', ok: true, msg: 'Perfetto! Sicurezza stradale + orientamento impeccabile!' },
                    { label: 'Correndo in mezzo alla strada con il rosso', ok: false, msg: 'Si attraversa sempre sulle strisce pedonali con attenzione!' },
                    { label: 'Tornando dentro la palestra scolastica', ok: false, msg: 'La fermata è su Viale Stazione, davanti alla farmacia!' }
                ]
            },
            {
                prompt: 'Quale edificio del quartiere si trova all\'angolo di Piazza Sole prima della biblioteca?',
                opts: [
                    { label: 'Il fornaio (panificio)', ok: true, msg: 'Ottimo! Marco dice: gira a destra dopo il fornaio!' },
                    { label: 'Lo stadio', ok: false, msg: 'Sulla mappa all\'angolo di Piazza Sole c\'è il fornaio!' },
                    { label: 'Il porto', ok: false, msg: 'Rileggi la mappa: all\'angolo della piazza c\'è il fornaio!' }
                ]
            }
        ],
        ex2Base: [
            {
                prompt: 'Vuoi chiedere strada a un adulto che non conosci. Come inizi la frase?',
                opts: [
                    { label: 'Scusi, dov\'è la farmacia?', ok: true, msg: 'Esatto! Con gli sconosciuti si usa sempre la cortesia: Scusi, dov\'è...?' },
                    { label: 'Ehi tu, farmacia!', ok: false, msg: 'Serve sempre una domanda gentile: Scusi, dov\'è...?' },
                    { label: 'Ciao, dove mangi?', ok: false, msg: 'Per un luogo si chiede: Scusi, dov\'è la farmacia?' }
                ]
            },
            {
                prompt: 'Quale espressione significa «proseguire senza girare né a destra né a sinistra»?',
                opts: [
                    { label: 'Vai sempre dritto', ok: true, msg: 'Bravissimo! "Vai sempre dritto" = prosegui lungo la via!' },
                    { label: 'Torna indietro', ok: false, msg: 'Tornare indietro cambia verso: proseguire è VAI DRITTO!' },
                    { label: 'Gira all\'angolo', ok: false, msg: 'Girare cambia strada: senza girare si dice VAI DRITTO!' }
                ]
            }
        ],
        ex2Sfida: [
            {
                prompt: 'Scegli la preposizione esatta per indicare due edifici ai lati opposti della strada: «La scuola è ___ parco.»',
                opts: [
                    { label: 'di fronte al', ok: true, msg: 'Perfetto! "Di fronte al" indica proprio dall\'altro lato della via!' },
                    { label: 'dentro al', ok: false, msg: '"Dentro" significa all\'interno, non sul lato opposto!' },
                    { label: 'sopra al', ok: false, msg: 'Ai due lati opposti della strada si usa DI FRONTE AL!' }
                ]
            },
            {
                prompt: 'Completa correttamente le indicazioni: «Al semaforo ___ a sinistra, poi ___ sulle strisce pedonali.»',
                opts: [
                    { label: 'gira / attraversa', ok: true, msg: 'Esatto! Imperativo perfetto per guidare un compagno!' },
                    { label: 'girare / mangia', ok: false, msg: 'Usa l\'imperativo diretto: GIRA a sinistra, ATTRAVERSA sulle strisce!' },
                    { label: 'giro / attraversano', ok: false, msg: 'Con il TU delle indicazioni si usa GIRA e ATTRAVERSA!' }
                ]
            }
        ],
        roleplay: {
            title: '🗣️ Parlato a Coppie · Navigatore nel Quartiere',
            a: ['Scusa/Scusi, sai dov\'è ___ nel quartiere?', 'È lontano a piedi? Devo attraversare la piazza?'],
            b: ['Certo! Esci da ___, vai dritto fino a ___ e poi gira a ___.', 'No, ci vogliono ___ minuti! Attraversa sulle strisce: è davanti a ___!']
        }
    };

    /* ========================== LEZIONE 11 ========================== */
    window.PARLA_C30_RICH[11] = {
        game: {
            type: 'bomba',
            title: 'Bomba 50/50 · Negozi, Spesa e Mercato',
            sub: 'Toccate alla LIM le parole dei negozi e della spesa (o scrivete parole libere)!',
            rounds: [
                {
                    icon: '🛍️', topic: 'Negozi e luoghi dove si fa la spesa',
                    bluTiles: [{ w: 'Panificio', ok: true }, { w: 'Palestra', ok: false }, { w: 'Mercato', ok: true }, { w: 'Cartoleria', ok: true }, { w: 'Cuscino', ok: false }, { w: 'Fruttivendolo', ok: true }],
                    redTiles: [{ w: 'Supermercato', ok: true }, { w: 'Binario', ok: false }, { w: 'Libreria', ok: true }, { w: 'Fornaio', ok: true }, { w: 'Nuvola', ok: false }, { w: 'Farmacia', ok: true }]
                },
                {
                    icon: '💶', topic: 'Parole della spesa, prezzi e cassa',
                    bluTiles: [{ w: 'Scontrino', ok: true }, { w: 'Lavagna', ok: false }, { w: 'Prezzo', ok: true }, { w: 'Resto', ok: true }, { w: 'Divano', ok: false }, { w: 'Chilo', ok: true }],
                    redTiles: [{ w: 'Euro', ok: true }, { w: 'Temporale', ok: false }, { w: 'Cassa', ok: true }, { w: 'Carrello', ok: true }, { w: 'Zaino', ok: false }, { w: 'Etto', ok: true }]
                }
            ]
        },
        extraVocab: [
            { icon: '💳', word: 'Contanti o carta', sub: 'Metodi di pagamento', speak: 'Posso pagare in contanti o con la carta?' },
            { icon: '🏷️', word: 'Offerta / Sconto', sub: 'Leggere i cartellini', speak: 'Oggi le arance sono in offerta al mercato!' }
        ],
        extraDialogue: [
            { who: 'Negoziante', text: 'Ecco un euro di resto e lo scontrino. Ti serve una borsa di stoffa?' },
            { who: 'Amina', text: 'No grazie, ho portato la mia borsa riutilizzabile da casa. Arrivederci!' }
        ],
        ex1Base: [
            {
                prompt: 'Nel dialogo al mercato, che cosa compra Amina?',
                opts: [
                    { label: 'Un chilo di mele rosse e due panini', ok: true, msg: 'Esatto! Mele rosse (€ 2,40) e due panini (€ 1,60)!' },
                    { label: 'Due litri di olio e tre quaderni', ok: false, msg: 'Rileggi la battuta di Amina: mele rosse e due panini!' },
                    { label: 'Un paio di scarpe da ginnastica', ok: false, msg: 'Amina fa la spesa di alimentari al mercato!' }
                ]
            },
            {
                prompt: 'Quanto spende in totale Amina e con quale banconota paga?',
                opts: [
                    { label: 'Spende 4 euro e paga con 5 euro', ok: true, msg: 'Bravissimo! Così riceve esattamente 1 euro di resto!' },
                    { label: 'Spende 10 euro e paga con 20 euro', ok: false, msg: 'Controlla il conto: € 2,40 + € 1,60 = € 4,00, paga con € 5!' },
                    { label: 'Spende 2 euro e non paga', ok: false, msg: 'Il totale è 4 euro e paga con una banconota da 5 euro!' }
                ]
            }
        ],
        ex1Sfida: [
            {
                prompt: 'Perché Amina rifiuta gentilmente il sacchetto del negoziante alla fine del dialogo?',
                opts: [
                    { label: 'Perché ha già portato la sua borsa riutilizzabile da casa', ok: true, msg: 'Perfetto! Una scelta pratica e amica dell\'ambiente!' },
                    { label: 'Perché non vuole portare via la spesa', ok: false, msg: 'Amina mette mele e pane nella propria borsa di stoffa!' },
                    { label: 'Perché ha dimenticato i soldi', ok: false, msg: 'Ha già pagato con 5 euro e preso scontrino e resto!' }
                ]
            },
            {
                prompt: 'Devi comprare un compasso, due matite e un quaderno a quadretti. Dove entri?',
                opts: [
                    { label: 'In cartoleria', ok: true, msg: 'Ottimo! Tutto il materiale scolastico si compra in cartoleria!' },
                    { label: 'Dal fornaio', ok: false, msg: 'Dal fornaio si compra pane e focaccia!' },
                    { label: 'Dal fruttivendolo', ok: false, msg: 'Quaderni e matite si vendono in cartoleria!' }
                ]
            }
        ],
        ex2Base: [
            {
                prompt: 'Scegli la domanda giusta per un oggetto SINGOLARE: «Scusi, quanto ___ questo quaderno?»',
                opts: [
                    { label: 'costa', ok: true, msg: 'Esatto! Un quaderno è singolare → QUANTO COSTA?' },
                    { label: 'costano', ok: false, msg: 'COSTANO si usa al plurale (questi quaderni)!' },
                    { label: 'costiamo', ok: false, msg: 'Per un singolo prodotto si chiede sempre: QUANTO COSTA?' }
                ]
            },
            {
                prompt: 'Quale misura usi dal fruttivendolo per comprare 1.000 grammi di arance?',
                opts: [
                    { label: 'Un chilo', ok: true, msg: 'Bravissimo! 1 chilo (kg) = 1.000 grammi!' },
                    { label: 'Un litro', ok: false, msg: 'Il litro serve per i liquidi (acqua, latte, succo)!' },
                    { label: 'Un chilometro', ok: false, msg: 'Il chilometro misura le distanze, non il peso!' }
                ]
            }
        ],
        ex2Sfida: [
            {
                prompt: 'Chiedi il prezzo di un prodotto al PLURALE: «Scusi, quanto ___ le fragole oggi?»',
                opts: [
                    { label: 'costano', ok: true, msg: 'Perfetto! "Le fragole" è plurale → QUANTO COSTANO?' },
                    { label: 'costa', ok: false, msg: 'Con il plurale (le fragole, i quaderni) si usa COSTANO!' },
                    { label: 'costerà', ok: false, msg: 'Al presente plurale la forma corretta è COSTANO!' }
                ]
            },
            {
                prompt: 'Spendi € 3,20 in cartoleria e paghi con una banconota da € 5,00. Quanto resto ricevi?',
                opts: [
                    { label: '€ 1,80 (un euro e ottanta)', ok: true, msg: 'Esatto! 5,00 − 3,20 = € 1,80!' },
                    { label: '€ 2,80 (due euro e ottanta)', ok: false, msg: 'Rifai il calcolo: 3,20 + 1,80 = 5,00!' },
                    { label: '€ 0,80 (ottanta centesimi)', ok: false, msg: 'Manca 1 euro intero: 5,00 − 3,20 = € 1,80!' }
                ]
            }
        ],
        roleplay: {
            title: '🗣️ Parlato a Coppie · Al mercato o in cartoleria',
            a: ['Buongiorno! Cosa desidera oggi?', 'Certo, ecco qui! In tutto sono ___ euro. Ecco lo scontrino e il resto!'],
            b: ['Buongiorno! Vorrei ___ e ___, per favore. Quanto costano?', 'Ecco ___ euro! Grazie mille e buona giornata!']
        }
    };

    /* ========================== LEZIONE 12 ========================== */
    window.PARLA_C30_RICH[12] = {
        game: {
            type: 'lampo',
            title: 'Lampo 50/50 · Trasporti, Meteo e Stagioni',
            sub: 'Chi tocca per primo la risposta esatta sul proprio lato della LIM conquista +2 punti!',
            items: [
                { type: 'intruso', prompt: 'Trova l\'INTRUSO tra i mezzi di trasporto!', cards: [{ icon: '🚌', label: 'Autobus' }, { icon: '🚆', label: 'Treno' }, { icon: '🍞', label: 'Pane', ok: true }, { icon: '🚲', label: 'Bicicletta' }], explain: 'Il pane è un alimento, non un mezzo di trasporto!' },
                { type: 'vf', icons: '🚶 🚌 🏫', statement: 'In italiano si dice «vado a scuola A piedi» e «vado IN autobus».', isTrue: true, explain: 'VERO! Sempre A piedi, ma IN autobus / IN treno / IN bici!' },
                { type: 'intruso', prompt: 'Trova l\'INTRUSO tra le parole del meteo!', cards: [{ icon: '☀️', label: 'Soleggiato' }, { icon: '🌧️', label: 'Pioggia' }, { icon: '❄️', label: 'Neve' }, { icon: '🪑', label: 'Sedia', ok: true }], explain: 'La sedia è un mobile, non un fenomeno meteo!' },
                { type: 'vf', icons: '🎫 🚌 🏙️', statement: 'L\'abbonamento mensile permette di prendere l\'autobus tutto il mese.', isTrue: true, explain: 'VERO! Con l\'abbonamento non devi comprare un biglietto ogni giorno!' }
            ]
        },
        extraVocab: [
            { icon: '🌡️', word: 'Gradi e temperatura', sub: 'Leggere le previsioni', speak: 'Oggi ci sono diciotto gradi, fa fresco ma non piove.' },
            { icon: '🚴', word: 'Pista ciclabile', sub: 'Muoversi in sicurezza', speak: 'Quando vado in bici uso il casco e la pista ciclabile.' }
        ],
        extraDialogue: [
            { who: 'Lin', text: 'Sì, ce l\'ho nella tasca davanti dello zaino! Domani invece il meteo dice sole e 20 gradi.' },
            { who: 'Mateo', text: 'Benissimo! Allora domani veniamo a scuola a piedi sulla pista pedonale!' }
        ],
        ex1Base: [
            {
                prompt: 'Nel dialogo alla fermata, perché Mateo apre l\'ombrello?',
                opts: [
                    { label: 'Perché il cielo è nuvoloso e inizia a piovere', ok: true, msg: 'Esatto! Lin nota le nuvole scure e la pioggia!' },
                    { label: 'Perché nevica forte a ferragosto', ok: false, msg: 'Rileggi la prima battuta: sta iniziando a piovere!' },
                    { label: 'Perché vuole cambiare treno', ok: false, msg: 'Sono alla fermata del bus 12 sotto la pioggia!' }
                ]
            },
            {
                prompt: 'Tra quanti minuti arriva l\'autobus numero 12 sul tabellone?',
                opts: [
                    { label: 'Tra 5 minuti, alle 14:10', ok: true, msg: 'Bravissimo! E scendono alla quarta fermata!' },
                    { label: 'Tra un\'ora, alle 19:00', ok: false, msg: 'Lin legge sul tabellone: arriva tra cinque minuti, alle 14:10!' },
                    { label: 'Non passa più oggi', ok: false, msg: 'Il bus 12 arriva tra cinque minuti!' }
                ]
            }
        ],
        ex1Sfida: [
            {
                prompt: 'Come decidono di andare a scuola domani Lin e Mateo, visto che il meteo prevede sole e 20 gradi?',
                opts: [
                    { label: 'A piedi, lungo il percorso pedonale', ok: true, msg: 'Perfetto! Col bel tempo andare a piedi è sano ed ecologico!' },
                    { label: 'In nave sul mare', ok: false, msg: 'Rileggi l\'ultima battuta di Mateo: vengono a piedi!' },
                    { label: 'Restano a casa tutto il giorno', ok: false, msg: 'Vanno a scuola a piedi approfittando del sole!' }
                ]
            },
            {
                prompt: 'Sul tabellone in stazione leggi: «Treno per Bologna · Binario 3 · 09:45». Cosa fai?',
                opts: [
                    { label: 'Timbri il biglietto e vai al binario 3 prima delle 9:45', ok: true, msg: 'Ottimo! Comportamento preciso e puntuale in stazione!' },
                    { label: 'Vai al binario 9 alle 3:45', ok: false, msg: 'Attenzione a non scambiare binario (3) e orario (09:45)!' },
                    { label: 'Sali senza controllare la destinazione', ok: false, msg: 'Si controlla sempre destinazione, binario e orario!' }
                ]
            }
        ],
        ex2Base: [
            {
                prompt: 'Completa con la preposizione esatta: «Quando c\'è il sole vado ___ piedi, quando piove vado ___ tram.»',
                opts: [
                    { label: 'a / in', ok: true, msg: 'Esatto! A piedi · IN tram / IN autobus / IN treno!' },
                    { label: 'in / a', ok: false, msg: 'Ricorda: sempre A piedi e IN + mezzo di trasporto!' },
                    { label: 'su / con', ok: false, msg: 'La coppia corretta in italiano è A piedi / IN tram!' }
                ]
            },
            {
                prompt: 'Come si chiama il luogo della stazione dove partono e arrivano i treni?',
                opts: [
                    { label: 'Il binario', ok: true, msg: 'Bravissimo! Ogni treno parte dal suo binario numerato!' },
                    { label: 'La libreria', ok: false, msg: 'I treni fermano ai binari della stazione!' },
                    { label: 'Il balcone', ok: false, msg: 'In stazione si aspetta il treno sul marciapiede del binario!' }
                ]
            }
        ],
        ex2Sfida: [
            {
                prompt: 'Quale frase usa correttamente i verbi del meteo e dei trasporti?',
                opts: [
                    { label: 'Oggi c\'è vento forte e piove, perciò prendo l\'autobus.', ok: true, msg: 'Perfetto! C\'è vento, piove, perciò prendo l\'autobus!' },
                    { label: 'Oggi è vento forte e piovono, prendo a autobus.', ok: false, msg: 'Si dice C\'È vento, PIOVE (singolare), PRENDO L\'AUTOBUS!' },
                    { label: 'Oggi ho pioggia e vado in piedi.', ok: false, msg: 'Si dice PIOVE e vado A piedi!' }
                ]
            },
            {
                prompt: 'Scegli il verbo corretto per salire e scendere dai mezzi pubblici: «Salgo alla stazione e ___ alla quarta fermata.»',
                opts: [
                    { label: 'scendo', ok: true, msg: 'Esatto! Salire / Scendere alla fermata!' },
                    { label: 'cucino', ok: false, msg: 'Il contrario di salire sull\'autobus è SCENDERE!' },
                    { label: 'dormo', ok: false, msg: 'Alla tua fermata devi SCENDERE (io scendo)!' }
                ]
            }
        ],
        roleplay: {
            title: '🗣️ Parlato a Coppie · Alla fermata con il meteo di oggi',
            a: ['Ciao! Che tempo fa oggi? Come vieni a scuola di solito?', 'A che ora passa il tuo autobus e a quale fermata scendi?'],
            b: ['Oggi è ___ (oppure: piove / c\'è il sole). Di solito vengo ___!', 'Passa alle ___ e scendo alla fermata di ___!']
        }
    };

    /* ========================== LEZIONE 13 ========================== */
    window.PARLA_C30_RICH[13] = {
        game: {
            type: 'frase',
            title: 'Costruisci la Frase 50/50 · Raccontare Storie',
            sub: 'Riordinate i sintagmi alla LIM per raccontare un episodio al passato prossimo!',
            duels: [
                {
                    level: 'base', theme: '📖 Raccontare al passato',
                    blu: { chunks: [{ t: 'Ieri mattina', r: 'comp' }, { t: 'Sofia', r: 'subj' }, { t: 'ha trovato', r: 'verb' }, { t: 'una chiave in cortile.', r: 'comp' }], order: [2, 0, 3, 1] },
                    red: { chunks: [{ t: 'Alla fine', r: 'comp' }, { t: 'tutta la classe', r: 'subj' }, { t: 'ha giocato', r: 'verb' }, { t: 'una bella partita.', r: 'comp' }], order: [3, 1, 0, 2] }
                },
                {
                    level: 'sfida', theme: '✨ Inizio, sviluppo e finale',
                    blu: { chunks: [{ t: 'All\'improvviso', r: 'comp' }, { t: 'il custode', r: 'subj' }, { t: 'ha sorriso', r: 'verb' }, { t: 'e ha aperto', r: 'verb' }, { t: 'l\'armadietto dei palloni.', r: 'comp' }], order: [4, 2, 0, 3, 1] },
                    red: { chunks: [{ t: 'Domenica scorsa', r: 'comp' }, { t: 'noi', r: 'subj' }, { t: 'siamo andati', r: 'verb' }, { t: 'al museo', r: 'comp' }, { t: 'con i nostri amici.', r: 'comp' }], order: [3, 0, 4, 2, 1] }
                }
            ]
        },
        extraVocab: [
            { icon: '💬', word: 'Dialogo nel racconto', sub: 'Parole tra virgolette', speak: 'Nel racconto le virgolette mostrano le parole dei personaggi.' },
            { icon: '🌟', word: 'Messaggio / Morale', sub: 'Cosa insegna la storia', speak: 'Ogni storia bella lascia un messaggio positivo.' }
        ],
        extraDialogue: [
            { who: 'Riflessione', text: 'Chi erano i protagonisti? Sofia e Omar. Dove? Nel cortile e in segreteria. Quando? Ieri mattina!' },
            { who: 'Morale', text: 'Collaborare e restituire ciò che troviamo aiuta tutta la scuola a stare meglio insieme!' }
        ],
        ex1Base: [
            {
                prompt: 'Nel racconto «La chiave nel cortile», CHI trova la chiave d\'ottone?',
                opts: [
                    { label: 'Sofia, vicino a un albero', ok: true, msg: 'Esatto! Prima della campanella, vicino a un albero!' },
                    { label: 'Il custode, in biblioteca', ok: false, msg: 'È Sofia a trovare la chiave in cortile!' },
                    { label: 'Un compagno di un\'altra città', ok: false, msg: 'La protagonista che trova la chiave è Sofia!' }
                ]
            },
            {
                prompt: 'Di che cosa era la chiave d\'ottone trovata da Sofia e Omar?',
                opts: [
                    { label: 'Dell\'armadietto dei palloni da pallavolo', ok: true, msg: 'Bravissimo! Così tutta la classe ha potuto giocare!' },
                    { label: 'Dell\'autobus numero 12', ok: false, msg: 'Rileggi lo sviluppo 2: era dell\'armadietto dei palloni!' },
                    { label: 'Della casa di Omar', ok: false, msg: 'Era la chiave dell\'armadietto sportivo della scuola!' }
                ]
            }
        ],
        ex1Sfida: [
            {
                prompt: 'Quali sono le 3 domande fondamentali per analizzare qualsiasi storia?',
                opts: [
                    { label: 'Chi (personaggi), Dove (luogo), Quando (tempo)', ok: true, msg: 'Perfetto! Con Chi, Dove e Quando capisci subito la struttura!' },
                    { label: 'Quanto costa, che taglia, che colore', ok: false, msg: 'Quelle sono domande da negozio, non da analisi del testo!' },
                    { label: 'Solo il numero di pagina', ok: false, msg: 'Per capire un racconto servono Chi, Dove, Quando e cosa succede!' }
                ]
            },
            {
                prompt: 'Quale parola-segnale introduce un colpo di scena o un momento inaspettato?',
                opts: [
                    { label: 'All\'improvviso', ok: true, msg: 'Ottimo! "All\'improvviso" crea curiosità e movimento nella storia!' },
                    { label: 'Buonanotte', ok: false, msg: 'Per introdurre una sorpresa nel racconto si usa ALL\'IMPROVVISO!' },
                    { label: 'Per favore', ok: false, msg: '"Per favore" è cortesia: il colpo di scena è ALL\'IMPROVVISO!' }
                ]
            }
        ],
        ex2Base: [
            {
                prompt: 'Completa il passato prossimo regolare: «Ieri io ___ un film bellissimo con mia sorella.»',
                opts: [
                    { label: 'ho guardato', ok: true, msg: 'Esatto! Guardare → ho guardato!' },
                    { label: 'guardo domani', ok: false, msg: 'Con "Ieri" serve il passato: HO GUARDATO!' },
                    { label: 'sono guardato', ok: false, msg: 'Guardare vuole l\'ausiliare AVERE: HO guardato!' }
                ]
            },
            {
                prompt: 'Quale espressione si mette all\'INIZIO di un racconto?',
                opts: [
                    { label: 'Ieri mattina / Un giorno...', ok: true, msg: 'Bravissimo! Situa subito il tempo della storia!' },
                    { label: 'Alla fine...', ok: false, msg: '"Alla fine" chiude il racconto, non lo apre!' },
                    { label: 'Arrivederci...', ok: false, msg: 'Una storia inizia con "Un giorno..." o "Ieri mattina..."!' }
                ]
            }
        ],
        ex2Sfida: [
            {
                prompt: 'Scegli il participio irregolare corretto: «La settimana scorsa noi ___ un racconto e ___ un finale nuovo.»',
                opts: [
                    { label: 'abbiamo letto / abbiamo scritto', ok: true, msg: 'Perfetto! Leggere → letto, scrivere → scritto!' },
                    { label: 'abbiamo legguto / abbiamo scrivuto', ok: false, msg: 'Sono participi irregolari: LETTO e SCRITTO!' },
                    { label: 'siamo letto / siamo scritto', ok: false, msg: 'Leggere e scrivere usano AVERE: abbiamo letto, abbiamo scritto!' }
                ]
            },
            {
                prompt: 'Scegli l\'ausiliare giusto con un verbo di movimento (andare): «Sabato scorso Lucia ___ in biblioteca.»',
                opts: [
                    { label: 'è andata', ok: true, msg: 'Esatto! Con ESSERE il participio concorda con Lucia: È ANDATA!' },
                    { label: 'ha andato', ok: false, msg: 'Andare usa ESSERE e concorda al femminile: È ANDATA!' },
                    { label: 'è andato', ok: false, msg: 'Lucia è femminile singolare: serve È ANDATA!' }
                ]
            }
        ],
        roleplay: {
            title: '🗣️ Parlato a Coppie · Racconto un episodio della mia settimana',
            a: ['Ciao! Che cosa hai fatto di bello ieri o nel fine settimana?', 'E alla fine come è andata? Ti è piaciuto?'],
            b: ['Ieri sono andato/a a ___ e ho ___ con ___.', 'All\'improvviso ___, ma alla fine siamo stati felicissimi!']
        }
    };

    /* ========================== LEZIONE 14 ========================== */
    window.PARLA_C30_RICH[14] = {
        game: {
            type: 'fabbrica',
            title: 'Fabbrica 50/50 · Le Parole dello Studio',
            sub: 'Componete parole di Storia, Geografia e Scienze con le 8 lettere (+1 ⭐)!',
            sets: [
                { letters: ['S', 'T', 'O', 'R', 'I', 'A', 'E', 'L'], goldIdx: 0, sample: 'STORIA / STELLA / SOLE / ARTE' },
                { letters: ['M', 'A', 'P', 'C', 'E', 'I', 'N', 'O'], goldIdx: 0, sample: 'MAPPA / MARE / NOME / CIMA' }
            ]
        },
        extraVocab: [
            { icon: '🖍️', word: 'Evidenziare il concetto', sub: 'Non tutto il foglio!', speak: 'Evidenzia solo le parole chiave più importanti.' },
            { icon: '🗣️', word: 'Rielaborare a voce', sub: 'Parlare con parole tue', speak: 'Ripeti l\'argomento ad alta voce guardando la tua mappa.' }
        ],
        extraDialogue: [
            { who: '5. Parole chiave', text: 'Da questo testo scegliamo 4 parole chiave: SOLE → EVAPORAZIONE → NUVOLE → PIOGGIA.' },
            { who: '6. Esposizione', text: 'Con questa scaletta puoi spiegare il ciclo dell\'acqua in 30 secondi con parole chiare!' }
        ],
        ex1Base: [
            {
                prompt: 'Nel testo scientifico, che cosa trasforma l\'acqua del mare in vapore?',
                opts: [
                    { label: 'Il calore del sole', ok: true, msg: 'Esatto! Il sole riscalda l\'acqua e inizia l\'evaporazione!' },
                    { label: 'La pioggia fredda', ok: false, msg: 'Rileggi il passo 1: è il sole che riscalda l\'acqua!' },
                    { label: 'Le montagne alte', ok: false, msg: 'È il sole che fa evaporare l\'acqua di mari e fiumi!' }
                ]
            },
            {
                prompt: 'Che cosa succede quando il vapore sale in alto dove l\'aria è più fredda?',
                opts: [
                    { label: 'Si trasforma in goccioline e forma le nuvole', ok: true, msg: 'Bravissimo! È la condensazione che forma le nuvole!' },
                    { label: 'Sparisce per sempre nello spazio', ok: false, msg: 'L\'acqua non sparisce: forma le nuvole e poi ritorna giù!' },
                    { label: 'Diventa sabbia calda', ok: false, msg: 'Rileggi il passo 2: si trasforma in goccioline e nuvole!' }
                ]
            }
        ],
        ex1Sfida: [
            {
                prompt: 'A quale materia scolastica appartengono le parole «carta geografica, legenda, pianura, fiume»?',
                opts: [
                    { label: 'Geografia', ok: true, msg: 'Perfetto! Sono le parole chiave fondamentali della Geografia!' },
                    { label: 'Storia', ok: false, msg: 'Storia usa fonti, secoli e linea del tempo: queste sono di Geografia!' },
                    { label: 'Educazione musicale', ok: false, msg: 'Carte, legende e paesaggi appartengono a Geografia!' }
                ]
            },
            {
                prompt: 'Perché quando si studia un paragrafo conviene evidenziare solo 3–4 parole chiave?',
                opts: [
                    { label: 'Perché aiutano la memoria a ricordare i concetti essenziali', ok: true, msg: 'Ottimo! Evidenziare tutto il foglio invece confonde lo sguardo!' },
                    { label: 'Perché così si finisce subito l\'evidenziatore', ok: false, msg: 'Poche parole chiave servono a costruire subito una mappa chiara!' },
                    { label: 'Perché non serve leggere il testo', ok: false, msg: 'Prima si legge con attenzione, poi si scelgono le parole chiave!' }
                ]
            }
        ],
        ex2Base: [
            {
                prompt: 'Quale parola-legame introduce una CAUSA (motivo): «Porto l\'ombrello ___ piove forte»?',
                opts: [
                    { label: 'perché', ok: true, msg: 'Esatto! PERCHÉ spiega il motivo (la causa)!' },
                    { label: 'oppure', ok: false, msg: '"Oppure" indica una scelta: la causa si spiega con PERCHÉ!' },
                    { label: 'prima', ok: false, msg: 'Per spiegare il motivo usa sempre PERCHÉ!' }
                ]
            },
            {
                prompt: 'Quale strumento grafico usa caselle e frecce per collegare le idee di una lezione?',
                opts: [
                    { label: 'La mappa concettuale', ok: true, msg: 'Bravissimo! Caselle + frecce = mappa concettuale!' },
                    { label: 'Lo scontrino', ok: false, msg: 'Per studiare si costruisce una mappa concettuale o uno schema!' },
                    { label: 'Il biglietto del bus', ok: false, msg: 'Lo strumento di studio con frecce è la mappa concettuale!' }
                ]
            }
        ],
        ex2Sfida: [
            {
                prompt: 'Scegli il connettivo di CONSEGUENZA (effetto): «L\'aria in alto è fredda, ___ il vapore forma le nuvole.»',
                opts: [
                    { label: 'quindi / perciò', ok: true, msg: 'Perfetto! QUINDI e PERCIÒ collegano causa → effetto!' },
                    { label: 'perché', ok: false, msg: 'Qui viene prima la causa e poi l\'effetto: serve QUINDI o PERCIÒ!' },
                    { label: 'invece', ok: false, msg: '"Invece" indica un confronto opposto: per l\'effetto usa QUINDI!' }
                ]
            },
            {
                prompt: 'Devi fare una breve esposizione orale di 1 minuto in classe. Come la prepari al meglio?',
                opts: [
                    { label: 'Scrivo una scaletta di 3 punti chiave e provo a voce con calma', ok: true, msg: 'Esatto! Scaletta chiara + prova orale = sicurezza davanti alla classe!' },
                    { label: 'Imparo solo la prima riga a memoria senza capirla', ok: false, msg: 'Capire i concetti chiave e seguire una scaletta funziona molto meglio!' },
                    { label: 'Leggo a testa bassa velocissimo', ok: false, msg: 'Parlare con calma guardando la classe rende chiara l\'esposizione!' }
                ]
            }
        ],
        roleplay: {
            title: '🗣️ Parlato a Coppie · Mini-esposizione guidata (30 secondi)',
            a: ['Buongiorno! Oggi ti presento in 4 passi il ciclo dell\'acqua: prima...', 'Poi in alto..., quindi... e infine l\'acqua torna al mare!'],
            b: ['Bravissimo! Mi ripeti quale parola chiave spiega perché salgono le nuvole?', 'Ottimo! Ora provo a esporre io il mio argomento di ___!']
        }
    };

    /* ========================== LEZIONE 15 ========================== */
    window.PARLA_C30_RICH[15] = {
        game: {
            type: 'lampo',
            title: 'Gran Torneo Finale 50/50 · I 4 Moduli del Corso',
            sub: 'Sfida finale su tutte le 30 ore: chi tocca per primo la risposta esatta vince +2 punti!',
            items: [
                { type: 'intruso', prompt: 'Mod. 1 · Trova l\'INTRUSO tra gli spazi della scuola!', cards: [{ icon: '🏋️', label: 'Palestra' }, { icon: '📚', label: 'Biblioteca' }, { icon: '🍝', label: 'Mensa' }, { icon: '🏖️', label: 'Spiaggia', ok: true }], explain: 'La spiaggia è al mare, non dentro la scuola!' },
                { type: 'vf', icons: '🍽️ 🍎 🍝', statement: 'Mod. 2 · Con un cibo plurale si dice «Mi piacciono molto le mele».', isTrue: true, explain: 'VERO! Singolare = Mi piace · Plurale = Mi piacciono!' },
                { type: 'intruso', prompt: 'Mod. 3 · Trova l\'INTRUSO tra i negozi del quartiere!', cards: [{ icon: '🥖', label: 'Panificio' }, { icon: '✏️', label: 'Cartoleria' }, { icon: '🌧️', label: 'Temporale', ok: true }, { icon: '➕', label: 'Farmacia' }], explain: 'Il temporale è un fenomeno meteo, non un negozio!' },
                { type: 'vf', icons: '🗺️ 🔗 🧪', statement: 'Mod. 4 · «Quindi» e «perciò» introducono una conseguenza logica.', isTrue: true, explain: 'VERO! Causa → Quindi / Perciò → Conseguenza!' }
            ]
        },
        extraVocab: [
            { icon: '🏅', word: 'Fair Play e squadra', sub: 'Crescere insieme', speak: 'Complimenti a tutta la classe per l\'impegno e il fair play!' },
            { icon: '🎓', word: 'Portfolio L2 · 30 Ore', sub: 'Il mio traguardo', speak: 'Oggi celebriamo tutti i progressi fatti in italiano!' }
        ],
        extraDialogue: [
            { who: 'Premiazione', text: 'Complimenti a Squadra Blu e Squadra Rossa: in 30 ore avete costruito un vocabolario enorme!' },
            { who: 'Traguardo', text: 'Ora completate insieme il Portfolio L2 «Cosa so fare in italiano!» e festeggiamo!' }
        ],
        ex1Base: [
            {
                prompt: 'Gran Torneo Base ⭐ · Non hai capito una consegna del docente. Qual è la frase migliore?',
                opts: [
                    { label: 'Scusi prof, può ripetere più piano, per favore?', ok: true, msg: 'Esatto! Cortese, precisa ed efficacissima in classe!' },
                    { label: 'Arrivederci a domani!', ok: false, msg: 'Per chiedere aiuto si dice: Può ripetere più piano, per favore?' },
                    { label: 'Buon appetito!', ok: false, msg: 'Buon appetito si dice prima di mangiare!' }
                ]
            },
            {
                prompt: 'Gran Torneo Base ⭐ · Scegli le parole giuste: «Io ___ dodici anni e vengo a scuola ___ piedi.»',
                opts: [
                    { label: 'ho / a', ok: true, msg: 'Bravissimo! Età con AVERE (ho) + spostamento A piedi!' },
                    { label: 'sono / in', ok: false, msg: 'Ricorda i due trucchi d\'oro: IO HO ... anni · A piedi!' },
                    { label: 'hai / su', ok: false, msg: 'Con IO si usa HO, e con piedi si usa A!' }
                ]
            }
        ],
        ex1Sfida: [
            {
                prompt: 'Gran Torneo Sfida ⭐⭐ · Scegli il plurale e gli accordi perfetti: «Nel nostro corso ___ molti compagni ___.»',
                opts: [
                    { label: 'ci sono / gentili', ok: true, msg: 'Perfetto! CI SONO (plurale) + compagni GENTILI!' },
                    { label: 'c\'è / gentile', ok: false, msg: '"Molti compagni" è plurale: serve CI SONO e GENTILI!' },
                    { label: 'ci sono / gentilo', ok: false, msg: 'Il plurale di gentile è GENTILI!' }
                ]
            },
            {
                prompt: 'Gran Torneo Sfida ⭐⭐ · Spendi € 2,70 in cartoleria e paghi con € 5,00. Quanto resto ricevi?',
                opts: [
                    { label: '€ 2,30 (due euro e trenta)', ok: true, msg: 'STRAORDINARIO! 5,00 − 2,70 = € 2,30!' },
                    { label: '€ 3,30 (tre euro e trenta)', ok: false, msg: 'Controlla il calcolo: 2,70 + 2,30 = 5,00!' },
                    { label: '€ 1,70 (un euro e settanta)', ok: false, msg: 'Rifai la sottrazione: 5,00 − 2,70 = € 2,30!' }
                ]
            }
        ],
        ex2Base: [
            {
                prompt: 'Gran Torneo Base ⭐ · Quale verbo si usa davanti agli sport con la palla (calcio, basket, pallavolo)?',
                opts: [
                    { label: 'Giocare a', ok: true, msg: 'Esatto! Gioco a calcio, gioco a pallavolo!' },
                    { label: 'Mangiare con', ok: false, msg: 'Per gli sport di squadra si usa GIOCARE A!' },
                    { label: 'Dormire in', ok: false, msg: 'Ricorda: GIOCARE A calcio / pallavolo / basket!' }
                ]
            },
            {
                prompt: 'Gran Torneo Base ⭐ · Dove vai se devi comprare un quaderno e una penna?',
                opts: [
                    { label: 'In cartoleria', ok: true, msg: 'Bravissimo! Quaderni e penne si comprano in cartoleria!' },
                    { label: 'In farmacia', ok: false, msg: 'In farmacia ci sono le medicine: i quaderni sono in cartoleria!' },
                    { label: 'Dal fornaio', ok: false, msg: 'Dal fornaio si compra il pane!' }
                ]
            }
        ],
        ex2Sfida: [
            {
                prompt: 'Gran Torneo Sfida ⭐⭐ · Collega causa ed effetto: «Abbiamo lavorato insieme con impegno, ___ oggi parliamo italiano con sicurezza!»',
                opts: [
                    { label: 'perciò / quindi', ok: true, msg: 'MERAVIGLIOSO! Traguardo delle 30 ore centrato al 100%!' },
                    { label: 'oppure', ok: false, msg: 'Per collegare causa → conseguenza usa PERCIÒ o QUINDI!' },
                    { label: 'ieri', ok: false, msg: 'Serve un connettivo di conseguenza: PERCIÒ / QUINDI!' }
                ]
            },
            {
                prompt: 'Gran Torneo Sfida ⭐⭐ · Scegli il passato prossimo corretto: «In questo corso noi ___ nuove parole e ___ molti amici.»',
                opts: [
                    { label: 'abbiamo imparato / abbiamo conosciuto', ok: true, msg: 'Perfetto! Passato prossimo impeccabile e bellissimo traguardo!' },
                    { label: 'abbiamo imparare / siamo conosciuto', ok: false, msg: 'Servono i participi passati con AVERE: abbiamo imparato / abbiamo conosciuto!' },
                    { label: 'siamo imparato / abbiamo conosciamo', ok: false, msg: 'La forma esatta è: abbiamo imparato / abbiamo conosciuto!' }
                ]
            }
        ],
        roleplay: {
            title: '🗣️ Parlato a Coppie · Saluto finale e consigli a un nuovo studente',
            a: ['Qual è la parola o l\'attività che ti è piaciuta di più in queste 30 ore?', 'Che consiglio daresti a un compagno nuovo che arriva l\'anno prossimo?'],
            b: ['Mi è piaciuto tantissimo ___ e ora so parlare di ___!', 'Gli direi: non avere paura di sbagliare, chiedi aiuto e ___!']
        }
    };
})();
