// Merksatz und Aufgaben je Animation: U(Kennung, Merksatz, [Aufgabe, Lösung, Einstellungen zum Nachprüfen, abzulesende Größe], …)
const UNTERRICHT = {}, U = (id, merk, ...a) => { UNTERRICHT[id] = { merk, a }; };

// ---------- Jahrgangsstufe 7 ----------
U('magnet', 'Ein Magnet besteht aus vielen Elementarmagneten, die in dieselbe Richtung zeigen. Nordpol und Südpol treten immer gemeinsam auf.',
  ['Ein Stabmagnet zerbricht in der Mitte. Wie viele Pole haben die beiden Stücke zusammen?', 'Vier. Jedes Stück ist wieder ein vollständiger Magnet mit einem Nordpol und einem Südpol.', { H: 100, teil: 1 }],
  ['Warum kann ein Magnet schwächer werden, wenn man ihn stark erhitzt oder oft fallen lässt?', 'Hitze und Erschütterung bringen die Elementarmagnete durcheinander. Ihre Wirkungen heben sich dann zum großen Teil auf.', { H: 0, T: 100 }]);
U('stabmagnet', 'Feldlinien verlaufen außerhalb des Magneten vom Nordpol zum Südpol. Wo sie dicht liegen, ist das Feld stark. Eine Kompassnadel stellt sich längs der Feldlinien ein.',
  ['Wo ist das Feld eines Stabmagneten am stärksten, und woran erkennst du das im Feldlinienbild?', 'An den beiden Polen, denn dort liegen die Feldlinien am dichtesten.', { art: 0, li: 1 }],
  ['Vergleiche das Feld einer Spule mit dem eines Stabmagneten.', 'Außen sieht es gleich aus: Auch die Spule hat zwei Pole. Im Inneren der Spule verlaufen die Feldlinien parallel, das Feld ist dort überall fast gleich stark.', { art: 1, li: 1 }]);
U('erdfeld', 'Die Erde ist von einem Magnetfeld umgeben. Eine Kompassnadel richtet sich nach ihm aus und zeigt ungefähr nach Norden.',
  ['Ein Kompass wird am Nordpol der Erde benutzt. Warum hilft er dort nicht weiter?', 'Das Feld zeigt dort fast senkrecht nach unten. Es gibt keinen Anteil mehr, der die Nadel in eine waagrechte Richtung dreht.', { b: 90 }],
  ['Wo auf der Erde liegt eine frei drehbare Nadel genau waagrecht?', 'Am magnetischen Äquator. Dort verläuft das Feld parallel zum Boden.', { b: 0 }, 'Neigung']);
U('massevolumen', 'Masse und Volumen sind verschiedene Größen. Gleich große Körper können sehr verschieden schwer sein, wenn sie aus verschiedenen Stoffen bestehen.',
  ['Ein Goldbarren hat ein Volumen von 100 cm³. Gold hat die Dichte 19,3 g/cm³. Welche Masse hat er?', '100 cm³ · 19,3 g/cm³ = 1930 g, also fast 2 kg.', { gl: 0, A: 6, V: 100 }, 'Masse A'],
  ['Ein Stück Eisen mit 10 cm³ und ein Stück Fichtenholz sind gleich schwer. Wie groß ist das Holzstück?', 'Das Eisen wiegt 10 · 7,87 g = 78,7 g. Holz mit dieser Masse braucht 78,7 g : 0,47 g/cm³ = 167 cm³.', { gl: 1, A: 4, B: 1, V: 10 }, 'Volumen B']);
U('dichte', 'Die Dichte gibt an, welche Masse ein Kubikzentimeter eines Stoffs hat: $\\varrho = \\frac{m}{V}$. An ihr erkennt man den Stoff.',
  ['Ein Metallstück verdrängt 40 cm³ Wasser und wiegt 454 g. Aus welchem Metall könnte es bestehen?', '454 g : 40 cm³ = 11,3 g/cm³. Das ist die Dichte von Blei.', { r: 11.34, V: 40 }, 'Masse'],
  ['Ein Würfel aus Aluminium (2,7 g/cm³) hat ein Volumen von 50 cm³. Berechne seine Masse.', '2,7 g/cm³ · 50 cm³ = 135 g', { r: 2.7, V: 50 }, 'Masse']);
U('sehen', 'Wir sehen einen Gegenstand nur, wenn Licht von ihm in unser Auge gelangt. Selbstleuchtende Körper senden Licht aus, alle anderen streuen das Licht einer Lampe.',
  ['Warum siehst du in einem völlig dunklen Raum auch einen weißen Ball nicht?', 'Der Ball leuchtet nicht selbst. Ohne Lichtquelle kann er kein Licht streuen, also kommt keines ins Auge.', { o: 0, an: 0 }],
  ['Warum leuchten Reflektoren am Fahrrad im Scheinwerferlicht so hell?', 'Ein Reflektor wirft das Licht dorthin zurück, woher es kommt. Ein gewöhnlicher Gegenstand streut es in alle Richtungen, nur ein kleiner Teil erreicht den Fahrer.', { o: 2, an: 1 }]);
U('farben', 'Ein Körper hat die Farbe, die er zurückwirft. Die übrigen Farben des Lichts nimmt er auf.',
  ['Eine rote Tomate wird mit rein grünem Licht beleuchtet. In welcher Farbe erscheint sie?', 'Schwarz. Die Tomate wirft nur rotes Licht zurück, und davon ist im grünen Licht nichts enthalten.', { l: 2, d: 4 }],
  ['Wie sieht eine gelbe Zitrone in rotem Licht aus?', 'Rot. Gelb bedeutet hier, dass die Zitrone rotes und grünes Licht zurückwirft. Vorhanden ist nur das rote.', { l: 4, d: 6 }]);
U('lochkamera', 'Licht breitet sich geradlinig aus. Deshalb entsteht hinter einem kleinen Loch ein umgekehrtes Bild.',
  ['Eine 12 cm hohe Kerze steht 36 cm vor der Lochkamera, die 12 cm lang ist. Wie hoch ist das Bild?', 'Der Schirm ist dreimal so nah am Loch wie die Kerze. Das Bild ist deshalb dreimal so klein: 4 cm.', { g: 36, b: 12, G: 12 }, 'Bildhöhe'],
  ['Was ändert sich am Bild, wenn das Loch größer wird?', 'Es wird heller, weil mehr Licht hindurchkommt. Zugleich wird es unscharf, weil jeder Punkt der Kerze einen größeren Lichtfleck erzeugt.', { d: 12 }]);
U('schatten', 'In den Kernschatten gelangt gar kein Licht, in den Halbschatten nur das Licht eines Teils der Lampen. Eine punktförmige Lampe erzeugt nur Kernschatten.',
  ['Wann entsteht ein Schatten mit scharfem Rand, wann einer mit weichem Rand?', 'Scharf wird er bei einer kleinen Lichtquelle, weich bei einer ausgedehnten, etwa einer breiten Lampe oder einem bewölkten Himmel.', { art: 0 }],
  ['Zwei kleine Lampen beleuchten einen Ball. Beschreibe, was man auf dem Schirm sieht.', 'In der Mitte überdecken sich beide Schatten zum dunklen Kernschatten. Links und rechts davon liegt je ein Halbschatten, den nur eine der Lampen beleuchtet.', { art: 1 }]);
U('mond', 'Die Sonne beleuchtet immer eine Hälfte des Mondes. Je nach Stellung sehen wir davon verschieden viel. Von Neumond zu Neumond vergehen etwa 29,5 Tage.',
  ['Heute ist Neumond. Nach wie vielen Tagen ist ungefähr Vollmond?', 'Nach einem halben Umlauf, also nach etwa 15 Tagen.'],
  ['Jemand sagt, bei Halbmond liege die andere Hälfte im Schatten der Erde. Was ist daran falsch?', 'Der Erdschatten trifft den Mond nur bei einer Mondfinsternis. Bei Halbmond blicken wir von der Seite auf die beleuchtete Hälfte.']);
U('finsternis', 'Bei einer Sonnenfinsternis steht der Mond zwischen Sonne und Erde. Bei einer Mondfinsternis läuft der Mond durch den Schatten der Erde.',
  ['Bei welcher Mondphase ist eine Sonnenfinsternis möglich, bei welcher eine Mondfinsternis?', 'Eine Sonnenfinsternis nur bei Neumond, eine Mondfinsternis nur bei Vollmond.', { art: 0 }],
  ['Warum gibt es nicht jeden Monat eine Finsternis?', 'Die Mondbahn ist um etwa 5° gegen die Erdbahn geneigt. Meist zieht der Mond ober- oder unterhalb der Linie zwischen Sonne und Erde vorbei.', { art: 1 }]);
U('reibung', 'Beim Reiben gehen Elektronen von einem Körper auf den anderen über. Wer Elektronen abgibt, ist positiv geladen, wer sie aufnimmt, negativ.',
  ['Ein Kunststoffstab wird mit Wolle gerieben und ist danach negativ geladen. Was ist mit der Wolle?', 'Sie ist positiv geladen, und zwar gleich stark. Die Elektronen, die ihr fehlen, sitzen auf dem Stab.', { st: 0, n: 8 }],
  ['Werden beim Reiben Ladungen erzeugt?', 'Nein. Es sind vorher und nachher gleich viele Elektronen und Atomkerne. Sie werden nur getrennt.', { st: 1, n: 8 }, 'Elektronen zusammen']);
U('ladung', 'Gleichartig geladene Körper stoßen sich ab, verschiedenartig geladene ziehen sich an.',
  ['Zwei geladene Kugeln ziehen sich an. Was weißt du über ihre Ladungen?', 'Eine ist positiv, die andere negativ geladen.', { a: -30, b: 30 }],
  ['Eine der beiden Kugeln trägt doppelt so viel Ladung wie die andere. Welche spürt die größere Kraft?', 'Beide spüren gleich große Kräfte in entgegengesetzter Richtung.', { a: 20, b: 40 }]);
U('stromkreis', 'Strom fließt nur in einem geschlossenen Stromkreis. Die Elektronen werden dabei nicht verbraucht, sie laufen im Kreis.',
  ['Wohin musst du den Schalter setzen, damit die Lampe ausgeht: vor oder hinter die Lampe?', 'Das ist gleichgültig. Eine Lücke an irgendeiner Stelle unterbricht den ganzen Kreis.', { ein: 0 }],
  ['Fließt hinter der Lampe weniger Strom als davor?', 'Nein, die Stromstärke ist überall gleich. In der Lampe wird Energie abgegeben, nicht Strom verbraucht.', { ein: 1, b: 0 }]);
U('stromwirkung', 'Elektrischer Strom erwärmt einen Draht. Ist er heiß genug, beginnt er zu glühen. Strom hat außerdem eine magnetische und eine chemische Wirkung.',
  ['Durch einen dicken und einen dünnen Draht fließt derselbe Strom. Welcher wird heißer?', 'Der dünne Draht. Er hat den größeren Widerstand und zugleich weniger Oberfläche, um die Wärme abzugeben.', { I: 5, d: 0.2 }],
  ['Nenne je zwei Geräte, die die Wärmewirkung und die magnetische Wirkung nutzen.', 'Wärme: Toaster, Herdplatte, Bügeleisen. Magnetismus: Elektromotor, Lautsprecher, Türklingel.']);

// ---------- Jahrgangsstufe 8 ----------
U('messen', 'Die Stromstärke misst man in Reihe, die Spannung parallel zum Bauteil. Ein Stromstärkemesser hat einen sehr kleinen, ein Spannungsmesser einen sehr großen Widerstand.',
  ['Jemand schaltet den Spannungsmesser in Reihe zur Lampe. Was passiert?', 'Die Lampe geht aus. Der große Widerstand des Messgeräts lässt fast keinen Strom mehr fließen, das Gerät zeigt fast die ganze Batteriespannung an.', { a: 0, v: 1 }],
  ['Warum darf man einen Stromstärkemesser nie direkt an die Batterie anschließen oder parallel zur Lampe schalten?', 'Sein Widerstand ist sehr klein. Es fließt ein sehr großer Strom wie bei einem Kurzschluss, das Gerät kann zerstört werden.', { a: 1, v: 0 }]);
U('wechselstrom', 'Bei Gleichstrom bewegen sich die Elektronen immer in dieselbe Richtung, bei Wechselstrom pendeln sie hin und her. Im Stromnetz geschieht das 50-mal in der Sekunde.',
  ['Wie lange dauert eine Schwingung der Netzspannung mit 50 Hz, und wie oft kehrt der Strom in einer Sekunde um?', 'Eine Schwingung dauert $\\frac{1\\,\\mathrm{s}}{50} = 0{,}02\\,\\mathrm{s}$. In jeder Schwingung kehrt der Strom zweimal um, also 100-mal je Sekunde.'],
  ['Die Zeitlupe läuft mit 0,5 Hz. Wie lange dauert eine Schwingung?', '1 : 0,5 Hz = 2 s', { art: 1, f: 0.5 }, 'Dauer']);
U('widerstand', 'Der Widerstand eines Drahts wächst mit der Länge und sinkt mit der Querschnittsfläche: $R = \\varrho\\cdot\\frac{\\ell}{A}$.',
  ['Ein Kupferdraht ist 2 m lang und hat den Querschnitt 0,196 mm² (Durchmesser 0,5 mm). Berechne seinen Widerstand mit ϱ = 0,017 Ω·mm²/m.', '$R = 0{,}017\\cdot\\frac{2}{0{,}196}\\,\\Omega$ = 0,17 Ω', { m: 0.017, L: 2, d: 0.5 }, 'Widerstand'],
  ['Der Durchmesser eines Drahts wird verdoppelt. Wie ändert sich der Widerstand?', 'Die Querschnittsfläche wird viermal so groß, der Widerstand sinkt auf ein Viertel.', { m: 0.49, L: 1.2, d: 1 }]);
U('kennlinie', 'Der Widerstand ist $R = \\frac{U}{I}$. Ist er konstant, ergibt die U-I-Kennlinie eine Gerade durch den Ursprung. Bei der Glühlampe wächst er mit der Temperatur.',
  ['Bei 6 V fließen 0,3 A durch ein Bauteil. Wie groß ist sein Widerstand?', '6 V : 0,3 A = 20 Ω', { b: 0, R: 20, U: 6 }, 'Widerstand'],
  ['Woran erkennst du an der Kennlinie, dass der Widerstand der Glühlampe zunimmt?', 'Die Kurve wird flacher: Für jedes weitere Volt nimmt die Stromstärke weniger zu.', { b: 1 }]);
U('schaltung', 'In Reihe ist die Stromstärke überall gleich, und die Spannungen addieren sich. Parallel liegt überall dieselbe Spannung an, und die Stromstärken addieren sich.',
  ['Zwei Widerstände mit 20 Ω und 40 Ω liegen in Reihe an 12 V. Wie groß ist die Stromstärke?', 'Gesamtwiderstand 60 Ω, also 12 V : 60 Ω = 0,2 A = 200 mA', { art: 0, U: 12, R1: 20, R2: 40 }, 'Gesamtstrom'],
  ['Dieselben Widerstände werden parallel an 12 V gelegt. Berechne beide Teilströme und den Gesamtstrom.', '12 V : 20 Ω = 0,6 A und 12 V : 40 Ω = 0,3 A, zusammen 0,9 A = 900 mA', { art: 1, U: 12, R1: 20, R2: 40 }, 'Gesamtstrom']);
U('haushalt', 'Alle Geräte im Haushalt sind parallel geschaltet, damit an jedem 230 V anliegen. Die Sicherung unterbricht, wenn der gesamte Strom zu groß wird.',
  ['Wasserkocher (2200 W) und Föhn (1800 W) hängen an derselben Leitung mit 16-A-Sicherung. Hält sie?', 'Nein. Es müssten 4000 W : 230 V = 17,4 A fließen, das ist mehr als 16 A.', { k: 1, f: 1, t: 0, l: 0 }],
  ['Warum schaltet man die Geräte nicht in Reihe?', 'Dann teilten sie sich die 230 V, und beim Ausschalten eines Geräts gingen alle aus.']);
U('spiegel', 'Beim Spiegel ist der Einfallswinkel gleich dem Reflexionswinkel. Das Bild im ebenen Spiegel liegt genauso weit hinter dem Spiegel, wie der Gegenstand davor steht.',
  ['Du stehst 1,5 m vor einem Spiegel. Wie weit ist dein Spiegelbild von dir entfernt?', '1,5 m bis zum Spiegel und noch einmal 1,5 m dahinter, zusammen 3 m.', { art: 0 }],
  ['Paralleles Licht fällt auf einen Hohlspiegel mit dem Krümmungsradius 40 cm. Wo treffen sich die Strahlen?', 'Im Brennpunkt, er liegt in halber Entfernung des Krümmungsradius: 20 cm vor dem Spiegel.', { art: 1, R: 40, par: 1 }]);
U('brechung', 'Beim Übergang von Luft in Glas oder Wasser wird Licht zum Lot hin gebrochen, umgekehrt vom Lot weg: $n_1\\sin\\alpha = n_2\\sin\\beta$.',
  ['Licht trifft unter 45° aus Luft auf Glas mit n = 1,5. Wie groß ist der Brechungswinkel?', '$\\sin\\beta = \\frac{\\sin 45^\\circ}{1{,}5} = 0{,}471$, also β = 28,1°', { a: 45, n1: 1, n2: 1.5 }, 'Brechungswinkel'],
  ['Licht läuft im Glas (n = 1,5) auf die Grenze zur Luft zu. Ab welchem Einfallswinkel wird es vollständig reflektiert?', '$\\sin\\alpha_g = \\frac{1}{1{,}5}$, also 41,8°', { a: 50, n1: 1.5, n2: 1 }, 'Totalreflexion']);
