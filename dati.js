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
  /* schede di storia e curiosità: m = nomi esatti delle tappe (t.o) a cui si collega il pulsante; g = giorno principale */
  storia: [
{ k: "kingscross", n: "King's Cross e Binario 9¾", t: "Stazione", g: 3, m: ["Binario 9¾"], q: "Platform 9 3/4 King's Cross London",
  c: "La stazione ferroviaria da cui partono i treni per il Nord dell'Inghilterra e la Scozia, famosa nel mondo per il Binario 9¾ di Harry Potter.",
  s: "La stazione fu aperta nel 1852 dalla Great Northern Railway [S]. Accanto sorge St Pancras, con la facciata neogotica dell'ex Midland Grand Hotel, che da fuori sembra un castello [S].",
  u: ["Nei libri il Binario 9¾ sta tra il 9 e il 10. Nei film le riprese vere sono state fatte tra i binari 4 e 5 [S].", "Il carrello infilato nel muro è una installazione: c'è la fila per la foto con la sciarpa della casa a scelta, il negozio vicino vende il resto.", "Le due stazioni, King's Cross e St Pancras, sono una accanto all'altra: da una parte i treni per Luton, dall'altra l'Eurostar [S]."],
  v: ["Alle 9:00 la fila è corta, più tardi si allunga. La foto con l'addetto è gratuita, la stampa si paga.", "Alza gli occhi nella sala delle partenze: la nuova copertura a ventaglio è del 2012 [S]."], f: "Wikipedia e conoscenza generale" },
{ k: "borough", n: "Borough Market", t: "Mercato", g: 1, m: ["Borough Market"], q: "Borough Market London",
  c: "Uno dei mercati alimentari più grandi e antichi di Londra, oggi dedicato soprattutto a prodotti di qualità e street food.",
  s: "Un mercato sorge in questo punto da almeno il XII secolo. Gli edifici attuali sono degli anni Cinquanta dell'Ottocento.",
  u: ["Sotto le arcate della ferrovia sono state girate scene dei film di Harry Potter e di Bridget Jones: le guide citano il Globe Tavern all'angolo con Bedale Street [S].", "Per Natale ci sono vin brulé, mince pies e bancarelle di formaggi: assaggiare prima di comprare è normale."],
  v: ["Sito ufficiale (07/12): il 24 dicembre 8:00-15:00, chiuso il 25, il 26 e il 27.", "Con il passeggino è affollato nelle ore di punta, meglio arrivare alle 9:45 come in programma."], f: "Wikipedia" },
{ k: "southwark", n: "Southwark Cathedral", t: "Chiesa", g: 1, m: ["Southwark Cathedral"], q: "Southwark Cathedral London",
  c: "La cattedrale anglicana di Southwark, vicino a London Bridge, madre della diocesi omonima.",
  s: "Qui si prega da oltre mille anni, ma è cattedrale solo dal 1905. Dal 1106 al 1538 fu la chiesa di un priorato agostiniano dedicato a Maria. Dopo la soppressione dei monasteri divenne chiesa parrocchiale. La forma gotica è quella costruita tra il 1220 e il 1420, la navata è una ricostruzione di fine Ottocento.",
  u: ["Edmund Shakespeare, fratello minore di William, è sepolto qui (1607) e c'è un monumento a Shakespeare con una vetrata [S].", "John Harvard, il fondatore dell'università americana, fu battezzato in questa chiesa: c'è una cappella a lui dedicata [S]."],
  v: ["Ingresso libero di solito, con offerta. A Natale ci sono funzioni e canti: controllare gli orari del 24 sul sito della cattedrale."], f: "Wikipedia e conoscenza generale" },
{ k: "lungofiume", n: "Clink Street, Golden Hinde e Globe", t: "Lungofiume", g: 1, m: ["Lungofiume: Clink Street, Golden Hinde e Globe"], q: "Shakespeare's Globe London",
  c: "Un tratto di Bankside con i resti di un palazzo medievale, la replica di un galeone elisabettiano e il teatro di Shakespeare.",
  s: "Winchester Palace fu nel XII secolo la residenza londinese dei vescovi di Winchester: restano ruderi di epoca medievale su Clink Street, con il grande rosone, tutelati da English Heritage. La Golden Hind fu il galeone di Francis Drake nel giro del mondo del 1577-1580, ribattezzato così nel 1578 in onore del suo protettore Christopher Hatton, il cui stemma era una cerva dorata. A Londra c'è una replica a grandezza naturale e navigabile. Lo Shakespeare's Globe è la ricostruzione del teatro elisabettiano aperto nel 1599, completata nel 1997.",
  u: ["Il Globe originale bruciò nel 1613 durante una rappresentazione di Enrico VIII, per un colpo di cannone di scena [S].", "Si dice che il termine «clink», prigione, derivi dalla prigione medievale di Clink Street [S].", "Il Globe moderno ha il tetto di paglia, il primo a Londra permesso dopo il Grande Incendio [S]."],
  v: ["Il percorso è tutto a piedi sul lungofiume, adatto al passeggino, con qualche tratto di ciottoli.", "Gli interni di Globe e Golden Hinde richiedono biglietto e orari: da fuori si vedono comunque bene."], f: "Wikipedia e conoscenza generale" },
{ k: "millennium", n: "Millennium Bridge e Tate Modern", t: "Ponte e museo", g: 1, m: ["Millennium Bridge e Tate Modern"], q: "Tate Modern London",
  c: "Un ponte pedonale sospeso che unisce Bankside con la City, e il grande museo d'arte moderna in una ex centrale elettrica.",
  s: "Il Millennium Bridge è stato aperto il 10 giugno 2000. Il primo giorno ondeggiava in modo allarmante sotto il peso dei pedoni, così fu chiuso e restò chiuso quasi due anni per le modifiche, riaprendo nel febbraio 2002. Da qui nacque il soprannome Wobbly Bridge, il «ponte traballante». Tate Modern sta nella ex Bankside Power Station, l'ingresso alle collezioni è gratuito, e nel 2025 ha contato oltre 4,5 milioni di visitatori.",
  u: ["Il ponte è allineato in modo che da sud si veda St Paul incorniciata dai piloni.", "Nel film Harry Potter e il Principe Mezzosangue i Mangiamorte lo distruggono [S].", "La centrale fu progettata da Giles Gilbert Scott, lo stesso della cabina telefonica rossa [S]."],
  v: ["Dal ponte, con il sole basso di dicembre, la foto di St Paul è la migliore del giro.", "Il piano panoramico del Blavatnik Building è gratuito, orari da controllare [S]."], f: "Wikipedia e conoscenza generale" },
{ k: "stpaul", n: "Cattedrale di St Paul", t: "Chiesa", g: 1, m: ["Cattedrale di St Paul"], q: "St Paul's Cathedral London",
  c: "La cattedrale anglicana di Londra, sede del vescovo, con la cupola che domina lo skyline da oltre 300 anni.",
  s: "Sul colle di Ludgate, il punto più alto della City, si prega dal 604. L'edificio attuale, barocco, fu progettato da Christopher Wren e completato nel 1710, dopo il Grande Incendio che aveva distrutto la cattedrale gotica. La cupola è alta 111 metri e fu l'edificio più alto di Londra dal 1710 al 1963. È la seconda chiesa del Regno Unito per superficie.",
  u: ["La Whispering Gallery, sotto la cupola, fa sentire un sussurro dall'altra parte del cerchio [S].", "Qui si sposarono il principe Carlo e Diana nel 1981 e si tennero i funerali di Churchill nel 1965 [S].", "Durante i bombardamenti del 1940 la cupola resistette: la foto tra il fumo è diventata un simbolo [S]."],
  v: ["Il 24 dicembre le visite turistiche possono essere ridotte per le funzioni: controllare gli orari sul sito. Da fuori la facciata e la scalinata sono già spettacolari."], f: "Wikipedia e conoscenza generale" },
{ k: "exchange", n: "Royal Exchange e Mansion House", t: "Edifici storici", g: 1, m: ["Royal Exchange e Mansion House"], q: "Royal Exchange London",
  c: "L'ex sede della borsa di Londra, oggi con negozi e ristoranti, e la residenza ufficiale del Lord Mayor.",
  s: "La Royal Exchange fu fondata nel Cinquecento dal mercante Thomas Gresham come centro del commercio e inaugurata dalla regina Elisabetta I, che le diede il nome «royal». Fu distrutta due volte da incendi. L'edificio attuale, neoclassico, è degli anni Quaranta dell'Ottocento, su progetto di William Tite. La Mansion House, palladiana, fu costruita soprattutto negli anni Quaranta del Settecento su progetto di George Dance.",
  u: ["Sulla scalinata della Royal Exchange si leggono ancora certi proclami reali, come lo scioglimento del Parlamento o l'avvento di un nuovo monarca.", "Sulla cima c'è una cavalletta d'oro, simbolo di Gresham [S].", "Alla Mansion House due volte l'anno ci sono cene di gala dove parlano ministri e ambasciatori."],
  v: ["Sono edifici da guardare da fuori, qui di fronte c'è anche l'incrocio di Bank con la Bank of England."], f: "Wikipedia e conoscenza generale" },
{ k: "leadenhall", n: "Leadenhall Market", t: "Mercato coperto", g: 3, m: ["Leadenhall Market"], q: "Leadenhall Market London",
  c: "Un mercato coperto vittoriano nel cuore della City, tra grattacieli moderni.",
  s: "È uno dei mercati più antichi di Londra e risale al XIV secolo. La copertura in ferro e vetro dipinta di verde, rosso e crema è del 1881, dell'architetto Horace Jones, lo stesso di Tower Bridge [S].",
  u: ["Nel primo film di Harry Potter l'ingresso del Paiolo Magico è girato qui, in Bull's Head Passage [S].", "Di sera, con le luci di Natale sotto la volta, è molto fotogenico."],
  v: ["Il 25 dicembre è chiuso. Il 24 è meglio passare nel primo pomeriggio, come in itinerario."], f: "Wikipedia e conoscenza generale" },
{ k: "monument", n: "Il Monument", t: "Monumento", g: 1, m: [], q: "The Monument London",
  c: "Una colonna dorica alta 61,6 metri che ricorda il Grande Incendio di Londra del 1666.",
  s: "È alta 202 piedi, esattamente la distanza tra la colonna e il punto di Pudding Lane dove l'incendio cominciò il 2 settembre 1666. Fu costruita tra il 1671 e il 1677, nel luogo della prima chiesa distrutta dal fuoco, St Margaret. Il progetto è di Wren e Robert Hooke [S].",
  u: ["Si può salire all'interno: 311 scalini [S] per avere la vista sulla City.", "L'iscrizione originale accusava i cattolici dell'incendio e fu cancellata nell'Ottocento [S].", "Un altro monumento, il Golden Boy di Pye Corner, segna il punto vicino a Smithfield dove il fuoco si fermò."],
  v: ["La salita non è adatta alla bambina di 4 anni, sono scale a chiocciola: basta ammirarlo da sotto."], f: "Wikipedia e conoscenza generale" },
{ k: "tower", n: "Tower of London e Tower Bridge", t: "Fortezza e ponte", g: 1, m: [], q: "Tower Bridge London",
  c: "La fortezza reale che custodisce i gioielli della Corona e il ponte levatoio più famoso del mondo.",
  s: "La Torre fu fondata verso la fine del 1066 dopo la conquista normanna. Il Torrione Bianco, che le dà il nome, fu costruito da Guglielmo il Conquistatore dal 1078 come simbolo di dominio. Nei secoli fu palazzo, arsenale, zecca, zoo reale, deposito degli archivi e carcere. Tower Bridge fu costruito tra il 1886 e il 1894, progetto di Horace Jones e John Wolfe Barry, inaugurato il 30 giugno 1894 dal principe di Galles. Ha due torri alte 65 metri collegate in alto da passerelle e una parte centrale che si alza per far passare le navi.",
  u: ["La leggenda dice che se i corvi lasciano la Torre cadrà il regno: ce ne sono sempre alcuni, con le ali tagliate [S].", "Molti turisti scambiano Tower Bridge con London Bridge, che è un ponte semplice poco più a monte.", "Il ponte è stato dipinto di rosso, bianco e blu per il Giubileo d'argento del 1977, poi è tornato azzurro e bianco [S]."],
  v: ["Il 24 dicembre la Torre è chiusa al pubblico (fonte web), da fuori si vedono comunque le mura e il ponte dal lungofiume."], f: "Wikipedia e conoscenza generale" },
{ k: "russell", n: "Russell Square", t: "Giardino", g: 2, m: ["Russell Square"], q: "Russell Square London",
  c: "Un grande giardino a Bloomsbury, quasi perfettamente quadrato, vicino al British Museum.",
  s: "Fu costruito soprattutto dal costruttore James Burton e prende il nome dalla famiglia dei conti e duchi di Bedford, che ne possiedono il terreno. Oggi è un giardino pubblico gestito dal Comune di Camden e fa parte dei parchi storici protetti, grado II.",
  u: ["Il quartiere di Bloomsbury è legato al gruppo letterario di Virginia Woolf [S].", "C'è una fontana a getti a livello del suolo e un caffè all'interno, comodo per una pausa con la bambina."],
  v: ["Alle 8:35 del 25 è quasi vuoto: buon punto per la foto mattutina."], f: "Wikipedia e conoscenza generale" },
{ k: "bm", n: "British Museum", t: "Museo", g: 2, m: ["British Museum, solo da fuori"], q: "British Museum London",
  c: "Il primo museo nazionale pubblico del mondo, con otto milioni di oggetti.",
  s: "Fondato nel 1753 sulle collezioni del medico Hans Sloane, aprì al pubblico nel 1759 a Montagu House, nel luogo dell'edificio attuale. È la seconda attrazione più visitata del Regno Unito, con oltre 6,4 milioni di visitatori nel 2025. Tra i pezzi più noti ci sono la Stele di Rosetta e i marmi del Partenone, oggetto di richieste di restituzione.",
  u: ["La facciata con le colonne ioniche è del primo Ottocento, progetto di Robert Smirke [S].", "Nel 1881 la sezione di storia naturale uscì e diede vita al Natural History Museum, che vedrete il 27."],
  v: ["Il 25 è chiuso, quindi solo l'esterno. L'ingresso è gratuito e per una visita futura conviene scegliere due o tre sale."], f: "Wikipedia e conoscenza generale" },
{ k: "coventgarden", n: "Covent Garden", t: "Quartiere", g: 1, m: ["Covent Garden Market e negozi"], q: "Covent Garden Piazza London",
  c: "Un quartiere con la piazza del vecchio mercato di frutta e verdura, teatri e artisti di strada.",
  s: "Nel VII secolo qui c'era l'insediamento anglosassone di Lundenwic. Nel Medioevo i monaci di Westminster ne fecero un orto, «the Convent Garden». Dopo la soppressione dei monasteri passò ai conti di Bedford, e il quarto conte chiamò Inigo Jones a costruire case eleganti intorno a una piazza.",
  u: ["Nel 1662 Samuel Pepys annotò di aver visto qui uno spettacolo di Punch e Judy, il burattino a bastone [S].", "In My Fair Lady Eliza Doolittle vende fiori sotto il portico di Covent Garden [S].", "Dentro il quartiere ci sono la Royal Opera House e il London Transport Museum."],
  v: ["Il 25 il mercato è chiuso, la piazza si vede e di solito c'è un grande albero e le luminarie [S]."], f: "Wikipedia e conoscenza generale" },
{ k: "trafalgar", n: "Trafalgar Square", t: "Piazza", g: 2, m: ["Trafalgar Square"], q: "Trafalgar Square London",
  c: "La piazza principale di Londra, con la Colonna di Nelson e le fontane.",
  s: "Il nome ricorda la vittoria navale di Trafalgar, il 21 ottobre 1805. La piazza fu creata nel primo Ottocento nell'area di Charing Cross, da cui si misurano le distanze da Londra, e aprì nel 1844. È circondata dalla National Gallery, da St Martin-in-the-Fields e da edifici del Commonwealth. La Colonna di Nelson è alta 52 metri. Sul quarto basamento, dal 1999, a rotazione vengono esposte opere d'arte contemporanea.",
  u: ["I leoni di bronzo alla base della colonna sono di Edwin Landseer, 1867 [S].", "L'albero di Natale è un dono della Norvegia a Londra, ogni anno dal 1947, in segno di gratitudine per l'aiuto nella guerra [S].", "La piazza ha ospitato proteste storiche, come la Bloody Sunday del 1887."],
  v: ["Sul lato nord c'è la National Gallery, ingresso gratuito, che vedrete il 27.", "L'albero è spesso illuminato con luci calde: prova a metterlo in primo piano."], f: "Wikipedia e conoscenza generale" },
{ k: "whitehall", n: "Whitehall e Horse Guards", t: "Governo", g: 2, m: ["Whitehall e Horse Guards"], q: "Horse Guards Parade London",
  c: "La strada dei ministeri britannici, da Trafalgar Square a Parliament Square, con la guardia a cavallo.",
  s: "Il nome «Whitehall» indica ormai il governo e l'amministrazione dello Stato. Qui sorgeva il Palazzo di Whitehall, residenza reale da Enrico VIII a Guglielmo III, distrutto da un incendio nel 1698: si salvò solo la Banqueting House. Lungo la strada ci sono ministeri e il Cenotafio, il principale monumento ai caduti del Regno Unito.",
  u: ["Re Carlo I fu giustiziato nel 1649 davanti alla Banqueting House [S].", "I soldati a cavallo dell'Household Cavalry stanno immobili alle entrate di Horse Guards: non parlano e non si toccano i cavalli [S].", "Downing Street è chiusa da un cancello, il numero 10 non si vede dalla strada [S]."],
  v: ["Il cambio della guardia di norma è alle 11:00, ma il 25 non è garantito [S], alle 10:00 si vedono comunque le sentinelle."], f: "Wikipedia e conoscenza generale" },
{ k: "abbey", n: "Westminster Abbey", t: "Chiesa", g: 2, m: ["Westminster Abbey, messa cantata di Natale"], q: "Westminster Abbey London",
  c: "La chiesa dell'incoronazione dei monarchi inglesi e britannici, anche luogo di sepoltura di re e di personaggi illustri.",
  s: "Dal 1066 qui sono stati incoronati 40 monarchi e 18 re e regine vi sono sepolti, e almeno 16 matrimoni reali sono stati celebrati qui dal 1100. Dal X secolo c'era un'abbazia benedettina. Edoardo il Confessore, sepolto all'interno, la ricostruì dagli anni Quaranta dell'XI secolo. La chiesa attuale fu iniziata nel 1245 per ordine di Enrico III. Nel 1559 Elisabetta I la rese «royal peculiar», dipendente solo dal sovrano. Dal 1987 è patrimonio UNESCO insieme al Parlamento.",
  u: ["Nella Henry VII Chapel, esempio di gotico perpendicolare, la volta a ventaglio è considerata un capolavoro: John Leland la chiamò «orbis miraculum», meraviglia del mondo.", "Nella navata c'è la Tomba del Milite Ignoto, del 1920 [S].", "Poets' Corner ospita le tombe o i monumenti di Chaucer, Dickens, Shakespeare (monumento) e altri [S]."],
  v: ["La messa cantata delle 10:30 è gratuita ma serve la prenotazione (sito dell'Abbey). Dentro non si fanno foto.", "Visite turistiche (sito ufficiale, 07/12): chiuse il 24 e il 25, aperte il 26 dalle 10:00 alle 15:00, chiuse il 27. Il 25 si entra quindi solo per la funzione.", "Eventualmente la Comunione alle 8:00 e il Vespro alle 15:00 si seguono senza prenotare."], f: "Wikipedia e sito dell'Abbey" },
{ k: "bigben", n: "Big Ben e Palazzo di Westminster", t: "Parlamento", g: 2, m: ["Big Ben e Parliament Square"], q: "Big Ben London",
  c: "Il Parlamento britannico e la torre dell'orologio, chiamata Elizabeth Tower, che ospita la campana Big Ben.",
  s: "Il nome «Big Ben» indica la Grande Campana, e per estensione la torre. Il suo nome ufficiale è Elizabeth Tower dal 2012, per il Giubileo di diamante di Elisabetta II. È alta 96 metri, con 334 gradini, e fu completata nel 1859 su disegno di Augustus Pugin e Charles Barry in stile gotico perpendicolare. Il Palazzo di Westminster ospita Camera dei Comuni e dei Lord. Nel 1834 un incendio distrusse quasi tutto, si salvò solo la grande sala medievale, Westminster Hall. Barry vinse il concorso per ricostruirlo, in stile gotico.",
  u: ["Il quadrante misura 6,9 metri di diametro. L'orologio funziona con il meccanismo originale, e si regola mettendo o togliendo vecchi penny sul pendolo.", "Sopra il quadrante una luce resta accesa quando il Parlamento siede a tarda ora [S].", "La torre è stata restaurata per anni ed è tornata visibile senza impalcature nel 2022 [S]."],
  v: ["Il punto migliore per la foto è il Westminster Bridge o Parliament Square: sul ponte si vede la torre con il fiume.", "Il 25 mattina i rintocchi si sentono ogni ora."], f: "Wikipedia e conoscenza generale" },
{ k: "stjames", n: "St James's Park", t: "Parco reale", g: 2, m: ["St James's Park"], q: "St James's Park London",
  c: "Il parco reale più orientale della catena che arriva fino a Kensington Gardens.",
  s: "Occupa 23 ettari. Il nome viene da un ospedale medievale dedicato a San Giacomo il Minore, poi sostituito dal St James's Palace. Negli anni Trenta del Cinquecento Enrico VIII lo recintò come parco di caccia ai cervi vicino al Palazzo di Whitehall. Insieme a Green Park, Hyde Park e Kensington Gardens forma una catena quasi ininterrotta di parchi. Il Victoria Memorial sta ai piedi di Buckingham Palace.",
  u: ["Nel parco vivono i pellicani, secondo la tradizione discendenti da un dono dell'ambasciatore russo nel 1664 [S].", "Dal ponte sul lago si vede da una parte Buckingham Palace e dall'altra Horse Guards e il London Eye in lontananza [S]."],
  v: ["Per la bambina, scoiattoli e anatre: aprono la pausa tra due passeggiate lunghe."], f: "Wikipedia e conoscenza generale" },
{ k: "buckingham", n: "Buckingham Palace", t: "Palazzo reale", g: 2, m: ["Buckingham Palace"], q: "Buckingham Palace London",
  c: "La residenza ufficiale e sede amministrativa del monarca britannico.",
  s: "Il nucleo fu una grande casa costruita nel 1703 per il duca di Buckingham e Normanby. Giorgio III la comprò nel 1761 come residenza privata per la regina Charlotte. Nel primo Ottocento fu ampliata da John Nash e Edward Blore con tre ali attorno a un cortile. Divenne residenza reale con l'ascesa di Vittoria nel 1837. Dal 2022 Carlo III, che lavora nel palazzo, vive nella vicina Clarence House.",
  u: ["Il balcone dell'East Front è quello dove la famiglia reale si affaccia nelle grandi occasioni.", "Se sul tetto sventola lo stendardo reale, il sovrano è in sede; se c'è la bandiera dell'Unione, non c'è [S].", "Le stanze sono 775 [S]."],
  v: ["Il cambio della guardia non si tiene il 25 dicembre [S], controllare il calendario ufficiale.", "La zona davanti al cancello è la più affollata: l'inquadratura più comoda è dal Victoria Memorial."], f: "Wikipedia e conoscenza generale" },
{ k: "piccadilly", n: "Piccadilly Circus", t: "Incrocio", g: 2, m: ["Piccadilly Circus"], q: "Piccadilly Circus London",
  c: "Il grande incrocio di Londra, con gli schermi luminosi e la fontana.",
  s: "Fu costruito nel 1819 per collegare Regent Street con Piccadilly. «Circus» viene dal latino e indica una piazza circolare. Qui si incontrano Piccadilly, Regent Street, Shaftesbury Avenue, Haymarket, Coventry Street e Glasshouse Street.",
  u: ["La statua sulla fontana, Shaftesbury Memorial, si crede sia Eros ma rappresenta in realtà Anteros, il dio dell'amore ricambiato.", "È uno dei luoghi più fotografati di Londra grazie agli schermi pubblicitari sull'edificio a nord.", "La fontana del 1893, di Alfred Gilbert, è stata una delle prime statue fuse in alluminio [S]."],
  v: ["La scalinata ai piedi della fontana è il punto in cui sedersi per godersi l'insieme, come fanno i londinesi."], f: "Wikipedia e conoscenza generale" },
{ k: "regent", n: "Regent Street e Carnaby Street", t: "Strade", g: 2, m: ["Regent Street e Carnaby Street, solo luminarie"], q: "Regent Street Christmas lights London",
  c: "Due strade di negozi del West End, famose per le luminarie di Natale.",
  s: "Regent Street prende il nome dal principe reggente, poi Giorgio IV, e fu disegnata da John Nash con James Burton: era un primo esempio di pianificazione urbana, completata nel 1825. Gli edifici attuali sono di fine Ottocento, tranne la chiesa di All Souls. Ci sono Liberty, Hamleys e l'Apple Store. Carnaby Street è una strada pedonale di Soho, con boutique indipendenti, vicino a Oxford Street e Regent Street.",
  u: ["Hamleys, sul lato di Regent Street, è uno dei negozi di giocattoli più antichi e grandi del mondo [S].", "Carnaby Street fu la strada della moda degli anni Sessanta, la «Swinging London» [S].", "Le luminarie di Regent Street sono una tradizione dal dopoguerra: ogni anno una installazione diversa [S]."],
  v: ["Il 25 i negozi sono chiusi: si vedono solo le luminarie, che però di solito restano accese."], f: "Wikipedia e conoscenza generale" },
{ k: "goodwins", n: "Goodwin's Court", t: "Vicolo", g: 2, m: ["Goodwin's Court"], q: "Goodwin's Court London",
  c: "Un piccolo vicolo pedonale vicino a Covent Garden, con vetrine ottocentesche e lampioni a gas.",
  s: "Le case a facciata bombata sono ritenute di fine Seicento, con vetrine in stile georgiano [S].",
  u: ["Molti lo associano al Diagon Alley di Harry Potter: è una suggestione di fan, non un luogo delle riprese [S].", "La zona è pochissimo affollata rispetto a Covent Garden, a pochi passi."],
  v: ["Si passa in pochi minuti, ma vale una foto con le luci della sera."], f: "Conoscenza generale" },
{ k: "hungerford", n: "Hungerford Bridge e Southbank", t: "Ponte e lungofiume", g: 2, m: ["Hungerford Bridge e Southbank"], q: "Hungerford Bridge London",
  c: "Un ponte ferroviario affiancato da due passerelle pedonali che portano da Charing Cross alla Southbank.",
  s: "È in acciaio, tra Waterloo Bridge e Westminster Bridge, e lo possiede Network Rail. Le due passerelle pedonali, i Golden Jubilee Bridges, usano gli stessi piloni e hanno scale e ascensori. A nord c'è la stazione di Charing Cross, a sud il Royal Festival Hall e il London Eye.",
  u: ["Il primo Hungerford Bridge era un ponte sospeso disegnato da Brunel nel 1845 [S].", "È il punto con la vista migliore sul Parlamento e sul Tamigi di sera."],
  v: ["Il mercato invernale della Southbank è chiuso il 25. Con il passeggino usa gli ascensori, non le scale."], f: "Wikipedia e conoscenza generale" },
{ k: "eye", n: "London Eye", t: "Ruota panoramica", g: 2, m: ["London Eye da fuori"], q: "London Eye",
  c: "La ruota panoramica sulla Southbank, il simbolo moderno di Londra.",
  s: "Aperta nel 2000 come Millennium Wheel, è alta 135 metri e ha un diametro di 120. È la più alta ruota panoramica a sbalzo del mondo, sostenuta da un solo lato. Fu il punto panoramico pubblico più alto di Londra fino al 2013, quando fu superata dallo Shard. Ha più di tre milioni di visitatori l'anno ed è l'attrazione a pagamento più popolare del Regno Unito.",
  u: ["Un giro completo dura circa mezz'ora [S].", "Ha 32 cabine, una per ogni borough di Londra [S].", "Si affaccia sul giardino Jubilee Gardens, dove sorgeva il Dome of Discovery."],
  v: ["Da fuori, di sera, con le luci che cambiano colore, è già un bello spettacolo senza fare la coda."], f: "Wikipedia e conoscenza generale" },
{ k: "harrods", n: "Harrods", t: "Grande magazzino", g: 3, m: ["Harrods"], q: "Harrods London",
  c: "Il più grande grande magazzino d'Europa, a Knightsbridge.",
  s: "L'edificio attuale è del 1905, di C. W. Stephens per Charles Digby Harrod, e sostituì il primo negozio fondato nel 1849 dal padre, Charles Henry Harrod, distrutto da un incendio nel 1881. Ha 100.000 metri quadrati di vendita e 15 milioni di visitatori l'anno. Appartiene dal 2010 al fondo sovrano del Qatar.",
  u: ["La Egyptian Escalator è nella Egyptian Hall, con decorazioni da tempio [S].", "Nel 1898 Harrods installò la prima scala mobile di Londra e ai clienti più agitati si offriva un brandy [S].", "Gli addobbi di Natale e le vetrine sono uno spettacolo a sé."],
  v: ["Il 26 dicembre di solito è aperto, gli orari sono da verificare, le fonti sono discordanti.", "Alla bambina piacerà il reparto giocattoli, al piano superiore [S]."], f: "Wikipedia e conoscenza generale" },
{ k: "albert", n: "Royal Albert Hall e Albert Memorial", t: "Teatro e monumento", g: 3, m: [], q: "Royal Albert Hall London",
  c: "La sala da concerti a pianta ovale di South Kensington e il monumento gotico dedicato al principe Alberto.",
  s: "La Hall fu inaugurata dalla regina Vittoria nel 1871 e ha 5.272 posti. Doveva chiamarsi Central Hall of Arts and Sciences, ma Vittoria cambiò il nome in memoria del marito, morto sei anni prima. Ospita i concerti dei BBC Proms ogni estate dal 1941. L'Albert Memorial, a nord della Hall, è in stile neogotico e fu progettato da George Gilbert Scott: alto 54 metri, inaugurato nel 1872 e costato 120.000 sterline, pagate da una sottoscrizione pubblica.",
  u: ["Nella Hall hanno parlato Churchill, De Gaulle ed Einstein, e hanno suonato Eric Clapton e Shirley Bassey.", "Ha un fregio in terracotta intorno all'esterno [S].", "Il monumento è un baldacchino che protegge la statua dorata del principe seduto con il catalogo della Grande Esposizione [S]."],
  v: ["Si guardano da fuori; a Natale spesso ci sono concerti di canti natalizi: controllare il calendario [S]."], f: "Wikipedia e conoscenza generale" },
{ k: "notting", n: "Notting Hill e Portobello Road", t: "Quartiere", g: 3, m: ["Notting Hill: case colorate e Portobello Road"], q: "Portobello Road London",
  c: "Un quartiere del West di Londra con case pastello e un mercato di antiquariato.",
  s: "Dal 1870 circa il quartiere è legato agli artisti. Nel Novecento le grandi case furono divise in appartamenti in affitto e arrivarono molti immigrati dai Caraibi, dall'Africa, dall'Asia e dall'Europa. Dopo decenni di rinnovamento è ormai elegante e caro. Ospita il Notting Hill Carnival e il Portobello Road Market, famoso per antiquariato, vestiti usati e dolci.",
  u: ["Il film Notting Hill con Hugh Grant e Julia Roberts (1999) ha reso famosa la zona [S].", "Il Carnevale di Notting Hill, in agosto, è il più grande festival di strada d'Europa [S]."],
  v: ["Il mercato di Portobello il 26 è chiuso (fonte web): resta la passeggiata tra le facciate colorate.", "Con il passeggino occhio ai marciapiedi stretti."], f: "Wikipedia e conoscenza generale" },
{ k: "fortnum", n: "Fortnum & Mason", t: "Negozio storico", g: 1, m: ["Fortnum & Mason, Piccadilly"], q: "Fortnum & Mason Piccadilly",
  c: "Il grande magazzino di prodotti alimentari di lusso, famoso per tè e cesti regalo.",
  s: "Fu fondato nel 1707 al 181 di Piccadilly da William Fortnum e Hugh Mason. Nato come drogheria, si è fatto una reputazione con prodotti di qualità e crebbe molto in epoca vittoriana. Dal 1951 appartiene alla Wittington Investments. È noto per i cesti regalo.",
  u: ["Sulla facciata un orologio animato fa uscire e inchinare le figure dei due fondatori ogni ora, dal 1964 [S].", "Si rivendica qui l'invenzione dello Scotch egg, l'uovo sodo impanato [S].", "Dentro c'è una sala da tè: per Natale ci sono i panettoni in stile inglese e il tè in confezione-regalo."],
  v: ["Alle 15:10 il giro è corto: vale la pena aspettare l'orologio se coincide con l'ora piena.", "Gli orari della vigilia sono da verificare [S]."], f: "Wikipedia e conoscenza generale" },
{ k: "sky", n: "Sky Garden", t: "Belvedere", g: 3, m: ["Sky Garden"], q: "Sky Garden 20 Fenchurch Street London",
  c: "Un giardino pensile con terrazza panoramica, in cima al grattacielo al 20 di Fenchurch Street.",
  s: "Occupa gli ultimi piani del grattacielo detto Walkie-Talkie per la forma, nella City. È un giardino coperto di piante con bar e ristorante, e una terrazza esterna [S].",
  u: ["Nel 2013 la facciata concava concentrò la luce del sole sulla strada sottostante e danneggiò un'auto: il grattacielo fu soprannominato Walkie-Scorchie [S].", "L'ingresso è gratuito, ma con prenotazione e orario a tempo [S]."],
  v: ["Sito ufficiale (07/12): sabato e festivi 11:00-21:00, biglietti gratuiti prenotabili fino a 3 settimane prima, quindi quello del 26 si prenota già adesso. Serve il biglietto confermato per le 17:30. Vale la pena restare fino al tramonto, di solito verso le 16:00 a dicembre, quindi si vede la City illuminata [S]."], f: "Conoscenza generale" },
{ k: "strand", n: "Strand e Somerset House", t: "Strada e palazzo", g: 3, m: ["Strand e Somerset House", "Cena al pub: The George, Strand"], q: "Somerset House London",
  c: "La strada dei teatri tra Trafalgar Square e la City, e il palazzo neoclassico affacciato sul Tamigi.",
  s: "Strand deriva dall'inglese antico «strond», spiaggia o riva, perché correva lungo il fiume. Tra il XII e il XVII secolo era piena di grandi palazzi nobiliari, poi la nobiltà si spostò verso il West End e la strada si riempì di caffè, osterie e teatri. Alla fine ci sono due chiese barocche: St Mary le Strand di James Gibbs e St Clement Danes di Wren. Somerset House fu progettato da William Chambers dal 1776 sul sito di un palazzo Tudor del duca di Somerset. Oggi è un centro culturale con mostre e spettacoli.",
  u: ["Le campane di St Clement Danes sono associate alla filastrocca «Oranges and Lemons» [S].", "D'inverno nel cortile di Somerset House c'è una pista di pattinaggio sul ghiaccio: dal 26/12 gli orari sono da verificare [S]."],
  v: ["Prima della cena delle 21:00 al George: un giro tra le luci della Strand è comodo, tutto a piedi."], f: "Wikipedia e conoscenza generale" },
{ k: "nationalgallery", n: "National Gallery", t: "Museo", g: 4, m: ["National Gallery"], q: "National Gallery London",
  c: "Il museo di pittura europea dal XIII secolo al 1900, in Trafalgar Square, con ingresso gratuito alla collezione.",
  s: "Fondata nel 1824, quando il governo comprò 38 dipinti dagli eredi di John Julius Angerstein. A differenza di altri musei europei non nasce da una collezione reale. Oggi ha oltre 2.300 dipinti, che vanno «da Giotto a Cézanne». Due terzi delle opere sono arrivati da donazioni private.",
  u: ["Contiene i Girasoli di Van Gogh e altri capolavori, come La Vergine delle rocce di Leonardo e il Temeraire di Turner [S].", "L'edificio attuale, neoclassico, è di William Wilkins, del 1832-1838 [S]."],
  v: ["Con la bambina conviene scegliere 3 o 4 opere al posto di un giro completo: dopo un'ora e mezza di museo la pazienza è finita.", "Sito ufficiale (07/12): chiusa dal 24 al 26 dicembre, il 27 aperta dalle 10:00 alle 18:00. Ingresso gratuito con orario prenotato: controllare l'ora sul biglietto."], f: "Wikipedia e conoscenza generale" },
{ k: "nhm", n: "Natural History Museum", t: "Museo", g: 4, m: ["Natural History Museum"], q: "Natural History Museum London",
  c: "Il museo di storia naturale con l'edificio in stile romanico, famoso per i dinosauri.",
  s: "Si trova a South Kensington, accanto al Science Museum e al V&A, con ingresso principale su Cromwell Road. Conserva circa 80 milioni di oggetti in cinque collezioni: botanica, entomologia, mineralogia, paleontologia e zoologia, con alcuni esemplari raccolti da Darwin. Nacque nel 1881 come sezione staccata del British Museum.",
  u: ["Nella grande sala centrale il Diplodocus soprannominato Dippy è stato sostituito dal 2017 dallo scheletro di una balenottera azzurra sospeso al soffitto.", "L'edificio, dell'architetto Alfred Waterhouse [S], è chiamato «cattedrale della natura» per l'architettura decorata.", "D'inverno davanti all'ingresso c'è spesso una pista di pattinaggio [S]."],
  v: ["Con la bambina: la balena, i dinosauri e le sale più colorate, in 90 minuti. Uscire entro le 16:30.", "Sito ufficiale (07/12): chiuso dal 24 al 26 dicembre, il 27 aperto dalle 10:00 alle 17:50."], f: "Wikipedia e conoscenza generale" }
],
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
        { ora: "~22:30", nome: "Check-in alloggio", desc: "77 Caledonian Road, vicino a King's Cross.", q: "King's Cross Station", ll: [51.53312, -0.11943], casa: true },
        { ora: "Dopo il check-in", nome: "Cena da Dishoom King's Cross", desc: "Il mercoledì chiude alle 23: con l'arrivo verso le 22:30 è stretto. Se non ce la fate, una cena veloce vicino all'alloggio. Accoglie i bambini.", q: "Dishoom King's Cross", ll: [51.53612, -0.12552], vicino: [{"n": "Coal Drops Yard", "t": ["instagrammabile", "locale"], "m": "a due passi", "d": "Le ex rimesse del carbone con i tetti a ventaglio. Il mercatino natalizio di King's Cross chiude alle 22 o alle 23 secondo Time Out, da verificare.", "q": "Coal Drops Yard, London N1C 4DQ"}, {"n": "Granary Square", "t": ["instagrammabile", "bimbi"], "m": "5 minuti a piedi", "d": "Piazza sul canale con i gradini sull'acqua e le fontane, di sera illuminata.", "q": "Granary Square, London N1C 4AA"}] }
      ],
      pub: { nome: "The Parcel Yard", dove: "dentro la stazione di King's Cross", q: "The Parcel Yard King's Cross", ll: [51.53248, -0.1238], alt: "Con la bambina: lo stesso Parcel Yard, che ha un menu bambini, oppure Dishoom." },
      nota: "Non avrete cenato, quindi cena e poi pub, senza orari rigidi. Atterrate a Stansted, non a Luton."
    },
    {
      iso: "2026-12-24", breve: "24 gio", data: "Giovedì 24 dicembre", titolo: "Vigilia: Borough, St Paul's, Fortnum & Mason, luminarie del West End e cena a Soho", mezzo: "transit",
      pianoB: "Con la pioggia salta il lungofiume: dopo Borough Market e Southwark Cathedral vai a St Paul's, che è al coperto. Fortnum & Mason, Hamleys e Covent Garden (piazza in parte coperta) sono al chiuso o quasi. Neal's Yard e le luminarie di Regent Street e Carnaby si saltano.",
      pioggia: { togli: ["Lungofiume: Clink Street, Golden Hinde e Globe", "Neal's Yard e Seven Dials", "Regent Street e Carnaby Street, solo luminarie"], mod: { "Millennium Bridge e Tate Modern": { nome: "Pausa al coperto a Bankside", desc: "Con la pioggia niente ponte: la Tate Modern (gratuita) è aperta solo se il 24 non è tra i giorni di chiusura, da verificare sul sito Tate; altrimenti un caffè in zona." } } },
      tappe: [
        { ora: "09:15", nome: "Metro per London Bridge", desc: "Dall'alloggio a King's Cross St Pancras a piedi (10 minuti), poi la Northern line fino a London Bridge, circa 15 minuti.", q: "London Bridge Station", ll: [51.505, -0.0865], mezzo: "transit" },
        { ora: "09:45", nome: "Borough Market", desc: "Colazione e spuntino tra le bancarelle. La vigilia chiude alle 15 e riapre solo il 28 (chiuso dal 25 al 27): per questo è la prima tappa.", q: "Borough Market", ll: [51.50553, -0.0904], vicino: [{"n": "Hay's Galleria", "t": ["instagrammabile"], "m": "6 minuti a piedi", "d": "Galleria vittoriana con la copertura in vetro, affacciata sul Tamigi. Orari della vigilia da verificare.", "q": "Hay's Galleria, Tooley Street, London SE1 2HD"}] },
        { ora: "10:45", nome: "Southwark Cathedral", desc: "Cattedrale gotica accanto al mercato, ingresso libero. Orari della vigilia da verificare.", q: "Southwark Cathedral, London", ll: [51.50613, -0.08962] },
        { ora: "11:15", nome: "Lungofiume: Clink Street, Golden Hinde e Globe", desc: "Passeggiata di circa 1,3 km sul Tamigi: le rovine del palazzo dei vescovi di Winchester, la replica del galeone Golden Hinde e lo Shakespeare's Globe da fuori.", q: "Shakespeare's Globe, Bankside, London", ll: [51.50812, -0.09719], vicino: [{"n": "Spiaggetta di Bankside", "t": ["curioso"], "m": "lungo il tragitto", "d": "Con la bassa marea compare un tratto di riva sul Tamigi dove si cercano oggetti antichi (mudlarking). Dipende dalla marea, da verificare: la fonte è il blog di un hotel.", "q": "Bankside Foreshore, London"}] },
        { ora: "12:00", nome: "Millennium Bridge e Tate Modern", desc: "Il ponte pedonale ha la cupola di St Paul proprio davanti. La Tate Modern si vede da fuori: il sito Tate non pubblica gli orari del 24-26: di solito è chiusa, da verificare.", q: "Millennium Bridge, London", ll: [51.50989, -0.09851] },
        { ora: "12:30", nome: "Cattedrale di St Paul", desc: "Dentro solo se è aperta ai turisti il 24, da verificare (il 25 è chiusa). Altrimenti da fuori, con Paternoster Square dietro.", q: "St Paul's Cathedral", ll: [51.51379, -0.09845], vicino: [{"n": "London Museum a Smithfield", "t": ["curioso"], "m": "12 minuti a piedi", "d": "Il nuovo museo della città, aperto da fine novembre (Londonist), con la carrozza del Lord Mayor. Orari del 24 da verificare.", "q": "London Museum, West Smithfield, London EC1A 9PS"}, {"n": "One New Change: laghetto e terrazza", "t": ["instagrammabile", "gratis"], "m": "3 minuti a piedi", "d": "All'angolo con Cannon Street un laghetto riflettente dove fotografare la cupola. La terrazza sul tetto dovrebbe essere gratuita, orari del 24 da verificare.", "q": "One New Change, London EC4M 9AF"}, {"n": "Postman's Park", "t": ["curioso", "locale", "gratis"], "m": "6 minuti verso nord", "d": "Piccolo parco con il Memorial to Heroic Self-Sacrifice: targhe in ceramica per persone comuni morte salvando altri. La maggior parte dei turisti passa oltre.", "q": "Postman's Park, London EC1A 4DT"}, {"n": "Christchurch Greyfriars", "t": ["locale", "gratis"], "m": "6 minuti a piedi", "d": "Giardino silenzioso al posto di una grande chiesa distrutta nella guerra, di solito quasi vuoto.", "q": "Christchurch Greyfriars Church Garden, London EC1A 7BA"}] },
        { ora: "13:15", nome: "Pranzo in zona St Paul's", desc: "Un pub o un locale tra St Paul's e Cheapside, aperti la vigilia da verificare.", q: "Cheapside, London", ll: [51.51391, -0.09289] },
        { ora: "14:15", nome: "Royal Exchange e Mansion House", desc: "Si passa da Bank: le facciate neoclassiche e le luci della City.", q: "Royal Exchange, London", ll: [51.51365, -0.087] },
        { ora: "14:35", nome: "Metro da Bank a Piccadilly Circus", desc: "Central line fino a Holborn, poi Piccadilly line fino a Piccadilly Circus: circa 25 minuti. Monument e Tower restano fuori dal giro.", q: "Bank Station, London", ll: [51.51330, -0.08905], mezzo: "transit" },
        { ora: "15:10", nome: "Fortnum & Mason, Piccadilly", desc: "Grande magazzino del tè e delle specialità, dal 1707, con le vetrine di Natale. Idea approvata dal gruppo. A 8 minuti a piedi da Piccadilly Circus. La vigilia chiude presto (circa le 17, da verificare): per questo è il primo negozio del pomeriggio.", q: "Fortnum & Mason, 181 Piccadilly, London", ll: [51.50819, -0.13814], idea: true, vicino: [{"n": "Piccadilly Arcade", "t": ["instagrammabile"], "m": "2 minuti a piedi", "d": "Galleria coperta di negozi di lusso, di fronte alla Burlington Arcade.", "q": "Piccadilly Arcade, London SW1Y 6NH"}, {"n": "Hatchards", "t": ["curioso"], "m": "2 minuti a piedi", "d": "Libreria in Piccadilly dal 1797, con le vetrine natalizie.", "q": "Hatchards, 187 Piccadilly, London W1J 9LE"}] },
        { ora: "16:00", nome: "Piccadilly Circus", desc: "Le grandi insegne luminose, a 8 minuti a piedi da Fortnum & Mason. Si guarda e si passa, poi si risale Regent Street.", q: "Piccadilly Circus London", ll: [51.5100, -0.1347], vicino: [] },
        { ora: "16:20", nome: "Hamleys, Regent Street", desc: "Il grande negozio di giocattoli a sette piani, 188-196 Regent Street, pensato per Ludovica. La vigilia è aperto fino a sera presto, orari da verificare [S]; il 25 è chiuso. Ingresso libero, si può anche solo guardare.", q: "Hamleys, 188-196 Regent Street, London W1B 5BT", ll: [51.5122, -0.1397] },
        { ora: "17:00", nome: "Regent Street e Carnaby Street, solo luminarie", desc: "L'arco di angeli sopra Regent Street e i disegni luminosi di Carnaby Street, accesi la sera. La vigilia i negozi sono ormai chiusi o stanno chiudendo: si cammina e si guardano le vetrine. Circa 15 minuti a piedi tra le due strade.", q: "Regent Street Christmas lights London", ll: [51.5131, -0.1409] },
        { ora: "17:45", nome: "Neal's Yard e Seven Dials", desc: "Il cortile colorato di Neal's Yard e l'incrocio con la colonna a sei quadranti: botteghe e piccoli negozi la vigilia aperti fino a sera presto, da verificare. Si arriva a piedi da Carnaby Street (circa 20 minuti), poi la piazza è a pochi minuti.", q: "Neal's Yard, London WC2H 9DP", ll: [51.51444, -0.12712] },
        { ora: "18:10", nome: "Covent Garden Market e negozi", desc: "La piazza con le luminarie e le bancarelle dell'Apple Market, la vigilia aperte fino a sera presto (circa le 18, da verificare). Con il buio è la parte più bella: un vin brulé in piazza prima di Soho. Il 25 il mercato è chiuso.", q: "Covent Garden Piazza, London", ll: [51.51201, -0.12181], vicino: [{"n": "Gingerbread City", "t": ["bimbi", "curioso"], "m": "10 minuti a piedi", "d": "Mini città di pan di zenzero con ponti e un trenino, aperta fino al 3 gennaio (fonte Londonist). Serve prenotare; orari della vigilia da verificare.", "q": "Gingerbread City, Covent Garden, London"}, {"n": "Miracle on Russell Street", "t": ["locale", "curioso"], "m": "3 minuti a piedi", "d": "Bar natalizio a tema, per adulti: non adatto a Ludovica. Apertura della vigilia da verificare.", "q": "Miracle on Russell Street, Covent Garden, London"}, {"n": "Neal's Yard", "t": ["instagrammabile"], "m": "6 minuti a piedi", "d": "Cortile pedonale con le facciate colorate, a Natale con albero e luci. Ingressi da Monmouth Street e Short's Gardens.", "q": "Neal's Yard, London WC2H 9DP"}, {"n": "Seven Dials", "t": ["curioso"], "m": "5 minuti a piedi", "d": "Incrocio di vie attorno a una colonna con sei quadranti solari, con vicoli e luci tutto intorno.", "q": "Seven Dials, London WC2H 9HD"}, {"n": "Cecil Court", "t": ["curioso"], "m": "10 minuti a piedi", "d": "Vicolo vittoriano di librerie antiquarie, detto la Diagon Alley di Londra. La vigilia le librerie dovrebbero essere aperte, orari da verificare.", "q": "Cecil Court, London WC2N 4HE"}, {"n": "The Lamb & Flag", "t": ["curioso", "locale"], "m": "5 minuti a piedi", "d": "Pub dall'aria dickensiana in un vicolo di Rose Street. Apertura della vigilia e ingresso per la bambina da verificare.", "q": "The Lamb and Flag, 33 Rose Street, London WC2E 9EB"}] },
        { ora: "19:35", nome: "Soho: Old Compton Street e Berwick Street", desc: "A piedi da Covent Garden a Soho (circa 15 minuti), poi un giro tra Old Compton Street e Berwick Street con le luci di Natale. Alle 20:00 si parte in Uber per la cena a Exmouth Market.", q: "Old Compton Street, London W1D", ll: [51.5137, -0.1313] },
        { ora: "20:00", nome: "Uber da Soho a Exmouth Market", desc: "Circa 3 km verso Clerkenwell, 20-25 minuti la sera della vigilia, stima 12-18 sterline [S]. La metro conviene meno: servono due cambi e un tratto a piedi. Partire entro le 20:20 per essere al tavolo alle 20:45.", q: "Exmouth Market, London EC1R 4QD", ll: [51.5257, -0.1088], mezzo: "driving", durata: 25 },
        { ora: "20:45", nome: "Cena della vigilia: Black Bear Burger, Exmouth Market", desc: "17 Exmouth Market, Clerkenwell EC1R 4QD, tel. +44 20 7837 1039. Tavolo per 5 prenotato su SevenRooms per giovedì 24/12 dalle 20:45 alle 21:30: sono 45 minuti, il tempo standard del tavolo, quindi se serve più tempo conviene chiederlo in sala. Il 23/12 il locale ha mandato un'email con il pulsante «Confirm reservation»: va premuto. Cambi e disdette si comunicano 24 ore prima. Il numero di prenotazione è nell'email, non qui. Hamburger, di solito adatti ai bambini [S]. Le coordinate sono approssimate [S].", q: "Black Bear Burger, 17 Exmouth Market, London EC1R 4QD", ll: [51.5257, -0.1088], costo: "da pagare al locale", durata: 45 },
        { ora: "21:45", nome: "Taxi di rientro in alloggio", desc: "Da Exmouth Market a 77 Caledonian Road sono circa 1,5 km: 7-10 minuti in taxi o Uber, stima 8-12 sterline [S]. A piedi circa 25 minuti, ma con la bambina a quest'ora conviene il taxi. La sera della vigilia la metro chiude prima del solito [S].", q: "77 Caledonian Road, London N1 9BT", ll: [51.53312, -0.11943], casa: true, mezzo: "driving" }
      ],
      pub: null,
      nota: "Giornata dei negozi e dei mercati, fuori fino a dopo cena senza rientro: Borough (chiude alle 15, chiuso dal 25 al 27) e la City di mattina, poi il West End: Fortnum & Mason per primo perché chiude presto, Hamleys, le luminarie di Regent Street e Carnaby, Neal's Yard e Covent Garden al buio. Cena alle 20:45 da Black Bear Burger a Exmouth Market (prenotata: da confermare dall'email del locale), Uber da Soho e rientro in taxi. Leadenhall Market è passato al 26, a due passi dallo Sky Garden; Monument e Tower tolti. Il pranzo di Natale da Idalia è il 25 alle 13:15."
    },
    {
      iso: "2026-12-25", breve: "25 ven", data: "Venerdì 25 dicembre", titolo: "Natale a Londra: Westminster, pranzo da Idalia a Olympia, Southbank e Chinatown", mezzo: "walking",
      pianoB: "Il 25 quasi tutto è chiuso: con la pioggia forte accorcia il giro e prendi un taxi tra una tappa e l'altra (di solito circolano, da verificare). L'Abbey, per la messa, è al coperto. Il pranzo da Idalia è al chiuso. Con pioggia forte salta la passeggiata sul Tamigi: dopo il pranzo si può andare direttamente a Chinatown, con una pausa in un locale aperto.",
      pioggia: { togli: ["Russell Square", "Uber da Olympia a Southbank", "Hungerford Bridge e Southbank", "London Eye da fuori", "BrewDog Waterloo (sosta, da confermare)", "Goodwin's Court"], aggiungi: [{ dopo: "Pranzo di Natale da Idalia, Pillar Hall", ora: "15:15", nome: "Pausa al coperto prima di cena", desc: "Con la pioggia si salta Southbank, il London Eye e BrewDog: dopo il pranzo un Uber diretto verso Chinatown e una sosta in un locale aperto, poi cena alle 19:00. Il locale va scelto tra quelli aperti il 25." }] },
      tappe: [
        { ora: "08:15", nome: "Partenza dall'alloggio", desc: "Si va a piedi: oggi non circolano metro, treni e bus TfL. Fino all'Abbey sono circa 5,5 km passando da Bloomsbury e Covent Garden; un taxi fino all'Abbey toglie 5 km alla giornata.", q: "King's Cross Station", ll: [51.53312, -0.11943], casa: true },
        { ora: "08:35", nome: "Russell Square", desc: "Giardini e fontana, tranquilli la mattina di Natale.", q: "Russell Square, London", ll: [51.52305, -0.12425], vicino: [{"n": "Lamb's Conduit Street", "t": ["locale"], "m": "10 minuti a piedi", "d": "Via di botteghe indipendenti e pub vittoriani, considerata un segreto di Bloomsbury. Il 25 è tutto chiuso: vale per l'atmosfera, non per i negozi.", "q": "Lamb's Conduit Street, London WC1N 3NG"}, {"n": "Coram's Fields", "t": ["bimbi"], "m": "12 minuti a piedi", "d": "Parco giochi di 7 acri, gli adulti entrano solo se accompagnati da un bambino. Orari del 25 da verificare.", "q": "Coram's Fields, London WC1N 1DN"}] },
        { ora: "08:50", nome: "British Museum, solo da fuori", desc: "Il colonnato e il cortile d'ingresso. Il museo è chiuso.", q: "British Museum, Great Russell Street, London", ll: [51.51931, -0.12671] },
        { ora: "09:40", nome: "Trafalgar Square", desc: "Albero di Natale norvegese e colonna di Nelson, con la National Gallery sullo sfondo. Sosta breve: il 27 si torna qui per la National Gallery.", q: "Trafalgar Square", ll: [51.50806, -0.12801], vicino: [{"n": "Passeggiate di Pepys e Dickens", "t": ["curioso"], "m": "partenza dalla piazza", "d": "Londonist segnala due visite a piedi il giorno di Natale con partenza da Trafalgar Square, sulle tracce di Pepys e di Dickens. Orari e prenotazione non letti: da verificare.", "q": "Trafalgar Square, London"}, {"n": "Albero di Natale e Quarto Plinto", "t": ["curioso", "gratis"], "m": "sul posto", "d": "L'albero è un abete norvegese donato ogni anno. Sul quarto basamento c'è un'opera contemporanea che cambia.", "q": "Fourth Plinth, Trafalgar Square, London WC2N 5DN"}] },
        { ora: "10:00", nome: "Whitehall e Horse Guards", desc: "Si scende lungo Whitehall: Downing Street dal cancello, le guardie a cavallo di Horse Guards.", q: "Horse Guards Parade, London", ll: [51.50466, -0.12826], vicino: [{"n": "Cancello di Downing Street", "t": ["curioso", "gratis"], "m": "2 minuti a piedi", "d": "La via del primo ministro si guarda dal cancello su Whitehall, non si entra.", "q": "Downing Street, London SW1A 2AA"}] },
        { ora: "10:30", nome: "Westminster Abbey, messa cantata di Natale", desc: "Messa cantata di Natale con i cori. Gratuita ma con prenotazione obbligatoria sul sito dell'Abbey. In alternativa la Santa Comunione delle 8:00 e il Vespro delle 15:00 non richiedono prenotazione. La visita turistica il 25 è chiusa. Arrivare verso le 10:10.", q: "Westminster Abbey", ll: [51.4994, -0.12739], costo: "gratis" },
        { ora: "11:40", nome: "Big Ben e Parliament Square", desc: "Le statue di Churchill e Mandela in Parliament Square e il Palazzo di Westminster dal ponte.", q: "Big Ben", ll: [51.5007, -0.12457], vicino: [{"n": "Battello dal Westminster Pier", "t": ["bimbi", "curioso"], "m": "3 minuti a piedi", "d": "Crociera sul Tamigi in partenza da Westminster Pier. Il servizio del 25 è da verificare.", "q": "Westminster Pier, London SW1A 2JH"}, {"n": "Victoria Tower Gardens", "t": ["locale", "bimbi", "gratis"], "m": "8 minuti a piedi", "d": "Parco lungo il Tamigi dietro il Parlamento, con i Borghesi di Calais e la vista sulla Victoria Tower. Di solito quasi vuoto.", "q": "Victoria Tower Gardens, London SW1P 3JA"}] },
        { ora: "11:55", nome: "St James's Park", desc: "Il lago con i pellicani e la vista su Horse Guards: una sosta con la merenda.", q: "St James's Park, London", ll: [51.50313, -0.13317], vicino: [{"n": "Blue Bridge e i pellicani", "t": ["curioso", "bimbi", "gratis"], "m": "dentro il parco", "d": "Dal ponte si vedono Buckingham Palace da una parte e Horse Guards dall'altra. Nel parco vivono i pellicani.", "q": "Blue Bridge, St James's Park, London"}] },
        { ora: "12:10", nome: "Buckingham Palace", desc: "Il Victoria Memorial e i cancelli. Il cambio della guardia non c'è tutti i giorni, da verificare.", q: "Buckingham Palace", ll: [51.50083, -0.143] },
        { ora: "12:30", nome: "Uber da Buckingham Palace a Olympia", desc: "Il 25 niente metro né bus: Uber o taxi, circa 7 km e 25-30 minuti con le strade vuote, stima da verificare (circa 20-30 sterline). Prenotare l'auto con l'app per tempo e partire non oltre le 12:35: il tavolo è alle 13:15, tolleranza di 15 minuti.", q: "Idalia, Pillar Hall, 5 Olympia Way, London W14 0EY", ll: [51.49731, -0.21072], mezzo: "driving" },
        { ora: "13:15", nome: "Pranzo di Natale da Idalia, Pillar Hall", desc: "5 Olympia Way, London W14 0EY. Tavolo per 5 alle 13:15 (la prenotazione era per il 24 alle 20:15: va spostata o riconfermata con il locale). Menu di Natale a 95 sterline a persona, servizio dalle 12:00 alle 17:00, dal sito ufficiale (https://www.pillarhall.co.uk/whats-on/christmas-day-at-idalia/): da chiedere il prezzo per Ludovica, il menu bambini e le condizioni di pagamento. Il menu comprende piatti speziati: da guardare prima. Tolleranza di 15 minuti sul ritardo. Durata prevista circa 1 ora e 45.", q: "Idalia, Pillar Hall, 5 Olympia Way, London W14 0EY", ll: [51.49731, -0.21072], costo: "95 £ a persona (da verificare)", durata: 105 },
        { ora: "15:00", nome: "Uber da Olympia a Southbank", desc: "Circa 8 km e 30 minuti con le strade vuote, stima da verificare (circa 20-30 sterline). Si scende all'imbocco di Hungerford Bridge, lato Charing Cross, per vedere la riva al tramonto (circa le 16).", q: "Hungerford Bridge, London", ll: [51.50745, -0.1201], mezzo: "driving" },
        { ora: "15:40", nome: "Hungerford Bridge e Southbank", desc: "Dal tramonto (circa le 16) il Tamigi si accende: dal ponte pedonale accanto a Charing Cross si vede la riva con Big Ben e il London Eye illuminati. Passeggiata sulla riva sud, le luminarie sono accese anche il 25.", q: "Hungerford Bridge, London", ll: [51.50745, -0.12010], vicino: [{"n": "Winter Light, Southbank Centre", "t": ["instagrammabile", "gratis"], "m": "sulla riva sud", "d": "Installazioni di luce gratuite e senza prenotazione (Londonist). Orari del 25 da verificare.", "q": "Southbank Centre, Belvedere Road, London SE1 8XX"}, {"n": "Jubilee Gardens", "t": ["bimbi", "gratis"], "m": "10 minuti a piedi", "d": "Giardino ai piedi del London Eye, con prato e panchine per una sosta con la bambina.", "q": "Jubilee Gardens, London SE1 7PB"}] },
        { ora: "16:30", nome: "London Eye da fuori", desc: "La ruota illuminata, vista dalla riva. Il 25 le corse sono chiuse o da verificare: si guarda soltanto.", q: "London Eye", ll: [51.50335, -0.11957] },
        { ora: "16:50", nome: "BrewDog Waterloo (sosta, da confermare)", desc: "Unit G, Waterloo Station, SE1 7BH, a circa 800 metri dal London Eye. Il bar più grande del Regno Unito, con birre artigianali, hamburger e pizza, scivolo, bowling e ping pong. Bambini ammessi fino alle 21:00, con fasciatoio e parcheggio passeggini. DA CONFERMARE: gli orari del 25/12 non sono pubblicati, il locale potrebbe essere chiuso o ridotto. Se è chiuso si salta la sosta. Sito: https://brewdog.com/pages/bars/waterloo", q: "BrewDog Waterloo, Unit G, Waterloo Station, London SE1 7BH", ll: [51.50385, -0.11265], k: "brewdog-waterloo", durata: 60 },
        { ora: "18:15", nome: "Goodwin's Court", desc: "Facoltativa, lungo la strada verso Chinatown: il vicolo ottocentesco con le lanterne a gas, vicino a St Martin's Lane. Dal ponte di Hungerford sono circa 20 minuti a piedi.", q: "Goodwins Court, London", ll: [51.51095, -0.12633] },
        { ora: "19:00", nome: "Cena a Chinatown, Golden Phoenix", desc: "Golden Phoenix, 37-38 Gerrard Street, W1D 5QB, cucina cantonese, tel. 020 7439 9123, sito https://goldenphoenixchinatown.co.uk/ (con prenotazione online). Dal BrewDog si va in taxi (10 minuti) o a piedi sul ponte di Hungerford. Il sito ufficiale non dice nulla sul 25 dicembre: una guida di dicembre 2026 (Destined for London) lo elenca tra i locali aperti, ma va confermato con una telefonata e prenotato un tavolo per 5. Alternativa: Orient London, 15 Wardour Street, tel. 020 7989 8880, sito https://www.orientlondon.com/ (orari di Natale non pubblicati). Le coordinate sono approssimate [S].", q: "Golden Phoenix, 37-38 Gerrard Street, London W1D 5QB", ll: [51.51117, -0.13171], costo: "da pagare al locale" },
        { ora: "21:00", nome: "Taxi di rientro", desc: "Metro e bus non circolano il 25: si torna in taxi fino all'alloggio. Stima circa 15-20 sterline dal centro, da verificare. Si può chiamare con un'app o fermare in strada.", q: "King's Cross Station", ll: [51.53312, -0.11943], casa: true, mezzo: "driving" }
      ],
      pub: null,
      nota: "Giornata lunga, fuori fino a dopo cena: la mattina circa 6 km a piedi da King's Cross a Buckingham Palace, poi due Uber (a Olympia e a Southbank) e un tratto a piedi sul ponte di Hungerford. Il pranzo di Natale da Idalia è alle 13:15 (tavolo del 24 spostato al 25). Tolti Covent Garden, Piccadilly e Regent Street: sono nel 24 e nel 26. Le tappe facoltative (London Eye, BrewDog, Goodwin's Court) si possono saltare per far riposare Ludovica. Rientro in taxi alle 21. Niente negozi né mercati. Pub quasi tutti chiusi."
    },
    {
      iso: "2026-12-26", breve: "26 sab", data: "Sabato 26 dicembre", titolo: "Boxing Day: Harrods, Notting Hill, Harry Potter Shop, Leadenhall e Sky Garden", mezzo: "transit",
      pianoB: "Harrods è tutto al coperto e ha ristoranti dentro: con la pioggia fermati lì e salta Notting Hill. L'Harry Potter Shop e lo Sky Garden sono al chiuso. A Canary Wharf i centri commerciali sono sotterranei e coperti: con la pioggia si resta lì e si salta Crossrail Place.",
      pioggia: { togli: ["Notting Hill: case colorate e Portobello Road"], mod: { "Central line per Tottenham Court Road": { ora: "14:30", nome: "Metro per Tottenham Court Road", desc: "Con la pioggia niente Notting Hill: da Kensington si va diretti all'Harry Potter Shop. Percorso e tempi aggiornati su TfL Go." } } },
      tappe: [
        { ora: "09:00", nome: "Binario 9¾", desc: "Foto gratuita a King's Cross, a due passi dall'alloggio.", q: "Platform 9 3/4 King's Cross", ll: [51.53219, -0.12391], costo: "gratis", vicino: [{"n": "Coal Drops Yard", "t": ["instagrammabile"], "m": "5 minuti a piedi", "d": "Luci e mercatino di Natale di King's Cross. Il sabato è aperto fino alle 23 secondo Time Out, da verificare per il 26.", "q": "Coal Drops Yard, London N1C 4DQ"}, {"n": "Granary Square e Regent's Canal", "t": ["locale", "bimbi"], "m": "7 minuti a piedi", "d": "Gradini sul canale e fontane, poi la passeggiata lungo l'acqua.", "q": "Granary Square, London N1C 4AA"}] },
        { ora: "09:45", nome: "Piccadilly line per Knightsbridge", desc: "Da King's Cross circa 20 minuti. Il 26 la metro ha orario ridotto.", q: "Knightsbridge Station, London", ll: [51.5015, -0.1605], mezzo: "transit" },
        { ora: "10:15", nome: "Harrods", desc: "Knightsbridge. Orari del Boxing Day da verificare (una fonte dice 10-21, un'altra 11-20), saldi e code.", q: "Harrods, 87-135 Brompton Road, London SW1X 7XL", ll: [51.49921, -0.16299], vicino: [{"n": "Beauchamp Place", "t": ["locale"], "m": "8 minuti a piedi", "d": "Via di boutique e ristoranti dietro Harrods. Cosa è aperto il 26 da verificare.", "q": "Beauchamp Place, London SW3 1NG"}, {"n": "Brompton Oratory", "t": ["curioso", "gratis"], "m": "8 minuti a piedi", "d": "Interno tra i più belli delle chiese cattoliche inglesi, con la navata più larga di quella di St Paul. Vicino al V&A, bastano venti minuti.", "q": "Brompton Oratory, Brompton Road, London SW7 2RP"}] },
        { ora: "12:30", nome: "Pranzo veloce: street food a Winter Wonderland", desc: "Bancarelle di cibo da strada a Hyde Park Winter Wonderland (sito https://hydeparkwinterwonderland.com/, aperto dal 19 novembre al 3 gennaio, 11:00-22:00 secondo la pagina del 07/12): hot dog, panini, crêpe, patate, circa 8-15 sterline a persona [S]. L'ingresso al parco dei divertimenti ha un biglietto a orario (prezzo da controllare sul sito; l'ingresso è gratuito con una spesa di 25 sterline in attrazioni). Se è troppo affollato: panini e take-away lungo Brompton Road e Knightsbridge, da mangiare su una panchina di Hyde Park. Evitare le sale di Harrods, più care e lente.", q: "Hyde Park Winter Wonderland, London", ll: [51.5046, -0.1569], costo: "circa 10 sterline a testa" },
        { ora: "14:15", nome: "Notting Hill: case colorate e Portobello Road", desc: "Chepstow Villas e le vie con le case pastello, poi Portobello Road. Il mercato il 26 è chiuso, da verificare: si vede la via senza bancarelle. Si arriva a piedi da Hyde Park attraverso Kensington Gardens (circa 2,4 km), con il Diana Memorial Playground sul percorso per Ludovica.", q: "Portobello Road, London", ll: [51.51634, -0.20532], vicino: [{"n": "Diana Memorial Playground", "t": ["bimbi", "gratis"], "m": "10 minuti a piedi", "d": "Parco giochi a tema Peter Pan, con nave dei pirati, spiaggia e tende. Orari invernali da verificare.", "q": "Diana Memorial Playground, Kensington Gardens, London W2 4RU"}, {"n": "Statua di Peter Pan", "t": ["curioso", "bimbi"], "m": "12 minuti a piedi", "d": "La statua di George Frampton del 1912, vicino al lago.", "q": "Peter Pan statue, Kensington Gardens, London"}, {"n": "Round Pond", "t": ["locale"], "m": "12 minuti a piedi", "d": "Stagno circolare davanti a Kensington Palace.", "q": "Round Pond, Kensington Gardens, London"}, {"n": "Lancaster Road", "t": ["instagrammabile"], "m": "5 minuti dal Portobello", "d": "La via con le case più colorate. Sono case private: rispetto e poco rumore. Alcuni residenti hanno dipinto di nero le facciate per scoraggiare i fotografi.", "q": "Lancaster Road, London W11 1QS"}, {"n": "Hillgate Place e Farm Place", "t": ["instagrammabile"], "m": "vicino a Notting Hill Gate", "d": "Vicoli con file di case colorate, tra cui la porta rosa di Farm Cottage.", "q": "Farm Place, London W8 7SX"}, {"n": "Elgin Crescent", "t": ["locale", "instagrammabile"], "m": "5 minuti a piedi", "d": "Meno affollata di Lancaster Road, con case più sobrie.", "q": "Elgin Crescent, London W11 2JA"}, {"n": "St Luke's Mews", "t": ["curioso"], "m": "10 minuti a piedi", "d": "La casa rosa del film Love Actually.", "q": "St Luke's Mews, London W11 1DF"}, {"n": "Churchill Arms", "t": ["curioso", "locale"], "m": "10 minuti a piedi", "d": "Pub di Kensington Church Street coperto di fiori e di decorazioni a Natale. Ingresso per la bambina da verificare.", "q": "Churchill Arms, 119 Kensington Church Street, London W8 7LN"}] },
        { ora: "15:00", nome: "Central line per Tottenham Court Road", desc: "Da Notting Hill Gate a Tottenham Court Road circa 15 minuti, poi 5 minuti a piedi. Linee ridotte il 26, da verificare.", q: "Notting Hill Gate Station, London", ll: [51.50913, -0.1961], mezzo: "transit" },
        { ora: "15:20", nome: "Harry Potter Shop, Oxford Street", desc: "134-140 Oxford Street (The Ribbon), aperto dal 4 novembre 2026: due piani ispirati a Diagon Alley. Entrare è gratuito. Orari del Boxing Day non trovati, da verificare. Posizione sulla mappa approssimata.", q: "Harry Potter Shop, 134-140 Oxford Street, London", ll: [51.5160, -0.1330], costo: "gratis", vicino: [{"n": "Luminarie di Oxford Street", "t": ["instagrammabile", "gratis"], "m": "sulla strada", "d": "Le luci di Natale della via, con le decorazioni a tema Harry Potter segnalate da Londonist: si vedono anche il 26 sera.", "q": "Oxford Street, London W1"}] },
        { ora: "16:20", nome: "Metro per Bank e Leadenhall", desc: "Da Tottenham Court Road a Bank con la Central line, diretta, circa 12 minuti, poi 5 minuti a piedi fino a Leadenhall Market. Linee ridotte il 26, da verificare.", q: "Tottenham Court Road Station, London", ll: [51.51650, -0.13080], mezzo: "transit" },
        { ora: "16:50", nome: "Leadenhall Market", desc: "Il mercato coperto vittoriano, con la copertura in vetro e le luci di Natale. Il 26 le botteghe e i locali sono chiusi: si guarda e si passa, a 5 minuti a piedi dallo Sky Garden.", q: "Leadenhall Market", ll: [51.51273, -0.0834], vicino: [{"n": "Bull's Head Passage", "t": ["curioso", "instagrammabile"], "m": "dentro il mercato", "d": "Il vicolo del mercato dove nel film di Harry Potter c'è l'ingresso del Paiolo Magico.", "q": "Bull's Head Passage, London EC3V 1LU"}, {"n": "Lloyd's Building e Gherkin", "t": ["curioso"], "m": "2 minuti a piedi", "d": "Il palazzo con tubi e scale all'esterno e, poco oltre, il Gherkin. Si guardano da fuori.", "q": "Lloyd's Building, 1 Lime Street, London EC3M 7HA"}] },
        { ora: "17:30", nome: "Sky Garden", desc: "20 Fenchurch Street. Ingresso gratuito con biglietto da prenotare in anticipo (vedi i promemoria): orari del 26 e chiusure da controllare sul sito. Arrivare 15 minuti prima.", q: "Sky Garden, 20 Fenchurch Street, London", ll: [51.51127, -0.08354], costo: "gratis con prenotazione" },
        { ora: "18:45", nome: "DLR da Bank a Canary Wharf", desc: "Da Monument si passa a Bank (collegata, circa 3 minuti a piedi) e si prende la DLR per Canary Wharf, circa 10 minuti. La pagina TfL sulle chiusure di Natale non elenca la DLR tra i servizi sospesi il 26, ma gli orari del 26 sono da verificare. Alternativa: Northern line fino a London Bridge e poi Jubilee line fino a Canary Wharf, circa 20 minuti in tutto.", q: "Bank Station, London", ll: [51.5133, -0.0886], mezzo: "transit" },
        { ora: "19:05", nome: "Canary Wharf", desc: "Canada Square e Cabot Square con i grattacieli alla sera, il giardino sul tetto di Crossrail Place e i centri commerciali sotterranei, al coperto e con bagni. Il Boxing Day orari di negozi e giardino possono essere ridotti: da verificare. Circa un'ora, poi si riparte per essere al George alle 21:00. Con la bambina: spazio aperto per correre in Canada Square e nessuna salita. Posizione sulla mappa approssimata.", q: "Canada Square, Canary Wharf, London E14 5AH", ll: [51.50503, -0.01946], durata: 65 },
        { ora: "20:15", nome: "Jubilee line per Waterloo", desc: "Jubilee line da Canary Wharf a Waterloo, circa 17 minuti. Alternativa se si è in ritardo: Uber o Bolt da Canary Wharf direttamente allo Strand, 25-30 minuti, costo da verificare.", q: "Waterloo Station, London", ll: [51.5031, -0.1132], mezzo: "transit" },
        { ora: "20:35", nome: "Waterloo Bridge: lo skyline sul fiume", desc: "Da Waterloo Station sono 5 minuti a piedi fino al ponte. A metà ponte, guardando a est, si vedono insieme St Paul's, i grattacieli della City (Walkie-Talkie, Cheesegrater, Gherkin) e lo Shard, con il fiume davanti e le luci della sera. È un punto sul fiume, non un rooftop: gratuito, piano e senza gradini per il passeggino, ma di sera tira vento. Si fa una sosta di 10-15 minuti, poi si prosegue a piedi sul ponte fino allo Strand: 10 minuti fino al George. Cosa si vede da lì e tempi a piedi sono da verificare.", q: "Waterloo Bridge, London", ll: [51.5086, -0.1170], durata: 15 },
        { ora: "21:00", nome: "Cena al pub: The George, Strand", desc: "213 Strand, WC2R 1AP, tel. 020 7353 9638. Tavolo per 5 prenotato su OpenTable per il menu del pub (Pub Menu). La carta di credito garantisce la prenotazione: se si annulla meno di 3 giorni prima, 10 sterline a persona. Modifiche online fino a 3 giorni prima. Tavolo tenuto 2 ore e 30. Posizione sulla mappa approssimata. Sito: https://www.georgeinthestrand.com/", q: "The George, 213 Strand, London WC2R 1AP", ll: [51.51376, -0.11332], costo: "da pagare al locale", durata: 120 },
        { ora: "23:00", nome: "Taxi di rientro", desc: "Ritorno all'alloggio.", q: "King's Cross Station", ll: [51.53312, -0.11943], casa: true, mezzo: "driving" }
      ],
      pub: { nome: "The George", dove: "Strand", q: "The George, 213 Strand, London WC2R 1AP", ll: [51.51376, -0.11332], alt: "Con la bambina: il gruppo ha deciso di andare comunque alle 21:00." },
      nota: "Metro ridotta e Elizabeth line ferma. Harrods e Harry Potter Shop hanno orari del Boxing Day da verificare. Royal Albert Hall e Albert Memorial sono tolti perché il 27 si va al Natural History Museum, a due passi; Fortnum & Mason (idea approvata) è passato alla vigilia, insieme al resto del West End. Kensington Gardens si attraversa solo a piedi verso Notting Hill. Portobello Market il 26 è chiuso. Lo Sky Garden è qui, di sera, con Leadenhall Market a 5 minuti. Dopo lo Sky Garden si va a Canary Wharf per un'ora (aggiunto il 19/12, al posto di Strand e Somerset House), poi sosta sullo skyline a Waterloo Bridge e al The George alle 21: il pranzo è veloce e lo spuntino per Ludovica va fatto prima di Canary Wharf, dove gli orari del 26 sono da verificare. Moonshine Saloon è tolto (solo maggiorenni, non compatibile con il pub alle 21)."
    },
    {
      iso: "2026-12-27", breve: "27 dom", data: "Domenica 27 dicembre", titolo: "National Gallery, Sunday roast a Islington, Natural History Museum e ritorno", mezzo: "transit",
      pianoB: "National Gallery e Natural History Museum sono al coperto e già prenotati. Il pranzo a Islington è al chiuso: con la pioggia usa i taxi tra una tappa e l'altra per non perdere gli orari.",
      tappe: [
        { ora: "09:15", nome: "Check-out e deposito bagagli", desc: "", q: "King's Cross Station", ll: [51.53312, -0.11943], casa: true },
        { ora: "09:40", nome: "Piccadilly line per Leicester Square", desc: "Da King's Cross circa 8 minuti, poi 5 minuti a piedi fino a Trafalgar Square.", q: "Leicester Square Station, London", ll: [51.51133, -0.12818], mezzo: "transit" },
        { ora: "10:15", nome: "National Gallery", desc: "Trafalgar Square. PRENOTATA alle 10:15 (ingresso gratuito con slot orario). Arrivare verso le 10:00 per i controlli. Con la bambina basta circa un'ora: si può restare fino alle 11:45, il roast è alle 13:00.", q: "The National Gallery, Trafalgar Square, London WC2N 5DN", ll: [51.50893, -0.12832], costo: "gratis", vicino: [{"n": "Mostra Renoir and Love", "t": ["curioso"], "m": "dentro il museo", "d": "Quaranta dipinti parigini di Renoir, fino al 31/01/2027 (Londonist). Se non è inclusa nel biglietto gratuito, serve un biglietto a parte: da verificare.", "q": "National Gallery, Trafalgar Square, London WC2N 5DN"}] },
        { ora: "12:10", nome: "Piccadilly e Northern line per Angel", desc: "Da Leicester Square con la Piccadilly line fino a King's Cross (circa 8 minuti), poi una fermata di Northern line fino ad Angel, poi 8 minuti a piedi: circa 35 minuti in tutto. Se si fa tardi, un taxi da Trafalgar Square.", q: "Angel Station, London", ll: [51.53224, -0.10575], mezzo: "transit" },
        { ora: "13:00", nome: "Sunday roast al The Old Queen's Head", desc: "44 Essex Road, Islington N1 8LN, a 8 minuti a piedi da Angel. PRENOTATO su OpenTable: tavolo per 5 alle 13:00, nella sala del roast al secondo piano. Tolleranza di 15 minuti sul ritardo, tavolo tenuto 2 ore e mezza. Per cambiare o avvisare: 020 7354 9993. L'orario valido è 13:00 (deciso dal gruppo).", q: "The Old Queen's Head, 44 Essex Road, London N1 8LN", ll: [51.5372, -0.10032], vicino: [{"n": "Chapel Market", "t": ["locale"], "m": "12 minuti a piedi", "d": "Mercato di quartiere aperto la domenica dalle 8:30 alle 16, con il mercato contadino dalle 10 alle 14. Il 27 dicembre da verificare.", "q": "Chapel Market, London N1 9EZ"}, {"n": "Camden Passage", "t": ["locale", "curioso"], "m": "4 minuti a piedi", "d": "Vicoli di antiquari e botteghe. Il mercato principale è mercoledì e sabato, la domenica le bancarelle non sono sicure.", "q": "Camden Passage, London N1 8EA"}] },
        { ora: "14:10", nome: "Metro per South Kensington", desc: "Da Angel a King's Cross con la Northern line, poi la Piccadilly line fino a South Kensington: circa 40 minuti in tutto, poi il sottopassaggio fino ai musei. Con il roast alle 13:00 restano circa 70 minuti a tavola: partire alle 14:10 al più tardi per entrare puntuali alle 15:00. Se si è in ritardo, Uber da Islington a South Kensington, circa 25 minuti.", q: "South Kensington Station, London", ll: [51.49412, -0.17358], mezzo: "transit" },
        { ora: "15:00", nome: "Natural History Museum", desc: "Cromwell Road. PRENOTATO alle 15:00 (ingresso gratuito con slot orario). Il dinosauro e la sala delle balene. Con la bambina bastano circa 90 minuti: uscire entro le 16:30 per il treno. Aperto il 27, dopo la chiusura del 24-26.", q: "Natural History Museum, Cromwell Road, London SW7 5BD", ll: [51.49651, -0.176], costo: "gratis", vicino: [{"n": "Kynance Mews", "t": ["instagrammabile", "locale"], "m": "10 minuti a piedi", "d": "Vicolo acciottolato con casette colorate, ex stalle dell'Ottocento.", "q": "Kynance Mews, London SW7 4QR"}, {"n": "Brompton Oratory", "t": ["curioso", "gratis"], "m": "10 minuti a piedi", "d": "Interno tra i più belli delle chiese cattoliche inglesi, accanto al V&A.", "q": "Brompton Oratory, Brompton Road, London SW7 2RP"}] },
        { ora: "16:35", nome: "Piccadilly line per King's Cross", desc: "Da South Kensington circa 20 minuti, poi 12 minuti a piedi fino all'alloggio.", q: "King's Cross Station", ll: [51.53049, -0.12166], mezzo: "transit" },
        { ora: "17:15", nome: "Ritiro bagagli", desc: "In alloggio, poi 10 minuti a piedi fino a St Pancras.", q: "King's Cross Station", ll: [51.53312, -0.11943], casa: true },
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
    { id: "aperture", t: "Aperture verificate sui siti ufficiali il 07/12", d: "Borough Market: 24/12 8:00-15:00, chiuso 25, 26 e 27. Westminster Abbey: visite chiuse 24 e 25, aperte il 26 dalle 10:00 alle 15:00, chiuse il 27. National Gallery e Natural History Museum: chiusi 24-26, aperti il 27 (NHM 10:00-17:50, National Gallery 10:00-18:00). Sky Garden: sabato e festivi 11:00-21:00, biglietti prenotabili fino a 3 settimane prima. Skate a Somerset House aperto fino al 10 gennaio. NON verificabili da robot (siti bloccati o senza orari di Natale): Harrods, Tower of London, St Paul's, Tate Modern, Harry Potter Shop, BrewDog." },
    { id: "skygarden", t: "Prenotare lo Sky Garden (26/12 alle 17:30)", d: "Ingresso gratuito, biglietti rilasciati circa 3 settimane prima, di solito il lunedì mattina. Il sito ufficiale (letto il 07/12) dice che i biglietti si prenotano ogni settimana fino a 3 settimane prima: il 26/12 è quindi già prenotabile. Sabato e festivi l'orario è 11:00-21:00. Un tavolo al ristorante vale come ingresso.", data: "2026-12-07", etichetta: "dal 7 dic" },
    { id: "stpaul", t: "Controllare se St Paul's è aperta alla visita il 24", d: "Letto il 23/12 sul sito ufficiale: il 24 alle 16:00 c'è il Christmas Carol Service con biglietto (ballottaggio chiuso), e gli orari di visita turistica di dicembre possono variare. Gli orari del 24 non risultano pubblicati: controllare su stpauls.co.uk prima delle 12:30. Se è chiusa alla visita, saltare la tappa e anticipare il pranzo." },
    { id: "abbey", t: "Prenotare la messa cantata di Natale a Westminster Abbey (25/12, 10:30)", d: "Gratuita ma con prenotazione obbligatoria sul sito dell'Abbey. Se non trovate posto: Santa Comunione alle 8:00 o Vespro alle 15:00, senza prenotazione. Sito ufficiale (07/12): le visite turistiche sono chiuse il 24, il 25 e la domenica 27; il 26 sono aperte dalle 10:00 alle 15:00. Il 25 si entra quindi solo per la funzione." },
    { id: "harrods", t: "Controllare gli orari di Harrods del 26", data: "2026-12-20", etichetta: "entro il 20 dic" },
    { id: "brewdog", t: "BrewDog Waterloo il 25/12: confermare che sia aperto", d: "Il sito non pubblica gli orari di Natale. Chiamare o scrivere al locale (pagina https://brewdog.com/pages/bars/waterloo) prima della sosta delle 17:55; se è chiuso si salta." },
    { id: "roast", t: "Telefonare al The Old Queen's Head per la bambina (roast del 27/12, tavolo già prenotato)", d: "Tavolo per 5 alle 13:00 già prenotato su OpenTable. Chiedere solo se accolgono Ludovica: 020 7354 9993." },
    { id: "cena24", t: "Confermare la cena del 24/12 alle 20:45 a Black Bear Burger, Exmouth Market (5 persone)", d: "Prenotazione fatta su SevenRooms. Il 23/12 è arrivata un'email del locale con il pulsante «Confirm reservation»: premerlo. Il tavolo è dalle 20:45 alle 21:30. Tel. +44 20 7837 1039, cambi e disdette 24 ore prima.", data: "2026-12-23", etichetta: "entro oggi" },
    { id: "cena25", t: "Prenotare la cena del 25 da Golden Phoenix, Chinatown (tavolo per 5, 19:00)", d: "37-38 Gerrard Street, tel. 020 7439 9123, sito https://goldenphoenixchinatown.co.uk/. Il sito non dice se il 25 è aperto: telefonare per confermare e prenotare. Alternativa Orient London, tel. 020 7989 8880, https://www.orientlondon.com/." },
    { id: "hpshop", t: "Orari dell'Harry Potter Shop il 26/12", d: "134-140 Oxford Street. Gli orari del Boxing Day non risultano: controllare sul sito del negozio." },
    { id: "idalia", ll: [51.49731, -0.21072], t: "Spostare la prenotazione di Idalia al 25/12 alle 13:15 (tavolo per 5)", d: "Era per il 24/12 alle 20:15. Il 25 il locale propone il menu di Natale a 95 sterline a persona (12:00-17:00, sito ufficiale pillarhall.co.uk): chiedere il prezzo per Ludovica, il menu bambini e le condizioni di pagamento, e correggere il nome della prenotazione (refuso).", data: "2026-12-12", etichetta: "entro il 12 dic" },
    { id: "jacuzzi", t: "Cancellare l'avviso SevenRooms di Jacuzzi", d: "Non è una prenotazione." },
  ],
  daVerificare: [
    "Orari di chiusura della metro la vigilia e servizio del 26 (TfL li pubblica a fine novembre)",
    "Quali pub sono aperti il 25",
    "Borough Market il 24 chiude alle 15 e riapre il 28; Leadenhall Market il 24 chiude presto e il 25 e 26 è chiuso (fonti web, riconfermare)",
    "Il 25 e 26 mercati e negozi chiusi: verificare in particolare Harrods e Harry Potter Shop il 26",
    "Idalia il 25: prezzo per la bambina, menu bambini e condizioni di pagamento da chiedere al locale",
    "St Paul's il 24 e messa del 25 a Westminster Abbey: visita e prenotazione",
    "Harrods e Harry Potter Shop il 26: orari. Portobello Market il 26: chiuso",
    "Canary Wharf il 26: orari di centri commerciali e giardino di Crossrail Place, DLR da Bank (non elencata tra le chiusure TfL ma da verificare) e tempi a piedi da Waterloo allo Strand; Waterloo Bridge: vista e vento di sera",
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
    { id: "idalia", nome: "Idalia, pranzo del 25", righe: ["Pillar Hall", "5 Olympia Way", "London W14 0EY"] },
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
    { id: "scarpe-eleg", cat: "Abbigliamento", t: "Scarpe più curate per il pranzo di Natale", per: ADULTI, q: () => 1, d: "Pranzo da Idalia, 25/12." },
    { id: "camicia", cat: "Abbigliamento", t: "Camicia o maglione elegante per il pranzo di Natale", per: ["uomo"], q: () => 1, d: "Pranzo da Idalia, 25/12." },
    { id: "cintura", cat: "Abbigliamento", t: "Cintura", per: ["uomo"], q: () => 1 },
    { id: "abito", cat: "Abbigliamento", t: "Abito o completo elegante per il pranzo di Natale", per: ["donna"], q: () => 1, d: "Pranzo da Idalia, 25/12." },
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
    { id: "b-vestito", cat: "Abbigliamento", t: "Vestito per il pranzo di Natale", per: ["bambina"], q: () => 1, d: "Pranzo da Idalia, 25/12." },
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
