// Theorie zu den Animationen aus klasse7b.js bis klasse13b.js, gleiches Format wie theorie.js

// ---------- Klasse 7 ----------
TH('sehen', 'Lichtweg von der Quelle über den Gegenstand ins Auge',
  ['Licht breitet sich in einem einheitlichen Stoff geradlinig aus. Ein Gegenstand ist sichtbar, wenn Licht von ihm ins Auge gelangt. Er sendet es selbst aus oder streut fremdes Licht.'],
  ['Streuung verteilt das auftreffende Licht in alle Richtungen. Ein matter Körper sieht darum von jeder Seite ähnlich hell aus. Der gestreute Anteil heißt Albedo:', r`a = \frac{\text{gestreutes Licht}}{\text{auftreffendes Licht}}`],
  ['Die Laufzeit des Lichts merkt man im Zimmer nicht. Für 3 m braucht es', r`t = \frac{s}{c} = \frac{3\ \mathrm m}{3\cdot10^{8}\ \mathrm{m/s}} = 10\ \mathrm{ns}`]);
TH('lochkamera', 'Abbildung durch eine kleine Öffnung, Abbildungsmaßstab und Unschärfe',
  ['Lichtbündel von verschiedenen Punkten kreuzen sich im Loch. Deshalb steht das Bild auf dem Kopf und ist seitenverkehrt. Aus ähnlichen Dreiecken folgt', r`\frac{B}{G} = \frac{b}{g}`],
  ['Jeder Gegenstandspunkt erzeugt auf dem Schirm einen Lichtfleck. Sein Durchmesser wächst mit dem Loch $d$:', r`d' = d\cdot\frac{g+b}{g}`],
  ['Zu kleine Löcher machen das Bild durch Beugung wieder unscharf. Am schärfsten wird es ungefähr bei', r`d \approx 2\sqrt{\lambda\, b}`]);
TH('reibung', 'Ladungstrennung durch Berührung und Reibung',
  ['Bei engem Kontakt wandern Elektronen zu dem Stoff, der sie stärker bindet. Die Gesamtladung bleibt dabei erhalten:', r`Q_1 + Q_2 = 0`],
  ['Jede Ladung ist ein Vielfaches der Elementarladung. Eine typische Reibungsladung von 10 nC entspricht', r`N = \frac{Q}{e} = \frac{10^{-8}\ \mathrm C}{1{,}6\cdot10^{-19}\ \mathrm C} \approx 6\cdot10^{10}\ \text{Elektronen}`],
  ['Das ist nur ein winziger Bruchteil aller Elektronen im Körper. Darum ändert sich die Masse nicht messbar.']);
TH('stromwirkung', 'Wärme-, Licht-, magnetische und chemische Wirkung des Stroms',
  ['Fließende Elektronen stoßen im Draht mit den Atomrümpfen zusammen. Die dabei je Sekunde abgegebene Wärme ist', r`P = U\cdot I = R\cdot I^2`],
  ['Um jeden stromdurchflossenen Leiter entsteht ein Magnetfeld. Eine Spule verstärkt es mit jeder Windung.'],
  ['In leitenden Flüssigkeiten tragen Ionen den Strom. An den Elektroden scheiden sich Stoffe ab, die Masse ist proportional zur geflossenen Ladung:', r`m \sim Q = I\cdot t`]);
TH('massevolumen', 'Proportionalität von Masse und Volumen, Dichte als Steigung',
  ['Bei Körpern aus demselben Stoff ist der Quotient aus Masse und Volumen immer gleich. Er heißt Dichte:', r`\rho = \frac{m}{V}`],
  ['Im Volumen-Masse-Diagramm liegen die Messpunkte auf einer Geraden durch den Ursprung. Ihre Steigung ist die Dichte:', r`\rho = \frac{\Delta m}{\Delta V},\qquad 1\ \frac{\mathrm g}{\mathrm{cm}^3} = 1000\ \frac{\mathrm{kg}}{\mathrm m^3}`]);
TH('erdfeld', 'Magnetfeld der Erde, Pole und Missweisung',
  ['Das Feld der Erde gleicht in großer Entfernung dem eines Stabmagneten. In der Nähe des geographischen Nordpols liegt ein magnetischer Südpol, er zieht den Nordpol der Kompassnadel an.'],
  ['Bei der magnetischen Breite $\\beta$ zeigen die Feldlinien schräg in den Boden. Für ein Dipolfeld gilt', r`\tan i = 2\tan\beta`],
  ['Die Achse des Feldes ist gegen die Drehachse geneigt. Daher weicht die Nadel vielerorts von der geographischen Nordrichtung ab, in Bayern zurzeit um etwa $4^\\circ$ bis $5^\\circ$ nach Osten.']);

// ---------- Klasse 8 ----------
TH('messen', 'Strom- und Spannungsmessung im Stromkreis',
  ['Der Strommesser wird in Reihe geschaltet, denn die Elektronen müssen durch ihn hindurch. Sein Widerstand soll klein sein, damit er den Strom nicht verringert.'],
  ['Der Spannungsmesser wird parallel geschaltet, denn er vergleicht zwei Stellen. Sein Widerstand soll groß sein, damit kaum Strom durch ihn fließt.'],
  ['Wird der Strommesser versehentlich parallel zur Quelle geschaltet, entsteht ein Kurzschluss:', r`I = \frac{U}{R_\text{Messgerät}} \gg I_\text{normal}`]);
TH('wechselstrom', 'Periodische Spannung, Frequenz und Effektivwert',
  ['An der Steckdose wechselt die Spannung sinusförmig ihr Vorzeichen:', r`U(t) = \hat U\sin(2\pi f t),\qquad f = \frac1T`],
  ['Entscheidend für die Heizwirkung ist das Quadrat der Spannung. Im zeitlichen Mittel ergibt sich der Effektivwert:', r`U_\mathrm{eff} = \frac{\hat U}{\sqrt2}`],
  ['Zu 230 V im Haushalt gehört also ein Scheitelwert von', r`\hat U = \sqrt2\cdot230\ \mathrm V \approx 325\ \mathrm V`]);
TH('widerstand', 'Abhängigkeit des Widerstands von Länge, Querschnitt und Material',
  ['Der Widerstand ist proportional zur Länge und umgekehrt proportional zum Querschnitt:', r`R = \rho\,\frac{l}{A}`],
  [r`Der spezifische Widerstand $\rho$ ist eine Materialgröße. Ein langer Draht wirkt wie viele hintereinander geschaltete kurze, ein dicker wie viele parallele dünne.`],
  ['Ein Draht der Länge 100 m mit $1{,}5\\ \\mathrm{mm^2}$ Querschnitt aus Kupfer hat zum Beispiel', r`R = 0{,}0175\ \frac{\Omega\,\mathrm{mm^2}}{\mathrm m}\cdot\frac{100\ \mathrm m}{1{,}5\ \mathrm{mm^2}} \approx 1{,}2\ \Omega`]);
TH('haushalt', 'Parallelschaltung, Gesamtstrom und Absicherung',
  ['Alle Steckdosen liegen parallel an 230 V. Jedes Gerät erhält die volle Spannung, die Ströme addieren sich:', r`I = I_1 + I_2 + \dots = \frac{P_1 + P_2 + \dots}{U}`],
  ['Die Leitung erwärmt sich mit dem Quadrat der Stromstärke. Die Sicherung trennt den Stromkreis, bevor die Leitung zu heiß wird. Bei 16 A sind das', r`P_\mathrm{max} = 230\ \mathrm V\cdot16\ \mathrm A \approx 3{,}7\ \mathrm{kW}`]);