U('lichtleiter', 'In einer Glasfaser wird das Licht immer wieder total reflektiert. Dafür muss der Kern eine größere Brechzahl haben als der Mantel, und das Licht muss flach auf die Wand treffen.',
  ['Kern 1,50, Mantel 1,35: Ab welchem Winkel an der Kernwand bleibt das Licht im Leiter?', '$\\sin\\alpha_g = \\frac{1{,}35}{1{,}50} = 0{,}9$, also ab 64,2°', { n1: 1.5, n2: 1.35, a: 28 }, 'Grenzwinkel'],
  ['Was passiert, wenn das Licht zu steil in die Faser eintritt?', 'Es trifft zu steil auf die Kernwand, unter weniger als dem Grenzwinkel. Dann tritt bei jeder Reflexion ein Teil in den Mantel aus.', { a: 60 }]);
U('linse', 'Eine Sammellinse vereinigt paralleles Licht im Brennpunkt. Für das Bild gilt $\\frac1f = \\frac1g + \\frac1b$ und $\\frac BG = \\frac bg$.',
  ['Eine Kerze steht 24 cm vor einer Linse mit f = 12 cm. Wo entsteht das Bild, und wie groß ist es?', '$\\frac1b = \\frac1{12} - \\frac1{24} = \\frac1{24}$, also b = 24 cm. Das Bild ist genauso groß wie die Kerze.', { g: 24, f: 12, art: 0 }, 'Bildweite'],
  ['Was geschieht, wenn der Gegenstand näher an der Linse steht als der Brennpunkt?', 'Es gibt kein Bild auf dem Schirm mehr. Beim Blick durch die Linse sieht man ein aufrechtes, vergrößertes, virtuelles Bild.', { g: 8, f: 12, art: 0 }]);
U('auge', 'Das Auge stellt scharf, indem es die Brechkraft der Linse ändert. Kurzsichtige brauchen eine Zerstreuungslinse, Weitsichtige eine Sammellinse.',
  ['Bei einer kurzsichtigen Person entsteht das Bild ferner Dinge vor der Netzhaut. Welche Brille hilft?', 'Eine mit Zerstreuungslinsen (Minusgläser). Sie weitet das Lichtbündel auf, das Bild rückt nach hinten auf die Netzhaut.', { a: 1, g: 600, br: 1 }],
  ['Warum halten Weitsichtige die Zeitung mit ausgestrecktem Arm?', 'Bei nahen Dingen reicht die Brechkraft ihres Auges nicht. Das Bild läge hinter der Netzhaut. Aus größerer Entfernung ist weniger Brechkraft nötig.', { a: 2, g: 25, br: 0 }]);
U('tempo', 'Die Geschwindigkeit ist der zurückgelegte Weg geteilt durch die Zeit: $v = \\frac{\\Delta x}{\\Delta t}$. 1 m/s sind 3,6 km/h.',
  ['Ein Wagen braucht für 1,00 m genau 1,15 s. Wie schnell ist er in m/s und in km/h?', '1,00 m : 1,15 s = 0,87 m/s = 3,1 km/h', { v: 0.87, x: 1, me: 0 }, 'Geschwindigkeit'],
  ['Warum ist die Messung mit Lichtschranken genauer als mit einer Stoppuhr?', 'Beim Stoppen mit der Hand kommen Fehler durch die Reaktionszeit von etwa 0,1 s bis 0,2 s dazu. Bei kurzen Zeiten fällt das stark ins Gewicht.', { me: 1, x: 0.4 }]);
U('strobo', 'Die Geschwindigkeit ist ein Pfeil: Er hat eine Länge (Tempo) und eine Richtung. Ändert sich eines davon, ändert sich die Geschwindigkeit.',
  ['Ein Auto fährt mit konstant 50 km/h durch eine Kurve. Ändert sich seine Geschwindigkeit?', 'Ja. Das Tempo bleibt gleich, aber die Richtung ändert sich. Der Pfeil Δv ist nicht null.', { b: 1, al: 1 }],
  ['In welche Richtung zeigt beim Ballwurf die Geschwindigkeitsänderung?', 'Immer senkrecht nach unten, in Richtung der Gewichtskraft. Sie ist in jedem Zeitabschnitt gleich groß.', { b: 0 }]);
U('kraftstoss', 'Eine Kraft ändert die Geschwindigkeit eines Körpers, und zwar in Richtung der Kraft: $F\\cdot\\Delta t = m\\cdot\\Delta v$.',
  ['Auf eine Kugel mit 2 kg wirkt 0,2 s lang eine Kraft von 10 N. Um wie viel ändert sich ihre Geschwindigkeit?', '$\\Delta v = \\frac{10\\,\\mathrm{N}\\cdot 0{,}2\\,\\mathrm{s}}{2\\,\\mathrm{kg}}$ = 1 m/s', { F: 10, T: 0.2, m: 2 }, 'Änderung'],
  ['Die Kraft wirkt quer zur Bewegung. Warum fliegt die Kugel danach nicht genau in Richtung der Kraft?', 'Die alte Geschwindigkeit bleibt erhalten, Δv kommt dazu. Die neue Geschwindigkeit ist die Diagonale aus beiden Pfeilen.', { w: 90 }]);
U('gurt', 'Je länger der Bremsweg beim Aufprall, desto kleiner ist die Kraft. Knautschzone und Gurt verlängern den Weg, auf dem die Person abgebremst wird.',
  ['Warum bewegt sich eine nicht angeschnallte Person beim Aufprall weiter?', 'Auf sie wirkt zunächst keine Kraft, sie behält ihre Geschwindigkeit. Erst Lenkrad oder Scheibe bremsen sie, dann auf sehr kurzem Weg und mit sehr großer Kraft.', { g: 0 }],
  ['Die Geschwindigkeit wird von 25 km/h auf 50 km/h verdoppelt. Wie ändert sich bei gleicher Knautschzone die Kraft?', 'Sie wird etwa viermal so groß, denn die Bewegungsenergie wächst mit dem Quadrat der Geschwindigkeit.', { v: 50, s: 0.6, g: 1 }]);
U('beschleunigung', 'Die Beschleunigung ist umso größer, je größer die Kraft und je kleiner die Masse ist: $F = m\\cdot a$.',
  ['Auf einen Wagen mit 2 kg wirkt eine Kraft von 6 N. Berechne die Beschleunigung.', '6 N : 2 kg = 3 m/s²', { F1: 6, m1: 2 }, 'Beschleunigung oben'],
  ['Zwei Wagen werden mit gleicher Kraft gezogen, einer ist doppelt so schwer. Vergleiche die Beschleunigungen.', 'Der schwerere wird nur halb so stark beschleunigt.', { F1: 4, m1: 1, F2: 4, m2: 2 }]);
U('anhalteweg', 'Der Anhalteweg besteht aus Reaktionsweg und Bremsweg. Bei doppelter Geschwindigkeit verdoppelt sich der Reaktionsweg, der Bremsweg vervierfacht sich.',
  ['Berechne den Anhalteweg bei 50 km/h auf trockener Straße (a = 7,5 m/s², Reaktionszeit 1 s).', '50 km/h = 13,9 m/s. Reaktionsweg 13,9 m, Bremsweg $\\frac{v^2}{2a}$ = 12,9 m, zusammen 26,8 m', { v2: 50, tr: 1, a: 7.5 }, 'Anhalteweg unten'],
  ['Auto A fährt 30 km/h, Auto B 50 km/h. Beide sehen gleichzeitig ein Kind. Wie schnell ist B dort, wo A schon steht?', 'A steht nach 13,0 m. B hat dort noch nicht einmal zu bremsen begonnen und fährt noch 50 km/h.', { v1: 30, v2: 50, tr: 1, a: 7.5 }, 'Unteres Auto']);
U('gewicht', 'Die Masse ist überall gleich. Die Gewichtskraft $F_G = m\\cdot g$ hängt vom Ort ab: Auf der Erde ist g = 9,81 N/kg, auf dem Mond 1,62 N/kg.',
  ['Ein Körper hat die Masse 5 kg. Wie groß ist seine Gewichtskraft auf dem Mond?', '5 kg · 1,62 N/kg = 8,1 N', { g: 1.62, m: 5 }, 'Gewichtskraft'],
  ['Zeigt eine Balkenwaage auf dem Mond etwas anderes an als auf der Erde?', 'Nein. Sie vergleicht zwei Körper, und auf beiden Seiten ist die Gewichtskraft um denselben Faktor kleiner. Ein Federkraftmesser zeigt dagegen weniger an.', { g: 1.62 }]);
U('fall', 'Ohne Luft fallen alle Körper gleich schnell. In Luft wächst der Widerstand mit dem Tempo, bis er so groß ist wie die Gewichtskraft. Dann bleibt das Tempo konstant.',
  ['Wie lange fällt ein Stein aus 20 m Höhe, wenn man die Luft vernachlässigt, und wie schnell ist er am Boden?', '$t = \\sqrt{\\frac{2h}{g}}$ = 2,0 s, $v = g\\cdot t$ = 19,8 m/s (71 km/h)', { k: 0, h: 20, o: 9.81 }],
  ['Warum wird ein Fallschirmspringer irgendwann nicht mehr schneller?', 'Bei seinem Höchsttempo ist der Luftwiderstand gleich der Gewichtskraft. Die Gesamtkraft ist null, also ändert sich die Geschwindigkeit nicht.', { k: 2, h: 200 }]);
U('kraefte', 'Zwei Kräfte setzt man mit dem Kräfteparallelogramm zusammen. Heben sich alle Kräfte auf, herrscht Kräftegleichgewicht, und die Geschwindigkeit bleibt gleich.',
  ['An einem Körper ziehen 6 N nach oben und 8 N nach rechts. Wie groß ist die Gesamtkraft?', 'Die Pfeile stehen senkrecht aufeinander: $\\sqrt{6^2 + 8^2}\\,\\mathrm{N}$ = 10 N', { F1: 6, w1: 90, F2: 8, w2: 0 }, 'Resultierende'],
  ['Welche dritte Kraft stellt das Gleichgewicht her?', 'Eine gleich große Kraft in genau entgegengesetzter Richtung zur Gesamtkraft.', { F1: 6, w1: 90, F2: 8, w2: 0, geg: 1 }]);
U('autofahrt', 'Ein Körper behält seine Geschwindigkeit bei, solange die Gesamtkraft null ist (Trägheitssatz). Bei konstantem Tempo gleicht der Antrieb genau Reibung und Luftwiderstand aus.',
  ['Ein Auto mit 1300 kg wird ohne Reibung mit 1000 N angetrieben. Wie groß ist seine Beschleunigung?', '1000 N : 1300 kg = 0,77 m/s²', { F: 1000, m: 1300, o: 1 }, 'Beschleunigung'],
  ['Ein Auto fährt mit gleichbleibend 100 km/h. Ist der Antrieb größer als der Widerstand?', 'Nein, beide sind gleich groß. Wäre der Antrieb größer, würde das Auto schneller.', { F: 1000, o: 0 }]);
U('fahrstuhl', 'Eine Waage zeigt die Kraft an, mit der sie die Person stützt. Beschleunigt der Aufzug nach oben, zeigt sie mehr an, nach unten weniger, im freien Fall null.',
  ['Eine Person mit 60 kg steht im Aufzug, der mit 2 m/s² nach oben anfährt. Welche Kraft übt die Waage aus?', '$F = m\\,(g + a)$ = 60 kg · 11,81 m/s² = 709 N', { m: 60, a: 2, r: 1 }, 'Kraft der Waage'],
  ['Was zeigt die Waage, wenn der Aufzug mit konstantem Tempo nach oben fährt?', 'Das normale Gewicht. Ohne Beschleunigung ist die Gesamtkraft null.', { m: 60, a: 2, r: 1 }]);
U('reibkraft', 'Haftreibung verhindert das Losrutschen bis zu einer größten Kraft, danach wirkt die kleinere Gleitreibung. Beide wachsen mit der Kraft, die die Flächen zusammendrückt, nicht mit der Fläche.',
  ['Holz auf Holz hat die Haftreibungszahl 0,5. Mit welcher Kraft kann man höchstens an einem 4-kg-Klotz ziehen, bevor er rutscht?', '0,5 · 4 kg · 9,81 N/kg = 19,6 N', { r: 0, m: 4 }, 'Größte Haftkraft'],
  ['Warum zeigt der Kraftmesser nach dem Losrutschen weniger an?', 'Es wirkt nur noch die Gleitreibung, und die ist kleiner als die größte Haftreibung.', { r: 0, m: 2 }]);
U('ebene', 'Auf der schiefen Ebene zerlegt man die Gewichtskraft in Hangabtriebskraft $F_H = F_G\\sin\\alpha$ und Normalkraft $F_N = F_G\\cos\\alpha$.',
  ['Ein Klotz mit 2 kg liegt auf einer Ebene mit 30° Neigung. Wie groß ist die Hangabtriebskraft?', '2 kg · 9,81 N/kg · sin 30° = 9,81 N', { a: 30, m: 2 }, 'Hangabtriebskraft'],
  ['Die Haftreibungszahl ist 0,4. Ab welcher Neigung rutscht der Klotz?', 'Sobald tan α größer als 0,4 ist, also ab etwa 22°. Die Masse spielt keine Rolle.', { a: 22, mh: 0.4, v: 0 }]);
U('hooke', 'Bei einer Schraubenfeder ist die Dehnung proportional zur Kraft: $F = D\\cdot s$. D heißt Federhärte.',
  ['An einer Feder mit D = 50 N/m hängen 0,5 kg. Um wie viel dehnt sie sich?', '0,5 kg · 9,81 N/kg = 4,9 N, geteilt durch 50 N/m ergibt 0,098 m = 9,8 cm', { m: 0.5, D: 50, art: 0 }, 'Dehnung in Ruhe'],
  ['Zwei gleiche Federn werden nebeneinander gehängt. Wie ändert sich die Dehnung?', 'Jede trägt die halbe Last, die Dehnung halbiert sich. Hintereinander gehängt verdoppelt sie sich.', { m: 0.4, D: 40, art: 1 }]);
U('solarzelle', 'Eine Solarzelle wandelt Licht in elektrische Energie um. In Reihe addieren sich die Spannungen, parallel die Stromstärken. Die Leistung $P = U\\cdot I$ ist nur bei einem bestimmten Widerstand am größten.',
  ['Eine Zelle liefert etwa 0,5 V. Wie viele Zellen braucht man in Reihe für 12 V?', '12 V : 0,5 V = 24 Zellen', { n: 4, art: 0 }],
  ['Was ändert sich, wenn nur noch halb so viel Licht auf die Zelle fällt?', 'Die Stromstärke halbiert sich ungefähr, die Spannung im Leerlauf sinkt nur wenig.', { E: 400 }]);
U('innenwiderstand', 'Jede Batterie hat einen Innenwiderstand. Je mehr Strom fließt, desto weiter sinkt die Spannung an ihren Anschlüssen: $U_{kl} = U_0 - R_i\\cdot I$.',
  ['Eine Batterie hat ohne Last 4,5 V und den Innenwiderstand 1,5 Ω. Wie groß ist der Strom durch ein Gerät mit 3 Ω, und welche Spannung liegt an?', '4,5 V : (1,5 Ω + 3 Ω) = 1 A, am Gerät liegen 3 V an.', { U: 4.5, r: 1.5, R: 3 }, 'Klemmenspannung'],
  ['Warum wird eine Batterie bei einem Kurzschluss heiß?', 'Der Strom ist dann nur durch den Innenwiderstand begrenzt. Die ganze Energie wird in der Batterie selbst zu Wärme.', { R: 0.1 }]);
U('lupe', 'Eine Lupe ist eine Sammellinse mit kurzer Brennweite. Der Gegenstand liegt innerhalb der Brennweite, man sieht ein aufrechtes, vergrößertes, virtuelles Bild.',
  ['Eine Lupe hat die Brennweite 5 cm. Wie stark vergrößert sie, wenn das Blatt fast im Brennpunkt liegt?', '$V = \\frac{25\\,\\mathrm{cm}}{f}$ = 5-fach', { f: 5, g: 4.9 }, 'Vergrößerung'],
  ['Welche Lupe vergrößert stärker: eine flache oder eine stark gewölbte?', 'Die stark gewölbte, denn sie hat die kürzere Brennweite.', { f: 3, g: 2.9 }]);
U('fernrohr', 'Das Objektiv erzeugt ein Zwischenbild, das man mit dem Okular wie mit einer Lupe betrachtet. Die Vergrößerung ist $V = \\frac{f_{Obj}}{f_{Ok}}$.',
  ['Ein Fernrohr hat ein Objektiv mit 100 cm und ein Okular mit 5 cm Brennweite. Wie stark vergrößert es?', '100 cm : 5 cm = 20-fach', { art: 0, a: 100, b: 5 }, 'Vergrößerung'],
  ['Warum eignet sich das Kepler-Fernrohr schlecht zur Vogelbeobachtung?', 'Das Bild steht auf dem Kopf. Ferngläser richten es mit Prismen auf, das Galilei-Fernrohr zeigt es von vornherein aufrecht.', { art: 1 }]);
