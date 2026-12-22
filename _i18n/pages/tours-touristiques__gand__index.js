/* tours-touristiques/gand/index.html */
const L = (nl, en, de) => ({ nl, en, de });
const K = (s) => ({ nl: s, en: s, de: s });
module.exports = { seg: {
  // ----- Textes Google raccourcis (22/11/2026) -----
  'Château des Comtes, Saint-Bavon et Graslei : Gand en tour privé avec chauffeur.': L('Gravensteen, Sint-Baafs en Graslei: Gent als privétour met chauffeur.', 'Gravensteen, St Bavo’s and the Graslei: Ghent on a private tour with a chauffeur.', 'Grafenburg, Sankt-Bavo und Graslei: Gent als private Tour mit Chauffeur.'),
  'Chauffeur privé pour visiter Gand : Gravensteen, cathédrale Saint-Bavon, Graslei, beffroi et plus. Tours sur mesure avec Prestigia.': L('Privéchauffeur om Gent te bezoeken: Gravensteen, Sint-Baafskathedraal, Graslei, Belfort en meer. Tours op maat met Prestigia.', 'Private chauffeur to visit Ghent: the Gravensteen, St Bavo\'s Cathedral, the Graslei, the Belfry and more. Bespoke tours with Prestigia.', 'Privatchauffeur für Gent: Gravensteen, St.-Bavo-Kathedrale, Graslei, Belfried und mehr. Maßgeschneiderte Touren mit Prestigia.'),
  'Attractions touristiques à Gand | Chauffeur privé PRESTIGIA': L('Bezienswaardigheden in Gent | Privéchauffeur PRESTIGIA', 'Ghent Sightseeing | Private Chauffeur PRESTIGIA', 'Sehenswürdigkeiten in Gent | Privatchauffeur PRESTIGIA'),
  'Chauffeur privé pour visiter les attractions touristiques de Gand : Gravensteen, Cathédrale Saint-Bavon, Graslei, Beffroi et plus. Tours sur-mesure avec Prestigia.': L(
    'Privéchauffeur om de bezienswaardigheden van Gent te bezoeken: Gravensteen, Sint-Baafskathedraal, Graslei, Belfort en meer. Tours op maat met Prestigia.',
    'Private chauffeur to visit Ghent\'s attractions: the Gravensteen, St Bavo\'s Cathedral, the Graslei, the Belfry and more. Bespoke tours with Prestigia.',
    'Privatchauffeur für die Sehenswürdigkeiten von Gent: Gravensteen, St.-Bavo-Kathedrale, Graslei, Belfried und mehr. Maßgeschneiderte Touren mit Prestigia.'),
  'Découvrez les attractions incontournables de Gand avec un chauffeur privé qui vous dépose et vous reprend aux points convenus — Gravensteen, Graslei, Beffroi et plus.': L(
    'Ontdek de mooiste bezienswaardigheden van Gent met een privéchauffeur die u afzet en weer ophaalt op de afgesproken plaatsen — Gravensteen, Graslei, Belfort en meer.',
    'Discover Ghent\'s must-see attractions with a private chauffeur who drops you off and picks you up at agreed points — the Gravensteen, Graslei, Belfry and more.',
    'Entdecken Sie die schönsten Sehenswürdigkeiten von Gent mit einem Privatchauffeur, der Sie an vereinbarten Punkten absetzt und wieder abholt — Gravensteen, Graslei, Belfried und mehr.'),
  'Attractions touristiques à Gand': L('Bezienswaardigheden in Gent', 'Ghent attractions', 'Sehenswürdigkeiten in Gent'),
  'Château des Comtes (Gravensteen)': L('Gravensteen', 'Castle of the Counts (Gravensteen)', 'Grafenburg (Gravensteen)'),
  'Forteresse médiévale au cœur de Gand.': L('Middeleeuwse burcht in het hart van Gent.', 'Medieval fortress in the heart of Ghent.', 'Mittelalterliche Burg im Herzen von Gent.'),
  'Cathédrale Saint-Bavon': L('Sint-Baafskathedraal', 'St Bavo\'s Cathedral', 'St.-Bavo-Kathedrale'),
  'Cathédrale de Gand abritant le Retable de l\'Agneau mystique de Van Eyck.': L('Kathedraal van Gent met het Lam Godsretabel van Van Eyck.', 'Ghent\'s cathedral, home to Van Eyck\'s Ghent Altarpiece (Adoration of the Mystic Lamb).', 'Die Kathedrale von Gent mit dem Genter Altar (Anbetung des Lammes) von Van Eyck.'),
  'Graslei et Korenlei': L('Graslei en Korenlei', 'Graslei and Korenlei', 'Graslei und Korenlei'),
  'Quais historiques bordant la Lys, à Gand.': L('Historische kaaien langs de Leie, in Gent.', 'Historic quays along the Lys in Ghent.', 'Historische Kais an der Leie in Gent.'),
  'Beffroi de Gand': L('Belfort van Gent', 'Belfry of Ghent', 'Belfried von Gent'),
  'Beffroi de Gand classé au patrimoine mondial de l\'UNESCO.': L('Belfort van Gent, erkend als UNESCO-werelderfgoed.', 'The Belfry of Ghent, a UNESCO World Heritage Site.', 'Der Belfried von Gent, UNESCO-Welterbe.'),
  'Vrijdagmarkt': K('Vrijdagmarkt'),
  'Place animée et marché historique de Gand.': L('Levendig plein en historische markt van Gent.', 'Lively square and historic market of Ghent.', 'Belebter Platz und historischer Markt von Gent.'),
  'Patershol': K('Patershol'),
  'Quartier médiéval aux ruelles pavées de Gand.': L('Middeleeuwse wijk met kasseistraatjes in Gent.', 'Ghent\'s medieval quarter of cobbled lanes.', 'Mittelalterliches Viertel mit Kopfsteinpflastergassen in Gent.'),
  'Gand, les incontournables — itinéraire privé avec chauffeur': L('Gent, de hoogtepunten — privéroute met chauffeur', 'Ghent highlights — private itinerary with chauffeur', 'Gent, die Highlights — private Route mit Chauffeur'),
  'Itinéraire privé avec chauffeur à travers sept incontournables de Gand : petit béguinage classé UNESCO, quais Graslei et Korenlei, Groot Vleeshuis, château des Comtes, Patershol et Vrijdagmarkt, beffroi classé UNESCO et cathédrale Saint-Bavon. Transport privé ou visite clé en main (billets et réservations par nos soins en option). Itinéraire modifiable sur demande.': L(
    'Privéroute met chauffeur langs zeven hoogtepunten van Gent: het Klein Begijnhof (UNESCO), de Graslei en Korenlei, het Groot Vleeshuis, het Gravensteen, het Patershol en de Vrijdagmarkt, het Belfort (UNESCO) en de Sint-Baafskathedraal. Privévervoer of kant-en-klaar bezoek (tickets en reserveringen door ons, optioneel). Route aanpasbaar op aanvraag.',
    'Private itinerary with chauffeur through seven Ghent highlights: the UNESCO-listed small beguinage, the Graslei and Korenlei quays, the Groot Vleeshuis, the Castle of the Counts, the Patershol and Vrijdagmarkt, the UNESCO-listed belfry and St Bavo\'s Cathedral. Private transport or turnkey visit (tickets and bookings handled by us, as an option). Itinerary adjustable on request.',
    'Private Route mit Chauffeur zu sieben Highlights von Gent: kleiner Beginenhof (UNESCO), Graslei und Korenlei, Groot Vleeshuis, Grafenburg, Patershol und Vrijdagmarkt, Belfried (UNESCO) und St.-Bavo-Kathedrale. Privattransport oder Besuch aus einer Hand (Tickets und Reservierungen durch uns, optional). Route auf Wunsch anpassbar.'),
  'Petit béguinage (Klein Begijnhof Onze-Lieve-Vrouw ter Hooyen)': L('Klein Begijnhof Onze-Lieve-Vrouw ter Hooyen', 'Small beguinage (Klein Begijnhof Onze-Lieve-Vrouw ter Hooyen)', 'Kleiner Beginenhof (Klein Begijnhof Onze-Lieve-Vrouw ter Hooyen)'),
  'Quais historiques, vue depuis le pont Saint-Michel': L('Historische kaaien, zicht vanaf de Sint-Michielsbrug', 'Historic quays, viewed from St Michael\'s Bridge', 'Historische Kais, Blick von der St.-Michaels-Brücke'),
  'Groot Vleeshuis': K('Groot Vleeshuis'),
  'Halle médiévale, produits locaux': L('Middeleeuwse hal, lokale producten', 'Medieval hall, local produce', 'Mittelalterliche Halle, regionale Produkte'),
  'Forteresse médiévale': L('Middeleeuwse burcht', 'Medieval fortress', 'Mittelalterliche Burg'),
  'Patershol et Vrijdagmarkt': L('Patershol en Vrijdagmarkt', 'Patershol and Vrijdagmarkt', 'Patershol und Vrijdagmarkt'),
  'Quartier médiéval': L('Middeleeuwse wijk', 'Medieval quarter', 'Mittelalterliches Viertel'),
  'L\'Agneau mystique de Van Eyck': L('Het Lam Gods van Van Eyck', 'Van Eyck\'s Mystic Lamb', 'Van Eycks Genter Altar'),
  'Attractions touristiques à Gand, avec chauffeur privé': L('Bezienswaardigheden in Gent, met privéchauffeur', 'Ghent attractions, with a private chauffeur', 'Sehenswürdigkeiten in Gent, mit Privatchauffeur'),
  'Entre le château des Comtes, la cathédrale Saint-Bavon et les quais du Graslei, Gand mêle patrimoine flamand et ambiance étudiante — Prestigia vous y dépose au plus près de chaque site.': L(
    'Tussen het Gravensteen, de Sint-Baafskathedraal en de kaaien van de Graslei combineert Gent Vlaams erfgoed met een studentikoze sfeer — Prestigia zet u zo dicht mogelijk bij elke plek af.',
    'Between the Castle of the Counts, St Bavo\'s Cathedral and the Graslei quays, Ghent blends Flemish heritage with a lively student atmosphere — Prestigia drops you as close as possible to each site.',
    'Zwischen Grafenburg, St.-Bavo-Kathedrale und den Kais der Graslei verbindet Gent flämisches Erbe mit studentischem Flair — Prestigia setzt Sie so nah wie möglich an jeder Station ab.'),
  'Gand, les incontournables': L('Gent, de hoogtepunten', 'Ghent highlights', 'Gent, die Highlights'),
  'Carte schématique de l&#x27;itinéraire privé à Gand, en 7 étapes : 1, Petit béguinage ; 2, Graslei et Korenlei ; 3, Groot Vleeshuis ; 4, Château des Comtes (Gravensteen) ; 5, Patershol et Vrijdagmarkt ; 6, Beffroi de Gand ; 7, Cathédrale Saint-Bavon.': L(
    'Schematische kaart van de privéroute in Gent, in 7 etappes: 1, Klein Begijnhof; 2, Graslei en Korenlei; 3, Groot Vleeshuis; 4, Gravensteen; 5, Patershol en Vrijdagmarkt; 6, Belfort van Gent; 7, Sint-Baafskathedraal.',
    'Schematic map of the private itinerary in Ghent, in 7 stops: 1, Small beguinage; 2, Graslei and Korenlei; 3, Groot Vleeshuis; 4, Castle of the Counts (Gravensteen); 5, Patershol and Vrijdagmarkt; 6, Belfry of Ghent; 7, St Bavo\'s Cathedral.',
    'Schematische Karte der privaten Route in Gent, in 7 Etappen: 1, Kleiner Beginenhof; 2, Graslei und Korenlei; 3, Groot Vleeshuis; 4, Grafenburg (Gravensteen); 5, Patershol und Vrijdagmarkt; 6, Belfried von Gent; 7, St.-Bavo-Kathedrale.'),
  // étiquettes de la carte (deux lignes au plus, longueur proche du français)
  'PETIT': L('KLEIN', 'SMALL', 'BEGINEN-'),
  'BÉGUINAGE': L('BEGIJNHOF', 'BEGUINAGE', 'HOF'),
  'GRASLEI &amp;': K('GRASLEI &amp;'), 'KORENLEI': K('KORENLEI'), 'GROOT': K('GROOT'), 'VLEESHUIS': K('VLEESHUIS'),
  'GRAVENSTEEN': K('GRAVENSTEEN'), 'PATERSHOL &amp;': K('PATERSHOL &amp;'), 'VRIJDAGMARKT': K('VRIJDAGMARKT'),
  'BEFFROI': L('BELFORT', 'BELFRY', 'BELFRIED'),
  'SAINT-BAVON': L('SINT-BAAFS', 'ST BAVO\'S', 'ST. BAVO'),
  'Petit béguinage': L('Klein Begijnhof', 'Small beguinage', 'Kleiner Beginenhof'),
  'Graslei &amp; Korenlei': K('Graslei &amp; Korenlei'),
  'Quais historiques · Vue depuis le pont Saint-Michel': L('Historische kaaien · Zicht vanaf de Sint-Michielsbrug', 'Historic quays · View from St Michael\'s Bridge', 'Historische Kais · Blick von der St.-Michaels-Brücke'),
  'Halle médiévale · Produits locaux': L('Middeleeuwse hal · Lokale producten', 'Medieval hall · Local produce', 'Mittelalterliche Halle · Regionale Produkte'),
  'Patershol &amp; Vrijdagmarkt': K('Patershol &amp; Vrijdagmarkt'),
  'Envie d\'explorer Gand ?': L('Zin om Gent te verkennen?', 'Keen to explore Ghent?', 'Lust, Gent zu entdecken?')
} };
