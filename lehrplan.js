// Zuordnung zum LehrplanPLUS Gymnasium Bayern: Lernbereiche mit den dortigen Nummern und Titeln,
// darunter Unterrichtsthemen in der Reihenfolge des Lehrplans, jeweils [Thema, Animationen].
// Zusatz an einer Kennung: * = nur erhöhtes Anforderungsniveau
const LEHRPLAN = [
  { k: 7, bild: 'stabmagnet', fach: 'Natur und Technik, Schwerpunkt Physik', text: 'Magnete, Licht und Schatten, der erste Stromkreis.', lb: [
    { nr: '1.1', n: 'Ein erster Blick auf die physikalischen Spielregeln der Natur', kurz: 'Magnete und Dichte', th: [['Magnetismus', 'magnet stabmagnet erdfeld'], ['Masse, Volumen, Dichte', 'massevolumen dichte']] },
    { nr: '1.2', n: 'Optische Phänomene', th: [['Sehen und Farben', 'sehen farben'], ['Licht und Schatten', 'lochkamera schatten'], ['Mond und Sonne', 'mond finsternis']] },
    { nr: '1.3', n: 'Elektrische Stromkreise', th: [['Elektrische Ladung', 'reibung ladung'], ['Strom und seine Wirkungen', 'stromkreis stromwirkung']] }] },
  { k: 8, bild: 'prisma', fach: 'Physik', text: 'Strom messen, Strahlen zeichnen, Kräfte verstehen.', lb: [
    { nr: '1', n: 'Elektrischer Strom', th: [['Stromstärke und Spannung', 'stromkreis messen wechselstrom'], ['Widerstand', 'widerstand kennlinie'], ['Schaltungen', 'schaltung haushalt']] },
    { nr: '2', n: 'Optik', th: [['Spiegel', 'spiegel'], ['Brechung und Totalreflexion', 'brechung lichtleiter'], ['Linse und Auge', 'linse auge']] },
    { nr: '3.1', n: 'Dynamik zweidimensionaler Bewegungen', kurz: 'Geschwindigkeit und Kraft', th: [['Geschwindigkeit', 'tempo strobo'], ['Kraft ändert Geschwindigkeit', 'kraftstoss gurt'], ['Beschleunigung', 'beschleunigung anhalteweg']] },
    { nr: '3.2', n: 'Kräfte und ihre Wirkungen', th: [['Gewichtskraft und freier Fall', 'gewicht fall'], ['Kräftegleichgewicht und Trägheit', 'kraefte autofahrt fahrstuhl'], ['Reibung und schiefe Ebene', 'reibkraft ebene'], ['Kraft und Verformung', 'hooke']] },
    { nr: '4', n: 'Profilbereich am NTG', ntg: 1, th: [['Elektrizitätsquellen', 'solarzelle innenwiderstand'], ['Optische Geräte', 'lupe fernrohr'], ['Farbmischung und Dispersion', 'farbmischung prisma']] }] },
  { k: 9, bild: 'treibhaus', fach: 'Physik', text: 'Energie, die nie verloren geht, Atome, Wärme und unser Klima.', lb: [
    { nr: '1.1', n: 'Mechanische Energie', th: [['Energieerhaltung', 'achterbahn bungee pendel'], ['Arbeit und Leistung', 'arbeit']] },
    { nr: '1.2', n: 'Elektrische Energie', th: [['Ladung und Spannung', 'ladungsfluss hoehenmodell'], ['Leistung und Wirkungsgrad', 'schaltung wirkungsgrad']] },
    { nr: '2', n: 'Atome', th: [['Photonen', 'fluoreszenz'], ['Energiestufen und Spektren', 'energiestufen spektren atmosphaere']] },
    { nr: '3.1', n: 'Das Teilchenmodell', th: [['Temperatur und innere Energie', 'nullpunkt aggregat schmelzen'], ['Druck in Gasen', 'gas druckausgleich']] },
    { nr: '3.2', n: 'Thermischer Energietransport und Einflüsse auf unser Klima', kurz: 'Wärme und Klima', th: [['Wärme und Arbeit', 'waermekapazitaet arbeitwaerme'], ['Leitung und Konvektion', 'waermeleitung konvektion'], ['Strahlung und Treibhauseffekt', 'treibhaus']] },
    { nr: '4', n: 'Profilbereich am NTG', ntg: 1, th: [['Klimasystem', 'meer albedo kipppunkt'], ['Wärmestrahlung und Dämmung', 'strahler daemmung'], ['Druck in Flüssigkeiten', 'schweredruck auftrieb']] }] },
  { k: 10, bild: 'motor', fach: 'Physik', text: 'Motoren und Generatoren, Stöße, Würfe und der Zerfall von Kernen.', lb: [
    { nr: '1', n: 'Elektromagnetismus', th: [['Magnetfelder', 'stabmagnet spulenfeld'], ['Kraft auf Ströme', 'leiterschaukel motor'], ['Induktion', 'induktion generator trafo']] },
    { nr: '2', n: 'Impulserhaltung in der Mechanik', kurz: 'Impulserhaltung', th: [['Stöße', 'stoss stoss2d'], ['Wechselwirkungsgesetz', 'rueckstoss']] },
    { nr: '3', n: 'Bewegungen und ihre Modellierung in der Physik', kurz: 'Bewegungen', th: [['Geradlinige Bewegungen', 'diagramme treffpunkt fall'], ['Waagrechter Wurf', 'waagrecht'], ['Straßenverkehr', 'anhalteweg gurt']] },
    { nr: '4', n: 'Kernphysik', th: [['Strahlungsarten', 'nebelkammer strahlung beta'], ['Atomkern und Halbwertszeit', 'nuklid zerfall'], ['Kernenergie', 'kettenreaktion reaktor'], ['Strahlenschutz', 'dosis abstand halbwertsdicke']] },
    { nr: '5', n: 'Profilbereich am NTG', ntg: 1, th: [['Halbleiter', 'diode gleichrichter transistor'], ['Physik im Sport', 'wurf magnus'], ['Kausalität und Chaos', 'doppelpendel logistisch'], ['Technik mit Magneten und Kernen', 'wirbelstrom fusion']] }] },
  { k: 11, bild: 'interferenz', fach: 'Physik', text: 'Kreise, Wellen, Weltbilder und eine Uhr, die langsamer geht.', lb: [
    { nr: '1', n: 'Kreisbewegung', th: [['Zentripetalkraft', 'kreis kurve'], ['Gravitation', 'kanone satellit']] },
    { nr: '2', n: 'Schwingungen und Wellen', th: [['Schwingungen', 'harmonisch pendel feder'], ['Mechanische Wellen', 'laengsquer pulse saite'], ['Beugung und Interferenz', 'huygens beugung interferenz'], ['Licht: Welle und Teilchen', 'spalt quantenspalt']] },
    { nr: '3.1', n: 'Astronomische Weltbilder', th: [['Von Ptolemäus zu Kepler', 'epizykel parallaxe orbit'], ['Modernes Weltbild', 'expansion']] },
    { nr: '3.2', n: 'Einblick in die spezielle Relativitätstheorie', kurz: 'Relativitätstheorie', th: [['Raum und Zeit', 'gleichzeitig lichtuhr myonen sternenflug']] },
    { nr: '3.3', n: 'Energieversorgung', th: [['Energieentwertung', 'umkehrbar druckausgleich'], ['Kraftwerke und Netze', 'kraftwerk energienetz fernleitung']] },
    { nr: '4', n: 'Profilbereich am NTG', ntg: 1, th: [['Methode der kleinen Schritte', 'schritte wurf doppelpendel'], ['Photovoltaik', 'solarzelle'], ['Physik auf dem Jahrmarkt', 'looping karussell fahrstuhl'], ['Akustik', 'klang schwebung doppler']] }] },
  { k: 12, bild: 'emwelle', fach: 'Physik', text: 'Unsichtbare Felder, und wie aus ihnen Strom und Licht werden.', lb: [
    { nr: '1', n: 'Statische elektrische und magnetische Felder', kurz: 'Elektrische und magnetische Felder', th: [['Elektrisches Feld', 'coulomb efeld potential'], ['Kondensator', 'platte kondensator'], ['Magnetfeld', 'spulenfeld'], ['Geladene Teilchen in Feldern', 'querfeld fadenstrahl relativ'], ['Technische Anwendungen', 'wien massenspek hall zyklotron']] },
    { nr: '2', n: 'Elektromagnetische Induktion und Schwingungen', kurz: 'Induktion und Schwingungen', th: [['Induktion', 'induktion generator selbstinduktion wirbelstrom'], ['Schwingungen', 'schwingkreis gedaempft* feder*'], ['Wechselstromkreise', 'zeiger* filter*']] },
    { nr: '3', n: 'Elektromagnetische Wellen', th: [['Entstehung und Ausbreitung', 'dipol emwelle wellengleichung* polarisation huygens'], ['Interferenz', 'spalt saite bragg*'], ['Röntgenstrahlung und Spektrum', 'roentgen emspektrum']] }] },
  { k: 13, bild: 'orbital', fach: 'Physik', text: 'Quanten, Atome und Kerne.', lb: [
    { nr: '1', n: 'Grundideen der Quantenphysik', th: [['Elektronen als Quantenobjekte', 'elektronenbeugung debroglie quantenspalt'], ['Photonen', 'photoeffekt* machzehnder*'], ['Weltbild der Quantenphysik', 'wellenpaket* radierer* verschraenkung']] },
    { nr: '2', n: 'Ein Atommodell der Quantenphysik', kurz: 'Atommodell', th: [['Potentialtopf', 'topf tunnel'], ['Atomhülle', 'wasserstoff orbital schalen*'], ['Licht aus Atomen', 'energiestufen spektren moseley franckhertz']] },
    { nr: '3', n: 'Strukturuntersuchungen zum Aufbau der Materie', kurz: 'Aufbau der Materie', th: [['Streu- und Kollisionsexperimente', 'rutherford detektor'], ['Standardmodell', 'quarks austausch']] },
    { nr: '4.1', n: 'Ein einfaches Kernmodell', kurz: 'Kernmodell', th: [['Bindungsenergie und Potentialtopf', 'bindung kerntopf'], ['Zerfälle', 'nuklid tunnel beta betaspektrum']] },
    { nr: '4.2', n: 'Radioaktivität und Kernenergietechnik', kurz: 'Radioaktivität und Kernenergie', th: [['Nachweis und Zerfallsgesetz', 'zaehlrohr strahlung zerfall c14'], ['Strahlenschutz', 'dosis halbwertsdicke abstand'], ['Kernenergietechnik', 'kettenreaktion reaktor']] }] }
];
for (const k of LEHRPLAN) for (const b of k.lb) { b.v = b.th.map(t => t[1]).join(' '); b.t = b.th.map(t => t[0]).join(', '); }
// Teilgebiet je Animation, es bestimmt die Farbe der Tafel. Optik und Astronomie stehen auf dunklem Grund.
const GEBIETE = { mech: 'Mechanik', strom: 'Elektrizität und Magnetismus', waerme: 'Wärme und Klima', welle: 'Schwingungen und Wellen', optik: 'Optik und Astronomie', atom: 'Atome, Kerne, Quanten' };
const GEBIET = Object.fromEntries(Object.entries({
  mech: 'wurf ebene stoss auftrieb kraftstoss beschleunigung fall kraefte hooke achterbahn arbeit stoss2d rueckstoss diagramme waagrecht kreis schritte karussell dichte doppelpendel massevolumen tempo strobo gewicht autofahrt reibkraft gurt bungee schweredruck treffpunkt anhalteweg magnus logistisch kurve looping fahrstuhl umkehrbar',
  welle: 'pendel feder harmonisch saite interferenz doppler laengsquer beugung klang gleichzeitig pulse huygens schwebung gedaempft wellengleichung',
  optik: 'linse brechung spalt spiegel auge lichtleiter farbmischung prisma farben schatten mond finsternis polarisation emspektrum spektren orbit kanone epizykel expansion lichtuhr elektronenbeugung quantenspalt sehen lochkamera lupe fernrohr satellit parallaxe myonen sternenflug radierer fluoreszenz',
  strom: 'efeld fadenstrahl kondensator ladung stromkreis schaltung kennlinie solarzelle hoehenmodell magnet stabmagnet leiterschaukel motor induktion generator trafo diode transistor energienetz fernleitung platte querfeld massenspek hall zyklotron selbstinduktion schwingkreis zeiger dipol emwelle reibung stromwirkung erdfeld messen wechselstrom widerstand haushalt innenwiderstand ladungsfluss spulenfeld wirbelstrom gleichrichter coulomb potential wien relativ filter',
  waerme: 'gas aggregat schmelzen druckausgleich waermekapazitaet waermeleitung konvektion treibhaus albedo wirkungsgrad atmosphaere nullpunkt arbeitwaerme strahler daemmung kipppunkt meer kraftwerk',
  atom: 'photoeffekt energiestufen roentgen bragg machzehnder wellenpaket topf tunnel orbital franckhertz zerfall strahlung nuklid beta abstand rutherford quarks bindung c14 kettenreaktion nebelkammer reaktor dosis fusion debroglie verschraenkung wasserstoff moseley schalen kerntopf betaspektrum zaehlrohr halbwertsdicke austausch detektor'
}).flatMap(([g, l]) => l.split(' ').map(id => [id, g])));