U('farbmischung', 'Licht mischt man additiv: Rot, Grün und Blau ergeben Weiß. Bei Filtern und Druckfarben wird Licht weggenommen, das heißt subtraktive Mischung.',
  ['Welche Farbe entsteht aus rotem und grünem Licht?', 'Gelb. So erzeugt auch ein Bildschirm Gelb, er hat nur rote, grüne und blaue Bildpunkte.', { art: 0, r: 100, g: 100, b: 0 }],
  ['Weißes Licht geht erst durch einen gelben, dann durch einen magentafarbenen Filter. Was bleibt?', 'Rot. Der gelbe Filter schluckt Blau, der magentafarbene Grün.', { art: 1, r: 0, g: 100, b: 100 }]);
U('prisma', 'Violettes Licht wird stärker gebrochen als rotes. Deshalb zerlegt ein Prisma weißes Licht in seine Spektralfarben.',
  ['Welche Farbe liegt im Spektrum am weitesten von der ursprünglichen Richtung entfernt?', 'Violett, denn es wird am stärksten abgelenkt.', { l: 0, u: 4 }],
  ['Rotes Laserlicht läuft durch ein Prisma. Was siehst du auf dem Schirm?', 'Nur einen roten Punkt. Laserlicht besteht aus einer einzigen Farbe und lässt sich nicht weiter zerlegen.', { l: 1 }]);

// ---------- Jahrgangsstufe 9 ----------
U('achterbahn', 'Ohne Reibung bleibt die Summe aus Höhenenergie $m\\,g\\,h$ und Bewegungsenergie $\\frac12 m v^2$ gleich. Mit Reibung wird ein Teil in innere Energie umgewandelt.',
  ['Ein Wagen startet aus der Ruhe und fährt reibungsfrei 5 m tiefer. Wie schnell ist er dort?', '$v = \\sqrt{2\\,g\\,h}$ = 9,9 m/s, das sind etwa 36 km/h.', { mu: 0 }],
  ['Der Wagen wird mit der doppelten Masse beladen. Ist er unten schneller?', 'Nein, die Masse kürzt sich heraus. Beide Energien verdoppeln sich, die Geschwindigkeit bleibt gleich.', { m: 400, mu: 0 }]);
U('bungee', 'Beim Bungeesprung wird Höhenenergie erst in Bewegungsenergie, dann in Spannenergie des Seils umgewandelt. Die Summe aller Energien bleibt gleich.',
  ['Das Seil ist 18 m lang. Wie schnell ist die Person, wenn es sich gerade spannt?', '$v = \\sqrt{2\\cdot 9{,}81\\cdot 18}\\,\\mathrm{m/s}$ = 18,8 m/s, etwa 68 km/h', { L: 18 }],
  ['Wo ist die Geschwindigkeit am größten: wenn das Seil sich spannt oder später?', 'Etwas später. Solange die Seilkraft kleiner als die Gewichtskraft ist, wird die Person noch schneller.', { L: 18, b: 0 }]);
U('pendel', 'Die Schwingungsdauer eines Fadenpendels hängt bei kleinen Ausschlägen nur von Fadenlänge und Ort ab: $T = 2\\pi\\sqrt{\\frac{\\ell}{g}}$. Die Masse spielt keine Rolle.',
  ['Berechne die Schwingungsdauer eines 1 m langen Pendels.', '$T = 2\\pi\\sqrt{\\frac{1}{9{,}81}}\\,\\mathrm{s}$ = 2,0 s', { L: 1, a: 5 }, 'Formel'],
  ['Wie lang muss ein Pendel sein, das doppelt so langsam schwingt?', 'Viermal so lang, denn T wächst mit der Wurzel aus der Länge.', { L: 4, a: 5 }, 'Formel']);
U('arbeit', 'Arbeit ist Kraft mal Weg, Leistung ist Arbeit pro Zeit. Flaschenzug und Rampe verkleinern die Kraft, verlängern aber den Weg: Die Arbeit bleibt gleich.',
  ['40 kg werden in 4 s um 3 m gehoben. Berechne Arbeit und Leistung.', 'W = 40 · 9,81 · 3 J = 1177 J, P = 1177 J : 4 s = 294 W', { weg: 0, m: 40, h: 3, T: 4 }, 'Leistung'],
  ['Wie groß sind Zugkraft und Seilweg beim Flaschenzug mit einer losen Rolle?', 'Die Kraft halbiert sich auf 196 N, dafür muss man 6 m Seil ziehen.', { weg: 1, m: 40, h: 3 }, 'Zugkraft']);
U('ladungsfluss', 'Die Stromstärke gibt an, wie viel Ladung pro Sekunde durch einen Leiter fließt: $I = \\frac{\\Delta Q}{\\Delta t}$. Die Elektronen selbst bewegen sich sehr langsam.',
  ['Durch ein Kabel fließen 2 A. Wie viel Ladung fließt in einer Minute hindurch?', '2 A · 60 s = 120 C', { I: 2 }],
  ['Wie viele Elektronen sind das in jeder Sekunde? Ein Elektron trägt 1,6 · 10⁻¹⁹ C.', '2 C : (1,6 · 10⁻¹⁹ C) = 1,25 · 10¹⁹ Elektronen', { I: 2 }, 'Elektronen je']);
U('hoehenmodell', 'Spannung ist Energie pro Ladung: $U = \\frac{E}{Q}$. Man kann sie sich als Höhenunterschied vorstellen, die Batterie hebt die Ladungen hinauf.',
  ['An 12 V liegen 10 Ω und 30 Ω in Reihe. Welche Spannung liegt an jedem Widerstand?', 'I = 12 V : 40 Ω = 0,3 A. Damit sind es 3 V und 9 V, zusammen wieder 12 V.', { U: 12, R1: 10, R2: 30 }, 'Spannung an R₂'],
  ['Welche Energie gibt eine Ladung von 2 C ab, wenn sie 12 V durchläuft?', 'E = U · Q = 12 V · 2 C = 24 J']);
U('wirkungsgrad', 'Der Wirkungsgrad gibt an, welcher Anteil der zugeführten Energie genutzt wird: $\\eta = \\frac{E_{nutz}}{E_{zu}}$. Der Rest wird meist zu Wärme.',
  ['Eine LED-Lampe nimmt 10 W auf und hat den Wirkungsgrad 40 %. Wie viel Licht gibt sie ab?', '10 W · 0,40 = 4 W, die übrigen 6 W werden zu Wärme.', { g: 0, P: 10 }, 'Genutzte'],
  ['Welche Lampe ist bei gleicher Helligkeit sparsamer, LED oder Glühlampe?', 'Die LED. Bei der Glühlampe werden rund 95 % zu Wärme, sie braucht für dasselbe Licht ein Vielfaches an Energie.', { g: 1, P: 60 }]);
U('fluoreszenz', 'Licht besteht aus Photonen. Ein Photon kann ein Teilchen nur anregen, wenn seine Energie ausreicht: $E = h\\cdot f$. Das Leuchtlicht ist energieärmer als das eingestrahlte.',
  ['Warum bringt eine rote Lampe den Textmarker nicht zum Leuchten, auch wenn sie sehr hell ist?', 'Jedes einzelne rote Photon hat zu wenig Energie. Mehr Photonen helfen nicht, denn sie wirken einzeln.', { l: 650, s: 0, n: 30 }],
  ['Ein UV-Photon hat 370 nm Wellenlänge. Berechne seine Energie mit E = 1240 eV·nm : λ.', '1240 : 370 eV = 3,35 eV', { l: 370, s: 1 }, 'Energie eines Photons']);
U('energiestufen', 'Ein Atom kann nur bestimmte Energien haben. Es nimmt ein Photon nur auf, wenn dessen Energie genau zum Abstand zweier Stufen passt.',
  ['Im Wasserstoff liegen die Stufen bei −13,6 eV und −3,4 eV. Welche Energie braucht ein Photon für den Sprung vom Grundzustand auf n = 2?', '13,6 eV − 3,4 eV = 10,2 eV, das ist UV-Licht mit 122 nm.', { u: 1, E: 10.2 }, 'Wellenlänge'],
  ['Was geschieht mit einem Photon, dessen Energie 11 eV beträgt?', 'Nichts, das Atom nimmt es nicht auf. 11 eV passen zu keinem Übergang aus dem Grundzustand.', { u: 1, E: 11 }]);
U('spektren', 'Glühende feste Körper senden ein lückenloses Spektrum aus, leuchtende Gase nur einzelne Linien. Die Linien sind für jedes Element anders, wie ein Fingerabdruck.',
  ['Das Licht einer Straßenlampe zeigt eine einzige kräftige gelbe Linie bei 589 nm. Welches Gas leuchtet?', 'Natrium.', { q: 3 }],
  ['Woher weiß man, welche Stoffe in der Sonne vorkommen?', 'Im Sonnenspektrum fehlen bestimmte Wellenlängen. Diese dunklen Linien passen zu den Elementen in der Sonnenatmosphäre, die dort Licht aufnehmen.', { q: 6 }]);
U('atmosphaere', 'Treibhausgase lassen sichtbares Licht durch, nehmen aber Wärmestrahlung auf. Ihre Moleküle werden dabei zu Schwingungen angeregt.',
  ['Welches Gas nimmt den größten Teil der Wärmestrahlung auf?', 'Wasserdampf. Schaltet man ihn aus, sinkt der Anteil am stärksten.', { w: 0, c: 1, o: 1, m: 1 }],
  ['Warum ist die Ozonschicht trotzdem lebenswichtig?', 'Ozon nimmt vor allem die UV-Strahlung der Sonne unter 0,3 µm auf, die Haut und Erbgut schädigt.', { w: 0, c: 0, o: 1, m: 0 }]);
U('nullpunkt', 'Die Temperatur ist ein Maß für die mittlere Bewegungsenergie der Teilchen. Bei −273 °C (0 K) ist die tiefste mögliche Temperatur erreicht.',
  ['Rechne 100 °C in Kelvin um.', '100 + 273 = 373 K', { T: 100, n: 1 }, 'Absolute Temperatur'],
  ['Der Druck in einer geschlossenen Flasche beträgt bei 20 °C 1000 hPa. Wie groß ist er bei 100 °C?', 'Der Druck ist proportional zur absoluten Temperatur: 1000 hPa · 373 : 293 = 1270 hPa']);
U('aggregat', 'Im festen Körper schwingen die Teilchen um feste Plätze, in der Flüssigkeit sind sie verschiebbar, im Gas bewegen sie sich frei.',
  ['Warum lässt sich ein Gas leicht zusammendrücken, eine Flüssigkeit kaum?', 'Zwischen den Teilchen des Gases ist viel leerer Raum. In der Flüssigkeit liegen sie schon dicht beieinander.', { T: 220 }],
  ['Warum steigt beim Schmelzen die Temperatur nicht, obwohl man heizt?', 'Die Energie wird gebraucht, um die Teilchen aus ihren festen Plätzen zu lösen. Ihre Bewegungsenergie bleibt dabei gleich.', { T: 90 }]);
U('schmelzen', 'Während ein Stoff schmilzt oder siedet, bleibt die Temperatur gleich. Die zugeführte Energie ändert den Aggregatzustand, nicht die Temperatur.',
  ['Wie viel Energie braucht man, um 300 g Eis bei 0 °C zu schmelzen (334 kJ/kg)? Wie lange dauert das mit 1500 W?', '0,3 kg · 334 kJ/kg = 100 kJ. Das dauert 100 000 J : 1500 W = 67 s.', { m: 300, L: 1500 }],
  ['Warum verbrennt man sich an Wasserdampf mit 100 °C schlimmer als an Wasser mit 100 °C?', 'Der Dampf kondensiert auf der Haut und gibt dabei zusätzlich 2257 kJ je Kilogramm ab.']);
U('gas', 'Der Druck entsteht durch die Stöße der Teilchen gegen die Wand. Er wächst mit der Teilchenzahl und der absoluten Temperatur und sinkt mit dem Volumen: $p\\cdot V \\sim N\\cdot T$.',
  ['Ein Gas steht bei 6 l unter 104 kPa. Es wird bei gleicher Temperatur auf 3 l zusammengedrückt. Wie groß ist der Druck?', 'Halbes Volumen, doppelter Druck: rund 207 kPa', { V: 3, T: 300, N: 150 }, 'Druck nach'],
  ['Warum steigt der Druck, wenn man das Gas erwärmt?', 'Die Teilchen sind schneller. Sie treffen die Wände öfter und mit größerer Wucht.', { V: 6, T: 600 }]);
U('druckausgleich', 'Teilchen verteilen sich von selbst gleichmäßig. Dass sie sich von allein wieder auf einer Seite sammeln, ist praktisch ausgeschlossen.',
  ['Links sind 180 Teilchen, rechts 20. Wie viele sind nach langer Zeit auf jeder Seite?', 'Im Mittel je 100. Es bleiben kleine Schwankungen, weil sich die Teilchen zufällig bewegen.', { a: 180, b: 20, auf: 1 }],
  ['Fliegen im Gleichgewicht keine Teilchen mehr durch die Öffnung?', 'Doch, aber in beide Richtungen gleich viele.', { a: 100, b: 100, auf: 1 }]);
U('waermekapazitaet', 'Um 1 kg Wasser um 1 °C zu erwärmen, braucht man 4,19 kJ. Das ist mehr als bei fast allen anderen Stoffen: $Q = c\\cdot m\\cdot\\Delta\\vartheta$.',
  ['Wie viel Energie erwärmt 500 g Wasser um 10 °C? Wie lange dauert das mit 300 W?', '4,19 · 0,5 · 10 kJ = 21 kJ, das dauert 70 s.', { m: 500, L: 300 }],
  ['Warum ist es am Meer im Sommer kühler und im Winter milder als im Landesinneren?', 'Wasser hat eine sehr große Wärmekapazität. Es erwärmt sich langsam und gibt die Energie im Winter langsam wieder ab, Land dagegen schnell.', { s: 2 }]);
U('arbeitwaerme', 'Die innere Energie eines Körpers kann man auf zwei Wegen erhöhen: durch Wärme oder durch Arbeit. $\\Delta E_i = W + Q$',
  ['Warum wird eine Luftpumpe beim Aufpumpen warm?', 'Man verrichtet Arbeit an der Luft. Ihre innere Energie und damit die Temperatur steigen, ohne dass man heizt.', { r: 8 }],
  ['Im Dieselmotor gibt es keine Zündkerze. Wie entzündet sich der Kraftstoff?', 'Die Luft wird auf etwa ein Zwanzigstel ihres Volumens zusammengedrückt und dabei so heiß, dass der eingespritzte Kraftstoff von selbst zündet.', { r: 20 }]);
U('waermeleitung', 'Bei der Wärmeleitung geben schnelle Teilchen ihre Energie an die Nachbarn weiter, ohne selbst zu wandern. Metalle leiten Wärme gut, Holz und Luft schlecht.',
  ['Warum fühlt sich Metall kälter an als Holz, obwohl beide Zimmertemperatur haben?', 'Metall leitet die Wärme der Hand schnell weg, Holz kaum. Wir spüren den Wärmestrom, nicht die Temperatur.', { a: 0, b: 5 }],
  ['Warum haben Töpfe einen Boden aus Kupfer oder Aluminium, aber Griffe aus Kunststoff?', 'Der Boden soll die Wärme gut leiten, der Griff möglichst schlecht.', { a: 1, b: 3 }]);
U('konvektion', 'Bei der Konvektion wird Energie mit einem strömenden Stoff befördert. Warme Luft und warmes Wasser haben eine kleinere Dichte und steigen auf.',
  ['Warum stehen Heizkörper meist unter dem Fenster?', 'Die warme Luft steigt vor dem kalten Fenster auf und verhindert, dass kalte Luft in den Raum fällt. Außerdem entsteht eine Strömung durch das ganze Zimmer.', { art: 0, H: 80 }],
  ['Warum wird der Gefrierteil eines Kühlschranks oben eingebaut?', 'Kalte Luft ist dichter und sinkt von selbst nach unten.']);
U('treibhaus', 'Treibhausgase nehmen Wärmestrahlung des Bodens auf und senden einen Teil zurück. Ohne sie läge die mittlere Temperatur bei etwa −18 °C statt bei 15 °C.',
  ['Wie kalt wäre es im Modell ohne Treibhausgase?', 'Etwa −18 °C. Der Boden müsste dann nur die aufgenommene Sonnenstrahlung wieder abgeben.', { e: 0, a: 30, S: 1361 }, 'Mittlere Temperatur'],
  ['Was unterscheidet den natürlichen vom menschengemachten Treibhauseffekt?', 'Der natürliche macht die Erde bewohnbar. Durch zusätzliches CO₂ und Methan nimmt die Atmosphäre mehr Wärmestrahlung auf, die Temperatur steigt weiter.', { e: 82 }]);
U('meer', 'Schmilzt schwimmendes Eis, bleibt der Wasserspiegel gleich. Schmilzt Eis an Land, steigt er. Auch wärmeres Wasser braucht mehr Platz.',
  ['Warum läuft ein Glas mit Eiswürfeln beim Schmelzen nicht über?', 'Das Eis verdrängt genau so viel Wasser, wie es wiegt. Geschmolzen füllt es genau diesen Raum.', { E: 6, T: 0 }],
  ['Welche Eismassen tragen zum Anstieg des Meeresspiegels bei?', 'Die Eisschilde auf Grönland und der Antarktis sowie die Gletscher, nicht das schwimmende Meereis der Arktis.', { E: 6, T: 0 }]);
