// Zuordnung zum LehrplanPLUS Gymnasium Bayern (Lernbereiche mit den dortigen Nummern und Titeln).
// Zusätze an einer Kennung: * = nur erhöhtes Anforderungsniveau, + = Profilbereich NTG
const LEHRPLAN = [
  { k: 7, fach: 'Natur und Technik, Schwerpunkt Physik', lb: [
    { nr: '1.1', n: 'Ein erster Blick auf die physikalischen Spielregeln der Natur', t: 'Permanentmagnete, Elementarmagnete, Erdmagnetfeld, Dichte', v: 'magnet stabmagnet dichte' },
    { nr: '1.2', n: 'Optische Phänomene', t: 'Farben, Licht und Schatten, Mondphasen, Finsternisse', v: 'farben schatten mond finsternis' },
    { nr: '1.3', n: 'Elektrische Stromkreise', t: 'Ladungen, Stromkreis, Wirkungen des Stroms', v: 'ladung stromkreis' }] },
  { k: 8, fach: 'Physik', lb: [
    { nr: '1', n: 'Elektrischer Strom', t: 'Stromstärke, Spannung, Widerstand, Kennlinien, Reihen- und Parallelschaltung', v: 'stromkreis schaltung kennlinie' },
    { nr: '2', n: 'Optik', t: 'Spiegel, Brechung, Sammellinse, Auge, Totalreflexion, Lichtleiter', v: 'spiegel brechung linse auge lichtleiter' },
    { nr: '3.1', n: 'Dynamik zweidimensionaler Bewegungen', t: 'Geschwindigkeitspfeil, Kraftstoß, Newtons zweites Gesetz, Beschleunigung', v: 'kraftstoss beschleunigung' },
    { nr: '3.2', n: 'Kräfte und ihre Wirkungen', t: 'Freier Fall, Kräfteaddition, Gleichgewicht, schiefe Ebene, Hooke’sches Gesetz', v: 'fall kraefte ebene hooke' },
    { nr: '4', n: 'Profilbereich am NTG', ntg: 1, t: 'Solarzellen, Farbmischung, Dispersion', v: 'solarzelle farbmischung prisma' }] },
  { k: 9, fach: 'Physik', lb: [
    { nr: '1.1', n: 'Mechanische Energie', t: 'Energieerhaltung, Höhen- und Bewegungsenergie, Arbeit, Leistung', v: 'achterbahn arbeit pendel' },
    { nr: '1.2', n: 'Elektrische Energie', t: 'Spannung als Potentialdifferenz, elektrische Leistung, Wirkungsgrad', v: 'hoehenmodell wirkungsgrad schaltung' },
    { nr: '2', n: 'Atome', t: 'Photonen, Spektren, Energiestufen, Absorption und Emission', v: 'energiestufen spektren' },
    { nr: '3.1', n: 'Das Teilchenmodell', t: 'Temperatur, innere Energie, Aggregatzustände, Druck in Gasen', v: 'aggregat schmelzen gas druckausgleich' },
    { nr: '3.2', n: 'Thermischer Energietransport und Einflüsse auf unser Klima', t: 'Wärmekapazität, Leitung, Konvektion, Strahlung, Treibhauseffekt', v: 'waermekapazitaet waermeleitung konvektion treibhaus' },
    { nr: '4', n: 'Profilbereich am NTG', ntg: 1, t: 'Klima und Rückkopplungen, Druck und Auftrieb', v: 'albedo auftrieb' }] },
  { k: 10, fach: 'Physik', lb: [
    { nr: '1', n: 'Elektromagnetismus', t: 'Magnetfelder, Lorentzkraft, Elektromotor, Induktion, Generator, Transformator', v: 'stabmagnet leiterschaukel motor induktion generator trafo' },
    { nr: '2', n: 'Impulserhaltung in der Mechanik', t: 'Impuls in einer und zwei Dimensionen, Wechselwirkungsgesetz', v: 'stoss stoss2d rueckstoss' },
    { nr: '3', n: 'Bewegungen und ihre Modellierung in der Physik', t: 'Diagramme, konstante Beschleunigung, freier Fall, waagrechter Wurf', v: 'diagramme fall waagrecht' },
    { nr: '4', n: 'Kernphysik', t: 'α-, β- und γ-Strahlung, Atomkern, Halbwertszeit, Strahlenschutz', v: 'strahlung nuklid beta zerfall abstand' },
    { nr: '5', n: 'Profilbereich am NTG', ntg: 1, t: 'Halbleiter, Diode, Transistor, Physik im Sport, Chaos', v: 'diode transistor wurf doppelpendel' }] },
  { k: 11, fach: 'Physik', lb: [
    { nr: '1', n: 'Kreisbewegung', t: 'Winkelgeschwindigkeit, Zentripetalkraft, Gravitationsgesetz', v: 'kreis kanone' },
    { nr: '2', n: 'Schwingungen und Wellen', t: 'Harmonische Schwingung, Wellen, Beugung, Interferenz, Doppelspalt', v: 'harmonisch pendel feder laengsquer saite beugung interferenz spalt' },
    { nr: '3.1', n: 'Astronomische Weltbilder', t: 'Geozentrisch und heliozentrisch, Kepler’sche Gesetze, Expansion', v: 'epizykel orbit expansion' },
    { nr: '3.2', n: 'Einblick in die spezielle Relativitätstheorie', t: 'Gleichzeitigkeit, Zeitdilatation, Längenkontraktion', v: 'gleichzeitig lichtuhr' },
    { nr: '3.3', n: 'Energieversorgung', t: 'Irreversible Vorgänge, Kraftwerke, Speicher, Stromtransport', v: 'energienetz fernleitung druckausgleich' },
    { nr: '4', n: 'Profilbereich am NTG', ntg: 1, t: 'Methode der kleinen Schritte, Photovoltaik, Jahrmarkt, Akustik', v: 'schritte solarzelle karussell klang doppler wurf' }] },
  { k: 12, fach: 'Physik', lb: [
    { nr: '1', n: 'Statische elektrische und magnetische Felder', t: 'Feldlinien, Potential, Kondensator, Teilchen in Feldern, Hall-Effekt', v: 'efeld platte kondensator querfeld fadenstrahl massenspek hall zyklotron' },
    { nr: '2', n: 'Elektromagnetische Induktion und Schwingungen', t: 'Induktionsgesetz, Selbstinduktion, Schwingkreis, Resonanz, Wechselstromkreis', v: 'induktion generator selbstinduktion schwingkreis feder* zeiger*' },
    { nr: '3', n: 'Elektromagnetische Wellen', t: 'Dipol, Polarisation, Interferenz, Gitter, Röntgenstrahlung, Spektrum', v: 'dipol emwelle polarisation spalt saite roentgen bragg* emspektrum' }] },
  { k: 13, fach: 'Physik', lb: [
    { nr: '1', n: 'Grundideen der Quantenphysik', t: 'Elektronenbeugung, Photonen, Wellenfunktion, Messprozess, Unbestimmtheit', v: 'quantenspalt elektronenbeugung photoeffekt* machzehnder* wellenpaket*' },
    { nr: '2', n: 'Ein Atommodell der Quantenphysik', t: 'Potentialtopf, Tunneleffekt, Orbitale, Spektren, Franck-Hertz-Versuch', v: 'topf tunnel orbital energiestufen spektren franckhertz' },
    { nr: '3', n: 'Strukturuntersuchungen zum Aufbau der Materie', t: 'Streuexperimente, Quarks, Teilchenfamilien', v: 'rutherford quarks' },
    { nr: '4', n: 'Kernphysik', t: 'Massendefekt, Zerfälle, C14-Methode, Kernspaltung', v: 'bindung nuklid beta tunnel zerfall strahlung c14 kettenreaktion' }] }
];
// Teilgebiet je Animation, es bestimmt die Farbe der Tafel. Optik und Astronomie stehen auf dunklem Grund.
const GEBIET = Object.fromEntries(Object.entries({
  mech: 'wurf ebene stoss auftrieb kraftstoss beschleunigung fall kraefte hooke achterbahn arbeit stoss2d rueckstoss diagramme waagrecht kreis schritte karussell dichte doppelpendel',
  welle: 'pendel feder harmonisch saite interferenz doppler laengsquer beugung klang gleichzeitig',
  optik: 'linse brechung spalt spiegel auge lichtleiter farbmischung prisma farben schatten mond finsternis polarisation emspektrum spektren orbit kanone epizykel expansion lichtuhr elektronenbeugung quantenspalt',
  strom: 'efeld fadenstrahl kondensator ladung stromkreis schaltung kennlinie solarzelle hoehenmodell magnet stabmagnet leiterschaukel motor induktion generator trafo diode transistor energienetz fernleitung platte querfeld massenspek hall zyklotron selbstinduktion schwingkreis zeiger dipol emwelle',
  waerme: 'gas aggregat schmelzen druckausgleich waermekapazitaet waermeleitung konvektion treibhaus albedo wirkungsgrad',
  atom: 'photoeffekt energiestufen roentgen bragg machzehnder wellenpaket topf tunnel orbital franckhertz zerfall strahlung nuklid beta abstand rutherford quarks bindung c14 kettenreaktion'
}).flatMap(([g, l]) => l.split(' ').map(id => [id, g])));
