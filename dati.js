/* Dati pubblici del viaggio. Qui NON vanno codici di prenotazione né nominativi: stanno nel file riservato, importato dall'app. */
const SPESE_CAT = [["cibo", "Cibo"], ["trasporti", "Trasporti"], ["ingressi", "Ingressi"], ["shopping", "Shopping"], ["altro", "Altro"]];
const ADULTI = ["uomo", "donna"];
const TUTTI = ["uomo", "donna", "bambina"];
const TRIP = {
  partenza: "2026-12-23T19:10:00",
  organizzatore: "Francesco",
  /* mappa offline: dati scaricati una volta sola dal telefono (nomi con la data della versione); area coperta O,S,E,N; area in cui l'app considera di «essere a Londra» */
  mappa: { url: "https://4everopeth25-byte.github.io/londra-in-tasca-dati/", file: [{ nome: "londra-20261121.pmtiles", byte: 34735695 }, { nome: "pedonale-20261123.bin.gz", byte: 3855055 }], bbox: [-0.25, 51.46, 0.02, 51.57], londra: [-0.6, 51.2, 0.4, 51.75] },
  /* idee approvate da NON mettere nell'itinerario: scelta dell'utente, restano approvate nel database. Parte del titolo, senza accenti e minuscolo. Valore: "tutti" (mai) oppure elenco di indici dei giorni (0 = 23/12). */
  natale: [
    {
      "c": "fare",
      "n": "London Museum a Smithfield",
      "g": 1,
      "t": "Giorno 24",
      "d": "Il nuovo museo della città, aperto a fine novembre: la carrozza del Lord Mayor e oggetti di storia londinese. Orari del 24 da verificare [S].",
      "q": "London Museum, West Smithfield, London EC1A 9PS",
      "f": "Londonist"
    },
    {
      "c": "fare",
      "n": "Mostra «Renoir and Love»",
      "g": 4,
      "t": "Giorno 27",
      "d": "Quaranta dipinti parigini di Renoir alla National Gallery, fino al 31/01/2027. Si abbina alla visita già prenotata alle 10:15: da verificare se serve un biglietto a parte [S].",
      "q": "National Gallery, Trafalgar Square, London WC2N 5DN",
      "f": "Londonist"
    },
    {
      "c": "fare",
      "n": "Gingerbread City",
      "g": 2,
      "t": "Giorno 25",
      "d": "Mini città di pan di zenzero vicino a Covent Garden, con ponti e un trenino, fino al 3 gennaio. Serve prenotare; il 25 potrebbe essere chiusa [S].",
      "q": "Gingerbread City, Covent Garden, London",
      "f": "Londonist"
    },
    {
      "c": "fare",
      "n": "Winter Light, Southbank Centre",
      "g": 2,
      "t": "Giorno 25",
      "d": "Installazioni di luce gratuite, senza prenotazione. Si abbina alla passeggiata di Southbank delle 17:00. Orari del 25 da verificare [S].",
      "q": "Southbank Centre, Belvedere Road, London SE1 8XX",
      "f": "Londonist"
    },
    {
      "c": "fare",
      "n": "Pista di pattinaggio di Somerset House",
      "g": 3,
      "t": "Giorno 26",
      "d": "Pista nel cortile illuminato, aperta nel periodo natalizio. Si può unire alla sosta delle 19:20 sullo Strand, ma serve prenotare e verificare gli orari del 26 [S].",
      "q": "Somerset House, Strand, London WC2R 1LA",
      "f": "Londonist"
    },
    {
      "c": "fare",
      "n": "Battello da Westminster Pier",
      "g": 2,
      "t": "Giorno 25",
      "d": "Crociera sul Tamigi in partenza da Westminster Pier, a due passi dal Big Ben. Il servizio del 25 è tutto da verificare [S].",
      "q": "Westminster Pier, London SW1A 2JH",
      "f": "Londonist"
    },
    {
      "c": "fare",
      "n": "Panto e spettacoli di Natale",
      "g": null,
      "t": "Da scegliere",
      "d": "Londra tra Natale e Capodanno ha The Snowman, lo Schiaccianoci e molti panto. Alcuni sono solo per adulti e non vanno bene per Ludovica. Nessuno è nell'itinerario: serve scegliere un giorno e prenotare.",
      "q": "The Snowman Christmas show London",
      "f": "Londonist"
    },
    {
      "c": "pub",
      "n": "Churchill Arms, Kensington",
      "g": null,
      "t": "Alternativa",
      "d": "Pub famoso per le decorazioni natalizie e floreali. Era già stato indicato come alternativa per la bambina: se ammette i bambini e se è aperto il 26 è da verificare [S].",
      "q": "Churchill Arms, 119 Kensington Church Street, London W8 7LN",
      "f": "Londonist"
    },
    {
      "c": "pub",
      "n": "Miracle on Russell Street",
      "g": 2,
      "t": "Giorno 25",
      "d": "Bar natalizio a tema vicino a Covent Garden. È per adulti: non adatto a Ludovica. Apertura del 25 da verificare [S].",
      "q": "Miracle on Russell Street, Covent Garden, London",
      "f": "Londonist"
    },
    {
      "c": "pub",
      "n": "The George e lo Strand",
      "g": 3,
      "t": "Giorno 26",
      "d": "Il pub della cena del 26. Sullo Strand le luminarie di Natale hanno una storia lunga, raccontata da Londonist: vale una passeggiata prima delle 21:00.",
      "q": "The George, 213 Strand, London WC2R 1AP",
      "f": "Londonist"
    },
    {
      "c": "storia",
      "n": "Albero di Trafalgar Square",
      "g": 2,
      "t": "Giorno 25",
      "d": "L'abete è un dono annuale della Norvegia. È già sul percorso del 25 mattina.",
      "q": "Trafalgar Square, London",
      "f": "Londonist"
    },
    {
      "c": "storia",
      "n": "Passeggiate di Pepys e Dickens",
      "g": 2,
      "t": "Giorno 25",
      "d": "Londonist segnala due visite a piedi il 25 con partenza da Trafalgar Square, sulle tracce di Samuel Pepys e di Charles Dickens. Orari e prenotazione non letti: da verificare [S].",
      "q": "Trafalgar Square, London",
      "f": "Londonist"
    },
    {
      "c": "storia",
      "n": "Peter Pan Cup nella Serpentine",
      "g": null,
      "t": "Hyde Park",
      "d": "Nuotata di Natale dei temerari nel lago di Hyde Park. Non è sul percorso: si vede solo se si passa da lì [S].",
      "q": "The Serpentine, Hyde Park, London",
      "f": "Londonist"
    },
    {
      "c": "storia",
      "n": "Agatha Christie, British Library",
      "g": null,
      "t": "King's Cross",
      "d": "Mostra vicino all'alloggio. Non adatta alla bambina e non sul percorso [S].",
      "q": "British Library, 96 Euston Road, London NW1 2DB",
      "f": "Londonist"
    },
    {
      "c": "natale",
      "n": "Luminarie di Oxford Street",
      "g": 3,
      "t": "Giorno 26",
      "d": "Le luci di Natale della via, con le decorazioni a tema Harry Potter segnalate da Londonist. Si vedono passando dal negozio.",
      "q": "Oxford Street, London W1",
      "f": "Londonist"
    },
    {
      "c": "natale",
      "n": "St Katharine Docks",
      "g": 1,
      "t": "Giorno 24",
      "d": "Il porticciolo accanto alla Tower, con le luci sull'acqua. È sul percorso del 24 pomeriggio.",
      "q": "St Katharine Docks, London E1W 1LA",
      "f": "Londonist"
    }
  ],
  ideeEscluse: { "absurd city": "tutti", "video instagrammabile": "tutti", "avora": "tutti" },
  sintesiVoli: "Andata mer 23/12 alle 19:10 a Stansted, ritorno dom 27/12 alle 20:55 da Luton",
  gruppoDefault: ["Francesco", "Sara", "Rosa", "Giuliano"],
  /* treni per gli aeroporti: orari presi da National Rail il 06/12/2026, per la scheda Viaggio, Spostamenti */
  spostamenti: {
    "fonte": "National Rail, pianificatore ufficiale, consultato il 06/12/2026 per le date del viaggio. Gli operatori possono cambiare l'orario: riguardare tutto nei giorni prima della partenza.",
    "tratte": [
      {
        "id": "andata",
        "titolo": "Da Stansted a Londra",
        "quando": "Mercoledì 23 dicembre",
        "intro": "Il volo Ryanair FR 793 atterra a Stansted alle 20:25. Tra controllo passaporti e ETA, ritiro e cammino fino alla stazione servono di solito 45-60 minuti: le corse realistiche partono dalle 21:15 in poi. L'alloggio è a 77 Caledonian Road, vicino a King's Cross.",
        "stima": "Arrivo a King's Cross stimato: Tottenham Hale più 17 minuti (Victoria line di circa 12 minuti, più cammino); Liverpool Street più 20 minuti (Circle, Hammersmith & City o Metropolitan, più cammino). Poi 10 minuti a piedi fino all'alloggio.",
        "colonne": [
          "Parte da Stansted",
          "Tottenham Hale",
          "Liverpool Street",
          "King's Cross (stima)"
        ],
        "corse": [
          {
            "p": "20:57",
            "a": [
              "21:30",
              "21:45"
            ],
            "kx": [
              "21:47",
              "22:05"
            ],
            "tag": "troppo presto",
            "nota": "Solo se uscite subito dal terminal"
          },
          {
            "p": "21:11",
            "a": [
              "21:45",
              "21:59"
            ],
            "kx": [
              "22:02",
              "22:19"
            ],
            "nota": "Possibile se la fila ai passaporti è breve"
          },
          {
            "p": "21:28",
            "a": [
              "22:00",
              "22:14"
            ],
            "kx": [
              "22:17",
              "22:34"
            ],
            "tag": "consigliata",
            "nota": "La più veloce: 46 minuti per Liverpool Street"
          },
          {
            "p": "21:43",
            "a": [
              "22:15",
              "22:29"
            ],
            "kx": [
              "22:32",
              "22:49"
            ],
            "tag": "consigliata"
          },
          {
            "p": "21:57",
            "a": [
              "22:30",
              "22:44"
            ],
            "kx": [
              "22:47",
              "23:04"
            ]
          },
          {
            "p": "22:11",
            "a": [
              "22:45",
              "22:59"
            ],
            "kx": [
              "23:02",
              "23:19"
            ]
          },
          {
            "p": "22:28",
            "a": [
              "23:00",
              "23:14"
            ],
            "kx": [
              "23:17",
              "23:34"
            ]
          },
          {
            "p": "22:43",
            "a": [
              "23:15",
              "23:30"
            ],
            "kx": [
              "23:32",
              "23:49"
            ]
          },
          {
            "p": "22:58",
            "a": [
              "23:30",
              "23:44"
            ],
            "kx": [
              "23:47",
              "00:04"
            ],
            "tag": "ultima comoda",
            "nota": "Dopo questa la metro è al limite"
          },
          {
            "p": "23:10",
            "a": [
              "23:47",
              "00:03"
            ],
            "kx": [
              "00:04",
              "00:23"
            ],
            "tag": "tardi",
            "nota": "Metro quasi finita, ultimo tratto in taxi"
          }
        ],
        "dopo": "Corse più tarde per Liverpool Street: 23:28 (arrivo 00:20), 23:43 (00:36), 23:58 (00:53), 00:30 (01:21). Sconsigliate: la metro a quell'ora è chiusa o quasi, il taxi da Liverpool Street a Caledonian Road costa circa 15-20 sterline (stima).",
        "costo": "£21 a testa, £42 per 2 adulti (visti il 06/12). Si paga con la carta contactless. La bambina sotto i 5 anni di norma viaggia gratis: da verificare. Metro con la stessa carta.",
        "link": "https://www.nationalrail.co.uk/journey-planner/?type=single&origin=SSD&destination=LST&leavingType=departing&leavingDate=231226&leavingHour=21&leavingMin=00&adults=4&extraTime=0",
        "linkEt": "Apri su National Rail",
        "alt": "Alternativa: Stansted Express fino a Tottenham Hale, poi Victoria line fino a King's Cross. Un cambio solo e meno tempo in metro con i bagagli a mano."
      },
      {
        "id": "ritorno",
        "titolo": "Da Londra a Luton, per il volo di ritorno",
        "quando": "Domenica 27 dicembre",
        "intro": "Il volo Ryanair FR 761 parte da Luton alle 20:55. Il 27 Thameslink e East Midlands Railway fanno un normale servizio domenicale. Da St Pancras si va a Luton Airport Parkway, poi la navetta DART di 4 minuti porta al terminal. Il piano della giornata mette il treno dopo il Natural History Museum, quindi le corse realistiche partono dalle 17:44.",
        "stima": "In aeroporto = arrivo a Luton Airport Parkway più 15 minuti (cammino e attesa della DART, che passa ogni 10 minuti circa). Regola prudente: essere in aeroporto almeno 2 ore prima, cioè entro le 18:55. Ho tralasciato le corse lente da 45 minuti (xx:18 e xx:48).",
        "colonne": [
          "Parte da St Pancras",
          "Luton Parkway",
          "In aeroporto (stima)",
          "Margine prima del volo"
        ],
        "corse": [
          {
            "p": "16:44",
            "mz": "EMR",
            "a": [
              "17:06"
            ],
            "kx": [
              "17:21"
            ],
            "m": "3 h 34",
            "nota": "Solo se saltate il museo"
          },
          {
            "p": "17:14",
            "mz": "EMR",
            "a": [
              "17:36"
            ],
            "kx": [
              "17:51"
            ],
            "m": "3 h 04"
          },
          {
            "p": "17:21",
            "mz": "Thameslink",
            "a": [
              "17:53"
            ],
            "kx": [
              "18:08"
            ],
            "m": "2 h 47"
          },
          {
            "p": "17:44",
            "mz": "EMR",
            "a": [
              "18:06"
            ],
            "kx": [
              "18:21"
            ],
            "m": "2 h 34",
            "tag": "consigliata",
            "nota": "La più realistica dopo il museo"
          },
          {
            "p": "17:51",
            "mz": "Thameslink",
            "a": [
              "18:23"
            ],
            "kx": [
              "18:38"
            ],
            "m": "2 h 17",
            "tag": "consigliata"
          },
          {
            "p": "18:14",
            "mz": "EMR",
            "a": [
              "18:36"
            ],
            "kx": [
              "18:51"
            ],
            "m": "2 h 04",
            "tag": "ultima prudente",
            "nota": "Ultima che arriva con 2 ore di margine"
          },
          {
            "p": "18:21",
            "mz": "Thameslink",
            "a": [
              "18:53"
            ],
            "kx": [
              "19:08"
            ],
            "m": "1 h 47",
            "tag": "al limite"
          },
          {
            "p": "18:44",
            "mz": "EMR",
            "a": [
              "19:06"
            ],
            "kx": [
              "19:21"
            ],
            "m": "1 h 34",
            "tag": "troppo tardi",
            "nota": "Solo se qualcosa va storto"
          }
        ],
        "dopo": "EMR sta per East Midlands Railway (Luton Airport Express, 22 minuti, binario 1 di St Pancras, arrivo al binario 4). Thameslink parte dal binario B e impiega 32 minuti.",
        "costo": "Visti il 06/12 per un adulto: Thameslink £6,50, EMR £7,80 (il prezzo cambia per treno, da £5,70 a circa £11). DART, circa £4,90 a testa (da verificare). La bambina sotto i 5 anni di norma gratis: da verificare. Si paga con la carta contactless.",
        "link": "https://www.nationalrail.co.uk/journey-planner/?type=single&origin=STP&destination=LTN&leavingType=departing&leavingDate=271226&leavingHour=17&leavingMin=30&adults=4&extraTime=0",
        "linkEt": "Apri su National Rail",
        "alt": "Piano di riserva: taxi o auto con app dal King's Cross a Luton, circa un'ora di viaggio, costo da verificare. Conviene solo se il treno salta."
      }
    ]
  },
  alloggio: { testo: "77 Caledonian Road, Islington, Londra, N1 9BT, Regno Unito", q: "77 Caledonian Road, Islington, London N1 9BT, UK", ll: [51.53312, -0.11943] },
  giorni: [
    {
      iso: "2026-12-23", breve: "23 mer", data: "Mercoledì 23 dicembre", titolo: "Arrivo a Stansted e prima sera", mezzo: "transit",
      pianoB: "Stansted Express e metro sono al coperto fino a King's Cross. Con la pioggia cena vicino all'alloggio, senza spostarti.",
      tappe: [
        { ora: "19:10", utc: "2026-12-23T18:10:00Z", durata: 135, nome: "Volo Ryanair FR 793", desc: "Venezia Marco Polo → Londra Stansted, arrivo alle 20:25 (ora di Londra). Carta d'imbarco solo sull'app." },
        { ora: "20:25", nome: "Arrivo a Stansted", desc: "Controllo passaporti e ETA, poi la stazione è a pochi minuti a piedi dal terminal.", q: "Stansted Airport Station", ll: [51.5441, -0.004] },
        { ora: "Poi", nome: "Stansted Express per Liverpool Street", desc: "Circa 46-48 minuti, treni ogni 15 minuti circa fino a tarda sera (orari veri in Viaggio, Spostamenti). Pagamento con carta contactless. Bambini sotto i 5 anni gratis, regola generale da verificare.", costo: "£21 a testa (£42 per 2 adulti, National Rail 06/12)", q: "London Liverpool Street Station", ll: [51.51821, -0.08143] },
        { ora: "Poi", nome: "Metro fino a King's Cross", desc: "Circle, Hammersmith & City o Metropolitan da Liverpool Street, circa 10 minuti. In alternativa si scende a Tottenham Hale (circa 33 minuti dal terminal) e si prende la Victoria line fino a King's Cross: vedi Spostamenti.", q: "King's Cross St Pancras Station", ll: [51.53061, -0.12395] },
        { ora: "~22:30", nome: "Check-in alloggio", desc: "77 Caledonian Road, vicino a King's Cross.", q: "King's Cross Station", ll: [51.53049, -0.12166], casa: true },
        { ora: "Dopo il check-in", nome: "Cena da Dishoom King's Cross", desc: "Il mercoledì chiude alle 23: con l'arrivo verso le 22:30 è stretto. Se non ce la fate, una cena veloce vicino all'alloggio. Accoglie i bambini.", q: "Dishoom King's Cross", ll: [51.53612, -0.12552], vicino: [{"n": "Coal Drops Yard", "t": ["instagrammabile", "locale"], "m": "a due passi", "d": "Le ex rimesse del carbone con i tetti a ventaglio. Il mercatino natalizio di King's Cross chiude alle 22 o alle 23 secondo Time Out, da verificare.", "q": "Coal Drops Yard, London N1C 4DQ"}, {"n": "Granary Square", "t": ["instagrammabile", "bimbi"], "m": "5 minuti a piedi", "d": "Piazza sul canale con i gradini sull'acqua e le fontane, di sera illuminata.", "q": "Granary Square, London N1C 4AA"}] }
      ],
      pub: { nome: "The Parcel Yard", dove: "dentro la stazione di King's Cross", q: "The Parcel Yard King's Cross", ll: [51.53248, -0.1238], alt: "Con la bambina: lo stesso Parcel Yard, che ha un menu bambini, oppure Dishoom." },
      nota: "Non avrete cenato, quindi cena e poi pub, senza orari rigidi. Atterrate a Stansted, non a Luton."
    },
    {
      iso: "2026-12-24", breve: "24 gio", data: "Giovedì 24 dicembre", titolo: "Vigilia: Borough, Tamigi, St Paul's e Tower, poi a casa prima di cena", mezzo: "transit",
      pianoB: "Con la pioggia salta il lungofiume e la passeggiata fino a Tower Bridge: dopo Borough Market e Southwark Cathedral vai a St Paul's e a Leadenhall Market, che ha la copertura. Borough Market è in parte coperto.",
      tappe: [
        { ora: "09:15", nome: "Metro per London Bridge", desc: "Dall'alloggio a King's Cross St Pancras a piedi (10 minuti), poi la Northern line fino a London Bridge, circa 15 minuti.", q: "London Bridge Station", ll: [51.505, -0.0865], mezzo: "transit" },
        { ora: "09:45", nome: "Borough Market", desc: "Colazione e spuntino tra le bancarelle. La vigilia chiude alle 15 e riapre solo il 28 (chiuso dal 25 al 27): per questo è la prima tappa.", q: "Borough Market", ll: [51.50553, -0.0904], vicino: [{"n": "Hay's Galleria", "t": ["instagrammabile"], "m": "6 minuti a piedi", "d": "Galleria vittoriana con la copertura in vetro, affacciata sul Tamigi. Orari della vigilia da verificare.", "q": "Hay's Galleria, Tooley Street, London SE1 2HD"}] },
        { ora: "10:45", nome: "Southwark Cathedral", desc: "Cattedrale gotica accanto al mercato, ingresso libero. Orari della vigilia da verificare.", q: "Southwark Cathedral, London", ll: [51.50613, -0.08962] },
        { ora: "11:15", nome: "Lungofiume: Clink Street, Golden Hinde e Globe", desc: "Passeggiata di circa 1,3 km sul Tamigi: le rovine del palazzo dei vescovi di Winchester, la replica del galeone Golden Hinde e lo Shakespeare's Globe da fuori.", q: "Shakespeare's Globe, Bankside, London", ll: [51.50812, -0.09719], vicino: [{"n": "Spiaggetta di Bankside", "t": ["curioso"], "m": "lungo il tragitto", "d": "Con la bassa marea compare un tratto di riva sul Tamigi dove si cercano oggetti antichi (mudlarking). Dipende dalla marea, da verificare: la fonte è il blog di un hotel.", "q": "Bankside Foreshore, London"}] },
        { ora: "12:00", nome: "Millennium Bridge e Tate Modern", desc: "Il ponte pedonale ha la cupola di St Paul proprio davanti. La Tate Modern si vede da fuori: dal 24 al 26 dicembre di solito è chiusa, da verificare.", q: "Millennium Bridge, London", ll: [51.50989, -0.09851] },
        { ora: "12:30", nome: "Cattedrale di St Paul", desc: "Dentro solo se è aperta ai turisti il 24, da verificare (il 25 è chiusa). Altrimenti da fuori, con Paternoster Square dietro.", q: "St Paul's Cathedral", ll: [51.51379, -0.09845], vicino: [{"n": "London Museum a Smithfield", "t": ["curioso"], "m": "12 minuti a piedi", "d": "Il nuovo museo della città, aperto da fine novembre (Londonist), con la carrozza del Lord Mayor. Orari del 24 da verificare.", "q": "London Museum, West Smithfield, London EC1A 9PS"}, {"n": "One New Change: laghetto e terrazza", "t": ["instagrammabile", "gratis"], "m": "3 minuti a piedi", "d": "All'angolo con Cannon Street un laghetto riflettente dove fotografare la cupola. La terrazza sul tetto dovrebbe essere gratuita, orari del 24 da verificare.", "q": "One New Change, London EC4M 9AF"}, {"n": "Postman's Park", "t": ["curioso", "locale", "gratis"], "m": "6 minuti verso nord", "d": "Piccolo parco con il Memorial to Heroic Self-Sacrifice: targhe in ceramica per persone comuni morte salvando altri. La maggior parte dei turisti passa oltre.", "q": "Postman's Park, London EC1A 4DT"}, {"n": "Christchurch Greyfriars", "t": ["locale", "gratis"], "m": "6 minuti a piedi", "d": "Giardino silenzioso al posto di una grande chiesa distrutta nella guerra, di solito quasi vuoto.", "q": "Christchurch Greyfriars Church Garden, London EC1A 7BA"}] },
        { ora: "13:15", nome: "Pranzo in zona St Paul's", desc: "Un pub o un locale tra St Paul's e Cheapside, aperti la vigilia da verificare.", q: "Cheapside, London", ll: [51.51391, -0.09289] },
        { ora: "14:15", nome: "Royal Exchange e Mansion House", desc: "Si passa da Bank: le facciate neoclassiche e le luci della City.", q: "Royal Exchange, London", ll: [51.51365, -0.087] },
        { ora: "14:40", nome: "Leadenhall Market", desc: "Luci e decorazioni sotto la copertura in vetro. I negozi la vigilia chiudono presto (circa le 15 o le 16, da verificare): è passato prima del Monument. Il 25 e il 26 è chiuso.", q: "Leadenhall Market", ll: [51.51273, -0.0834], vicino: [{"n": "Bull's Head Passage", "t": ["curioso", "instagrammabile"], "m": "dentro il mercato", "d": "Il vicolo del mercato dove nel film di Harry Potter c'è l'ingresso del Paiolo Magico.", "q": "Bull's Head Passage, London EC3V 1LU"}, {"n": "Lloyd's Building e Gherkin", "t": ["curioso"], "m": "2 minuti a piedi", "d": "Il palazzo con tubi e scale all'esterno e, poco oltre, il Gherkin. Si guardano da fuori.", "q": "Lloyd's Building, 1 Lime Street, London EC3M 7HA"}] },
        { ora: "15:10", nome: "Monument", desc: "La colonna di 61 metri ricorda il grande incendio del 1666. Da fuori.", q: "The Monument, Fish Street Hill, London", ll: [51.51014, -0.08595], vicino: [{"n": "St Dunstan in the East", "t": ["instagrammabile", "curioso", "gratis"], "m": "5 minuti verso la Tower", "d": "Chiesa di Wren bombardata nel Blitz, oggi giardino con la torre e l'edera sulle mura.", "q": "St Dunstan in the East, London EC3R 5DD"}] },
        { ora: "15:45", nome: "Tower of London e Tower Bridge, solo da fuori", desc: "La Tower è chiusa il 24, 25 e 26 dicembre. Il tramonto è verso le 15:55: il ponte con la luce di fine giornata.", q: "Tower Bridge", ll: [51.50554, -0.07537], vicino: [{"n": "St Katharine Docks", "t": ["instagrammabile", "locale"], "m": "5 minuti a piedi", "d": "Piccolo porto turistico accanto alla Tower, con barche e pub sul bacino. Tranquillo anche nei giorni di festa.", "q": "St Katharine Docks, London E1W 1LA"}] },
        { ora: "16:30", nome: "Metro da Tower Hill a King's Cross", desc: "Circle o Hammersmith & City line, circa 20 minuti. Da qui si va a casa.", q: "Tower Hill station, London", ll: [51.50985, -0.0767], mezzo: "transit" },
        { ora: "17:00", nome: "A casa: riposo, doccia e cambio", desc: "Un paio d'ore per lavarsi e cambiarsi con calma prima della cena.", q: "King's Cross Station", ll: [51.53049, -0.12166], casa: true },
        { ora: "19:25", nome: "Taxi per Olympia", desc: "Dall'alloggio a Olympia sono circa 9 km: 35-45 minuti con il traffico della vigilia. Partire non oltre le 19:30.", q: "Pillar Hall, 5 Olympia Way, London W14 0EY", ll: [51.49731, -0.21072], mezzo: "driving" },
        { ora: "20:15", nome: "Cena da Idalia, Pillar Hall", desc: "5 Olympia Way, London W14 0EY. Tavolo per 5. Tolleranza di 15 minuti sul ritardo.", q: "Idalia, Pillar Hall, 5 Olympia Way, London W14 0EY", ll: [51.49731, -0.21072] },
        { ora: "22:30", nome: "Taxi di rientro", desc: "Ritorno all'alloggio.", q: "King's Cross Station", ll: [51.53049, -0.12166], casa: true, mezzo: "driving" }
      ],
      pub: null,
      nota: "Giornata spostata a est e anticipata: i mercati (Borough chiude alle 15, Leadenhall presto) e la City sono qui perché dal 25 al 27 sono chiusi. Con Ludovica niente pub la sera della vigilia. Per il 25 conviene fare la spesa oggi, nel pomeriggio o al rientro."
    },
    {
      iso: "2026-12-25", breve: "25 ven", data: "Venerdì 25 dicembre", titolo: "Natale a Londra: Westminster, pranzo a Hampstead, luminarie e Southbank", mezzo: "walking",
      pianoB: "Il 25 quasi tutto è chiuso: con la pioggia forte accorcia il giro e prendi un taxi tra una tappa e l'altra (di solito circolano, da verificare). L'Abbey, per la messa, è al coperto. Il pranzo da Wilde è al chiuso. Con pioggia forte salta la passeggiata sul Tamigi e dopo il pranzo si può andare direttamente alla cena, con una pausa in un locale aperto.",
      tappe: [
        { ora: "08:15", nome: "Partenza dall'alloggio", desc: "Si va a piedi: oggi non circolano metro, treni e bus TfL. Fino all'Abbey sono circa 5,5 km passando da Bloomsbury e Covent Garden; un taxi fino all'Abbey toglie 5 km alla giornata.", q: "King's Cross Station", ll: [51.53049, -0.12166], casa: true },
        { ora: "08:35", nome: "Russell Square", desc: "Giardini e fontana, tranquilli la mattina di Natale.", q: "Russell Square, London", ll: [51.52305, -0.12425], vicino: [{"n": "Lamb's Conduit Street", "t": ["locale"], "m": "10 minuti a piedi", "d": "Via di botteghe indipendenti e pub vittoriani, considerata un segreto di Bloomsbury. Il 25 è tutto chiuso: vale per l'atmosfera, non per i negozi.", "q": "Lamb's Conduit Street, London WC1N 3NG"}, {"n": "Coram's Fields", "t": ["bimbi"], "m": "12 minuti a piedi", "d": "Parco giochi di 7 acri, gli adulti entrano solo se accompagnati da un bambino. Orari del 25 da verificare.", "q": "Coram's Fields, London WC1N 1DN"}] },
        { ora: "08:50", nome: "British Museum, solo da fuori", desc: "Il colonnato e il cortile d'ingresso. Il museo è chiuso.", q: "British Museum, Great Russell Street, London", ll: [51.51931, -0.12671] },
        { ora: "09:15", nome: "Covent Garden", desc: "La piazza con le decorazioni natalizie, vuota e silenziosa al mattino.", q: "Covent Garden Piazza, London", ll: [51.51201, -0.12181], vicino: [{"n": "Gingerbread City", "t": ["bimbi", "curioso"], "m": "10 minuti a piedi", "d": "Mini città di pan di zenzero con ponti e un trenino, aperta fino al 3 gennaio (fonte Londonist). Serve prenotare e il 25 potrebbe essere chiusa: da verificare.", "q": "Gingerbread City, Covent Garden, London"}, {"n": "Miracle on Russell Street", "t": ["locale", "curioso"], "m": "3 minuti a piedi", "d": "Bar natalizio a tema, per adulti: non adatto a Ludovica. Apertura del 25 da verificare.", "q": "Miracle on Russell Street, Covent Garden, London"}, {"n": "Neal's Yard", "t": ["instagrammabile"], "m": "6 minuti a piedi", "d": "Cortile pedonale con le facciate colorate, a Natale con albero e luci. Ingressi da Monmouth Street e Short's Gardens.", "q": "Neal's Yard, London WC2H 9DP"}, {"n": "Seven Dials", "t": ["curioso"], "m": "5 minuti a piedi", "d": "Incrocio di vie attorno a una colonna con sei quadranti solari, con vicoli e luci tutto intorno.", "q": "Seven Dials, London WC2H 9HD"}, {"n": "Cecil Court", "t": ["curioso"], "m": "10 minuti a piedi", "d": "Vicolo vittoriano di librerie antiquarie, detto la Diagon Alley di Londra. Il 25 è chiuso, si guardano le vetrine.", "q": "Cecil Court, London WC2N 4HE"}, {"n": "The Lamb & Flag", "t": ["curioso", "locale"], "m": "5 minuti a piedi", "d": "Pub dall'aria dickensiana in un vicolo di Rose Street. Apertura del 25 e ingresso per la bambina da verificare.", "q": "The Lamb and Flag, 33 Rose Street, London WC2E 9EB"}] },
        { ora: "09:40", nome: "Trafalgar Square", desc: "Albero di Natale norvegese e colonna di Nelson, con la National Gallery sullo sfondo.", q: "Trafalgar Square", ll: [51.50806, -0.12801], vicino: [{"n": "Passeggiate di Pepys e Dickens", "t": ["curioso"], "m": "partenza dalla piazza", "d": "Londonist segnala due visite a piedi il giorno di Natale con partenza da Trafalgar Square, sulle tracce di Pepys e di Dickens. Orari e prenotazione non letti: da verificare.", "q": "Trafalgar Square, London"}, {"n": "Albero di Natale e Quarto Plinto", "t": ["curioso", "gratis"], "m": "sul posto", "d": "L'albero è un abete norvegese donato ogni anno. Sul quarto basamento c'è un'opera contemporanea che cambia.", "q": "Fourth Plinth, Trafalgar Square, London WC2N 5DN"}] },
        { ora: "10:00", nome: "Whitehall e Horse Guards", desc: "Si scende lungo Whitehall: Downing Street dal cancello, le guardie a cavallo di Horse Guards.", q: "Horse Guards Parade, London", ll: [51.50466, -0.12826], vicino: [{"n": "Cancello di Downing Street", "t": ["curioso", "gratis"], "m": "2 minuti a piedi", "d": "La via del primo ministro si guarda dal cancello su Whitehall, non si entra.", "q": "Downing Street, London SW1A 2AA"}] },
        { ora: "10:30", nome: "Westminster Abbey, messa cantata di Natale", desc: "Messa cantata di Natale con i cori. Gratuita ma con prenotazione obbligatoria sul sito dell'Abbey. In alternativa la Santa Comunione delle 8:00 e il Vespro delle 15:00 non richiedono prenotazione. La visita turistica il 25 è chiusa. Arrivare verso le 10:10.", q: "Westminster Abbey", ll: [51.4994, -0.12739], costo: "gratis" },
        { ora: "11:40", nome: "Big Ben e Parliament Square", desc: "Le statue di Churchill e Mandela in Parliament Square e il Palazzo di Westminster dal ponte.", q: "Big Ben", ll: [51.5007, -0.12457], vicino: [{"n": "Battello dal Westminster Pier", "t": ["bimbi", "curioso"], "m": "3 minuti a piedi", "d": "Crociera sul Tamigi in partenza da Westminster Pier. Il servizio del 25 è da verificare.", "q": "Westminster Pier, London SW1A 2JH"}, {"n": "Victoria Tower Gardens", "t": ["locale", "bimbi", "gratis"], "m": "8 minuti a piedi", "d": "Parco lungo il Tamigi dietro il Parlamento, con i Borghesi di Calais e la vista sulla Victoria Tower. Di solito quasi vuoto.", "q": "Victoria Tower Gardens, London SW1P 3JA"}] },
        { ora: "11:55", nome: "St James's Park", desc: "Il lago con i pellicani e la vista su Horse Guards: una sosta con la merenda.", q: "St James's Park, London", ll: [51.50313, -0.13317], vicino: [{"n": "Blue Bridge e i pellicani", "t": ["curioso", "bimbi", "gratis"], "m": "dentro il parco", "d": "Dal ponte si vedono Buckingham Palace da una parte e Horse Guards dall'altra. Nel parco vivono i pellicani.", "q": "Blue Bridge, St James's Park, London"}] },
        { ora: "12:10", nome: "Buckingham Palace", desc: "Il Victoria Memorial e i cancelli. Il cambio della guardia non c'è tutti i giorni, da verificare.", q: "Buckingham Palace", ll: [51.50083, -0.143] },
        { ora: "12:30", nome: "Uber da Buckingham Palace a Hampstead", desc: "Il 25 niente metro né bus: Uber o taxi, circa 12 km e 40 minuti con le strade vuote, stima da verificare (circa 25-35 sterline). Prenotare l'auto con l'app per tempo e partire non oltre le 12:30: il tavolo è alle 13:15.", q: "Wilde Hampstead The Oren, 120 West Heath Road, London NW3 7TU", ll: [51.5605, -0.196], mezzo: "driving" },
        { ora: "13:15", nome: "Pranzo di Natale da Wilde, Hampstead", desc: "The Oren, 120 West Heath Road, NW3 7TU (coordinate approssimate). Christmas Day Lunch a 75 sterline a persona, a menu fisso, tavolo per 5 su OpenTable alle 13:15 (l'altro orario libero è 12:30). Valutazione 4.8 su 36 recensioni; la descrizione parla di «ambiente caldo e festivo». PRENOTARE subito e leggere le condizioni di pagamento. Da chiedere: il menu del giorno (non l'ho letto), il menu bambini per Ludovica, la durata del tavolo. Telefono per eventi: 020 3479 2713.", q: "Wilde Hampstead The Oren, 120 West Heath Road, London NW3 7TU", ll: [51.5605, -0.196], costo: "75 £ a persona" },
        { ora: "15:15", nome: "Uber per Piccadilly Circus", desc: "Circa 11 km e 35 minuti con le strade vuote. Stima della corsa da verificare (circa 25-35 sterline). Dopo il pranzo si riparte con le luminarie.", q: "Piccadilly Circus", ll: [51.51014, -0.13394], mezzo: "driving" },
        { ora: "15:50", nome: "Piccadilly Circus", desc: "Gli schermi luminosi e la fontana di Eros. I negozi sono chiusi: si cammina solo tra le luci.", q: "Piccadilly Circus", ll: [51.51014, -0.13394] },
        { ora: "16:10", nome: "Regent Street e Carnaby Street, solo luminarie", desc: "Gli angeli di luce di Regent Street e le luminarie di Carnaby, a passeggio. I negozi sono chiusi: non si entra da nessuna parte.", q: "Carnaby Street, London", ll: [51.51301, -0.13867], vicino: [{"n": "Liberty London", "t": ["instagrammabile"], "m": "3 minuti a piedi", "d": "La facciata in legno stile Tudor di Great Marlborough Street. Chiuso il 25, si guarda da fuori.", "q": "Liberty London, Regent Street, London W1B 5AH"}, {"n": "Kingly Court", "t": ["locale", "instagrammabile"], "m": "3 minuti a piedi", "d": "Cortile di ristoranti su tre piani dietro Carnaby Street. Apertura del 25 da verificare.", "q": "Kingly Court, London W1B 5PW"}, {"n": "Murale di Broadwick Street", "t": ["curioso", "gratis"], "m": "5 minuti a piedi", "d": "Murale del 1991 che celebra i personaggi e i locali di Soho.", "q": "Broadwick Street mural, Soho, London"}] },
        { ora: "16:40", nome: "Goodwin's Court", desc: "Facoltativa: il vicolo ottocentesco con le lanterne a gas, vicino a St Martin's Lane.", q: "Goodwins Court, London", ll: [51.51095, -0.12633] },
        { ora: "17:00", nome: "Hungerford Bridge e Southbank", desc: "Dal tramonto (circa le 16) il Tamigi si accende: dal ponte pedonale accanto a Charing Cross si vede la riva con Big Ben e il London Eye illuminati. Passeggiata sulla riva sud, le luminarie sono accese anche il 25.", q: "Hungerford Bridge, London", ll: [51.50745, -0.12010], vicino: [{"n": "Winter Light, Southbank Centre", "t": ["instagrammabile", "gratis"], "m": "sulla riva sud", "d": "Installazioni di luce gratuite e senza prenotazione (Londonist). Orari del 25 da verificare.", "q": "Southbank Centre, Belvedere Road, London SE1 8XX"}, {"n": "Jubilee Gardens", "t": ["bimbi", "gratis"], "m": "10 minuti a piedi", "d": "Giardino ai piedi del London Eye, con prato e panchine per una sosta con la bambina.", "q": "Jubilee Gardens, London SE1 7PB"}] },
        { ora: "17:40", nome: "London Eye da fuori", desc: "La ruota illuminata, vista dalla riva. Il 25 le corse sono chiuse o da verificare: si guarda soltanto.", q: "London Eye", ll: [51.50335, -0.11957] },
        { ora: "17:55", nome: "BrewDog Waterloo (sosta, da confermare)", desc: "Unit G, Waterloo Station, SE1 7BH, a circa 800 metri dal London Eye. Il bar più grande del Regno Unito, con birre artigianali, hamburger e pizza, scivolo, bowling e ping pong. Bambini ammessi fino alle 21:00, con fasciatoio e parcheggio passeggini. DA CONFERMARE: gli orari del 25/12 non sono pubblicati, il locale potrebbe essere chiuso o ridotto. Se è chiuso si salta la sosta. Sito: https://brewdog.com/pages/bars/waterloo", q: "BrewDog Waterloo, Unit G, Waterloo Station, London SE1 7BH", ll: [51.50385, -0.11265], k: "brewdog-waterloo", durata: 30 },
        { ora: "19:00", nome: "Cena a Chinatown", desc: "Dal BrewDog si va in taxi (10 minuti) o a piedi sul ponte di Hungerford (circa 2 km). Chinatown è il quartiere più sicuro per cenare il 25: i ristoranti di Gerrard Street e dintorni risultano aperti a Natale (Londonist, da riconfermare per il 2026). Cucina asiatica ammessa. Tavolo per 5 da prenotare per telefono o sul sito del locale: non ho verificato un sito ufficiale, quindi il locale va scelto e confermato prima.", q: "Gerrard Street, Chinatown, London W1D", ll: [51.51130, -0.13160], costo: "da pagare al locale" },
        { ora: "21:00", nome: "Taxi di rientro", desc: "Metro e bus non circolano il 25: si torna in taxi fino all'alloggio. Stima circa 15-20 sterline dal centro, da verificare. Si può chiamare con un'app o fermare in strada.", q: "King's Cross Station", ll: [51.53049, -0.12166], casa: true, mezzo: "driving" }
      ],
      pub: null,
      nota: "Giornata lunga, fuori fino a dopo cena: circa 14 km a piedi con la bambina; con gli Uber a Hampstead e a Piccadilly scendono a circa 8. Le tappe facoltative (Regent Street e Carnaby, Goodwin's Court, London Eye) si possono togliere e si può dare una pausa a Ludovica nel pomeriggio. Rientro in taxi alle 21 circa. Niente negozi né mercati: Borough, Covent Garden e Leadenhall sono chiusi, restano luminarie, parchi, chiese e Chinatown. Pub quasi tutti chiusi. Spesa da fare il 24."
    },
    {
      iso: "2026-12-26", breve: "26 sab", data: "Sabato 26 dicembre", titolo: "Boxing Day: Harrods, Albert Hall, Notting Hill, Harry Potter Shop, Fortnum & Mason e Sky Garden", mezzo: "transit",
      pianoB: "Harrods è tutto al coperto e ha ristoranti dentro: con la pioggia fermati lì e salta Notting Hill. L'Harry Potter Shop, Fortnum & Mason e lo Sky Garden sono al chiuso.",
      tappe: [
        { ora: "09:00", nome: "Binario 9¾", desc: "Foto gratuita a King's Cross, a due passi dall'alloggio.", q: "Platform 9 3/4 King's Cross", ll: [51.53219, -0.12391], costo: "gratis", vicino: [{"n": "Coal Drops Yard", "t": ["instagrammabile"], "m": "5 minuti a piedi", "d": "Luci e mercatino di Natale di King's Cross. Il sabato è aperto fino alle 23 secondo Time Out, da verificare per il 26.", "q": "Coal Drops Yard, London N1C 4DQ"}, {"n": "Granary Square e Regent's Canal", "t": ["locale", "bimbi"], "m": "7 minuti a piedi", "d": "Gradini sul canale e fontane, poi la passeggiata lungo l'acqua.", "q": "Granary Square, London N1C 4AA"}] },
        { ora: "09:45", nome: "Piccadilly line per Knightsbridge", desc: "Da King's Cross circa 20 minuti. Il 26 la metro ha orario ridotto.", q: "Knightsbridge Station, London", ll: [51.5015, -0.1605], mezzo: "transit" },
        { ora: "10:15", nome: "Harrods", desc: "Knightsbridge. Orari del Boxing Day da verificare (una fonte dice 10-21, un'altra 11-20), saldi e code.", q: "Harrods, 87-135 Brompton Road, London SW1X 7XL", ll: [51.49921, -0.16299], vicino: [{"n": "Beauchamp Place", "t": ["locale"], "m": "8 minuti a piedi", "d": "Via di boutique e ristoranti dietro Harrods. Cosa è aperto il 26 da verificare.", "q": "Beauchamp Place, London SW3 1NG"}, {"n": "Brompton Oratory", "t": ["curioso", "gratis"], "m": "8 minuti a piedi", "d": "Interno tra i più belli delle chiese cattoliche inglesi, con la navata più larga di quella di St Paul. Vicino al V&A, bastano venti minuti.", "q": "Brompton Oratory, Brompton Road, London SW7 2RP"}] },
        { ora: "12:30", nome: "Pranzo veloce: street food", desc: "Qualcosa di rapido e poco costoso da mangiare camminando, circa 8-12 sterline a persona [S]: panini, pizza al taglio, kebab o take-away tra Knightsbridge e Kensington High Street, da mangiare su una panchina di Hyde Park. Non ho verificato nomi aperti il 26: si sceglie sul posto. Evitare le sale di Harrods, più care e lente.", q: "Brompton Road, London", ll: [51.4995, -0.1625], costo: "circa 10 sterline a testa" },
        { ora: "13:30", nome: "Royal Albert Hall e Albert Memorial", desc: "Attraverso Hyde Park (1,5 km) fino ai due monumenti vittoriani di Kensington Gore. Da qui si prosegue a piedi per Kensington Gardens fino a Notting Hill (circa 2,4 km).", q: "Royal Albert Hall, London", ll: [51.50101, -0.17741], vicino: [{"n": "Diana Memorial Playground", "t": ["bimbi", "gratis"], "m": "10 minuti a piedi", "d": "Parco giochi a tema Peter Pan, con nave dei pirati, spiaggia e tende. Orari invernali da verificare.", "q": "Diana Memorial Playground, Kensington Gardens, London W2 4RU"}, {"n": "Statua di Peter Pan", "t": ["curioso", "bimbi"], "m": "12 minuti a piedi", "d": "La statua di George Frampton del 1912, vicino al lago.", "q": "Peter Pan statue, Kensington Gardens, London"}, {"n": "Round Pond", "t": ["locale"], "m": "12 minuti a piedi", "d": "Stagno circolare davanti a Kensington Palace.", "q": "Round Pond, Kensington Gardens, London"}] },
        { ora: "14:30", nome: "Notting Hill: case colorate e Portobello Road", desc: "Chepstow Villas e le vie con le case pastello, poi Portobello Road. Il mercato il 26 è chiuso, da verificare: si vede la via senza bancarelle. Si arriva a piedi attraverso Kensington Gardens.", q: "Portobello Road, London", ll: [51.51634, -0.20532], vicino: [{"n": "Lancaster Road", "t": ["instagrammabile"], "m": "5 minuti dal Portobello", "d": "La via con le case più colorate. Sono case private: rispetto e poco rumore. Alcuni residenti hanno dipinto di nero le facciate per scoraggiare i fotografi.", "q": "Lancaster Road, London W11 1QS"}, {"n": "Hillgate Place e Farm Place", "t": ["instagrammabile"], "m": "vicino a Notting Hill Gate", "d": "Vicoli con file di case colorate, tra cui la porta rosa di Farm Cottage.", "q": "Farm Place, London W8 7SX"}, {"n": "Elgin Crescent", "t": ["locale", "instagrammabile"], "m": "5 minuti a piedi", "d": "Meno affollata di Lancaster Road, con case più sobrie.", "q": "Elgin Crescent, London W11 2JA"}, {"n": "St Luke's Mews", "t": ["curioso"], "m": "10 minuti a piedi", "d": "La casa rosa del film Love Actually.", "q": "St Luke's Mews, London W11 1DF"}, {"n": "Churchill Arms", "t": ["curioso", "locale"], "m": "10 minuti a piedi", "d": "Pub di Kensington Church Street coperto di fiori e di decorazioni a Natale. Ingresso per la bambina da verificare.", "q": "Churchill Arms, 119 Kensington Church Street, London W8 7LN"}] },
        { ora: "15:00", nome: "Central line per Tottenham Court Road", desc: "Da Notting Hill Gate a Tottenham Court Road circa 15 minuti, poi 5 minuti a piedi. Linee ridotte il 26, da verificare.", q: "Notting Hill Gate Station, London", ll: [51.50913, -0.1961], mezzo: "transit" },
        { ora: "15:20", nome: "Harry Potter Shop, Oxford Street", desc: "134-140 Oxford Street (The Ribbon), aperto dal 4 novembre 2026: due piani ispirati a Diagon Alley. Entrare è gratuito. Orari del Boxing Day non trovati, da verificare. Posizione sulla mappa approssimata.", q: "Harry Potter Shop, 134-140 Oxford Street, London", ll: [51.5160, -0.1330], costo: "gratis", vicino: [{"n": "Luminarie di Oxford Street", "t": ["instagrammabile", "gratis"], "m": "sulla strada", "d": "Le luci di Natale della via, con le decorazioni a tema Harry Potter segnalate da Londonist: si vedono anche il 26 sera.", "q": "Oxford Street, London W1"}] },
        { ora: "16:10", nome: "Fortnum & Mason, Piccadilly", desc: "Grande magazzino del tè e delle specialità, dal 1707, con le vetrine di Natale. Idea approvata dal gruppo. A 20 minuti a piedi dal negozio di Harry Potter. Orari del Boxing Day da verificare (la vigilia chiude alle 17).", q: "Fortnum & Mason, 181 Piccadilly, London", ll: [51.50819, -0.13814], idea: true, vicino: [{"n": "Piccadilly Arcade", "t": ["instagrammabile"], "m": "2 minuti a piedi", "d": "Galleria coperta di negozi di lusso, di fronte alla Burlington Arcade.", "q": "Piccadilly Arcade, London SW1Y 6NH"}, {"n": "Hatchards", "t": ["curioso"], "m": "2 minuti a piedi", "d": "Libreria in Piccadilly dal 1797, con le vetrine natalizie.", "q": "Hatchards, 187 Piccadilly, London W1J 9LE"}] },
        { ora: "16:55", nome: "Metro per Bank e Sky Garden", desc: "Da Piccadilly Circus a Bank circa 25 minuti (Piccadilly line fino a Holborn, poi Central line), poi 12 minuti a piedi fino a Fenchurch Street. Linee ridotte il 26, da verificare.", q: "Piccadilly Circus Station, London", ll: [51.50986, -0.13422], mezzo: "transit" },
        { ora: "17:30", nome: "Sky Garden", desc: "20 Fenchurch Street. Ingresso gratuito con biglietto da prenotare in anticipo (vedi i promemoria): orari del 26 e chiusure da controllare sul sito. Arrivare 15 minuti prima.", q: "Sky Garden, 20 Fenchurch Street, London", ll: [51.51127, -0.08354], costo: "gratis con prenotazione" },
        { ora: "18:45", nome: "Metro da Monument a Temple", desc: "District o Circle line, circa 12 minuti, poi 10 minuti a piedi fino allo Strand. Linee ridotte il 26, da verificare.", q: "Monument Station, London", ll: [51.51048, -0.08628], mezzo: "transit" },
        { ora: "19:20", nome: "Strand e Somerset House", desc: "Il cortile di Somerset House con le luci e la pista di pattinaggio (se aperta il 26) e le luminarie dello Strand. Sosta con uno spuntino leggero per Ludovica: il pub è alle 21:00 e i bambini non possono restare dopo quell'ora. Dal cortile al George sono circa 10 minuti a piedi.", q: "Somerset House, Strand, London WC2R 1LA", ll: [51.51101, -0.11729], durata: 90 },
        { ora: "21:00", nome: "Cena al pub: The George, Strand", desc: "213 Strand, WC2R 1AP, tel. 020 7353 9638. Tavolo per 5 prenotato su OpenTable per il menu del pub (Pub Menu). ATTENZIONE: i bambini non sono ammessi dopo le 21:00, quindi Ludovica non può restare: va chiesto al locale, o va spostato il tavolo prima delle 21 o resta qualcuno con lei. La carta di credito garantisce la prenotazione: se si annulla meno di 3 giorni prima, 10 sterline a persona. Modifiche online fino a 3 giorni prima. Tavolo tenuto 2 ore e 30. Posizione sulla mappa approssimata. Sito: https://www.georgeinthestrand.com/", q: "The George, 213 Strand, London WC2R 1AP", ll: [51.51376, -0.11332], costo: "da pagare al locale", durata: 120 },
        { ora: "23:00", nome: "Taxi di rientro", desc: "Ritorno all'alloggio.", q: "King's Cross Station", ll: [51.53049, -0.12166], casa: true, mezzo: "driving" }
      ],
      pub: { nome: "The George", dove: "Strand", q: "The George, 213 Strand, London WC2R 1AP", ll: [51.51376, -0.11332], alt: "Con la bambina: dopo le 21:00 non è ammessa, chiedere al locale o anticipare il tavolo." },
      nota: "Metro ridotta e Elizabeth line ferma. Giornata dei negozi aperti: Harrods, Harry Potter Shop e Fortnum & Mason, tutti con orari del Boxing Day da verificare. Kensington Gardens è stato tolto per fare posto a Fortnum & Mason (idea approvata). Portobello Market il 26 è chiuso. Lo Sky Garden è qui, di sera, perché il 24 si torna a casa a cambiarsi. La cena è al The George alle 21: il pranzo è veloce e lo spuntino per Ludovica va fatto prima. Moonshine Saloon è tolto (solo maggiorenni, non compatibile con il pub alle 21)."
    },
    {
      iso: "2026-12-27", breve: "27 dom", data: "Domenica 27 dicembre", titolo: "National Gallery, Sunday roast a Islington, Natural History Museum e ritorno", mezzo: "transit",
      pianoB: "National Gallery e Natural History Museum sono al coperto e già prenotati. Il pranzo a Islington è al chiuso: con la pioggia usa i taxi tra una tappa e l'altra per non perdere gli orari.",
      tappe: [
        { ora: "09:15", nome: "Check-out e deposito bagagli", desc: "", q: "King's Cross Station", ll: [51.53049, -0.12166], casa: true },
        { ora: "09:40", nome: "Piccadilly line per Leicester Square", desc: "Da King's Cross circa 8 minuti, poi 5 minuti a piedi fino a Trafalgar Square.", q: "Leicester Square Station, London", ll: [51.51133, -0.12818], mezzo: "transit" },
        { ora: "10:15", nome: "National Gallery", desc: "Trafalgar Square. PRENOTATA alle 10:15 (ingresso gratuito con slot orario). Arrivare verso le 10:00 per i controlli. Con la bambina basta circa un'ora: si può restare fino alle 11:45, il roast è alle 13:00.", q: "The National Gallery, Trafalgar Square, London WC2N 5DN", ll: [51.50893, -0.12832], costo: "gratis", vicino: [{"n": "Mostra Renoir and Love", "t": ["curioso"], "m": "dentro il museo", "d": "Quaranta dipinti parigini di Renoir, fino al 31/01/2027 (Londonist). Se non è inclusa nel biglietto gratuito, serve un biglietto a parte: da verificare.", "q": "National Gallery, Trafalgar Square, London WC2N 5DN"}] },
        { ora: "12:10", nome: "Piccadilly e Northern line per Angel", desc: "Da Leicester Square con la Piccadilly line fino a King's Cross (circa 8 minuti), poi una fermata di Northern line fino ad Angel, poi 8 minuti a piedi: circa 35 minuti in tutto. Se si fa tardi, un taxi da Trafalgar Square.", q: "Angel Station, London", ll: [51.53224, -0.10575], mezzo: "transit" },
        { ora: "13:00", nome: "Sunday roast al The Old Queen's Head", desc: "44 Essex Road, Islington N1 8LN, a 8 minuti a piedi da Angel. PRENOTATO su OpenTable: tavolo per 5 alle 13:00, nella sala del roast al secondo piano. Tolleranza di 15 minuti sul ritardo, tavolo tenuto 2 ore e mezza. Per cambiare o avvisare: 020 7354 9993. Se accolgono la bambina non risulta dalle fonti: telefonare.", q: "The Old Queen's Head, 44 Essex Road, London N1 8LN", ll: [51.5372, -0.10032], vicino: [{"n": "Chapel Market", "t": ["locale"], "m": "12 minuti a piedi", "d": "Mercato di quartiere aperto la domenica dalle 8:30 alle 16, con il mercato contadino dalle 10 alle 14. Il 27 dicembre da verificare.", "q": "Chapel Market, London N1 9EZ"}, {"n": "Camden Passage", "t": ["locale", "curioso"], "m": "4 minuti a piedi", "d": "Vicoli di antiquari e botteghe. Il mercato principale è mercoledì e sabato, la domenica le bancarelle non sono sicure.", "q": "Camden Passage, London N1 8EA"}] },
        { ora: "14:10", nome: "Metro per South Kensington", desc: "Da Angel a King's Cross con la Northern line, poi la Piccadilly line fino a South Kensington: circa 40 minuti in tutto, poi il sottopassaggio fino ai musei. Con il roast alle 13:00 restano circa 70 minuti a tavola: partire alle 14:10 al più tardi per entrare puntuali alle 15:00. Se si è in ritardo, Uber da Islington a South Kensington, circa 25 minuti.", q: "South Kensington Station, London", ll: [51.49412, -0.17358], mezzo: "transit" },
        { ora: "15:00", nome: "Natural History Museum", desc: "Cromwell Road. PRENOTATO alle 15:00 (ingresso gratuito con slot orario). Il dinosauro e la sala delle balene. Con la bambina bastano circa 90 minuti: uscire entro le 16:30 per il treno. Aperto il 27, dopo la chiusura del 24-26.", q: "Natural History Museum, Cromwell Road, London SW7 5BD", ll: [51.49651, -0.176], costo: "gratis", vicino: [{"n": "Kynance Mews", "t": ["instagrammabile", "locale"], "m": "10 minuti a piedi", "d": "Vicolo acciottolato con casette colorate, ex stalle dell'Ottocento.", "q": "Kynance Mews, London SW7 4QR"}, {"n": "Brompton Oratory", "t": ["curioso", "gratis"], "m": "10 minuti a piedi", "d": "Interno tra i più belli delle chiese cattoliche inglesi, accanto al V&A.", "q": "Brompton Oratory, Brompton Road, London SW7 2RP"}] },
        { ora: "16:35", nome: "Piccadilly line per King's Cross", desc: "Da South Kensington circa 20 minuti, poi 12 minuti a piedi fino all'alloggio.", q: "King's Cross Station", ll: [51.53049, -0.12166], mezzo: "transit" },
        { ora: "17:15", nome: "Ritiro bagagli", desc: "In alloggio, poi 10 minuti a piedi fino a St Pancras.", q: "King's Cross Station", ll: [51.53049, -0.12166], casa: true },
        { ora: "17:30", nome: "Treno da St Pancras per Luton", desc: "Il ritorno parte da Luton, non da Stansted. Treni diretti ogni 15 minuti circa: il 17:44 (arrivo a Luton Airport Parkway 18:06) o il 17:51 (18:23), poi la navetta DART di 4 minuti. In aeroporto verso le 18:20-18:40, oltre 2 ore prima del volo. Tutte le corse sono in Viaggio, Spostamenti.", q: "St Pancras International", ll: [51.53272, -0.127] },
        { ora: "20:55", nome: "Volo Ryanair FR 761", desc: "Luton → Venezia, arrivo 00:05 del 28/12. Carta d'imbarco solo sull'app.", durata: 190 }
      ],
      pub: null,
      nota: "Nessun pub la sera. Tre prenotazioni da rispettare: National Gallery 10:15, roast 13:00, Natural History Museum 15:00. Dopo il museo restano circa 70 minuti per bagagli e treno: in aeroporto entro le 18:55 (2 ore prima del volo, regola prudente)."
    }
  ],
  promemoria: [
    { id: "mappa", t: "Scaricare la mappa offline con il Wi-Fi", d: "Sono circa 39 MB (Altro, Viaggio, Mappa). Serve farlo prima di partire: a Londra potresti non avere dati.", data: "2026-12-20", etichetta: "prima di partire" },
    { id: "eta", t: "Richiedere l'ETA per tutti e 5", d: "Costo da verificare su gov.uk/eta (le fonti dicono £16 o £20 a persona). La data è indicativa: la risposta può richiedere alcuni giorni lavorativi.", data: "2026-12-15", etichetta: "entro il 15 dic" },
    { id: "wizz", t: "Chiedere a Wizz Air il rimborso del vecchio volo", d: "È stato spostato al 21/12 e non lo usate più. Le opzioni sono nella mail di Wizz Air." },
    { id: "skygarden", t: "Prenotare lo Sky Garden (26/12 alle 17:30)", d: "Ingresso gratuito, biglietti rilasciati circa 3 settimane prima, di solito il lunedì mattina. Per il 26 controlla su skygarden.london dal 7 dicembre. Un tavolo al ristorante vale come ingresso.", data: "2026-12-07", etichetta: "dal 7 dic" },
    { id: "stpaul", t: "Controllare se St Paul's è aperta alla visita il 24" },
    { id: "abbey", t: "Prenotare la messa cantata di Natale a Westminster Abbey (25/12, 10:30)", d: "Gratuita ma con prenotazione obbligatoria sul sito dell'Abbey. Se non trovate posto: Santa Comunione alle 8:00 o Vespro alle 15:00, senza prenotazione." },
    { id: "harrods", t: "Controllare gli orari di Harrods del 26", data: "2026-12-20", etichetta: "entro il 20 dic" },
    { id: "brewdog", t: "BrewDog Waterloo il 25/12: confermare che sia aperto", d: "Il sito non pubblica gli orari di Natale. Chiamare o scrivere al locale (pagina https://brewdog.com/pages/bars/waterloo) prima della sosta delle 17:55; se è chiuso si salta." },
    { id: "george", t: "The George, Strand: bambini non ammessi dopo le 21:00", d: "Tavolo per 5 del 26/12 alle 21:00 già prenotato su OpenTable. Telefonare al 020 7353 9638 (o enquiries@georgeinthestrand.com) e chiedere se Ludovica può entrare, altrimenti anticipare l'orario o far restare qualcuno con lei. Mail di conferma del 07/12." },
    { id: "roast", t: "Telefonare al The Old Queen's Head per la bambina (roast del 27/12, tavolo già prenotato)", d: "Tavolo per 5 alle 13:00 già prenotato su OpenTable. Chiedere solo se accolgono Ludovica: 020 7354 9993." },
    { id: "wilde", t: "Prenotare il pranzo del 25 da Wilde, Hampstead (tavolo per 5, 13:15)", d: "Su OpenTable: Christmas Day Lunch 75 sterline a persona. Leggere le condizioni di pagamento, chiedere menu del giorno e menu bambini." },
    { id: "cena25", t: "Scegliere e prenotare la cena del 25 a Chinatown (tavolo per 5, 19:00)", d: "Cucina asiatica ammessa. Locali citati da Londonist come aperti a Natale negli anni scorsi: da riconfermare per il 2026 con una telefonata. Nessun sito ufficiale verificato." },
    { id: "hpshop", t: "Orari dell'Harry Potter Shop il 26/12", d: "134-140 Oxford Street. Gli orari del Boxing Day non risultano: controllare sul sito del negozio." },
    { id: "idalia", ll: [51.49731, -0.21072], t: "Correggere il nome della prenotazione da Idalia", d: "Risulta registrato con un refuso.", data: "2026-12-20", etichetta: "entro il 20 dic" },
    { id: "jacuzzi", t: "Cancellare l'avviso SevenRooms di Jacuzzi", d: "Non è una prenotazione." },
    { id: "spesa", t: "Fare la spesa il 24 per il giorno di Natale", data: "2026-12-24", etichetta: "il 24 dic" }
  ],
  daVerificare: [
    "Orari di chiusura della metro la vigilia e servizio del 26 (TfL li pubblica a fine novembre)",
    "Quali pub sono aperti il 25",
    "Borough Market il 24 chiude alle 15 e riapre il 28; Leadenhall Market il 24 chiude presto e il 25 e 26 è chiuso (fonti web, riconfermare)",
    "Il 25 e 26 mercati e negozi chiusi: verificare in particolare Harrods e Harry Potter Shop il 26",
    "Wilde Hampstead il 25: menu del giorno e condizioni di pagamento da leggere prima di prenotare",
    "St Paul's il 24 e messa del 25 a Westminster Abbey: visita e prenotazione",
    "Harrods e Harry Potter Shop il 26: orari. Portobello Market il 26: chiuso",
    "Dishoom il 23 chiude alle 23, con l'arrivo da Stansted è stretto",
    "Pub e cocktail bar: la regola sui minori è scritta in ogni scheda delle Idee, spesso non ufficiale: telefonare prima",
    "Stansted Express e treni di Luton: tariffa per la bambina sotto i 5 anni (di norma gratis) e corsa DART",
    "Bagaglio a mano sul volo Ryanair di andata: misure consentite, la mail non le indica",
    "Stime dei taxi",
    "Regole sui bambini nei pub: molti non li accettano dopo le 19-21"
  ],
  /* indirizzi da mostrare al tassista: stessa grafia di Google Maps, nessun dato personale */
  mostra: [
    { id: "casa", ll: [51.53312, -0.11943], nome: "Alloggio", righe: ["77 Caledonian Road", "Islington", "London N1 9BT"] },
    { id: "idalia", nome: "Idalia, cena del 24", righe: ["Pillar Hall", "5 Olympia Way", "London W14 0EY"] },
    { id: "wilde", nome: "Wilde, pranzo del 25", righe: ["Wilde Hampstead The Oren", "120 West Heath Road", "London NW3 7TU"] },
    { id: "kx", ll: [51.53049, -0.12166], nome: "King's Cross", righe: ["King's Cross Station", "London"] },
    { id: "ltn", nome: "Aeroporto di Luton", righe: ["London Luton Airport", "Departures"] },
    { id: "stn", nome: "Aeroporto di Stansted", righe: ["London Stansted Airport", "Departures"] }
  ],
  profili: { uomo: "Uomo", donna: "Donna", bambina: "Bambina" },
  /* Lista valigia: per = profili a cui si applica, q = quantità calcolata sui giorni (g) e sulle notti (n), d = nota (testo o funzione) */
  valigia: [
    { id: "mutande", cat: "Abbigliamento", t: "Mutande", per: ADULTI, q: g => g + 1 },
    { id: "calze", cat: "Abbigliamento", t: "Calze", per: ADULTI, q: g => g + 1, d: "Almeno due paia pesanti." },
    { id: "termiche", cat: "Abbigliamento", t: "Magliette o maglie termiche", per: ADULTI, q: g => Math.ceil(g * 0.8), d: "Da mettere a strati." },
    { id: "maglioni", cat: "Abbigliamento", t: "Maglioni o felpe", per: ADULTI, q: g => Math.ceil(g / 2), d: "Uno si indossa in aereo." },
    { id: "pantaloni", cat: "Abbigliamento", t: "Pantaloni caldi", per: ADULTI, q: () => 1 },
    { id: "jeans", cat: "Abbigliamento", t: "Jeans", per: ADULTI, q: g => Math.ceil(g / 3), d: "Uno si indossa in aereo." },
    { id: "piumino", cat: "Abbigliamento", t: "Giacca pesante o piumino", per: ADULTI, q: () => 1, d: "Da indossare in aereo: nel bagaglio a mano non entra." },
    { id: "impermeabile", cat: "Abbigliamento", t: "Giacca impermeabile o k-way", per: ADULTI, q: () => 1 },
    { id: "sciarpa", cat: "Abbigliamento", t: "Sciarpa", per: ADULTI, q: () => 1 },
    { id: "guanti", cat: "Abbigliamento", t: "Guanti", per: ADULTI, q: () => 1 },
    { id: "cappello", cat: "Abbigliamento", t: "Cappello", per: ADULTI, q: () => 1 },
    { id: "pigiama", cat: "Abbigliamento", t: "Pigiama", per: ADULTI, q: () => 1, d: (g, n) => `Per ${n} notti.` },
    { id: "scarpe", cat: "Abbigliamento", t: "Scarpe comode e impermeabili", per: ADULTI, q: () => 1, d: "Si indossano in aereo. Si cammina molto, anche il giorno di Natale." },
    { id: "scarpe-eleg", cat: "Abbigliamento", t: "Scarpe più curate per la cena", per: ADULTI, q: () => 1, d: "Cena da Idalia, 24/12." },
    { id: "camicia", cat: "Abbigliamento", t: "Camicia o maglione elegante per la cena", per: ["uomo"], q: () => 1, d: "Cena da Idalia, 24/12." },
    { id: "cintura", cat: "Abbigliamento", t: "Cintura", per: ["uomo"], q: () => 1 },
    { id: "abito", cat: "Abbigliamento", t: "Abito o completo elegante per la cena", per: ["donna"], q: () => 1, d: "Cena da Idalia, 24/12." },
    { id: "collant", cat: "Abbigliamento", t: "Collant o calze coprenti", per: ["donna"], q: () => 2 },
    { id: "b-mutande", cat: "Abbigliamento", t: "Mutandine", per: ["bambina"], q: g => g + 2, d: "Due in più per gli imprevisti." },
    { id: "b-calze", cat: "Abbigliamento", t: "Calze", per: ["bambina"], q: g => g + 2, d: "Almeno due paia pesanti." },
    { id: "b-termiche", cat: "Abbigliamento", t: "Magliette o maglie termiche", per: ["bambina"], q: g => g },
    { id: "b-maglioni", cat: "Abbigliamento", t: "Maglioni o felpe", per: ["bambina"], q: g => Math.ceil(g / 2) },
    { id: "b-pantaloni", cat: "Abbigliamento", t: "Pantaloni o leggings", per: ["bambina"], q: g => Math.ceil(g * 0.8) },
    { id: "b-giacca", cat: "Abbigliamento", t: "Giacca imbottita", per: ["bambina"], q: () => 1 },
    { id: "b-imperm", cat: "Abbigliamento", t: "Giacca impermeabile o k-way", per: ["bambina"], q: () => 1 },
    { id: "b-sciarpa", cat: "Abbigliamento", t: "Sciarpa o scaldacollo", per: ["bambina"], q: () => 1 },
    { id: "b-guanti", cat: "Abbigliamento", t: "Guanti", per: ["bambina"], q: () => 2, d: "Un paio di riserva, si bagnano." },
    { id: "b-cappello", cat: "Abbigliamento", t: "Cappello", per: ["bambina"], q: () => 1 },
    { id: "b-pigiama", cat: "Abbigliamento", t: "Pigiama", per: ["bambina"], q: () => 2 },
    { id: "b-stivali", cat: "Abbigliamento", t: "Scarpe o stivaletti impermeabili", per: ["bambina"], q: () => 1 },
    { id: "b-vestito", cat: "Abbigliamento", t: "Vestito per la cena", per: ["bambina"], q: () => 1, d: "Cena da Idalia, 24/12." },
    { id: "b-cambio", cat: "Abbigliamento", t: "Cambio completo di riserva, nello zaino", per: ["bambina"], q: () => 1 },

    { id: "ombrello", cat: "Accessori da viaggio", t: "Ombrello pieghevole", per: ADULTI, q: () => 1, d: "Ne basta uno ogni due persone." },
    { id: "zaino", cat: "Accessori da viaggio", t: "Zainetto da giornata", per: ADULTI, q: () => 1 },
    { id: "borraccia", cat: "Accessori da viaggio", t: "Borraccia vuota", per: TUTTI, q: () => 1, d: "Si riempie dopo i controlli in aeroporto." },
    { id: "liquidi", cat: "Accessori da viaggio", t: "Sacchetto trasparente per i liquidi", per: ADULTI, q: () => 1, d: "Contenitori fino a 100 ml. Controlla le regole del tuo aeroporto." },
    { id: "beauty", cat: "Accessori da viaggio", t: "Spazzolino, dentifricio, deodorante in formato mini", per: ADULTI, q: () => 1 },
    { id: "rasoio", cat: "Accessori da viaggio", t: "Rasoio", per: ["uomo"], q: () => 1 },
    { id: "trucchi", cat: "Accessori da viaggio", t: "Trucchi, struccante e prodotti per l'igiene in formato mini", per: ["donna"], q: () => 1 },
    { id: "medicine", cat: "Accessori da viaggio", t: "Medicine personali", per: ADULTI, q: () => 1 },
    { id: "occhiali", cat: "Accessori da viaggio", t: "Occhiali o lenti di ricambio", per: ADULTI, q: () => 1 },
    { id: "sporco", cat: "Accessori da viaggio", t: "Sacchetto per la biancheria sporca", per: ADULTI, q: () => 1 },
    { id: "contanti", cat: "Accessori da viaggio", t: "Qualche sterlina in contanti", per: ADULTI, q: () => 1 },

    { id: "passaporto", cat: "Documenti", t: "Passaporto", per: TUTTI, q: () => 1, d: "Verifica i documenti richiesti per l'ingresso su gov.uk." },
    { id: "eta", cat: "Documenti", t: "ETA approvata", per: TUTTI, q: () => 1, d: "Salvata sul telefono anche in PDF o screenshot, per usarla senza rete." },
    { id: "imbarco-w", cat: "Documenti", t: "Carta d'imbarco Ryanair, andata", per: ADULTI, q: () => 1, d: "Solo sull'app. Volo di andata, 23/12, da Venezia a Stansted." },
    { id: "imbarco-r", cat: "Documenti", t: "Carta d'imbarco Ryanair, ritorno", per: ADULTI, q: () => 1, d: "Solo sull'app. Volo di ritorno, 27/12." },
    { id: "carta", cat: "Documenti", t: "Carta contactless e una carta di riserva", per: ADULTI, q: () => 1, d: "Serve per metro e treni." },
    { id: "assic", cat: "Documenti", t: "Assicurazione sanitaria di viaggio", per: TUTTI, q: () => 1, d: "Verifica cosa copre nel Regno Unito." },
    { id: "conferme", cat: "Documenti", t: "Conferme delle prenotazioni salvate offline", per: ADULTI, q: () => 1, d: "Idalia, alloggio, Sky Garden." },

    { id: "telefono", cat: "Tecnologia", t: "Telefono, caricabatterie e cavo", per: ADULTI, q: () => 1 },
    { id: "powerbank", cat: "Tecnologia", t: "Power bank carico", per: ADULTI, q: () => 1, d: "Nel bagaglio a mano." },
    { id: "adattatore", cat: "Tecnologia", t: "Adattatore di corrente per il Regno Unito (tipo G)", per: ADULTI, q: () => 1, d: "Ne basta uno ogni due persone." },
    { id: "multipresa", cat: "Tecnologia", t: "Caricatore da viaggio con più porte USB", per: ADULTI, q: () => 1, d: "Uno per gruppo: segna chi lo porta." },
    { id: "cuffie", cat: "Tecnologia", t: "Cuffie o auricolari", per: ADULTI, q: () => 1 },
    { id: "mappe", cat: "Tecnologia", t: "Mappe di Londra scaricate offline", per: ADULTI, q: () => 1, d: "Per esempio Google Maps e TfL Go." },
    { id: "app", cat: "Tecnologia", t: "App Ryanair con le carte d'imbarco", per: ADULTI, q: () => 1 },
    { id: "esim", cat: "Tecnologia", t: "Roaming dati attivo o eSIM", per: ADULTI, q: () => 1 },
    { id: "tablet", cat: "Tecnologia", t: "Tablet con cartoni scaricati", per: ["bambina"], q: () => 1, d: "Per il volo e per i tempi morti." },
    { id: "b-cuffie", cat: "Tecnologia", t: "Cuffie per bambini con limite di volume", per: ["bambina"], q: () => 1 },

    { id: "b-passeggino", cat: "Per la bambina", t: "Passeggino piccolo da viaggio", per: ["bambina"], q: () => 1 },
    { id: "b-telo", cat: "Per la bambina", t: "Telo antipioggia per il passeggino", per: ["bambina"], q: () => 1 },
    { id: "b-snack", cat: "Per la bambina", t: "Snack per il viaggio e per le attese", per: ["bambina"], q: () => 1 },
    { id: "b-giochi", cat: "Per la bambina", t: "Giochi, colori e libretti", per: ["bambina"], q: () => 1 },
    { id: "b-peluche", cat: "Per la bambina", t: "Peluche o copertina preferita", per: ["bambina"], q: () => 1 },
    { id: "b-salviette", cat: "Per la bambina", t: "Salviette umidificate e sacchetti", per: ["bambina"], q: () => 1 },
    { id: "b-medicine", cat: "Per la bambina", t: "Medicine pediatriche e cerotti", per: ["bambina"], q: () => 1 }
  ],
  frasi: [
    ["Un tavolo per cinque, per favore.", "A table for five, please."],
    ["Abbiamo una prenotazione a nome...", "We have a booking under the name..."],
    ["Avete un menu per bambini?", "Do you have a children's menu?"],
    ["Possiamo pagare con la carta?", "Can we pay by card?"],
    ["Il conto, per favore.", "Could we have the bill, please?"],
    ["Dov'è la stazione della metropolitana più vicina?", "Where is the nearest tube station?"],
    ["Può chiamarci un taxi, per favore?", "Could you call us a taxi, please?"],
    ["Il passeggino può entrare?", "Is the pushchair allowed in?"],
    ["Siamo in ritardo di dieci minuti.", "We're running ten minutes late."],
    ["Ho bisogno di aiuto.", "I need some help, please."]
  ],
  emergenze: [
    { n: "999", t: "Emergenze: polizia, ambulanza, pompieri. Funziona anche il 112." },
    { n: "111", t: "Servizio sanitario NHS, per consigli medici non urgenti." },
    { n: "101", t: "Polizia, casi non urgenti." }
  ],
  info: [
    "Mezzi: metro e treni con carta contactless.",
    "Passeggino piccolo da viaggio: sì.",
    "Andata: Ryanair FR 793 da Venezia a Stansted (non Luton), carta d'imbarco solo sull'app.",
    "Ritorno: Ryanair FR 761 da Luton, carta d'imbarco solo sull'app.",
    "Bagaglio a mano: controlla le misure consentite nell'app Ryanair."
  ]
};