U('albedo', 'Eis wirft viel Sonnenlicht zurück. Schmilzt es, nimmt die dunklere Fläche mehr Energie auf, und es wird noch wärmer. Das nennt man positive Rückkopplung.',
  ['Beschreibe den Kreislauf der Eis-Albedo-Rückkopplung bei einer Erwärmung.', 'Wärmer, weniger Eis, kleinere Albedo, mehr aufgenommene Strahlung, noch wärmer.', { S: 105 }],
  ['Kann das Klima bei gleicher Sonnenstrahlung zwei verschiedene Zustände haben?', 'Im Modell ja. Startet man sehr kalt, bleibt die Erde vereist, startet man warm, bleibt sie eisfrei bis wenig vereist.', { S: 100, T0: -50 }]);
U('kipppunkt', 'Ein Kipppunkt ist eine Schwelle, ab der eine kleine Änderung einen großen, oft nicht umkehrbaren Wandel auslöst.',
  ['Bei welcher Erwärmung kippt das Eis im Modell?', 'Bei knapp 3 °C. Dort verschwindet die Mulde, in der die Kugel lag.', { T: 3 }],
  ['Die Erwärmung geht nach dem Kippen auf 2 °C zurück. Kommt das Eis wieder?', 'Nein. Erst unter etwa 0,5 °C rollt die Kugel zurück. Hin- und Rückweg sind verschieden (Hysterese).', { T: 2 }, 'Kommt beim']);
U('strahler', 'Jeder Körper sendet Wärmestrahlung aus. Je heißer er ist, desto mehr strahlt er, und desto kürzer ist die stärkste Wellenlänge: $\\lambda_{max}\\cdot T = 2898\\,\\mathrm{\\mu m\\,K}$.',
  ['Die Oberfläche der Sonne hat etwa 5800 K. Bei welcher Wellenlänge strahlt sie am stärksten?', '2898 : 5800 µm = 0,50 µm, das ist sichtbares grünes Licht.', { T: 5800 }, 'Stärkste Wellenlänge'],
  ['Die Temperatur eines Körpers verdoppelt sich (in Kelvin). Wie ändert sich die abgestrahlte Leistung?', 'Sie wird 16-mal so groß, denn sie wächst mit der vierten Potenz der Temperatur.', { T: 5400 }]);
U('daemmung', 'Durch eine Wand strömt umso weniger Wärme, je dicker sie ist und je schlechter ihr Material leitet. Der U-Wert gibt den Wärmestrom je Quadratmeter und Grad an.',
  ['Eine Wand hat den U-Wert 0,25 W/(m²K). Innen sind 20 °C, außen −5 °C. Wie groß ist der Wärmestrom durch 1 m²?', '0,25 · 25 W = 6,3 W', { d: 12, l: 0.035, z: 24, a: -5 }, 'Wärmestrom'],
  ['Bringt die Verdopplung einer schon dicken Dämmung noch einmal die Hälfte?', 'Ungefähr ja, der Wärmestrom halbiert sich wieder fast. Gespart wird aber immer weniger, weil schon wenig verloren geht.', { d: 24, l: 0.035 }, 'Wärmestrom']);
U('schweredruck', 'Der Druck in einer Flüssigkeit wächst mit der Tiefe: $p = \\varrho\\, g\\, h$. Im Wasser kommt alle 10 m etwa 1 bar hinzu.',
  ['Wie groß ist der gesamte Druck in 30 m Tiefe (Süßwasser)?', '1,0 bar Luftdruck und 2,9 bar Schweredruck, zusammen 3,95 bar', { h: 30, r: 998 }, 'Druck'],
  ['Warum darf man beim Auftauchen mit der Pressluftflasche nie die Luft anhalten?', 'Der Druck sinkt, die Luft in der Lunge dehnt sich aus und kann sie verletzen. Von 10 m bis zur Oberfläche verdoppelt sich ihr Volumen.', { h: 10 }]);
U('auftrieb', 'Die Auftriebskraft ist so groß wie die Gewichtskraft der verdrängten Flüssigkeit: $F_A = \\varrho_{Fl}\\, g\\, V$. Ein Körper schwimmt, wenn seine Dichte kleiner ist als die der Flüssigkeit.',
  ['Holz hat die Dichte 600 kg/m³. Welcher Teil des Würfels liegt im Wasser unter der Oberfläche?', '600 : 1000 = 60 %', { r: 600, f: 1000 }, 'In Ruhe'],
  ['Warum kann ein Schiff aus Stahl schwimmen?', 'Es ist innen hohl. Seine mittlere Dichte mit der Luft darin ist kleiner als die von Wasser.', { r: 200, f: 1000 }]);

// ---------- Jahrgangsstufe 10 ----------
U('spulenfeld', 'Jeder stromdurchflossene Leiter ist von einem Magnetfeld umgeben. In einer langen Spule ist es gleichmäßig: $B = \\mu_0\\cdot\\frac{N\\cdot I}{\\ell}$.',
  ['Eine Spule hat 500 Windungen auf 50 cm Länge und führt 1 A. Berechne das Feld im Inneren.', '$B = 1{,}26\\cdot 10^{-6}\\cdot\\frac{500\\cdot 1}{0{,}5}\\,\\mathrm{T}$ = 1,26 mT', { art: 2, I: 1, N: 500, l: 50, k: 1 }, 'Feld im Inneren'],
  ['Wie kann man das Feld einer Spule verstärken? Nenne drei Möglichkeiten.', 'Mehr Strom, mehr Windungen auf gleicher Länge, ein Kern aus Eisen.', { art: 2, k: 500 }]);
U('leiterschaukel', 'Auf einen stromdurchflossenen Leiter im Magnetfeld wirkt eine Kraft, senkrecht zum Strom und zum Feld: $F = B\\cdot I\\cdot\\ell$.',
  ['Durch einen Draht fließen 5 A, 6 cm davon liegen in einem Feld von 200 mT. Wie groß ist die Kraft?', '0,2 T · 5 A · 0,06 m = 0,06 N = 60 mN', { I: 5, B: 200, l: 6 }, 'Kraft auf'],
  ['Wie ändert sich die Kraft, wenn man Stromrichtung und Magnet zugleich umdreht?', 'Gar nicht. Jede einzelne Umkehr dreht die Kraft um, beide zusammen heben sich auf.', { I: -6, um: 1 }]);
U('motor', 'Im Elektromotor dreht die Kraft auf den Strom eine Spule im Magnetfeld. Der Polwender kehrt den Strom nach jeder halben Drehung um.',
  ['Was passiert ohne Polwender?', 'Die Spule pendelt nur in ihre Gleichgewichtslage und bleibt dort stehen.', { k: 0 }],
  ['Wie kann man die Drehrichtung eines Gleichstrommotors ändern?', 'Man vertauscht die Anschlüsse oder dreht den Magneten um.', { U: -4 }]);
U('induktion', 'Ändert sich das Magnetfeld in einer Spule, entsteht an ihren Enden eine Spannung. Sie ist umso größer, je schneller die Änderung und je größer die Windungszahl ist.',
  ['Ein Magnet liegt ruhig in der Spule. Wird eine Spannung induziert?', 'Nein. Es kommt nicht auf die Stärke des Felds an, sondern auf seine Änderung.', { auto: 0 }],
  ['Nenne drei Wege, die Spannung zu erhöhen.', 'Den Magneten schneller bewegen, einen stärkeren Magneten nehmen, mehr Windungen verwenden.', { auto: 1, f: 1, n: 1000 }]);
U('generator', 'Dreht man eine Spule im Magnetfeld, entsteht eine Wechselspannung. Bei doppelter Drehzahl verdoppeln sich Frequenz und Scheitelspannung.',
  ['Ein Generator liefert bei 20 Umdrehungen je Sekunde eine Scheitelspannung von 25 V. Was liefert er bei 40 Umdrehungen?', '50 V bei der doppelten Frequenz', { f: 40, B: 200, n: 100, A: 100 }, 'Scheitelspannung'],
  ['In welcher Stellung der Spule ist die Spannung am größten?', 'Wenn die Spulenfläche parallel zum Feld steht. Dann ändert sich der Fluss am schnellsten, obwohl er gerade null ist.']);
U('trafo', 'Ein Transformator ändert Wechselspannungen im Verhältnis der Windungszahlen: $\\frac{U_1}{U_2} = \\frac{n_1}{n_2}$. Mit Gleichspannung funktioniert er nicht.',
  ['Aus 230 V sollen 23 V werden. Links sind 1000 Windungen. Wie viele braucht man rechts?', '1000 · 23 : 230 = 100 Windungen', { U: 230, n1: 1000, n2: 100, dc: 0 }, 'Spannung rechts'],
  ['Am Ausgang liegen 23 V, es fließen 2,3 A. Welcher Strom fließt am Eingang (ohne Verluste)?', 'Die Leistung bleibt gleich: 53 W : 230 V = 0,23 A', { U: 230, n1: 1000, n2: 100, R: 10, dc: 0 }, 'Strom links']);
U('stoss', 'Der Gesamtimpuls $p = m_1v_1 + m_2v_2$ bleibt bei jedem Stoß erhalten. Die Bewegungsenergie bleibt nur beim elastischen Stoß erhalten.',
  ['Ein Wagen mit 2 kg fährt mit 3 m/s auf einen ruhenden Wagen mit 1 kg, beide haften zusammen. Wie schnell fahren sie weiter?', '6 kg·m/s : 3 kg = 2 m/s', { m1: 2, v1: 3, m2: 1, v2: 0, e: 0 }, 'Wagen 1 danach'],
  ['Wie viel Bewegungsenergie geht dabei in innere Energie über?', 'Vorher 9 J, nachher 6 J, also 3 J.', { m1: 2, v1: 3, m2: 1, v2: 0, e: 0 }, 'Bewegungsenergie nachher']);
U('stoss2d', 'Der Impuls ist ein Vektor. Seine Erhaltung gilt für jede Richtung einzeln.',
  ['Zwei gleich schwere Kugeln stoßen elastisch, eine ruht vorher. Welchen Winkel bilden ihre Bahnen danach?', '90°. Das folgt daraus, dass Impuls und Energie zugleich erhalten bleiben.', { m1: 0.2, m2: 0.2, b: 50, k: 100 }, 'Winkel'],
  ['Woran sieht man im Vektorbild, dass der Impuls erhalten ist?', 'Die beiden Impulspfeile nach dem Stoß ergeben aneinandergesetzt genau den Pfeil vor dem Stoß.', { b: 70 }]);
U('rueckstoss', 'Übt Körper A auf B eine Kraft aus, so übt B auf A eine gleich große, entgegengesetzte Kraft aus. Die beiden Kräfte wirken auf verschiedene Körper.',
  ['Eine Feder treibt Wagen mit 1 kg und 3 kg auseinander. Der leichtere fährt mit 3 m/s. Wie schnell ist der andere?', 'Die Impulse sind gleich groß: 1 · 3 = 3 · v, also v = 1 m/s', { m1: 1, m2: 3, E: 6 }, 'Tempo rechts'],
  ['Wie kommt eine Rakete im leeren Weltall voran?', 'Sie stößt Gas nach hinten aus. Das Gas drückt die Rakete mit gleich großer Kraft nach vorn. Luft zum Abstoßen braucht sie nicht.', { m1: 0.5, m2: 5 }]);
U('diagramme', 'Die Steigung im t-x-Diagramm ist die Geschwindigkeit, die Steigung im t-v-Diagramm die Beschleunigung. Die Fläche unter dem t-v-Graphen ist der zurückgelegte Weg.',
  ['Im t-v-Diagramm verläuft der Graph 4 s lang waagrecht bei 3 m/s. Wie weit kommt der Körper?', 'Fläche des Rechtecks: 3 m/s · 4 s = 12 m'],
  ['Der t-x-Graph fällt. Was bedeutet das?', 'Der Körper bewegt sich rückwärts, seine Geschwindigkeit ist negativ.']);
U('treffpunkt', 'Zwei Fahrzeuge treffen sich, wenn sie zur selben Zeit am selben Ort sind. Man setzt die Ortsfunktionen gleich, im Diagramm ist es der Schnittpunkt.',
  ['Ein Auto startet mit 2 m/s² in dem Moment, in dem ein Radfahrer mit 10 m/s vorbeifährt. Wann und wo holt es ihn ein?', '$\\frac12\\cdot 2\\,t^2 = 10\\,t$, also t = 10 s nach 100 m', { s0: 0, v2: 10, v1: 0, a: 2 }, 'Eingeholt nach'],
  ['Wie schnell ist das Auto dort im Vergleich zum Radfahrer?', '20 m/s = 72 km/h, also doppelt so schnell. Das gilt beim Anfahren aus dem Stand immer.', { s0: 0, v2: 10, v1: 0, a: 2 }, 'Tempo von Blau']);
U('waagrecht', 'Beim waagrechten Wurf überlagern sich eine gleichförmige Bewegung zur Seite und der freie Fall nach unten. Beide stören sich nicht.',
  ['Ein Ball wird mit 10 m/s waagrecht aus 20 m Höhe geworfen. Wie weit kommt er?', 'Fallzeit $\\sqrt{\\frac{2\\cdot 20}{9{,}81}}\\,\\mathrm{s}$ = 2,02 s, Weite 10 · 2,02 m = 20,2 m', { v: 10, h: 20, o: 9.81 }, 'Wurfweite'],
  ['Ein zweiter Ball wird gleichzeitig fallen gelassen. Welcher ist zuerst unten?', 'Beide kommen gleichzeitig an. Die waagrechte Bewegung ändert die Fallzeit nicht.', { v: 0, h: 20 }, 'Fallzeit']);
U('wurf', 'Ohne Luftwiderstand ist die Bahn eine Parabel. Waagrecht bleibt die Geschwindigkeit gleich, senkrecht nimmt sie wie beim freien Fall ab und wieder zu.',
  ['Ein Ball wird vom Boden mit 20 m/s unter 45° geworfen. Wie weit fliegt er ohne Luftwiderstand?', '$\\frac{v^2\\sin 2\\alpha}{g} = \\frac{400}{9{,}81}\\,\\mathrm{m}$ = 40,8 m', { v: 20, a: 45, h: 0, k: 0 }, 'Wurfweite'],
  ['Welche zwei Abwurfwinkel ergeben dieselbe Weite, wenn einer davon 30° ist?', '30° und 60°. Winkel, die sich zu 90° ergänzen, liefern vom Boden aus dieselbe Weite.', { v: 20, a: 60, h: 0, k: 0 }]);
U('nebelkammer', 'In der Nebelkammer hinterlassen geladene Teilchen Spuren aus Tröpfchen. Alphateilchen ziehen kurze, dicke Spuren, Betateilchen dünne, krumme.',
  ['Warum sind Alphaspuren dick und kurz?', 'Alphateilchen sind zweifach geladen und langsam. Sie ionisieren sehr viele Moleküle und verlieren dabei schnell ihre Energie.', { q: 1 }],
  ['Warum sieht man auch ohne Präparat einzelne Spuren?', 'Sie stammen von der natürlichen Strahlung: aus dem Weltall, dem Boden und von Radon in der Luft.', { q: 0 }]);
U('strahlung', 'Alphastrahlung besteht aus Heliumkernen, Betastrahlung aus Elektronen, Gammastrahlung aus energiereichen Photonen. Papier hält Alpha auf, Aluminium Beta, Blei schwächt Gamma.',
  ['Eine Quelle strahlt durch Papier hindurch, aber nicht durch 5 mm Aluminium. Was sendet sie aus?', 'Betastrahlung.', { art: 2, ab: 2 }],
  ['Wie kann man die drei Strahlungsarten mit einem Magnetfeld unterscheiden?', 'Alpha- und Betastrahlen werden in entgegengesetzte Richtungen abgelenkt, Gammastrahlung gar nicht, weil sie keine Ladung trägt.', { art: 0, ab: 0, B: 1 }]);
U('beta', 'Beim Beta-minus-Zerfall wird ein Neutron zu einem Proton, einem Elektron und einem Antineutrino. Die Gesamtladung bleibt erhalten.',
  ['Kohlenstoff-14 (6 Protonen) zerfällt durch Beta-minus. Welcher Kern entsteht?', 'Stickstoff-14 mit 7 Protonen und 7 Neutronen.', { a: 0 }],
  ['Welches Quark ändert sich beim Zerfall eines Neutrons?', 'Ein d-Quark wird zu einem u-Quark. Aus udd wird uud.', { a: 0 }]);
U('nuklid', 'Bei einem Alphazerfall sinkt die Massenzahl um 4 und die Kernladungszahl um 2. Beim Beta-minus-Zerfall bleibt die Massenzahl, die Kernladungszahl steigt um 1.',
  ['Welcher Kern entsteht, wenn Uran-238 (92 Protonen) ein Alphateilchen aussendet?', 'Thorium-234 mit 90 Protonen.', { r: 0 }],
  ['Uran-238 zerfällt über viele Schritte zu Blei-206 (82 Protonen). Wie viele Alpha- und Betazerfälle sind es?', '(238 − 206) : 4 = 8 Alphazerfälle. Sie senken die Ladung um 16, tatsächlich sinkt sie um 10, also kommen 6 Betazerfälle dazu.', { r: 0, v: 0.5 }]);
U('zerfall', 'Nach jeder Halbwertszeit ist noch die Hälfte der Kerne übrig. Wann ein einzelner Kern zerfällt, ist zufällig und nicht vorhersagbar.',
  ['Von 800 Kernen mit der Halbwertszeit 4 s: Wie viele sind nach 12 s noch da?', '12 s sind drei Halbwertszeiten: 800 : 8 = 100, mit zufälligen Abweichungen', { N: 800, h: 4, h2: 0 }],
  ['Warum weicht die Zahl in der Animation vom Gesetz ab, vor allem bei wenigen Kernen?', 'Das Gesetz gibt nur den Mittelwert an. Die zufälligen Schwankungen fallen umso stärker auf, je weniger Kerne es sind.', { N: 20, h: 4 }]);