TH('lupe', 'Vergrößerung des Sehwinkels durch eine Sammellinse',
  ['Wie groß wir etwas sehen, bestimmt der Sehwinkel. Ohne Hilfsmittel sieht man in der deutlichen Sehweite $s_0 = 25\\ \\mathrm{cm}$ den Winkel', r`\varepsilon_0 \approx \frac{G}{s_0}`],
  ['Liegt der Gegenstand in der Brennebene der Lupe, verlassen die Lichtbündel sie parallel, das Auge sieht entspannt den Winkel', r`\varepsilon \approx \frac{G}{f}`],
  ['Damit ist die Vergrößerung', r`V = \frac{\varepsilon}{\varepsilon_0} = \frac{s_0}{f}`]);
TH('fernrohr', 'Astronomisches Fernrohr aus zwei Sammellinsen',
  ['Das Objektiv erzeugt vom fernen Gegenstand ein Zwischenbild in seiner Brennebene. Seine Größe ist', r`B = f_\mathrm{Ob}\cdot\tan\varepsilon_0`],
  ['Das Okular wirkt als Lupe für dieses Zwischenbild. Fallen beide Brennebenen zusammen, gilt', r`V = \frac{\tan\varepsilon}{\tan\varepsilon_0} = \frac{f_\mathrm{Ob}}{f_\mathrm{Ok}},\qquad L = f_\mathrm{Ob} + f_\mathrm{Ok}`],
  ['Die Helligkeit wächst mit der Fläche des Objektivs, die kleinste erkennbare Einzelheit begrenzt die Beugung:', r`\varepsilon_\mathrm{min} \approx 1{,}22\,\frac{\lambda}{D}`]);
TH('tempo', 'Mittlere und momentane Geschwindigkeit',
  ['Die mittlere Geschwindigkeit vergleicht den ganzen Weg mit der ganzen Zeit:', r`\bar v = \frac{\Delta x}{\Delta t}`],
  ['Verkleinert man den Zeitabschnitt immer weiter, nähert sich der Wert der momentanen Geschwindigkeit. Im Diagramm wird aus der Sekante die Tangente:', r`v = \lim_{\Delta t\to0}\frac{\Delta x}{\Delta t} = \dot x`],
  ['Für die Umrechnung gilt', r`1\ \frac{\mathrm m}{\mathrm s} = 3{,}6\ \frac{\mathrm{km}}{\mathrm h}`]);
TH('strobo', 'Auswertung einer Bewegung in gleichen Zeitabständen',
  ['Bei einer Bewegung in der Ebene zeigt der Geschwindigkeitsvektor die Richtung und das Tempo an:', r`\vec v = \frac{\Delta\vec s}{\Delta t}`],
  ['Der Unterschied zweier aufeinanderfolgender Vektoren zeigt, wie sich die Geschwindigkeit ändert:', r`\Delta\vec v = \vec v_2 - \vec v_1,\qquad \vec a = \frac{\Delta\vec v}{\Delta t}`],
  [r`$\Delta\vec v$ zeigt immer in die Richtung der wirkenden Kraft, auch bei konstantem Tempo in einer Kurve.`]);
TH('gewicht', 'Masse, Gewichtskraft und Ortsfaktor',
  ['Die Masse ist überall gleich, die Gewichtskraft hängt vom Ort ab:', r`F_\mathrm G = m\cdot g`],
  ['Der Ortsfaktor folgt aus Masse und Radius des Himmelskörpers:', r`g = G\,\frac{M}{R^2}`],
  ['Eine Balkenwaage vergleicht Massen und zeigt darum überall dasselbe an. Ein Kraftmesser zeigt auf dem Mond nur etwa ein Sechstel.']);
TH('autofahrt', 'Antriebskraft, Luftwiderstand und Rollreibung',
  ['Die Beschleunigung bestimmt die Summe aller Kräfte:', r`m\,a = F_\text{Antrieb} - F_\text{Roll} - F_\text{Luft}`],
  ['Der Luftwiderstand wächst mit dem Quadrat der Geschwindigkeit, die Rollreibung bleibt fast gleich:', r`F_\text{Luft} = \tfrac12\,c_\mathrm w\,\rho\,A\,v^2`],
  ['Bei der Endgeschwindigkeit herrscht Kräftegleichgewicht. Das Auto fährt dann trotz Antrieb gleichmäßig:', r`F_\text{Antrieb} = F_\text{Roll} + F_\text{Luft}`]);
TH('reibkraft', 'Haft- und Gleitreibung',
  ['Die Haftreibung passt sich der Zugkraft an, bis ein Höchstwert erreicht ist:', r`F_\mathrm H \le \mu_\mathrm H\,F_\mathrm N`],
  ['Rutscht der Körper, wirkt die kleinere Gleitreibungskraft. Sie hängt kaum von der Geschwindigkeit und der Auflagefläche ab:', r`F_\mathrm R = \mu_\mathrm G\,F_\mathrm N,\qquad \mu_\mathrm G < \mu_\mathrm H`],
  ['Zieht man über eine weiche Feder, wechseln Haften und Gleiten ab. So entstehen das Quietschen einer Tür und der Ton einer Geigensaite.']);
TH('gurt', 'Trägheit und Kraft beim Aufprall',
  ['Ohne Kraft bewegt sich ein Körper mit gleicher Geschwindigkeit weiter. Beim Aufprall bremst nur das Auto, die Insassen brauchen dafür eine Kraft durch Gurt oder Armaturenbrett.'],
  ['Die Bewegungsenergie wird längs des Bremswegs $s$ abgegeben. Die mittlere Kraft ist', r`F = \frac{m\,v^2}{2\,s}`],
  ['Ein langer Bremsweg macht die Kraft klein. Knautschzone, dehnbarer Gurt und Airbag verlängern ihn.']);
TH('innenwiderstand', 'Reale Spannungsquelle mit Innenwiderstand',
  ['Eine Batterie verhält sich wie eine ideale Quelle mit einem Widerstand in Reihe:', r`I = \frac{U_0}{R_\mathrm i + R}`],
  ['Bei Belastung sinkt die Klemmenspannung:', r`U = U_0 - R_\mathrm i\,I`],
  ['Die Leistung im angeschlossenen Gerät ist am größten, wenn sein Widerstand gleich dem Innenwiderstand ist:', r`P = \frac{U_0^2\,R}{(R_\mathrm i+R)^2},\qquad P_\mathrm{max} = \frac{U_0^2}{4R_\mathrm i}`]);

// ---------- Klasse 9 ----------
TH('bungee', 'Energieerhaltung mit Höhen-, Bewegungs- und Spannenergie',
  ['Solange das Seil locker ist, fällt die Person frei. Danach wirkt es wie eine Feder. Für die Gesamtenergie gilt ohne Reibung', r`mgh + \tfrac12mv^2 + \tfrac12D\,s^2 = \text{konstant}`],
  ['Im tiefsten Punkt ist $v=0$. Mit der Seillänge $L$ und der Dehnung $s$ folgt', r`mg\,(L+s) = \tfrac12D\,s^2 \;\Rightarrow\; s = \frac{mg}{D}\left(1+\sqrt{1+\frac{2DL}{mg}}\right)`],
  ['Am schnellsten ist die Person nicht beim Straffwerden des Seils, sondern erst dort, wo Seilkraft und Gewichtskraft gleich groß sind.', r`D\,s_1 = m\,g`]);
TH('ladungsfluss', 'Stromstärke als Ladung pro Zeit und Driftgeschwindigkeit',
  ['Die Stromstärke gibt an, wie viel Ladung in einer Sekunde durch den Querschnitt fließt:', r`I = \frac{\Delta Q}{\Delta t},\qquad 1\ \mathrm A = 1\ \frac{\mathrm C}{\mathrm s}`],
  ['Die Ladung besteht aus einzelnen Elektronen. Bei 1 A sind das in jeder Sekunde', r`N = \frac{Q}{e} = \frac{1\ \mathrm C}{1{,}602\cdot10^{-19}\ \mathrm C} \approx 6{,}2\cdot10^{18}`],
  ['Mit der Dichte $n$ der freien Elektronen ergibt sich ihre mittlere Geschwindigkeit. Sie liegt bei Bruchteilen eines Millimeters je Sekunde:', r`v = \frac{I}{n\,e\,A}`]);
TH('fluoreszenz', 'Absorption und Emission in Molekülen, Stokes-Verschiebung',
  ['Licht wird in Portionen aufgenommen. Die Energie eines Photons hängt nur von der Wellenlänge ab:', r`E = h f = \frac{hc}{\lambda} \approx \frac{1240\ \mathrm{eV\,nm}}{\lambda}`],
  ['Ein Molekül wird nur angeregt, wenn ein einzelnes Photon genug Energie mitbringt. Viele schwache Photonen helfen nicht.'],
  ['Ein Teil der Energie geht sofort in Schwingungen des Moleküls über. Das ausgesandte Licht hat deshalb weniger Energie und eine größere Wellenlänge:', r`E_\text{Leuchten} = E_\text{Anregung} - E_\text{Wärme}`]);
TH('atmosphaere', 'Atmosphärische Fenster und Treibhausgase',
  ['Sonne und Erde strahlen annähernd wie schwarze Körper. Nach dem Wienschen Gesetz liegen die Maxima bei', r`\lambda_\mathrm{max} = \frac{2898\ \mathrm{\mu m\,K}}{T}\;\Rightarrow\;0{,}5\ \mathrm{\mu m}\ \text{und}\ 10\ \mathrm{\mu m}`],
  ['Moleküle nehmen Infrarot auf, wenn sich beim Schwingen ihr elektrisches Dipolmoment ändert. Bei Wasserdampf, Kohlenstoffdioxid, Ozon und Methan ist das der Fall, bei Stickstoff und Sauerstoff nicht.'],
  ['Die Anteile mehrerer Gase multiplizieren sich bei der Durchlässigkeit:', r`1 - A = (1-A_1)(1-A_2)(1-A_3)\cdots`],
  ['Zwischen 8 und 13 Mikrometern lässt die Luft viel Wärmestrahlung ins All. Dieses Fenster wird durch zusätzliche Treibhausgase an den Rändern enger.']);
TH('nullpunkt', 'Gasthermometer und Kelvinskala',
  ['Bei festem Volumen steigt der Druck jedes verdünnten Gases linear mit der Temperatur. Die Geraden verschiedener Gasmengen schneiden die Achse im selben Punkt:', r`p(\vartheta) = p_0\left(1 + \frac{\vartheta}{273{,}15\ {}^\circ\mathrm C}\right)`],
  ['Legt man den Nullpunkt der Skala dorthin, ist der Druck proportional zur Temperatur:', r`T = \vartheta + 273{,}15\ \mathrm K,\qquad p \sim T`],
  ['Die Temperatur misst die mittlere Bewegungsenergie der Teilchen. Kleiner als null kann sie nicht werden:', r`\bar E_\mathrm{kin} = \tfrac32\,k_\mathrm B T`]);
TH('arbeitwaerme', 'Erster Hauptsatz, isochore Erwärmung und adiabatische Kompression',
  ['Die innere Energie lässt sich durch Wärme und durch Arbeit ändern:', r`\Delta E_\mathrm i = Q + W`],
  ['Bei festem Volumen wird keine Arbeit verrichtet. Die ganze Wärme erhöht die Temperatur:', r`Q = m\,c_V\,\Delta T`],
  ['Bei schneller Kompression bleibt keine Zeit für Wärmeaustausch ($Q=0$). Für Luft mit $\\kappa = 1{,}4$ folgt', r`T_2 = T_1\left(\frac{V_1}{V_2}\right)^{\kappa-1}`]);
TH('strahler', 'Schwarzer Körper: Planck, Wien, Stefan und Boltzmann',
  ['Die spektrale Verteilung der Strahlung erklärte Max Planck 1900 mit Energieportionen $hf$:', r`B(\lambda,T) = \frac{2hc^2}{\lambda^5}\,\frac{1}{e^{hc/\lambda k_\mathrm BT}-1}`],
  ['Das Maximum verschiebt sich mit steigender Temperatur zu kurzen Wellenlängen:', r`\lambda_\mathrm{max}\,T = 2898\ \mathrm{\mu m\,K}`],
  ['Die gesamte Leistung wächst mit der vierten Potenz:', r`\frac PA = \sigma T^4,\qquad \sigma = 5{,}67\cdot10^{-8}\ \frac{\mathrm W}{\mathrm{m^2K^4}}`]);
TH('daemmung', 'Wärmedurchgang durch mehrere Schichten',
  ['Durch eine Schicht der Dicke $d$ mit der Wärmeleitfähigkeit $\\lambda$ fließt je Quadratmeter', r`\frac{P}{A} = \lambda\,\frac{\Delta\vartheta}{d}`],
  ['Im stationären Fall fließt durch jede Schicht derselbe Wärmestrom. Die Widerstände addieren sich wie bei einer Reihenschaltung:', r`\frac1U = \frac{1}{\alpha_\mathrm i} + \frac{d_1}{\lambda_1} + \frac{d_2}{\lambda_2} + \frac{1}{\alpha_\mathrm a}`],
  ['Weil $U$ umgekehrt proportional zur Dicke ist, bringt jeder zusätzliche Zentimeter weniger als der vorherige.']);
TH('schweredruck', 'Schweredruck in Flüssigkeiten und Gesetz von Boyle und Mariotte',
  ['Die Gewichtskraft der Wassersäule über der Fläche $A$ erzeugt den Druck', r`p = \frac{F}{A} = \frac{\rho\,A\,h\,g}{A} = \rho\,g\,h`],
  ['Dazu kommt der Luftdruck. In Süßwasser steigt der Druck alle 10 m um rund 1 bar:', r`p(h) = p_0 + \rho\,g\,h`],
  ['Bei gleicher Temperatur ist das Produkt aus Druck und Volumen einer Gasmenge konstant:', r`p_1V_1 = p_2V_2`]);
TH('kipppunkt', 'Bistabilität und Hysterese in einem Rechenmodell',
  ['Das Modell kennt zwei stabile Zustände. Die Zustandsgröße $x$ rollt wie eine Kugel in einer Landschaft bergab:', r`\dot x = -\frac{\mathrm dV}{\mathrm dx},\qquad V(x) = \tfrac14x^4 - \tfrac12x^2 + F\,x`],
  ['Mit wachsendem Antrieb $F$ wird eine Mulde flacher. Sie verschwindet bei', r`F_\mathrm k = \frac{2}{3\sqrt3} \approx 0{,}385`],
  ['Der Rückweg gelingt erst beim umgekehrten Vorzeichen. Der Zustand hängt also von der Vorgeschichte ab, das nennt man Hysterese. Rückkopplungen dieser Art sind die Eis-Albedo-Rückkopplung und das Absinken der Eisoberfläche in wärmere Luft.']);