U('kettenreaktion', 'Bei der Spaltung von Uran-235 werden zwei bis drei Neutronen frei, die weitere Kerne spalten können. Steuerstäbe fangen Neutronen ein und regeln die Reaktion.',
  ['Was bewirkt der Moderator?', 'Er bremst die schnellen Neutronen ab. Langsame Neutronen spalten Uran-235 viel leichter.', { m: 0 }],
  ['Aus jeder Spaltung löst im Mittel genau ein Neutron die nächste aus. Wie verläuft die Reaktion?', 'Sie läuft gleichmäßig weiter, der Reaktor ist kritisch. Bei mehr als einem wächst sie lawinenartig, bei weniger erlischt sie.', { s: 100 }]);
U('reaktor', 'Im Kernreaktor erhitzt die Spaltung Wasser. Der Dampf treibt eine Turbine und einen Generator. Auch nach dem Abschalten entsteht durch radioaktive Zerfälle noch Wärme.',
  ['Warum muss ein Reaktor auch nach dem Abschalten gekühlt werden?', 'Die Spaltprodukte zerfallen weiter und geben Nachzerfallswärme ab, anfangs einige Prozent der vollen Leistung. Ohne Kühlung schmilzt der Kern.', { s: 100, p: 0 }],
  ['Ein Reaktor hat 2900 MW Wärmeleistung und den Wirkungsgrad 34 %. Wie groß ist die elektrische Leistung?', '2900 MW · 0,34 = 990 MW, der Rest geht als Abwärme in Fluss oder Kühlturm.']);
U('dosis', 'Die effektive Dosis misst man in Sievert. In Deutschland beträgt die natürliche Belastung im Mittel 2,1 mSv im Jahr, gut die Hälfte davon durch Radon.',
  ['Wie viele Flüge nach New York (je 0,1 mSv hin und zurück) ergeben so viel wie die natürliche Belastung eines Jahres?', '2,1 mSv : 0,1 mSv = 21 Flüge', { r: 1.1, f: 21, z: 0, c: 0 }],
  ['Was kannst du gegen Radon im Haus tun?', 'Regelmäßig lüften, vor allem im Keller und im Erdgeschoss, und Risse in der Bodenplatte abdichten.', { r: 4 }]);
U('abstand', 'Gegen Strahlung schützen Abstand, Abschirmung und kurze Aufenthaltsdauer. Bei doppeltem Abstand sinkt die Dosisleistung auf ein Viertel.',
  ['In 1,5 m Abstand misst man 15,2 µSv/h. Wie viel sind es in 3 m Abstand?', 'Ein Viertel: 3,8 µSv/h', { r: 3, d: 0, t: 1, A: 370 }, 'Dosisleistung'],
  ['Nenne die Regeln des Strahlenschutzes.', 'Großer Abstand, gute Abschirmung, kurze Aufenthaltsdauer, möglichst kleine Aktivität und nichts aufnehmen, also in der Nähe nicht essen und trinken.', { r: 5, d: 5, t: 0.1, A: 10 }]);
U('halbwertsdicke', 'Eine Halbwertsdicke Material lässt die Hälfte der Gammaquanten durch. Nach n Halbwertsdicken bleibt der Anteil $\\left(\\frac12\\right)^n$.',
  ['Blei hat für Cs-137 die Halbwertsdicke 0,55 cm. Welcher Anteil kommt durch 1,65 cm hindurch?', 'Das sind drei Halbwertsdicken: 12,5 %', { h: 0.55, d: 1.65 }, 'Erwarteter Anteil'],
  ['Kann man Gammastrahlung vollständig abschirmen?', 'Streng genommen nein, es bleibt immer ein kleiner Rest. Zehn Halbwertsdicken lassen aber nur noch ein Tausendstel durch.', { h: 0.55, d: 5.5 }, 'Erwarteter Anteil']);
U('diode', 'Eine Diode lässt Strom nur in eine Richtung durch. Bei Silizium fließt er erst ab etwa 0,7 V nennenswert.',
  ['Eine Diode wird falsch herum eingebaut. Was passiert?', 'Sie sperrt, es fließt praktisch kein Strom. Die Grenzschicht ohne freie Ladungsträger wird breiter.', { U: -4 }],
  ['Was passiert in der Grenzschicht, wenn die Diode in Durchlassrichtung gepolt ist?', 'Elektronen und Löcher werden in die Grenzschicht gedrückt und füllen sich gegenseitig auf. Die Sperrschicht verschwindet, Strom fließt.', { U: 3 }]);
U('gleichrichter', 'Eine Diode schneidet die negativen Halbwellen ab, eine Brücke aus vier Dioden klappt sie um. Ein Kondensator glättet die Spannung.',
  ['Warum ist die Spannung hinter der Brücke kleiner als davor?', 'Der Strom läuft immer durch zwei Dioden. An jeder fallen etwa 0,7 V ab.', { art: 2, C: 0 }],
  ['Warum wird die Spannung mit größerem Kondensator glatter?', 'Er speichert mehr Ladung und versorgt das Gerät in den Lücken zwischen den Halbwellen. Die Spannung sinkt dabei nur wenig.', { art: 2, C: 1000 }]);
U('transistor', 'Ein kleiner Basisstrom steuert einen großen Kollektorstrom. So arbeitet der Transistor als Schalter oder Verstärker.',
  ['Bei 6 V fließen 0,53 mA in die Basis, die Verstärkung ist 100. Wie groß ist der Kollektorstrom?', '100 · 0,53 mA = 53 mA', { U: 6, b: 100 }, 'Kollektorstrom'],
  ['Warum leuchtet die Lampe bei 0,5 V im Steuerkreis nicht?', 'Zwischen Basis und Emitter liegt eine Diode. Unter etwa 0,7 V fließt kein Basisstrom, also auch kein Kollektorstrom.', { U: 0.5, b: 100 }]);
U('magnus', 'Ein rotierender Ball wird seitlich abgelenkt. Er lenkt die Luft zur einen Seite ab und wird selbst zur anderen gedrückt (actio gleich reactio).',
  ['Ein Ball dreht sich von oben gesehen gegen den Uhrzeigersinn. In welche Richtung biegt seine Bahn ab?', 'Nach links, von der Schützin aus gesehen. Die Bahn krümmt sich immer in Drehrichtung.', { n: 8 }],
  ['Was passiert bei einem Schuss ohne Drehung?', 'Von oben gesehen fliegt der Ball geradeaus, in die Mauer oder daran vorbei.', { n: 0 }]);
U('doppelpendel', 'Beim Doppelpendel wachsen kleinste Unterschiede im Start sehr schnell an. Die Bewegung folgt festen Gesetzen und ist trotzdem auf Dauer nicht vorhersagbar.',
  ['Zwei Doppelpendel starten mit 0,01° Unterschied. Warum laufen sie nach einigen Sekunden völlig verschieden?', 'Das System reagiert sehr empfindlich auf den Start. Der Abstand wächst exponentiell, das nennt man deterministisches Chaos.', { a1: 120, a2: 100, dz: 0.01 }],
  ['Tritt das Chaos auch bei kleinen Ausschlägen auf?', 'Nein. Bei kleinen Winkeln schwingt das Doppelpendel regelmäßig, die beiden bleiben lange zusammen.', { a1: 10, a2: 10, dz: 0.01 }]);
U('logistisch', 'Auch eine einfache Regel wie $x_{neu} = r\\,x\\,(1 - x)$ kann zu Chaos führen. Bei kleinem r stellt sich ein fester Bestand ein, bei großem schwankt er unvorhersagbar.',
  ['Welcher Bestand stellt sich bei r = 2 ein?', 'Aus x = 2x(1 − x) folgt x = 0,5.', { r: 2, x: 0.3 }, 'Bestand'],
  ['Was beobachtet man bei r = 3,3?', 'Der Bestand springt Jahr für Jahr zwischen zwei Werten hin und her (Periodenverdopplung).', { r: 3.3 }, 'Verhalten']);
U('wirbelstrom', 'Bewegt sich Metall durch ein Magnetfeld, entstehen darin Wirbelströme. Sie bremsen die Bewegung (Lenzsche Regel), Bewegungsenergie wird zu Wärme.',
  ['Warum bremst eine geschlitzte Kupferplatte viel schwächer?', 'Die Schlitze unterbrechen die Bahnen der Wirbelströme. Es fließen nur noch kleine Ströme.', { m: 0.05, B: 0.15 }],
  ['Kann eine Wirbelstrombremse einen Zug im Stand festhalten?', 'Nein. Ohne Bewegung ändert sich das Feld im Metall nicht, also gibt es keinen Strom und keine Kraft.', { m: 1, B: 0.5 }]);
U('fusion', 'Bei der Kernfusion verschmelzen leichte Kerne und setzen Energie frei. Weil sich die Kerne abstoßen, müssen sie sehr schnell sein, also viele Millionen Grad heiß.',
  ['Warum braucht man für die Fusion so hohe Temperaturen?', 'Beide Kerne sind positiv geladen und stoßen sich ab. Nur schnelle Kerne kommen sich so nahe, dass die Kernkraft wirkt.', { r: 0, E: 60 }],
  ['Wie viel Energie wird bei der Verschmelzung von Deuterium und Tritium frei?', '17,6 MeV. Der größte Teil steckt in der Bewegung des Neutrons.', { r: 0, E: 200 }, 'Frei werdende']);

// ---------- Jahrgangsstufe 11 ----------
U('kreis', 'Für eine Kreisbahn braucht es eine Kraft zum Mittelpunkt: $F_Z = \\frac{m v^2}{r} = m\\,\\omega^2 r$. Fällt sie weg, fliegt der Körper geradeaus längs der Tangente weiter.',
  ['Ein Körper mit 1 kg läuft in 2 s auf einem Kreis mit 1 m Radius um. Berechne Bahngeschwindigkeit und Zentripetalkraft.', '$v = \\frac{2\\pi r}{T}$ = 3,14 m/s, $F_Z$ = 9,87 N', { r: 1, T: 2, m: 1 }, 'Zentripetalkraft'],
  ['In welche Richtung fliegt der Körper, wenn der Faden reißt?', 'Tangential zur Kreisbahn, nicht radial nach außen. Es wirkt keine Kraft mehr, die seine Richtung ändert.', { frei: 1 }]);
U('kurve', 'In der Kurve liefert die Haftreibung die Zentripetalkraft. Die größte mögliche Geschwindigkeit ist $v = \\sqrt{\\mu\\, g\\, r}$, unabhängig von der Masse.',
  ['Eine nasse Kurve (μ = 0,55) hat 60 m Radius. Wie schnell darf man höchstens fahren?', '$\\sqrt{0{,}55\\cdot 9{,}81\\cdot 60}\\,\\mathrm{m/s}$ = 18,0 m/s = 64,8 km/h', { mu: 0.55, r: 60, v: 60 }, 'Höchste'],
  ['Die Geschwindigkeit steigt von 40 auf 80 km/h. Wie ändert sich die nötige Zentripetalkraft?', 'Sie wird viermal so groß.', { v: 80, r: 60 }]);
U('kanone', 'Ein Satellit fällt ständig um die Erde herum. Für eine erdnahe Kreisbahn braucht er etwa 7,9 km/s, zum Verlassen der Erde 11,2 km/s.',
  ['Was passiert bei einem Abschuss mit 9 km/s aus 300 km Höhe?', 'Der Körper läuft auf einer Ellipse um. Der Abschussort ist der erdnächste Punkt.', { v: 9, h: 300 }],
  ['Leite die Kreisbahngeschwindigkeit in Bodennähe her.', 'Die Gewichtskraft ist die Zentripetalkraft: $m g = \\frac{m v^2}{r}$, also $v = \\sqrt{g\\, r}$ = 7,9 km/s mit r = 6370 km.', { v: 7.9, h: 200 }]);
U('satellit', 'Die Gravitationskraft hält Satelliten auf ihrer Bahn: $G\\frac{mM}{r^2} = \\frac{m v^2}{r}$. Je höher die Bahn, desto langsamer der Satellit und desto länger der Umlauf.',
  ['Die ISS fliegt in 400 km Höhe. Wie lange braucht sie für einen Umlauf (Erdradius 6371 km)?', '$T = 2\\pi\\sqrt{\\frac{r^3}{GM}}$ = 5545 s, das sind 92 min oder 1,54 h.', { h: 400 }, 'Umlaufdauer'],
  ['Warum stehen Fernsehsatelliten in 35 800 km Höhe über dem Äquator?', 'Dort dauert ein Umlauf genau so lange wie eine Erddrehung. Vom Boden aus scheint der Satellit stillzustehen.', { h: 35786 }, 'Umlaufdauer']);
U('harmonisch', 'Eine Schwingung heißt harmonisch, wenn die Rückstellkraft proportional zur Auslenkung ist. Dann gilt $x(t) = A\\sin(\\omega t + \\varphi)$, dieselbe Bewegung wie die Projektion einer Kreisbewegung.',
  ['Amplitude 8 cm, Schwingungsdauer 2 s. Wie groß ist die höchste Geschwindigkeit, und wo tritt sie auf?', '$v_{max} = A\\,\\frac{2\\pi}{T}$ = 25 cm/s in der Ruhelage', { A: 8, T: 2, ph: 0 }],
  ['Wo ist die Beschleunigung am größten?', 'An den Umkehrpunkten. Sie ist proportional zur Auslenkung und zeigt immer zur Ruhelage.', { A: 8, T: 2, ph: 90 }]);
U('feder', 'Ein Federpendel schwingt mit $T = 2\\pi\\sqrt{\\frac mD}$. Regt man es mit seiner Eigenfrequenz an, wird die Amplitude besonders groß (Resonanz).',
  ['Masse 0,5 kg, Federkonstante 80 N/m. Berechne die Eigenfrequenz.', '$f = \\frac{1}{2\\pi}\\sqrt{\\frac{80}{0{,}5}}\\,\\mathrm{Hz}$ = 2,01 Hz', { m: 0.5, D: 80, d: 0 }, 'Eigenfrequenz'],
  ['Wie ändert sich die Resonanz, wenn die Dämpfung größer wird?', 'Die Amplitude bei Resonanz wird kleiner, die Resonanzkurve breiter.', { m: 0.5, D: 20, d: 2, A: 2, f: 1 }]);
U('laengsquer', 'Bei Querwellen schwingen die Teilchen quer, bei Längswellen in Ausbreitungsrichtung. Transportiert wird Energie, nicht Materie: $c = \\lambda\\cdot f$.',
  ['Eine Welle hat die Wellenlänge 1,5 m und die Frequenz 2 Hz. Wie schnell breitet sie sich aus?', '1,5 m · 2 Hz = 3 m/s', { l: 1.5, f: 2 }, 'Ausbreitung'],
  ['Zu welcher Art gehören Schallwellen in Luft, zu welcher Licht?', 'Schall in Luft ist eine Längswelle, Licht eine Querwelle. Deshalb kann man Licht polarisieren, Schall in Luft nicht.', { l: 2, f: 0.5 }]);
U('pulse', 'Treffen sich zwei Wellen, addieren sich ihre Auslenkungen. Danach laufen sie unverändert weiter (ungestörte Überlagerung).',
  ['Ein Wellenberg mit 16 cm trifft auf ein gleich breites Wellental mit −16 cm. Was sieht man im Moment der Begegnung?', 'Das Seil ist für einen Augenblick gestreckt. Die Energie steckt dann ganz in der Bewegung der Seilstücke.', { art: 0, a: 16, b: -16 }],
  ['Wie wird ein Wellenberg am festen Ende reflektiert?', 'Als Wellental. Am losen Ende kommt er als Wellenberg zurück.', { art: 1, a: 16 }]);
U('saite', 'Auf einer eingespannten Saite passen nur ganze Zahlen halber Wellenlängen: $f_n = n\\cdot\\frac{c}{2L}$. An festen Enden liegen Knoten.',
  ['Eine 1 m lange Saite führt Wellen mit 70,7 m/s. Berechne Grundfrequenz und dritte Eigenfrequenz.', '$f_1 = \\frac{70{,}7}{2}\\,\\mathrm{Hz}$ = 35,4 Hz, $f_3$ = 106 Hz', { f: 106, F: 10, u: 2, L: 1, lose: 0 }, 'Nächste'],
  ['Wie ändert sich der Ton einer Gitarrensaite, wenn man sie viermal so stark spannt?', 'Die Wellengeschwindigkeit $c = \\sqrt{F/\\mu}$ verdoppelt sich, der Ton liegt eine Oktave höher.', { f: 212, F: 40, u: 2, L: 1 }, 'Wellengeschwindigkeit']);
U('huygens', 'Jeder Punkt einer Wellenfront ist Ausgangspunkt einer kreisförmigen Elementarwelle. Ihre Einhüllende ist die neue Wellenfront. So folgen Reflexions- und Brechungsgesetz.',
  ['Eine Welle läuft unter 45° von einem Bereich mit 3 m/s in einen mit 2 m/s. Berechne den Winkel nach der Brechung.', '$\\sin\\beta = \\frac23\\sin 45^\\circ$, also β = 28,1°', { a: 45, c1: 3, c2: 2 }, 'Winkel unten'],
  ['Ab welchem Winkel tritt Totalreflexion auf, wenn die Welle von 2 m/s nach 3 m/s läuft?', '$\\sin\\alpha_g = \\frac23$, also ab 41,8°', { a: 45, c1: 2, c2: 3 }, 'Grenzwinkel']);