TH('meer', 'Schwimmendes Eis, Landeis und Wärmeausdehnung',
  ['Schwimmendes Eis verdrängt Wasser mit seiner eigenen Gewichtskraft. Beim Schmelzen entsteht genau dieses Volumen:', r`\rho_\mathrm W\,V_\text{verdrängt} = m_\text{Eis} = \rho_\mathrm W\,V_\text{Schmelzwasser}`],
  ['Schmilzt Landeis, kommt Wasser neu hinzu. Verteilt auf die Meeresfläche $A$ steigt der Spiegel um', r`\Delta h = \frac{m_\text{Eis}}{\rho_\mathrm W\,A}`],
  ['Wärmeres Wasser nimmt mehr Raum ein. Beide Beiträge sind heute ähnlich wichtig:', r`\Delta V = \gamma\,V\,\Delta T`]);

// ---------- Klasse 10 ----------
TH('spulenfeld', 'Magnetfeld von geradem Leiter, Schleife und langer Spule',
  ['Die Feldlinien sind geschlossen und umlaufen den Strom. Aus dem Ampèreschen Gesetz folgt für den geraden Leiter', r`\oint\vec B\cdot\mathrm d\vec s = \mu_0 I\;\Rightarrow\;B(r) = \frac{\mu_0 I}{2\pi r}`],
  ['Im Inneren einer langen Spule ist das Feld homogen und hängt nur von der Windungsdichte ab:', r`B = \mu_0\,\mu_\mathrm r\,\frac{N}{l}\,I`],
  ['Im Feld ist Energie gespeichert. Mit der Induktivität $L$ gilt', r`E = \tfrac12\,L\,I^2,\qquad L = \mu_0\mu_\mathrm r\,\frac{N^2A}{l}`]);
TH('treffpunkt', 'Zwei Bewegungen in einem Diagramm, Lösung einer quadratischen Gleichung',
  ['Für beide Fahrzeuge wird die Ortsfunktion im selben Bezugssystem aufgestellt:', r`x_\mathrm B(t) = v_0t + \tfrac12at^2,\qquad x_\mathrm R(t) = x_0 + v_\mathrm R t`],
  ['Am Treffpunkt sind die Orte gleich. Das führt auf eine quadratische Gleichung:', r`\tfrac12a\,t^2 + (v_0-v_\mathrm R)\,t - x_0 = 0`],
  ['Von den zwei Lösungen ist nur die positive sinnvoll:', r`t = \frac{(v_\mathrm R - v_0) + \sqrt{(v_\mathrm R - v_0)^2 + 2a\,x_0}}{a}`]);
TH('anhalteweg', 'Reaktionsweg, Bremsweg und Restgeschwindigkeit',
  ['Während der Reaktionszeit fährt das Auto ungebremst weiter, danach nimmt die Geschwindigkeit gleichmäßig ab:', r`s = v\,t_\mathrm R + \frac{v^2}{2a}`],
  ['Der Bremsweg wächst mit dem Quadrat des Tempos, weil die Bewegungsenergie in Reibungsarbeit übergeht:', r`\tfrac12mv^2 = m\,a\,s_\mathrm B`],
  ['An einer Stelle $s$ innerhalb des Bremswegs bleibt die Restgeschwindigkeit', r`v_\text{Rest} = \sqrt{v^2 - 2a\,(s - v\,t_\mathrm R)}`]);
TH('nebelkammer', 'Spuren ionisierender Teilchen',
  ['Über einer gekühlten Platte ist Alkoholdampf übersättigt. Geladene Teilchen ionisieren die Luft, an den Ionen kondensieren Tröpfchen.'],
  ['Der Energieverlust je Weg wächst mit dem Quadrat der Ladung und nimmt mit der Geschwindigkeit ab. Alphateilchen erzeugen darum kurze, dicke Spuren:', r`-\frac{\mathrm dE}{\mathrm dx} \sim \frac{z^2}{v^2}`],
  ['Im Magnetfeld krümmen sich die Bahnen. Alphateilchen haben einen viel größeren Impuls und bleiben fast gerade:', r`r = \frac{p}{q\,B}`]);
TH('reaktor', 'Regelung über den Vermehrungsfaktor und Nachzerfallswärme',
  ['Der Vermehrungsfaktor $k$ gibt an, wie viele Spaltungen eine Spaltung auslöst. Die Leistung ändert sich mit', r`\frac{\mathrm dn}{\mathrm dt} = \frac{k-1}{\tau}\,n`],
  ['Steigt die Temperatur, werden weniger Neutronen in U-235 eingefangen, $k$ sinkt. Diese negative Rückkopplung stabilisiert den Reaktor:', r`k = k_0 - \alpha\,(T-T_0)`],
  ['Spaltprodukte sind radioaktiv und liefern auch nach dem Abschalten Wärme, direkt danach etwa 6 bis 7 Prozent der vorherigen Leistung. Darum muss weiter gekühlt werden.', r`\frac{P(t)}{P_0} \approx 0{,}066\left(\frac{t}{1\ \mathrm s}\right)^{-0{,}2}`]);
TH('dosis', 'Energiedosis, Äquivalentdosis und effektive Dosis',
  ['Die Energiedosis ist die aufgenommene Energie je Masse:', r`D = \frac{E}{m},\qquad 1\ \mathrm{Gy} = 1\ \frac{\mathrm J}{\mathrm{kg}}`],
  ['Verschiedene Strahlungsarten schädigen Gewebe unterschiedlich stark. Das berücksichtigt der Strahlungswichtungsfaktor:', r`H = w_\mathrm R\,D,\qquad w_\mathrm R = 1\ (\beta,\gamma),\quad 20\ (\alpha)`],
  ['Für den ganzen Körper werden die Organe gewichtet addiert. Die natürliche Strahlung in Deutschland liegt im Mittel bei rund 2 mSv im Jahr.']);
TH('wirbelstrom', 'Induktion in ausgedehnten Leitern und Lenzsche Regel',
  ['Beim Eintritt in das Feld ändert sich der magnetische Fluss durch die Platte. Die induzierte Spannung treibt Kreisströme an:', r`U_\mathrm i = -\frac{\mathrm d\Phi}{\mathrm dt}`],
  ['Nach der Lenzschen Regel hemmen diese Ströme ihre Ursache, also die Bewegung. Die bremsende Kraft wächst mit der Geschwindigkeit:', r`F \sim \frac{B^2\,v}{\rho}`],
  ['Schlitze unterbrechen die Strombahnen. Transformatorkerne bestehen deshalb aus voneinander isolierten Blechen.']);
TH('magnus', 'Kraft auf einen rotierenden Ball in strömender Luft',
  ['Der rotierende Ball lenkt die Luft hinter sich zur Seite ab. Nach dem Wechselwirkungsprinzip wirkt auf ihn eine Kraft in die Gegenrichtung:', r`F_\mathrm M = \tfrac12\,c_\mathrm M\,\rho\,A\,v^2`],
  ['Der Beiwert hängt vom Verhältnis der Umfangsgeschwindigkeit zur Fluggeschwindigkeit ab:', r`c_\mathrm M = f\!\left(\frac{2\pi r n}{v}\right)`],
  ['Zusammen mit dem Luftwiderstand ergibt sich eine Bewegungsgleichung, die sich nur schrittweise lösen lässt.', r`m\,\dot{\vec v} = -\tfrac12c_\mathrm w\rho A\,v\,\vec v + \tfrac12c_\mathrm M\rho A\,v\;\vec e_\perp v`]);
TH('logistisch', 'Logistische Gleichung, Periodenverdopplung und deterministisches Chaos',
  ['Jeder Wert bestimmt den nächsten eindeutig. Trotzdem kann die Folge unvorhersagbar aussehen:', r`x_{n+1} = r\,x_n\,(1-x_n)`],
  [r`Der Fixpunkt $x^* = 1 - \frac1r$ ist stabil, solange die Steigung dort dem Betrag nach kleiner als 1 ist:`, r`|f'(x^*)| = |2-r| < 1 \;\Rightarrow\; 1 < r < 3`],
  ['Danach verdoppelt sich die Periode immer schneller. Die Abstände der Verdopplungen schrumpfen mit der Feigenbaumkonstante:', r`\delta = \lim_{k\to\infty}\frac{r_k-r_{k-1}}{r_{k+1}-r_k} \approx 4{,}669`],
  ['Im chaotischen Bereich wächst ein kleiner Unterschied im Mittel exponentiell. Bei $r=4$ verdoppelt er sich in jedem Schritt:', r`|\delta_n| \approx |\delta_0|\,e^{\lambda n},\qquad \lambda = \ln 2`]);
TH('gleichrichter', 'Einweg- und Brückengleichrichter mit Ladekondensator',
  ['Eine Diode leitet nur in einer Richtung. In der Brücke führen je zwei Dioden den Strom so, dass er durch das Gerät immer gleich herum fließt:', r`U_\mathrm a = |U_\mathrm e| - 2\,U_\mathrm D`],
  ['Zwischen den Maxima entlädt sich der Kondensator über das Gerät:', r`U(t) = U_0\,e^{-t/RC}`],
  ['Für große Kapazität ist die Restwelligkeit näherungsweise', r`\Delta U \approx \frac{I}{2f\,C}`]);
TH('fusion', 'Coulombwall, Tunneleffekt und Energiegewinn',
  ['Die positiven Kerne stoßen sich ab. Berühren sie sich, beträgt die potentielle Energie', r`E_\mathrm C = \frac{1}{4\pi\varepsilon_0}\,\frac{Z_1Z_2e^2}{r_1+r_2}`],
  ['Klassisch wären dafür Milliarden Kelvin nötig. Durch den Tunneleffekt gelingt es schon bei weniger Energie mit der Wahrscheinlichkeit', r`P = \exp\left(-\frac{2}{\hbar}\int_{R}^{b}\sqrt{2\mu\,(V(r)-E)}\;\mathrm dr\right)`],
  ['Der Massendefekt wird frei. Bei Deuterium und Tritium sind das', r`{}^2\mathrm H + {}^3\mathrm H \to {}^4\mathrm{He} + n + 17{,}6\ \mathrm{MeV}`],
  ['Impuls- und Energieerhaltung geben dem leichten Neutron vier Fünftel der Energie.']);

// ---------- Klasse 11 ----------
TH('kurve', 'Zentripetalkraft durch Haftreibung',
  ['Auf ebener Straße kann nur die Haftreibung die Kraft zur Kurvenmitte liefern:', r`\frac{m\,v^2}{r} \le \mu_\mathrm H\,m\,g`],
  ['Die Masse kürzt sich, die Grenzgeschwindigkeit ist für alle Autos mit gleichen Reifen gleich:', r`v_\mathrm{max} = \sqrt{\mu_\mathrm H\,g\,r}`],
  [r`In einer um den Winkel $\alpha$ überhöhten Kurve hilft die Normalkraft mit. Ganz ohne Reibung gilt`, r`\tan\alpha = \frac{v^2}{r\,g}`]);
TH('looping', 'Kraftbilanz und Energieerhaltung im senkrechten Kreis',
  [r`Beim Winkel $\varphi$ gegen den tiefsten Punkt liefern Schiene und Gewichtskraft zusammen die Zentripetalkraft:`, r`N - mg\cos\varphi = \frac{m v^2}{r}`],
  [r`Im höchsten Punkt darf $N$ nicht negativ werden:`, r`v_\text{oben} \ge \sqrt{g\,r}`],
  ['Mit der Energieerhaltung folgt die kleinste Starthöhe:', r`mgh = mg\cdot2r + \tfrac12m\,g\,r\;\Rightarrow\;h = \tfrac52\,r`],
  ['Beim Einfahren springt die Kraft von einfachem Gewicht auf', r`\frac{N}{mg} = 1 + \frac{2h}{r} \ge 6`]);
TH('satellit', 'Kreisbahnen im Gravitationsfeld',
  ['Die Gravitationskraft ist die Zentripetalkraft:', r`G\,\frac{Mm}{r^2} = m\,\omega^2 r`],
  ['Daraus folgt das dritte Keplersche Gesetz für Kreisbahnen:', r`\frac{T^2}{r^3} = \frac{4\pi^2}{GM}`],
  ['Für einen Satelliten, der über einem Ort stehen bleibt, muss die Umlaufdauer gleich dem Sterntag sein:', r`r = \sqrt[3]{\frac{GM\,T^2}{4\pi^2}} = 42\,164\ \mathrm{km},\qquad h = r - R_\mathrm E \approx 35\,790\ \mathrm{km}`]);
TH('pulse', 'Superposition und Reflexion von Wellenpulsen',
  ['Die Wellengleichung ist linear. Die Summe zweier Lösungen ist wieder eine Lösung:', r`y(x,t) = y_1(x-ct) + y_2(x+ct)`],
  ['Am festen Ende muss die Auslenkung immer null sein. Das gelingt mit einem gespiegelten, umgedrehten Puls (Phasensprung $\\pi$):', r`y(l,t) = 0`],
  ['Am losen Ende wirkt keine Querkraft, die Steigung ist dort null. Der Puls kommt mit gleichem Vorzeichen zurück:', r`\left.\frac{\partial y}{\partial x}\right|_{l} = 0`]);
TH('huygens', 'Brechungsgesetz aus Elementarwellen',
  ['Jeder Punkt einer Wellenfront ist Ausgangspunkt einer Elementarwelle. Die neue Front ist ihre Einhüllende.'],
  ['Während die Front oben das Stück $c_1\\Delta t$ zurücklegt, breitet sich unten eine Elementarwelle um $c_2\\Delta t$ aus. Beide Dreiecke haben dieselbe Grundseite $s$:', r`\sin\alpha = \frac{c_1\Delta t}{s},\qquad \sin\beta = \frac{c_2\Delta t}{s}`],
  ['Division ergibt das Brechungsgesetz. Die Frequenz bleibt gleich, die Wellenlänge ändert sich:', r`\frac{\sin\alpha}{\sin\beta} = \frac{c_1}{c_2} = \frac{\lambda_1}{\lambda_2}`],
  ['Für $c_2 > c_1$ gibt es einen Grenzwinkel. Darüber tritt Totalreflexion ein:', r`\sin\alpha_\mathrm g = \frac{c_1}{c_2}`]);
TH('parallaxe', 'Trigonometrische Entfernungsbestimmung',
  ['Die Erde verschiebt sich im Lauf eines halben Jahres um den Durchmesser ihrer Bahn. Der halbe Verschiebungswinkel heißt Parallaxe:', r`\tan p = \frac{1\ \mathrm{AE}}{d}`],
  ['Für kleine Winkel ist die Entfernung in Parsec der Kehrwert der Parallaxe in Bogensekunden:', r`d = \frac{1''}{p}\ \mathrm{pc},\qquad 1\ \mathrm{pc} = 3{,}26\ \text{Lichtjahre}`],
  ['Erst 1838 gelang Friedrich Bessel die Messung am Stern 61 Cygni. Dass Parallaxen vorher nicht zu sehen waren, galt lange als Einwand gegen das heliozentrische Weltbild.']);