U('beugung', 'Hinter einer engen Öffnung breiten sich Wellen auch in den geometrischen Schatten aus. Der Effekt ist groß, wenn die Öffnung etwa so breit ist wie die Wellenlänge.',
  ['Warum hört man jemanden um die Ecke, sieht ihn aber nicht?', 'Schall hat Wellenlängen um 1 m und wird an Türen stark gebeugt. Die Wellenlänge des Lichts ist mit 0,0005 mm viel kleiner als die Tür.', { b: 1, l: 4 }],
  ['Was geschieht, wenn die Lücke viel breiter ist als die Wellenlänge?', 'Die Wellen laufen fast geradeaus durch, nur an den Rändern werden sie gebeugt.', { b: 12, l: 1 }]);
U('interferenz', 'Ist der Gangunterschied ein ganzzahliges Vielfaches der Wellenlänge, verstärken sich zwei Wellen. Bei einer halben Wellenlänge mehr löschen sie sich aus.',
  ['Zwei Quellen schwingen im Takt mit λ = 3 cm. Ein Punkt ist 20,0 cm von der einen und 24,5 cm von der anderen entfernt. Was beobachtet man dort?', 'Der Gangunterschied 4,5 cm ist 1,5 λ: Auslöschung.', { N: 2, l: 3, d: 9, ph: 0 }],
  ['Was ändert sich, wenn die Quellen gegenphasig schwingen (180°)?', 'Verstärkung und Auslöschung tauschen die Plätze. Auf der Mittellinie löschen sich die Wellen aus.', { N: 2, ph: 180 }]);
U('spalt', 'Am Doppelspalt liegen helle Streifen dort, wo $d\\sin\\alpha = k\\lambda$ gilt. Auf dem Schirm haben sie den Abstand $\\Delta x \\approx \\frac{\\lambda L}{d}$.',
  ['Licht mit 500 nm fällt auf zwei Spalte im Abstand 100 µm, der Schirm steht 3 m entfernt. Wie weit liegen die Streifen auseinander?', '$\\frac{500\\cdot 10^{-9}\\cdot 3}{100\\cdot 10^{-6}}\\,\\mathrm{m}$ = 1,5 cm', { N: 2, l: 500, d: 100, L: 3 }, 'Abstand der Maxima'],
  ['Was ändert sich, wenn man statt zwei Spalten viele nimmt?', 'Die Maxima bleiben an derselben Stelle, werden aber viel schärfer und heller. So trennt ein Gitter die Farben.', { N: 12 }]);
U('quantenspalt', 'Jedes Teilchen trifft an einem Punkt auf, trotzdem entsteht aus vielen Treffern ein Interferenzmuster. Misst man den Weg, verschwindet das Muster.',
  ['Kann das Muster dadurch entstehen, dass sich Teilchen gegenseitig stören?', 'Nein. Es entsteht auch, wenn immer nur ein Teilchen unterwegs ist. Jedes einzelne zeigt Interferenz.', { w: 0, v: 5 }],
  ['Was passiert, wenn man feststellt, durch welchen Spalt jedes Teilchen geht?', 'Die Streifen verschwinden, es bleibt die Summe zweier Einzelspalte.', { w: 1, v: 200 }]);
U('epizykel', 'Von der Erde aus laufen Planeten zeitweise rückwärts. Ptolemäus erklärte das mit Kreisen auf Kreisen, Kopernikus einfacher damit, dass die Erde andere Planeten überholt.',
  ['Wann läuft Mars rückwärts über den Himmel?', 'Wenn die Erde ihn auf der Innenbahn überholt. Mars steht dann der Sonne gegenüber und ist uns am nächsten.', { p: 0, v: 0.2 }],
  ['Beide Weltbilder sagen die Positionen ähnlich gut voraus. Warum setzte sich das heliozentrische durch?', 'Es braucht weniger Annahmen, erklärt die Venusphasen und die Jupitermonde und passt zu Keplers Gesetzen und Newtons Gravitation.', { p: 1 }]);
U('parallaxe', 'Nahe Sterne verschieben sich im Lauf eines Jahres vor dem Hintergrund. Aus dem Winkel p folgt die Entfernung: $d = \\frac{1}{p}$, mit d in Parsec und p in Bogensekunden.',
  ['Ein Stern zeigt die Parallaxe 0,1″. Wie weit ist er entfernt (1 pc = 3,26 Lichtjahre)?', '10 pc = 32,6 Lichtjahre', { d: 32.6 }, 'Entfernung in Parsec'],
  ['Zu Zeiten von Kopernikus fand man keine Parallaxe. Was schloss man daraus, und was war der wahre Grund?', 'Viele schlossen, die Erde bewege sich nicht. In Wirklichkeit sind die Sterne so weit weg, dass der Winkel mit den damaligen Geräten nicht messbar war. Bessel gelang es 1838.', { d: 11 }]);
U('orbit', 'Planeten laufen auf Ellipsen mit der Sonne in einem Brennpunkt. In Sonnennähe sind sie schneller, und es gilt $\\frac{T^2}{a^3}$ = konstant.',
  ['Ein Planet hat die große Halbachse 4 AE. Wie lange dauert sein Jahr?', '$T = \\sqrt{4^3}$ = 8 Jahre'],
  ['Welche Startgeschwindigkeit ergibt in 1 AE Abstand eine Kreisbahn?', 'Knapp 30 km/s, die Bahngeschwindigkeit der Erde. Der Umlauf dauert rund ein Jahr.', { M: 1, r: 1, v: 30 }, 'Umlaufzeit']);
U('expansion', 'Je weiter eine Galaxie entfernt ist, desto schneller entfernt sie sich: $v = H\\cdot d$. Nicht die Galaxien fliegen durch den Raum, der Raum selbst dehnt sich aus.',
  ['Eine Galaxie ist 100 Mpc entfernt, H = 70 (km/s)/Mpc. Wie schnell entfernt sie sich?', '70 · 100 km/s = 7000 km/s', { H: 70 }, 'Tempo'],
  ['Sind wir im Mittelpunkt des Universums, weil sich alles von uns entfernt?', 'Nein. Von jeder anderen Galaxie aus sieht es genauso aus, wie bei Rosinen in einem aufgehenden Teig.']);
U('gleichzeitig', 'Ob zwei Ereignisse an verschiedenen Orten gleichzeitig sind, hängt vom Bezugssystem ab. Grund ist, dass das Licht für alle gleich schnell ist.',
  ['In der Mitte eines Zugs blitzt eine Lampe. Welche Tür erreicht das Licht zuerst, vom Bahnsteig aus gesehen?', 'Die hintere, denn sie kommt dem Licht entgegen. Im Zug treffen beide Lichtsignale gleichzeitig ein.', { b: 0.5 }],
  ['Warum merkt man davon im Alltag nichts?', 'Bei Zuggeschwindigkeiten ist v/c winzig, der Zeitunterschied liegt weit unter einer billionstel Sekunde.', { b: 0 }]);
U('lichtuhr', 'Bewegte Uhren gehen langsamer, bewegte Strecken sind verkürzt. Beides beschreibt der Lorentzfaktor $\\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}}$.',
  ['Ein Raumschiff fliegt mit 0,6 c. Berechne γ. Wie lange dauert dort eine Stunde für uns?', '$\\gamma = \\frac{1}{\\sqrt{1-0{,}36}}$ = 1,25, also 1,25 Stunden', { b: 0.6 }, 'Lorentzfaktor'],
  ['Wie lang erscheint uns das 100 m lange Raumschiff?', '100 m : 1,25 = 80 m', { b: 0.6 }, 'Länge']);
U('myonen', 'Myonen aus der Höhenstrahlung leben im Mittel nur 2,2 µs. Dass viele den Boden erreichen, zeigt die Zeitdehnung: Für uns laufen ihre Uhren langsamer.',
  ['Wie weit käme ein Myon ohne Zeitdehnung in 2,2 µs bei fast Lichtgeschwindigkeit?', 'Etwa 660 m. Aus 10 km Höhe käme praktisch keines an.', { b: 0.994, h: 10 }],
  ['Wie erklärt sich die Ankunft am Boden aus Sicht des Myons?', 'Seine Uhr geht normal, aber die Lufthülle rast ihm entgegen und ist verkürzt: Statt 10 km sind es bei 0,994 c nur 1094 m.', { b: 0.994, h: 10 }, 'Höhe aus Sicht']);
U('sternenflug', 'Bei fast Lichtgeschwindigkeit scheinen die Sterne nach vorn zusammenzurücken, vorn bläulich und hinten rötlich. An Bord vergeht weniger Zeit als auf der Erde.',
  ['Ein Raumschiff fliegt mit 0,99 c zu einem Stern in 4,2 Lichtjahren Entfernung. Wie lange dauert der Flug von der Erde aus und wie lange an Bord?', 'Von der Erde aus: 4,2 : 0,99 = 4,24 Jahre. Mit $\\gamma$ = 7,09 sind es an Bord 4,24 : 7,09 = 0,60 Jahre.', { b: 0.99 }, 'Flugzeit'],
  ['Warum sieht man beim Blick zurück kaum noch Sterne?', 'Fast alle Richtungen rücken nach vorn. Das Licht der wenigen Sterne hinten ist so weit ins Rote und Infrarote verschoben, dass sie schwach oder unsichtbar werden.', { b: 0.9, w: 180 }]);
U('umkehrbar', 'Mechanische Vorgänge ohne Reibung könnten auch rückwärts ablaufen. Mischt sich dagegen Tinte mit Wasser, geschieht das nur in eine Richtung: Energie und Teilchen verteilen sich.',
  ['Woran erkennst du, ob ein Film rückwärts läuft?', 'An nicht umkehrbaren Vorgängen: Der Ball springt immer höher, die Tinte sammelt sich zum Tropfen. Beim Pendel merkt man es nicht.', { r: 1, n: 120 }],
  ['Warum entmischt sich die Tinte nicht von selbst, obwohl kein Gesetz der Mechanik es verbietet?', 'Es gibt unvorstellbar viel mehr gemischte als ungemischte Anordnungen. Mit nur wenigen Teilchen kommt es gelegentlich vor.', { r: 0, n: 3 }]);
U('kraftwerk', 'Ein Wärmekraftwerk kann nur einen Teil der Wärme in Strom umwandeln. Die Obergrenze ist $\\eta = 1 - \\frac{T_k}{T_h}$ mit absoluten Temperaturen.',
  ['Dampf mit 560 °C, Kühlwasser mit 25 °C: Wie groß ist der Wirkungsgrad höchstens?', '$1 - \\frac{298}{833}$ = 64,2 %', { br: 1, T: 560, k: 25 }, 'Höchstens möglich'],
  ['Wie lässt sich die Abwärme trotzdem nutzen?', 'Mit Kraft-Wärme-Kopplung: Sie heizt Häuser über ein Fernwärmenetz. Genutzt werden dann über 80 % der Energie.', { w: 1 }]);
U('energienetz', 'Im Stromnetz müssen Erzeugung und Verbrauch in jedem Augenblick gleich sein. Speicher gleichen Schwankungen von Sonne und Wind nur teilweise aus.',
  ['Warum genügen viele Solaranlagen allein nicht?', 'Nachts und im Winter liefern sie wenig oder nichts. Mittags entsteht dagegen Überschuss, den man speichern muss.', { pv: 40, w: 0, S: 0 }],
  ['Finde eine Kombination, die ohne Gas auskommt. Was fällt auf?', 'Zum Beispiel viel Wind und Sonne mit einem Speicher von mindestens 30 GWh. Je mehr Speicher, desto weniger Überschuss geht verloren.', { pv: 20, w: 16, S: 30 }]);
U('fernleitung', 'Strom transportiert man mit hoher Spannung. Bei gleicher Leistung ist die Stromstärke dann klein, und die Verluste $P_V = R\\cdot I^2$ sinken mit dem Quadrat der Spannung.',
  ['1 MW wird mit 20 kV über eine Leitung mit 30 Ω übertragen. Wie groß ist der Verlust?', 'I = 1 000 000 W : 20 000 V = 50 A, Verlust 30 Ω · 2500 A² = 75 kW', { U: 20, l: 100 }, 'Verlustleistung'],
  ['Wie ändert sich der Verlust bei 100 kV?', 'Fünffache Spannung, ein Fünftel des Stroms, ein Fünfundzwanzigstel des Verlusts: 3 kW', { U: 100, l: 100 }, 'Verlustleistung']);
U('schritte', 'Bei der Methode der kleinen Schritte berechnet man Kraft, Beschleunigung, Geschwindigkeit und Ort immer wieder für kurze Zeitschritte. Je kleiner sie sind, desto genauer das Ergebnis.',
  ['Schreibe die Rechenschritte für einen fallenden Ball mit Luftwiderstand auf.', '$F = mg - k v^2$, $a = \\frac Fm$, $v_{neu} = v + a\\,\\Delta t$, $x_{neu} = x + v_{neu}\\,\\Delta t$, dann von vorn', { mo: 0, dt: 0.2, ve: 1 }],
  ['Warum wählt man den Zeitschritt nicht beliebig klein?', 'Die Zahl der Rechenschritte wächst, und Rundungsfehler summieren sich. Man wählt ihn so klein, dass sich das Ergebnis kaum noch ändert.', { dt: 0.05 }]);
U('looping', 'Im höchsten Punkt muss die Zentripetalkraft mindestens die Gewichtskraft aufnehmen: $v^2 \\ge g\\, r$. Daraus folgt ohne Reibung die Starthöhe $h \\ge 2{,}5\\, r$.',
  ['Ein Looping hat 10 m Radius. Aus welcher Höhe muss der Wagen mindestens starten?', '2,5 · 10 m = 25 m', { r: 10, h: 25 }, 'Kleinste Starthöhe'],
  ['Wie schwer fühlt man sich am tiefsten Punkt, wenn der Wagen aus der Mindesthöhe startet?', '6-mal so schwer wie sonst: $v^2 = 5\\,g\\,r$ gibt 5-faches Gewicht als Zentripetalkraft, dazu kommt das eigene. Echte Loopings sind deshalb oben enger als unten.', { r: 10, h: 25 }]);
U('karussell', 'Am Kettenkarussell ergeben Seilkraft und Gewichtskraft zusammen die Zentripetalkraft: $\\tan\\varphi = \\frac{v^2}{r\\, g}$. Der Winkel hängt nicht von der Masse ab.',
  ['Ein Kind und ein Erwachsener sitzen im selben Karussell. Wer hängt weiter außen?', 'Beide gleich weit. Die Masse kürzt sich heraus.', { m: 30 }],
  ['Die Ketten sind um 38,5° geneigt. Wievielfach ist das gefühlte Gewicht?', '$\\frac{1}{\\cos 38{,}5^\\circ}$ = 1,28-fach', { T: 6, r: 4, l: 5 }, 'Gefühltes Gewicht']);
U('klang', 'Die Grundfrequenz bestimmt die Tonhöhe, die Obertöne bestimmen den Klang. Obertöne sind ganzzahlige Vielfache der Grundfrequenz.',
  ['Geige und Flöte spielen das a¹ mit 440 Hz. Warum klingen sie verschieden?', 'Die Tonhöhe ist gleich, aber die Stärke der Obertöne unterscheidet sich.', { f: 440, a1: 100, a2: 0, a3: 0, a4: 0, a5: 0 }],
  ['Welche Frequenzen haben die ersten beiden Obertöne eines Tons mit 220 Hz?', '440 Hz und 660 Hz', { f: 220, a1: 100, a2: 60, a3: 40 }]);
U('schwebung', 'Zwei Töne mit fast gleicher Frequenz ergeben einen Ton, der regelmäßig lauter und leiser wird. Die Schwebungsfrequenz ist die Differenz der beiden Frequenzen.',
  ['Eine Stimmgabel hat 440 Hz. Mit einer Saite hört man 3 Schwebungen je Sekunde. Welche Frequenz hat die Saite?', '437 Hz oder 443 Hz. Spannt man die Saite und werden die Schwebungen langsamer, waren es 437 Hz.', { f1: 440, f2: 437, a: 100 }, 'Schwebungsfrequenz'],
  ['Warum verschwindet die Schwebung nicht ganz, wenn ein Ton leiser ist?', 'Die Wellen löschen sich dann nicht mehr vollständig aus, die Lautstärke schwankt nur noch schwach.', { a: 40 }]);
U('doppler', 'Bewegt sich eine Schallquelle auf uns zu, hören wir einen höheren Ton, entfernt sie sich, einen tieferen: $f\' = f\\,\\frac{c}{c \\mp v}$.',
  ['Ein Martinshorn mit 440 Hz kommt mit 30 m/s direkt auf dich zu (c = 343 m/s). Welche Frequenz hörst du?', '440 Hz · 343 : 313 = 482 Hz', { v: 30, f: 440 }, 'Quelle kommt'],
  ['Was passiert, wenn die Quelle schneller als der Schall ist?', 'Sie überholt ihre eigenen Wellen. Diese überlagern sich zu einem Kegel, man hört einen Knall.', { v: 500 }]);