TH('myonen', 'Experimenteller Nachweis der Zeitdilatation',
  ['Myonen zerfallen in ihrem Ruhesystem mit der mittleren Lebensdauer', r`\tau = 2{,}2\ \mathrm{\mu s},\qquad N = N_0\,e^{-t'/\tau}`],
  ['Von der Erde aus gesehen geht die Uhr des bewegten Myons langsamer:', r`t = \gamma\,t',\qquad \gamma = \frac{1}{\sqrt{1-v^2/c^2}}`],
  ['Aus Sicht des Myons vergeht die Zeit normal, dafür ist die Strecke bis zum Boden verkürzt. Beide Beschreibungen liefern dieselbe Zahl:', r`h' = \frac h\gamma,\qquad \frac{N}{N_0} = \exp\left(-\frac{h}{\gamma\,v\,\tau}\right)`]);
TH('sternenflug', 'Aberration und Dopplereffekt bei hoher Geschwindigkeit',
  ['Das Raumschiff fliegt mit $v = \\beta c$. Ohne Bewegung stünde ein Stern unter dem Winkel $\\vartheta$ zur Flugrichtung. Die Lorentztransformation liefert die Richtung, in der ihn die Besatzung sieht:', r`\cos\vartheta' = \frac{\cos\vartheta + \beta}{1 + \beta\cos\vartheta},\qquad \vartheta = 90^\circ:\ \cos\vartheta' = \beta`],
  ['Je schneller der Flug, desto weiter rücken alle Sterne nach vorn. Auch die Frequenz des Lichts ändert sich:', r`f' = \gamma\,(1 + \beta\cos\vartheta)\,f,\qquad \gamma = \frac{1}{\sqrt{1-\beta^2}}`],
  ['Das Licht eines Sterns bleibt dabei Wärmestrahlung, nur mit anderer Temperatur. Vorn wirken die Sterne heißer und bläulich, hinten kühler und rötlich:', r`T' = \frac{f'}{f}\,T`],
  ['An Bord vergeht weniger Zeit als auf der Erde. Für eine Strecke $s$ gilt', r`t = \frac{s}{v},\qquad t' = \frac{s}{\gamma\,v}`]);
TH('umkehrbar', 'Reversible und irreversible Vorgänge, Entropie',
  ['Die Grundgleichungen der Mechanik sind umkehrbar. Ersetzt man $t$ durch $-t$, entsteht wieder ein erlaubter Vorgang:', r`m\,\ddot x = F(x)`],
  ['Verteilt sich Energie oder Materie auf viele Möglichkeiten, ist der Rückweg extrem unwahrscheinlich. Dass $N$ Teilchen zufällig alle in einer Hälfte sind, hat die Wahrscheinlichkeit', r`W = \left(\tfrac12\right)^N`],
  ['Der zweite Hauptsatz fasst das zusammen. In einem abgeschlossenen System nimmt die Entropie nie ab:', r`\Delta S \ge 0`]);
TH('kraftwerk', 'Carnot-Wirkungsgrad und Kraft-Wärme-Kopplung',
  ['Eine Wärmekraftmaschine nimmt Wärme bei hoher Temperatur auf und gibt einen Teil bei tiefer Temperatur wieder ab:', r`\eta = \frac{W}{Q_\mathrm h} = 1 - \frac{Q_\mathrm k}{Q_\mathrm h}`],
  ['Nach dem zweiten Hauptsatz ist die Entropiebilanz mindestens ausgeglichen. Daraus folgt die Obergrenze:', r`\frac{Q_\mathrm k}{T_\mathrm k} \ge \frac{Q_\mathrm h}{T_\mathrm h}\;\Rightarrow\;\eta \le 1 - \frac{T_\mathrm k}{T_\mathrm h}`],
  ['Nutzt man die Abwärme zum Heizen, sinkt der Stromanteil etwas, insgesamt wird aber viel mehr vom Brennstoff verwendet.']);
TH('schwebung', 'Überlagerung zweier Schwingungen mit benachbarten Frequenzen',
  ['Bei gleicher Amplitude hilft das Additionstheorem:', r`\sin(2\pi f_1t) + \sin(2\pi f_2t) = 2\cos\left(2\pi\frac{f_1-f_2}{2}t\right)\sin\left(2\pi\frac{f_1+f_2}{2}t\right)`],
  ['Man hört den Mittelwert als Tonhöhe. Die Lautstärke hat in jeder Periode des Kosinus zwei Maxima, daher', r`f_\mathrm S = |f_1-f_2|`],
  ['Bei ungleichen Amplituden $1$ und $a$ schwankt die Einhüllende zwischen $1-a$ und $1+a$:', r`A(t) = \sqrt{1+a^2+2a\cos(2\pi f_\mathrm S t)}`]);
TH('fahrstuhl', 'Scheinbares Gewicht im beschleunigten Bezugssystem',
  ['Auf die Person wirken die Gewichtskraft nach unten und die Kraft $N$ der Waage nach oben:', r`N - m\,g = m\,a`],
  ['Die Waage zeigt $N$ an. Es kommt nur auf die Beschleunigung an, nicht auf die Geschwindigkeit:', r`N = m\,(g+a)`],
  ['Im freien Fall ist $a=-g$ und damit $N=0$. Schwerelosigkeit bedeutet also nicht, dass keine Gewichtskraft wirkt, sondern dass keine Unterlage dagegen drückt.']);

// ---------- Klasse 12 ----------
TH('coulomb', 'Coulomb-Gesetz und Messung kleiner Kräfte mit dem Pendel',
  ['Zwei Punktladungen üben aufeinander gleich große, entgegengesetzte Kräfte aus:', r`F = \frac{1}{4\pi\varepsilon_0}\,\frac{|Q_1Q_2|}{r^2}`],
  ['Am Pendel der Länge $L$ hält die Rückstellkraft dagegen. Für kleine Auslenkung $s$ gilt', r`F = mg\tan\varphi \approx \frac{m\,g}{L}\,s`],
  ['Bei Anziehung gibt es nur bis zu einer bestimmten Nähe ein stabiles Gleichgewicht. Dort wächst die Coulombkraft schneller als die Rückstellkraft:', r`\left|\frac{\mathrm dF_\mathrm C}{\mathrm dr}\right| = \frac{2F_\mathrm C}{r} > \frac{mg}{L}`]);
TH('potential', 'Potential, Äquipotentialflächen und Feldstärke',
  ['Das Potential ist die potentielle Energie je Ladung. Es hängt nicht von der Probeladung ab:', r`\varphi(\vec r) = \frac{E_\mathrm{pot}}{q}`],
  ['Die Feldstärke zeigt in Richtung des steilsten Gefälles und steht senkrecht auf den Linien gleichen Potentials:', r`\vec E = -\nabla\varphi`],
  ['Für Plattenkondensator und Punktladung folgt', r`\varphi(x) = -E\,x,\qquad \varphi(r) = \frac{1}{4\pi\varepsilon_0}\,\frac Qr`],
  ['Beim Verschieben zwischen zwei Punkten hängt die Arbeit nur vom Potentialunterschied ab, nicht vom Weg:', r`W = q\,(\varphi_1-\varphi_2) = q\,U`]);
TH('wien', 'Geschwindigkeitsfilter mit gekreuzten Feldern',
  ['Elektrische Kraft und Lorentzkraft wirken in entgegengesetzte Richtungen. Unabgelenkt bleiben Teilchen mit', r`q\,E = q\,v\,B\;\Rightarrow\;v_0 = \frac EB`],
  ['Ladung und Masse spielen für diese Bedingung keine Rolle. Sie bestimmen nur, wie stark andere Teilchen abgelenkt werden:', r`a = \frac qm\,(E - vB)`],
  ['Im Massenspektrometer steht das Filter vor dem Ablenkmagneten. Dort trennt sich dann nach', r`r = \frac{m\,v_0}{q\,B'}`]);
TH('relativ', 'Relativistische Energie und Geschwindigkeit',
  ['Klassisch folgt aus $eU = \\frac12mv^2$ eine Geschwindigkeit, die unbegrenzt wächst:', r`v_\text{klass} = \sqrt{\frac{2eU}{m}}`],
  ['Relativistisch erhöht die Spannung die Gesamtenergie:', r`\gamma\,m_0c^2 = m_0c^2 + eU\;\Rightarrow\;\gamma = 1 + \frac{eU}{m_0c^2}`],
  ['Aufgelöst nach der Geschwindigkeit bleibt sie immer unter $c$:', r`v = c\,\sqrt{1-\frac{1}{\gamma^2}}`],
  ['Energie, Ruheenergie und Impuls bilden ein rechtwinkliges Dreieck:', r`E^2 = (m_0c^2)^2 + (pc)^2`]);
TH('gedaempft', 'Schwingfall, Grenzfall und Kriechfall',
  [r`Mit $\delta = \frac{b}{2m}$ und $\omega_0^2 = \frac Dm$ lautet die Bewegungsgleichung`, r`\ddot x + 2\delta\,\dot x + \omega_0^2\,x = 0`],
  [r`Der Ansatz $x = e^{\lambda t}$ führt auf`, r`\lambda_{1,2} = -\delta \pm \sqrt{\delta^2-\omega_0^2}`],
  [r`Schwingfall $\delta<\omega_0$:`, r`x(t) = A\,e^{-\delta t}\cos(\omega t+\varphi),\qquad \omega = \sqrt{\omega_0^2-\delta^2}`],
  [r`Im Grenzfall $\delta=\omega_0$ kommt der Schwinger ohne Überschwingen am schnellsten zur Ruhe, bei $\delta>\omega_0$ kriecht er. Im Schwingkreis gilt dasselbe mit`, r`\delta = \frac{R}{2L},\qquad \omega_0 = \frac{1}{\sqrt{LC}}`]);
TH('filter', 'Frequenzabhängige Spannungsteiler',
  ['Kondensator und Spule haben Wechselstromwiderstände, die von der Frequenz abhängen:', r`X_C = \frac{1}{\omega C},\qquad X_L = \omega L`],
  ['Beim Tiefpass wird die Spannung am Kondensator abgegriffen:', r`\frac{\hat U_\mathrm a}{\hat U_\mathrm e} = \frac{1}{\sqrt{1+(\omega RC)^2}}`],
  ['Beim Hochpass liegt der Ausgang am Widerstand:', r`\frac{\hat U_\mathrm a}{\hat U_\mathrm e} = \frac{\omega RC}{\sqrt{1+(\omega RC)^2}},\qquad f_\mathrm g = \frac{1}{2\pi RC}`],
  ['In Reihe geschaltet heben sich Spule und Kondensator bei der Resonanzfrequenz auf. Die Bandbreite ist', r`\Delta f = \frac{R}{2\pi L}`]);
TH('wellengleichung', 'Ebene harmonische Welle in Ort und Zeit',
  ['Der Erreger schwingt mit $y(0,t) = A\\sin\\omega t$. Am Ort $x$ geschieht dasselbe um die Laufzeit $x/c$ später:', r`y(x,t) = A\sin\left(\omega\left(t-\frac xc\right)\right)`],
  [r`Mit $c = \lambda/T$ entsteht die übliche Form:`, r`y(x,t) = A\sin\left(2\pi\left(\frac tT-\frac x\lambda\right)\right)`],
  ['Bei festem $t$ beschreibt sie ein Augenblicksbild, bei festem $x$ die Schwingung eines Punktes. Zweimaliges Ableiten zeigt die Differentialgleichung:', r`\frac{\partial^2y}{\partial t^2} = c^2\,\frac{\partial^2y}{\partial x^2}`]);

// ---------- Klasse 13 ----------
TH('debroglie', 'Materiewellen',
  ['Louis de Broglie übertrug 1924 die Beziehung für Photonen auf alle Teilchen:', r`\lambda = \frac hp`],
  ['Für Elektronen, die mit der Spannung $U$ beschleunigt wurden, gilt nichtrelativistisch', r`\lambda = \frac{h}{\sqrt{2\,m\,e\,U}}\approx\frac{1{,}23\ \mathrm{nm}}{\sqrt{U/\mathrm V}}`],
  [r`Beugung ist nur beobachtbar, wenn die Wellenlänge nicht viel kleiner ist als die Struktur $d$. Der Ablenkwinkel ist von der Größenordnung`, r`\alpha \approx \frac\lambda d`]);
TH('radierer', 'Komplementarität von Weginformation und Interferenz',
  ['Ohne Markierung überlagern sich die Zustände beider Wege. Der gemischte Term erzeugt die Streifen:', r`|\psi_1+\psi_2|^2 = |\psi_1|^2 + |\psi_2|^2 + 2\,\mathrm{Re}(\psi_1^*\psi_2)`],
  ['Die Polfilter verknüpfen den Weg mit der Polarisation. Die beiden Polarisationen sind orthogonal, der gemischte Term verschwindet:', r`|\Psi\rangle = \psi_1|V\rangle + \psi_2|H\rangle,\qquad \langle V|H\rangle = 0`],
  [r`Ein Filter bei $\pm45^\circ$ projiziert beide auf denselben Zustand. Die Weginformation ist verloren, die Streifen kehren zurück:`, r`|\langle\pm45^\circ|\Psi\rangle|^2 = \tfrac12\,|\psi_1\pm\psi_2|^2`],
  ['Die Muster für $+45^\\circ$ und $-45^\\circ$ sind gegeneinander versetzt. Zusammen ergeben sie wieder die Verteilung ohne Streifen.']);
TH('verschraenkung', 'Bell-Zustand und Verletzung lokal-realistischer Vorhersagen',
  ['Die beiden Photonen bilden einen gemeinsamen Zustand, der sich nicht in zwei einzelne zerlegen lässt:', r`|\Phi^+\rangle = \tfrac{1}{\sqrt2}\left(|HH\rangle + |VV\rangle\right)`],
  ['Jedes Photon für sich passiert sein Filter mit der Wahrscheinlichkeit 1/2. Gleiches Ergebnis auf beiden Seiten gibt es mit', r`P_= (\alpha,\beta) = \cos^2(\alpha-\beta)`],
  ['Für vorher festgelegte Eigenschaften gilt eine Bellsche Ungleichung. Mit den Winkeln 0°, 30° und 60° lautet sie', r`P_{\neq}(0,60) \le P_{\neq}(0,30) + P_{\neq}(30,60)`],
  ['Die Quantenphysik sagt $0{,}75 \\le 0{,}25 + 0{,}25$ voraus und verletzt sie. Experimente bestätigen das, dafür gab es 2022 den Nobelpreis.']);
TH('wasserstoff', 'Stationäre Schrödingergleichung im Coulombpotential',
  ['Das Elektron bewegt sich im Potential des Kerns:', r`-\frac{\hbar^2}{2m}\Delta\psi - \frac{Ze^2}{4\pi\varepsilon_0\,r}\,\psi = E\,\psi`],
  ['Der Ansatz $\\psi = R_{nl}(r)\\,Y_{lm}(\\vartheta,\\varphi)$ trennt Abstand und Richtung. Normierbare Lösungen gibt es nur für', r`E_n = -\frac{m e^4}{8\varepsilon_0^2h^2}\,\frac{Z^2}{n^2} = -13{,}6\ \mathrm{eV}\,\frac{Z^2}{n^2}`],
  ['Die Wahrscheinlichkeit, das Elektron im Abstand $r$ zu finden, enthält die Kugelfläche. Im Grundzustand liegt ihr Maximum beim Bohrschen Radius:', r`P(r) = r^2\,R_{nl}^2(r),\qquad a_0 = 0{,}0529\ \mathrm{nm}`]);