// ---------- Jahrgangsstufe 12 ----------
U('coulomb', 'Zwei Punktladungen üben aufeinander die Kraft $F = \\frac{1}{4\\pi\\varepsilon_0}\\cdot\\frac{Q_1 Q_2}{r^2}$ aus. Bei doppeltem Abstand sinkt sie auf ein Viertel.',
  ['Zwei Kugeln mit je 30 nC haben den Abstand 14 cm. Berechne die Kraft.', '$8{,}99\\cdot 10^9\\cdot\\frac{(30\\cdot 10^{-9})^2}{0{,}14^2}\\,\\mathrm{N}$ = 0,41 mN'],
  ['Eine Ladung wird verdoppelt, der Abstand ebenfalls. Wie ändert sich die Kraft?', 'Faktor 2 durch die Ladung, Faktor ¼ durch den Abstand: Sie halbiert sich.', { q1: 30, q2: 60 }]);
U('efeld', 'Die elektrische Feldstärke ist Kraft pro Ladung: $\\vec E = \\frac{\\vec F}{q}$. Felder mehrerer Ladungen addieren sich als Vektoren. Feldlinien laufen von Plus nach Minus.',
  ['In einem Feld wirkt auf 2 nC die Kraft 14,8 µN. Wie groß ist die Feldstärke?', '14,8 µN : 2 nC = 7,4 kV/m'],
  ['Warum können sich Feldlinien nicht schneiden?', 'Am Schnittpunkt hätte die Kraft zwei Richtungen zugleich. Die Feldstärke ist aber an jedem Ort eindeutig.', { li: 1, ni: 0 }]);
U('potential', 'Das Potential ist die potentielle Energie pro Ladung, die Spannung ein Potentialunterschied. Feldlinien stehen senkrecht auf den Äquipotentiallinien und zeigen bergab.',
  ['Ein Körper mit 1 nC sitzt an einer Stelle mit dem Potential 50 V. Wie groß ist seine potentielle Energie?', '1 nC · 50 V = 50 nJ', { a: 0, U: 100, q: 1 }],
  ['Welche Arbeit verrichtet das Feld, wenn eine Ladung auf einer Äquipotentiallinie verschoben wird?', 'Keine. Das Potential und damit die Energie ändern sich nicht.', { a: 2 }]);
U('platte', 'Zwischen den Platten ist das Feld homogen: $E = \\frac Ud$. Die Kapazität ist $C = \\varepsilon_0\\varepsilon_r\\frac Ad$, die Energie $\\frac12 C U^2$.',
  ['An Platten im Abstand 4 mm liegen 200 V. Wie groß ist die Feldstärke?', '200 V : 0,004 m = 50 kV/m', { U: 200, d: 4 }, 'Feldstärke'],
  ['Der Kondensator wird geladen und von der Quelle getrennt. Dann verdoppelt man den Plattenabstand. Was geschieht mit Ladung, Feldstärke und Spannung?', 'Die Ladung kann nicht abfließen und bleibt gleich, damit auch die Feldstärke. Die Spannung verdoppelt sich.', { ab: 1 }]);
U('kondensator', 'Beim Laden nähert sich die Spannung der Batteriespannung: $U(t) = U_0\\left(1 - e^{-t/\\tau}\\right)$ mit $\\tau = R\\,C$. Nach 5τ ist der Kondensator praktisch voll.',
  ['R = 20 kΩ, C = 100 µF. Berechne Zeitkonstante und Halbwertszeit.', 'τ = 2,0 s, $t_H = \\tau\\ln 2$ = 1,39 s', { R: 20, C: 100 }, 'Zeitkonstante'],
  ['Wie groß ist die Spannung nach einer Zeitkonstante bei 9 V Batteriespannung?', '9 V · (1 − 1/e) = 5,7 V', { U: 9, R: 10, C: 200, lad: 1 }]);
U('querfeld', 'Im Querfeld bewegt sich ein Elektron wie ein waagrecht geworfener Ball: gleichförmig in Strahlrichtung, beschleunigt quer dazu. Zwischen den Platten ist die Bahn eine Parabel.',
  ['Welche Geschwindigkeit haben Elektronen nach 2000 V Beschleunigungsspannung (klassisch)?', '$v = \\sqrt{\\frac{2\\,e\\,U}{m}}$ = 26,5 · 10⁶ m/s', { Ub: 2000 }, 'Geschwindigkeit'],
  ['Wie ändert sich die Ablenkung, wenn man die Beschleunigungsspannung verdoppelt?', 'Sie halbiert sich, denn die Elektronen sind kürzer im Feld: $y \\sim \\frac{U_y}{U_b}$.', { Ub: 3000, Uy: 180, d: 20 }, 'Ablenkung am']);
U('fadenstrahl', 'Senkrecht zum Magnetfeld laufen geladene Teilchen auf Kreisen. Die Lorentzkraft ist die Zentripetalkraft: $e\\,v\\,B = \\frac{m v^2}{r}$.',
  ['Elektronen durchlaufen 200 V und laufen bei 0,9 mT auf einem Kreis mit 5,3 cm Radius. Bestimme e/m.', '$\\frac em = \\frac{2U}{r^2B^2}$ = 1,76 · 10¹¹ C/kg', { U: 200, B: 0.9, E: 0 }, 'Kreisradius'],
  ['Wie ändert sich der Radius, wenn die Spannung auf ein Viertel sinkt?', 'Die Geschwindigkeit halbiert sich, der Radius auch: 2,65 cm', { U: 50, B: 0.9, E: 0 }, 'Kreisradius']);
U('relativ', 'Kein Körper mit Masse erreicht die Lichtgeschwindigkeit. Ab etwa 10 % von c muss man relativistisch rechnen: $E = \\gamma\\, m_0 c^2$.',
  ['Ein Elektron (Ruheenergie 511 keV) durchläuft 511 kV. Wie groß sind γ und Geschwindigkeit?', 'Die Gesamtenergie ist doppelt so groß wie die Ruheenergie: γ = 2, v = 0,866 c', { U: 511 }, 'Lorentzfaktor'],
  ['Was liefert die klassische Rechnung für 1000 kV, und warum ist sie falsch?', '$v = \\sqrt{2eU/m}$ ergibt 1,98 c, also mehr als die Lichtgeschwindigkeit. Die Formel $\\frac12mv^2$ gilt nur für kleine Geschwindigkeiten.', { U: 1000 }, 'Klassisch']);
U('wien', 'Im Wienfilter heben sich elektrische Kraft und Lorentzkraft für genau eine Geschwindigkeit auf: $v = \\frac EB$. Ladung und Masse spielen keine Rolle.',
  ['E = 21 kV/m, B = 30 mT. Welche Geschwindigkeit wird durchgelassen?', '21 000 : 0,03 m/s = 700 km/s', { E: 21, B: 30 }, 'Durchgelassene'],
  ['Ein Teilchen ist schneller als die durchgelassene Geschwindigkeit. Welche Kraft überwiegt?', 'Die Lorentzkraft, denn sie wächst mit v. Die elektrische Kraft hängt nicht von v ab.', { E: 20, B: 40, v: 700 }]);
U('massenspek', 'Nach dem Wienfilter haben alle Ionen dieselbe Geschwindigkeit. Im Magnetfeld ist der Bahnradius dann proportional zur Masse: $r = \\frac{m v}{q B}$.',
  ['Neon-20 läuft bei 0,12 T auf 20,7 cm Radius. Welchen Radius hat Neon-22?', '20,7 cm · 22 : 20 = 22,8 cm', { e: 0, E: 12, B: 0.12 }, 'Radius für 22'],
  ['Wofür nutzt man Massenspektrometer?', 'Zur Trennung von Isotopen, zur Altersbestimmung und um Stoffe in kleinsten Mengen nachzuweisen, etwa in der Umweltanalytik.', { e: 1 }]);
U('hall', 'Im Magnetfeld werden die Ladungsträger zur Seite gedrängt, quer zum Strom entsteht die Hall-Spannung $U_H = \\frac{I\\,B}{n\\,e\\,d}$. Ihr Vorzeichen verrät das Vorzeichen der Ladungsträger.',
  ['Wie ändert sich die Hall-Spannung, wenn man das Magnetfeld verdoppelt und den Strom halbiert?', 'Sie bleibt gleich, denn sie ist proportional zum Produkt I · B.', { I: 20, B: 1, d: 0.1, m: 1 }, 'Hall-Spannung'],
  ['Warum nimmt man für Magnetfeldsensoren Halbleiter statt Kupfer?', 'In Halbleitern gibt es viel weniger freie Ladungsträger. Sie müssen sich für denselben Strom schneller bewegen, die Hall-Spannung ist viel größer.', { m: 0 }]);
U('zyklotron', 'Die Umlaufzeit im Magnetfeld hängt nicht von der Geschwindigkeit ab: $f = \\frac{q B}{2\\pi m}$. Deshalb kann eine feste Wechselspannung die Teilchen bei jedem Umlauf beschleunigen.',
  ['Berechne die Umlauffrequenz von Protonen bei 1,5 T.', '$\\frac{1{,}6\\cdot 10^{-19}\\cdot 1{,}5}{2\\pi\\cdot 1{,}67\\cdot 10^{-27}}\\,\\mathrm{Hz}$ = 22,9 MHz', { B: 1.5 }, 'Umlauffrequenz'],
  ['Warum stößt das Zyklotron bei sehr hohen Energien an eine Grenze?', 'Relativistisch wächst die Trägheit der Protonen, sie laufen langsamer um und geraten aus dem Takt der Spannung.', { B: 2, f: 99 }]);
U('selbstinduktion', 'Eine Spule wehrt sich gegen jede Änderung des Stroms, denn sie induziert in sich selbst eine Gegenspannung: $U = -L\\,\\dot I$. Der Strom steigt nur allmählich an.',
  ['L = 20 H, R = 50 Ω. Wie groß ist die Zeitkonstante?', '$\\tau = \\frac LR$ = 0,4 s', { L: 20, R: 50 }, 'Zeitkonstante'],
  ['Warum entsteht beim Öffnen des Schalters eine hohe Spannung?', 'Der Strom ändert sich sehr schnell. Die Spule hält ihn mit einer großen Induktionsspannung aufrecht, dabei gibt sie die Energie $\\frac12 L I^2$ ihres Magnetfelds ab.', { ein: 0 }]);
U('schwingkreis', 'Im Schwingkreis pendelt die Energie zwischen dem elektrischen Feld des Kondensators und dem Magnetfeld der Spule: $f = \\frac{1}{2\\pi\\sqrt{LC}}$.',
  ['L = 10 mH, C = 4 µF. Berechne die Eigenfrequenz.', '$\\sqrt{LC}$ = 2 · 10⁻⁴ s, f = 796 Hz', { L: 10, C: 4, R: 0 }, 'Eigenfrequenz'],
  ['Welche mechanische Größe entspricht der Induktivität, welche der Kapazität?', 'Die Induktivität entspricht der Masse, der Kehrwert der Kapazität der Federkonstante, die Stromstärke der Geschwindigkeit.', { R: 0 }]);
U('gedaempft', 'Mit einer Dämpfung proportional zur Geschwindigkeit nimmt die Amplitude exponentiell ab: $x(t) = \\hat x\\,e^{-\\delta t}\\cos\\omega t$ mit $\\delta = \\frac{b}{2m}$.',
  ['m = 1 kg, D = 16 N/m. Bei welcher Dämpfung kehrt das Pendel am schnellsten ohne Überschwingen zurück?', '$b = 2\\sqrt{m D}$ = 8 kg/s (aperiodischer Grenzfall)', { m: 1, D: 16, b: 8 }, 'Dämpfung für'],
  ['Wo nutzt man den aperiodischen Grenzfall?', 'Bei Stoßdämpfern im Auto, Türschließern und Zeigerinstrumenten. Sie sollen rasch und ohne Nachschwingen zur Ruhe kommen.', { m: 1, D: 10, b: 6.3 }]);
U('zeiger', 'Am Kondensator eilt der Strom der Spannung um 90° voraus, an der Spule hinkt er 90° hinterher. $X_C = \\frac{1}{\\omega C}$, $X_L = \\omega L$.',
  ['Welchen Wechselstromwiderstand hat ein Kondensator mit 10 µF bei 50 Hz?', '$\\frac{1}{2\\pi\\cdot 50\\cdot 10^{-5}}\\,\\Omega$ = 318 Ω', { a: 2, f: 50, C: 10 }, 'Wechselstromwiderstand'],
  ['Wie groß ist die mittlere Leistung an einem idealen Kondensator?', 'Null. In einer Viertelperiode nimmt er Energie auf, in der nächsten gibt er sie zurück.', { a: 2 }]);
U('filter', 'Ein Tiefpass lässt tiefe Frequenzen durch, ein Hochpass hohe. Bei der Grenzfrequenz $f_g = \\frac{1}{2\\pi R C}$ ist die Ausgangsspannung auf 71 % gesunken.',
  ['R = 1600 Ω, C = 200 nF. Berechne die Grenzfrequenz.', '$\\frac{1}{2\\pi\\cdot 1600\\cdot 200\\cdot 10^{-9}}\\,\\mathrm{Hz}$ = 497 Hz', { a: 0, R: 1600, C: 200 }, 'Grenzfrequenz'],
  ['Welcher Filter gehört vor einen Hochtonlautsprecher?', 'Ein Hochpass. Die tiefen Töne mit ihrer großen Leistung würden ihn überlasten.', { a: 1, f: 5000 }]);
U('dipol', 'Schwingende Ladungen strahlen elektromagnetische Wellen ab. Eine Antenne mit der Länge $\\frac{\\lambda}{2}$ ist in Resonanz. Quer zur Achse strahlt sie am stärksten, längs der Achse gar nicht.',
  ['Ein Sender arbeitet mit 100 MHz. Wie lang ist der passende Dipol?', 'λ = 3 · 10⁸ : 10⁸ m = 3 m, also 1,5 m', { l: 3 }, 'Länge'],
  ['Warum empfängt man nichts, wenn der Empfänger quer steht?', 'Die Welle ist linear polarisiert. Ihr elektrisches Feld schwingt parallel zum Sender und kann in der quer stehenden Antenne keine Ladungen verschieben.', { q: 1 }]);
U('emwelle', 'In einer elektromagnetischen Welle schwingen $\\vec E$ und $\\vec B$ in Phase, senkrecht zueinander und zur Ausbreitungsrichtung. Im Vakuum gilt $c = \\lambda f$ und $E = c\\,B$.',
  ['Berechne Frequenz und Photonenenergie von Licht mit 500 nm.', 'f = 6,0 · 10¹⁴ Hz (600 THz), $E = h f$ = 2,48 eV', { l: 500 }, 'Energie eines'],
  ['Die elektrische Feldstärke beträgt 60 V/m. Wie groß ist B?', '60 : (3 · 10⁸) T = 200 nT', { A: 60 }, 'Magnetische']);
U('wellengleichung', 'Eine harmonische Querwelle beschreibt $y(x,t) = \\hat y\\,\\sin\\left(2\\pi\\left(\\frac tT - \\frac x\\lambda\\right)\\right)$. Für festes t erhält man ein Augenblicksbild, für festes x eine Schwingung.',
  ['λ = 4 m, T = 2,5 s. Wie schnell läuft die Welle?', '4 m : 2,5 s = 1,6 m/s', { l: 4, T: 2.5 }, 'Ausbreitung'],
  ['Zwei Punkte liegen 2 m auseinander, die Wellenlänge ist 4 m. Wie schwingen sie zueinander?', 'Gegenphasig, denn ihr Abstand ist eine halbe Wellenlänge.', { l: 4, x: 6 }]);
U('polarisation', 'Ein Polarisationsfilter lässt nur eine Schwingungsrichtung durch. Hinter einem zweiten Filter gilt $I = I_0\\cos^2\\alpha$ (Gesetz von Malus).',
  ['Unpolarisiertes Licht trifft auf zwei Filter mit 60° Winkel dazwischen. Welcher Anteil kommt durch?', '½ · cos² 60° = ½ · ¼ = 12,5 %', { w: 60, dr: 0 }, 'Nach dem letzten'],
  ['Zwei gekreuzte Filter lassen nichts durch. Was ändert ein dritter unter 45° dazwischen?', 'Es kommen 12,5 % durch: ½ · cos² 45° · cos² 45°. Der mittlere Filter dreht die Schwingungsrichtung.', { w: 90, dr: 1, m: 45 }, 'Nach dem letzten']);
U('bragg', 'Röntgenlicht wird an den Netzebenen eines Kristalls reflektiert. Verstärkung gibt es nur, wenn $2 d\\sin\\vartheta = k\\lambda$ gilt.',
  ['Röntgenlicht mit 154 pm fällt auf Kochsalz (d = 282 pm). Unter welchem Glanzwinkel liegt das erste Maximum?', '$\\sin\\vartheta = \\frac{154}{564}$, also ϑ = 15,8°', { d: 282, l: 154 }, 'Winkel für'],
  ['Warum nimmt man für Kristalle kein sichtbares Licht?', 'Seine Wellenlänge ist über tausendmal größer als der Abstand der Netzebenen. Die Bedingung ließe sich mit keinem Winkel erfüllen.', { l: 250, d: 201 }]);
U('roentgen', 'Elektronen erzeugen beim Abbremsen ein kontinuierliches Spektrum mit der kürzesten Wellenlänge $\\lambda_{min} = \\frac{h c}{e U}$. Dazu kommen Linien, die für das Anodenmaterial typisch sind.',
  ['Berechne die Grenzwellenlänge bei 50 kV.', '1240 eV·nm : 50 000 eV = 0,0248 nm = 24,8 pm', { U: 50 }, 'Kürzeste'],
  ['Was ändert sich im Spektrum, wenn man das Anodenmaterial wechselt, aber nicht die Spannung?', 'Die Lage der charakteristischen Linien. Die Grenzwellenlänge bleibt gleich.', { a: 2, U: 35 }, 'Kürzeste']);