TH('moseley', 'Charakteristische Röntgenstrahlung und Ordnungszahl',
  ['Fehlt ein Elektron in der K-Schale, spürt das nachrückende Elektron ungefähr die Kernladung $Z-1$, weil das verbliebene K-Elektron abschirmt.'],
  ['Mit den Energiestufen des Wasserstoffatoms folgt', r`E(K_\alpha) = 13{,}6\ \mathrm{eV}\cdot(Z-1)^2\left(\frac{1}{1^2}-\frac{1}{2^2}\right)`],
  ['Die Wurzel aus der Frequenz ist proportional zu $Z-1$. Henry Moseley ordnete 1913 damit die Elemente nach der Kernladung statt nach der Masse:', r`\sqrt{f} \sim Z-1`]);
TH('schalen', 'Quantenzahlen, Pauli-Prinzip und Periodensystem',
  ['Ein Zustand ist durch vier Quantenzahlen festgelegt:', r`n = 1,2,\dots\qquad l = 0,\dots,n-1\qquad m = -l,\dots,l\qquad s = \pm\tfrac12`],
  ['Nach Pauli darf jeder Zustand nur einmal besetzt sein. Eine Schale fasst daher', r`\sum_{l=0}^{n-1}2(2l+1) = 2n^2`],
  ['In Atomen mit mehreren Elektronen hängt die Energie auch von $l$ ab, weil innere Elektronen den Kern abschirmen. Darum wird 4s vor 3d besetzt.'],
  ['Volle Schalen liegen energetisch günstig. Die Ablösearbeit ist bei Edelgasen am größten und fällt beim folgenden Alkalimetall steil ab.']);
TH('kerntopf', 'Potentialtopfmodell des Atomkerns',
  ['Protonen und Neutronen bewegen sich unabhängig voneinander in einem Topf von rund 40 bis 50 MeV Tiefe. Für beide gilt das Pauli-Prinzip getrennt.'],
  ['Die Energie des obersten besetzten Zustands hängt von der Teilchendichte ab und ist für große Kerne ungefähr gleich:', r`E_\mathrm F = \frac{\hbar^2}{2m}\left(3\pi^2\,\frac{N}{V}\right)^{2/3} \approx 33\ \mathrm{MeV}`],
  ['Die gegenseitige Abstoßung hebt den Protonentopf an:', r`E_\mathrm C \approx \frac{6}{5}\cdot\frac{(Z-1)\,e^2}{4\pi\varepsilon_0\,R}`],
  ['Im stabilen Kern sind beide Töpfe etwa gleich hoch gefüllt. Schwere Kerne brauchen deshalb mehr Neutronen. Liegen freie Protonenzustände tiefer als besetzte Neutronenzustände, ist ein Betazerfall möglich.']);
TH('betaspektrum', 'Kontinuierliches Spektrum und Neutrinohypothese',
  ['Zerfällt ein Kern in zwei Teile, legen Energie- und Impulserhaltung die Energien fest. Alphateilchen haben darum eine scharfe Energie.'],
  ['Elektronen aus dem Betazerfall haben dagegen alle Energien von null bis $Q$. Wolfgang Pauli schloss 1930 auf ein drittes, ungeladenes Teilchen:', r`n \to p + e^- + \bar\nu_e,\qquad E_e + E_{\bar\nu} = Q`],
  ['Enrico Fermi leitete die Form des Spektrums her:', r`N(E) \sim F(Z,E)\;p\;(E+m_ec^2)\,(Q-E)^2`],
  ['Aus der Form am oberen Ende lässt sich die Neutrinomasse eingrenzen. Bisher gibt es nur Obergrenzen.']);
TH('zaehlrohr', 'Gasverstärkung, Arbeitsbereich und Totzeit',
  ['Ein ionisierendes Teilchen setzt im Gas wenige Elektronen frei. Nahe am dünnen Draht ist das Feld so stark, dass sie weitere Atome ionisieren:', r`E(r) = \frac{U}{r\,\ln(r_\mathrm a/r_\mathrm i)}`],
  ['Im Auslösebereich erfasst die Lawine das ganze Rohr. Jeder Impuls ist gleich hoch, unabhängig von der Teilchenenergie.'],
  [r`Während der Totzeit $\tau$ ist das Rohr blind. Aus der gemessenen Rate $m$ folgt die wahre Rate:`, r`n = \frac{m}{1-m\,\tau}`],
  ['Der Zerfall ist zufällig. Bei $N$ gezählten Impulsen beträgt die typische Schwankung', r`\Delta N = \sqrt N`]);
TH('halbwertsdicke', 'Exponentielle Schwächung von Gammastrahlung',
  ['Jedes Quant hat in einer dünnen Schicht dieselbe Chance, gestreut oder absorbiert zu werden:', r`\mathrm dN = -\mu\,N\,\mathrm dx`],
  ['Das führt auf ein Exponentialgesetz:', r`N(d) = N_0\,e^{-\mu d} = N_0\left(\tfrac12\right)^{d/d_{1/2}},\qquad d_{1/2} = \frac{\ln2}{\mu}`],
  ['Zum Schwächungskoeffizienten tragen Photoeffekt, Comptoneffekt und ab 1,02 MeV Paarbildung bei. Schwere Stoffe wie Blei wirken durch hohe Dichte und große Ordnungszahl.'],
  ['Eine feste Reichweite wie bei Alphateilchen gibt es nicht, die Strahlung wird nur beliebig klein.']);
TH('austausch', 'Wechselwirkungen im Standardmodell',
  ['Teilchen wirken aufeinander, indem sie Austauschteilchen senden und empfangen. Für kurze Zeit darf dabei Energie fehlen, wie es die Unbestimmtheitsrelation erlaubt:', r`\Delta E\cdot\Delta t \gtrsim \hbar`],
  ['Ein Austauschteilchen der Masse $m$ kommt in dieser Zeit höchstens so weit:', r`R \approx c\,\Delta t \approx \frac{\hbar}{m\,c}`],
  ['Für W und Z mit rund 80 bis 91 GeV sind das nur', r`R \approx \frac{197\ \mathrm{MeV\,fm}}{80\,400\ \mathrm{MeV}} \approx 2{,}5\cdot10^{-3}\ \mathrm{fm}`],
  ['Das Photon ist masselos, die elektromagnetische Kraft reicht beliebig weit. Gluonen sind zwar masselos, tragen aber selbst Farbladung. Darum bleibt die starke Kraft auf Kerngröße beschränkt.']);
TH('detektor', 'Aufbau eines Vielzweckdetektors',
  ['Im Magnetfeld bewegen sich geladene Teilchen auf Kreisbögen. Der Radius liefert den Impuls:', r`p_\perp = q\,B\,r,\qquad \frac{p_\perp}{\mathrm{GeV}/c} = 0{,}3\cdot\frac{B}{\mathrm T}\cdot\frac{r}{\mathrm m}`],
  ['Elektronen und Photonen lösen im ersten Kalorimeter einen Schauer aus Paaren und Bremsstrahlung aus. Hadronen dringen tiefer ein und geben ihre Energie an Kerne ab.'],
  ['Myonen strahlen wegen ihrer 207-mal größeren Masse kaum ab und durchqueren alles:', r`P_\text{Brems} \sim \frac{1}{m^4}`],
  ['Neutrinos bemerkt man nur am fehlenden Impuls quer zum Strahl:', r`\sum\vec p_\perp = 0`]);