U('emspektrum', 'Von Radiowellen bis Gammastrahlung handelt es sich um dieselbe Art von Welle. Sie unterscheiden sich nur in Wellenlänge, Frequenz und Photonenenergie.',
  ['Ordne nach steigender Photonenenergie: UV, Mikrowellen, Röntgenstrahlung, rotes Licht.', 'Mikrowellen, rotes Licht, UV, Röntgenstrahlung'],
  ['Welche Strahlung kann Atome ionisieren?', 'Kurzwelliges UV, Röntgen- und Gammastrahlung. Dafür braucht jedes Photon mindestens einige Elektronvolt.', { l: -9 }]);

// ---------- Jahrgangsstufe 13 ----------
U('elektronenbeugung', 'Elektronen zeigen Interferenz wie Wellen. Ihre Wellenlänge folgt aus dem Impuls: $\\lambda = \\frac hp$ (de Broglie).',
  ['Die Beschleunigungsspannung wird erhöht. Wie ändern sich die Ringe?', 'Sie werden kleiner. Größerer Impuls bedeutet kleinere Wellenlänge und damit kleinere Beugungswinkel.', { U: 9 }],
  ['Berechne die Wellenlänge bei 4 kV.', '$\\lambda = \\frac{h}{\\sqrt{2\\,m\\,e\\,U}}$ = 19,4 pm', { U: 4 }, 'De-Broglie']);
U('debroglie', 'Jedem Teilchen lässt sich die Wellenlänge $\\lambda = \\frac{h}{m v}$ zuordnen. Bei Alltagsgegenständen ist sie so klein, dass man nie Interferenz beobachtet.',
  ['Ein Elektron fliegt mit 6000 km/s. Berechne seine Wellenlänge.', '6,63 · 10⁻³⁴ : (9,11 · 10⁻³¹ · 6 · 10⁶) m = 1,2 · 10⁻¹⁰ m, etwa ein Atomdurchmesser', { t: 0, v: 6000 }],
  ['Vergleiche mit einem Fußball (0,43 kg, 20 m/s).', '7,7 · 10⁻³⁵ m, unmessbar viel kleiner als ein Atomkern', { t: 4, v: 0.02 }]);
U('photoeffekt', 'Licht löst Elektronen nur aus, wenn die Energie eines einzelnen Photons ausreicht: $E_{kin} = h f - W_A$. Mehr Licht gibt mehr Elektronen, aber keine schnelleren.',
  ['Cäsium ($W_A$ = 1,95 eV) wird mit 500 nm beleuchtet. Welche Energie haben die schnellsten Elektronen?', '2,48 eV − 1,95 eV = 0,53 eV', { W: 1.95, l: 500 }, 'Schnellste'],
  ['Zink (4,3 eV) wird mit sichtbarem Licht bestrahlt. Lösen sich bei sehr hoher Lichtstärke Elektronen?', 'Nein. Das kürzeste sichtbare Licht hat etwa 3,3 eV. Kein einzelnes Photon reicht aus.', { W: 4.3, l: 400, I: 100 }]);
U('machzehnder', 'Ein einzelnes Photon nimmt keinen bestimmten Weg, solange dieser nicht gemessen wird. Die Wahrscheinlichkeiten in den Detektoren folgen aus der Überlagerung beider Möglichkeiten.',
  ['Was messen die Detektoren, wenn man den Weg der Photonen feststellt?', 'Je 50 %. Die Interferenz verschwindet, die Phasenverschiebung hat keinen Einfluss mehr.', { m: 1, z: 1 }, 'Vorhersage für D₂'],
  ['Welche Phasenverschiebung schickt alle Photonen in D₂?', '180°, denn $\\sin^2(\\varphi/2)$ = 1.', { ph: 180, m: 0, z: 1 }, 'Vorhersage für D₂']);
U('wellenpaket', 'Ort und Impuls eines Quantenobjekts sind nicht zugleich beliebig genau bestimmt: $\\Delta x\\cdot\\Delta p \\ge \\frac{\\hbar}{2}$. Das ist keine Schwäche der Messung.',
  ['Ein Paket startet sehr schmal. Warum läuft es besonders schnell auseinander?', 'Kleine Ortsunbestimmtheit bedeutet große Impulsunbestimmtheit. Die Anteile haben sehr verschiedene Geschwindigkeiten.', { dx: 0.2 }],
  ['Ein Elektron ist auf 0,1 nm genau lokalisiert. Wie groß ist die Impulsunbestimmtheit mindestens?', '1,05 · 10⁻³⁴ : (2 · 10⁻¹⁰) = 5,3 · 10⁻²⁵ kg·m/s']);
U('radierer', 'Interferenz gibt es nur, wenn die möglichen Wege nicht unterscheidbar sind. Löscht man die Information über den Weg, erscheint das Muster wieder.',
  ['Warum zerstören gekreuzte Polfilter an den Spalten das Muster?', 'An der Polarisation wäre ablesbar, durch welchen Spalt das Photon kam. Ob man wirklich nachsieht, ist gleichgültig.', { a: 1 }],
  ['Was bewirkt ein weiterer Filter unter 45° vor dem Schirm?', 'Dahinter haben alle Photonen dieselbe Polarisation, der Weg ist nicht mehr feststellbar. Die Streifen sind wieder da, bei halber Zahl der Photonen.', { a: 2 }]);
U('verschraenkung', 'Bei verschränkten Photonen steht nur das gemeinsame Ergebnis fest, nicht das einzelne. Experimente verletzen die Bellsche Ungleichung und schließen feste Verabredungen aus.',
  ['Beide Filter stehen um 60° gegeneinander. Wie oft stimmen die Ergebnisse nach der Quantenphysik überein?', 'cos² 60° = 25 %', { a: 0, b: 60, m: 0 }, 'Nach der Quantenphysik'],
  ['Kann man mit verschränkten Photonen Nachrichten schneller als das Licht senden?', 'Nein. Jede Seite für sich sieht nur Zufall. Die Übereinstimmung erkennt man erst beim Vergleich der Listen.', { a: 0, b: 0, m: 0 }]);
U('topf', 'Ein eingesperrtes Elektron kann nur bestimmte Energien haben: $E_n = \\frac{h^2}{8 m L^2}\\,n^2$. Je enger der Topf, desto größer die Abstände.',
  ['Der Topf ist 0,8 nm breit. Berechne die Energie für n = 3.', '$\\frac{h^2}{8mL^2}$ = 0,588 eV, mal 9 ergibt 5,29 eV', { n: 3, L: 0.8, e: 0 }, 'Energie'],
  ['Wie ändern sich die Energien, wenn man die Breite halbiert?', 'Sie werden viermal so groß.', { n: 1, L: 0.4, e: 0 }, 'Energie']);
U('tunnel', 'Ein Quantenobjekt kann eine Barriere durchdringen, für die seine Energie klassisch nicht reicht. Die Wahrscheinlichkeit nimmt mit der Breite exponentiell ab.',
  ['Was ändert sich, wenn die Barriere doppelt so breit wird?', 'Die Wahrscheinlichkeit wird etwa quadriert, aus 1 % wird rund 0,01 %.', { E: 1, V: 2, b: 0.8 }],
  ['Nenne zwei Beispiele, in denen der Tunneleffekt eine Rolle spielt.', 'Alphazerfall, Kernfusion in der Sonne, Rastertunnelmikroskop.', { E: 1, V: 1.3, b: 0.4 }]);
U('wasserstoff', 'Die Energien im Wasserstoffatom sind $E_n = -13{,}6\\,\\mathrm{eV}\\cdot\\frac{Z^2}{n^2}$. Die Zustände beschreiben eine Aufenthaltswahrscheinlichkeit, keine Bahnen.',
  ['Welche Energie hat das Elektron für n = 3, und wie viel braucht es zum Ablösen?', '−13,6 eV : 9 = −1,51 eV, es braucht 1,51 eV.', { n: 3, l: 0, Z: 1 }, 'Energie'],
  ['Berechne die Energie im Grundzustand des Helium-Ions He⁺.', '−13,6 eV · 4 = −54,4 eV', { n: 1, l: 0, Z: 2 }, 'Energie']);
U('orbital', 'Orbitale zeigen, wo man ein Elektron mit welcher Wahrscheinlichkeit findet. Die Form hängt von den Quantenzahlen n, l und m ab.',
  ['Wie viele Zustände gibt es für n = 3 (ohne Spin)?', '1 (3s) + 3 (3p) + 5 (3d) = 9 = n²', { o: 6 }, 'Zustände'],
  ['Worin unterscheiden sich 1s und 2s?', 'Beide sind kugelsymmetrisch. Das 2s-Orbital ist größer und hat eine Kugelschale, auf der das Elektron nie gefunden wird.', { o: 1, s: 1 }]);
U('schalen', 'Nach dem Pauli-Prinzip passen in jedes Orbital höchstens zwei Elektronen mit verschiedenem Spin. Die äußeren Elektronen bestimmen das chemische Verhalten.',
  ['Schreibe die Elektronenkonfiguration von Natrium (Z = 11) auf.', '1s² 2s² 2p⁶ 3s¹. Das einzelne äußere Elektron lässt sich leicht ablösen.', { Z: 11 }, 'Ablösearbeit'],
  ['Warum haben Edelgase eine besonders große Ablösearbeit?', 'Ihre äußere Schale ist voll besetzt, das ist energetisch besonders günstig.', { Z: 10 }]);
U('moseley', 'Die charakteristische Röntgenstrahlung entsteht, wenn ein Elektron in ein Loch der innersten Schale fällt: $E = \\frac34\\cdot 13{,}6\\,\\mathrm{eV}\\cdot(Z-1)^2$ für Kα.',
  ['Berechne die Energie der Kα-Linie von Molybdän (Z = 42).', '0,75 · 13,6 eV · 41² = 17,1 keV', { Z: 42, l: 2 }, 'Energie'],
  ['Eine unbekannte Probe sendet Kα-Strahlung mit 8,0 keV aus. Welches Element ist es?', '$Z - 1 = \\sqrt{\\frac{8000}{10{,}2}}$ = 28, also Z = 29: Kupfer', { Z: 29, l: 2 }, 'Energie']);
U('franckhertz', 'Atome nehmen Energie nur in bestimmten Portionen auf. Quecksilber braucht 4,9 eV, deshalb sinkt der Strom immer wieder nach je 4,9 V.',
  ['Welche Wellenlänge hat das Licht, das angeregte Quecksilberatome aussenden?', '1240 eV·nm : 4,9 eV = 253 nm, das ist UV-Licht.', { g: 0, U: 12 }],
  ['Warum sieht man bei Neon leuchtende Schichten?', 'In jeder Schicht haben die Elektronen gerade genug Energie zum Anregen. Bei Neon liegt das ausgesandte Licht im Sichtbaren.', { g: 1, U: 60 }]);
U('rutherford', 'Die meisten Alphateilchen fliegen fast ungestört durch die Folie, wenige prallen zurück. Also sitzen Masse und positive Ladung in einem winzigen Kern.',
  ['Was hätte man nach dem Modell von Thomson erwartet?', 'Nur kleine Ablenkungen, weil die Ladung über das ganze Atom verteilt ist. Rückstreuung wäre unmöglich.', { mo: 1 }],
  ['Wie nahe kommt ein Alphateilchen mit 5 MeV einem Goldkern (Z = 79) höchstens?', '$r = \\frac{2\\cdot 79\\cdot 1{,}44\\,\\mathrm{MeV\\,fm}}{5\\,\\mathrm{MeV}}$ = 45,5 fm', { mo: 0, E: 5, Z: 79 }, 'Kleinster']);
U('detektor', 'Ein Detektor besteht aus Schichten. Geladene Teilchen hinterlassen Spuren, Elektronen und Photonen Schauer im inneren, Hadronen im äußeren Kalorimeter. Myonen durchdringen alles.',
  ['Ein Teilchen hinterlässt keine Spur, aber einen Schauer im inneren Kalorimeter. Was ist es?', 'Ein Photon. Ein Elektron hätte zusätzlich eine Spur hinterlassen.', { t: 1 }],
  ['Wie schließt man auf ein Neutrino?', 'Es reagiert mit keiner Schicht. In der Summe der Impulse quer zum Strahl fehlt aber ein Stück.', { t: 5 }]);
U('quarks', 'Protonen und Neutronen bestehen aus je drei Quarks. Das u-Quark trägt die Ladung +⅔ e, das d-Quark −⅓ e. Einzelne Quarks beobachtet man nie.',
  ['Berechne die Ladung von Proton (uud) und Neutron (udd).', '⅔ + ⅔ − ⅓ = 1 und ⅔ − ⅓ − ⅓ = 0', { t: 0, a: 0, b: 1, c: 1 }, 'Ladung'],
  ['Woraus besteht ein positives Pion?', 'Aus einem u-Quark und einem Anti-d-Quark: ⅔ + ⅓ = +1', { t: 2, a: 0, b: 1 }, 'Ladung']);
U('austausch', 'Kräfte zwischen Teilchen entstehen durch Austauschteilchen: Photonen für die elektromagnetische, Gluonen für die starke, W und Z für die schwache Wechselwirkung.',
  ['Warum hat die schwache Wechselwirkung eine so kurze Reichweite?', 'Ihre Austauschteilchen W und Z haben rund 86 und 97 Protonenmassen. Die Energie dafür ist nur für extrem kurze Zeit verfügbar.', { a: 1 }],
  ['Welche Größe muss an jedem Knoten eines Feynman-Diagramms erhalten bleiben?', 'Unter anderem die elektrische Ladung, außerdem Baryonen- und Leptonenzahl.', { a: 0 }]);
U('bindung', 'Ein Kern ist leichter als seine Nukleonen zusammen. Der Massendefekt entspricht der Bindungsenergie $E = \\Delta m\\,c^2$. Am stärksten gebunden sind Kerne um Eisen.',
  ['Helium-4 hat den Massendefekt 0,0304 u. Berechne die Bindungsenergie (1 u = 931,5 MeV/c²).', '0,0304 · 931,5 MeV = 28,3 MeV, je Nukleon 7,1 MeV', { a: 0, i: 3 }, 'Freie Energie'],
  ['Warum setzen Fusion leichter und Spaltung schwerer Kerne beide Energie frei?', 'In beiden Fällen entstehen Kerne, die näher am Maximum der Kurve liegen, die also je Nukleon fester gebunden sind.', { a: 2 }]);
U('kerntopf', 'Protonen und Neutronen besetzen im Kern getrennte Energiestufen, je Stufe höchstens zwei. Der Topf der Protonen liegt wegen ihrer Abstoßung höher.',
  ['Warum haben schwere stabile Kerne mehr Neutronen als Protonen?', 'Mit wachsender Protonenzahl hebt die Abstoßung den Protonentopf an. Die obersten Stufen liegen erst bei mehr Neutronen gleich hoch.', { Z: 20, N: 20 }, 'Anhebung'],
  ['Berechne den Radius eines Kerns mit 27 Nukleonen.', '1,2 fm · 27^(1/3) = 3,6 fm', { Z: 13, N: 14 }, 'Kernradius']);
U('betaspektrum', 'Beim Betazerfall teilen sich Elektron und Neutrino die Energie zufällig auf. Deshalb haben die Elektronen alle Energien bis zu einem Höchstwert, Alphateilchen dagegen feste Energien.',
  ['Was wunderte die Physiker vor 1930 am Betaspektrum?', 'Den Elektronen schien Energie zu fehlen. Pauli schlug deshalb ein unsichtbares Teilchen vor, das Neutrino.', { a: 0 }],
  ['Bei Sr-90 stehen 546 keV zur Verfügung. Das Elektron erhält 200 keV. Wie viel trägt das Antineutrino?', '546 keV − 200 keV = 346 keV, der Kern nimmt fast nichts auf.', { a: 0 }]);
U('zaehlrohr', 'Im Zählrohr löst ein ionisierendes Teilchen eine Elektronenlawine aus. Während der Totzeit danach wird nichts gezählt: $n = \\frac{z}{1 - z\\,T}$.',
  ['Ein Zählrohr mit 0,1 ms Totzeit registriert 2000 Impulse je Sekunde. Wie viele Teilchen sind es wirklich?', '2000 : (1 − 0,2) = 2500 je Sekunde', { n: 2500, T: 0.1, U: 450 }, 'Zählrate'],
  ['Warum wählt man die Arbeitsspannung in der Mitte des Plateaus?', 'Dort ändert sich die Zählrate kaum, wenn die Spannung etwas schwankt.', { U: 450 }]);
U('c14', 'Lebewesen nehmen ständig C-14 auf, nach dem Tod zerfällt es mit der Halbwertszeit 5730 Jahre. Aus dem Rest folgt das Alter: $t = \\frac{T_{1/2}}{\\ln 2}\\ln\\frac{A_0}{A}$.',
  ['Ein Holzstück zeigt noch 25 % der ursprünglichen Aktivität. Wie alt ist es?', 'Zwei Halbwertszeiten: 11 460 Jahre', { a: 25 }, 'Alter'],
  ['Der Gletschermann Ötzi zeigt noch 53 %. Berechne sein Alter.', '5730 : ln 2 · ln(1 : 0,53) = 5250 Jahre', { a: 53 }, 'Alter']);
