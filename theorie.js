// Theorie zu jeder Animation: Untertitel und Herleitung in Schritten [Text, Gleichung].
// $...$ im Text und die Gleichungen sind LaTeX und werden mit KaTeX gesetzt.
const THEORIE = {}, r = String.raw, TH = (id, u, ...s) => { THEORIE[id] = { u, s }; };

// ---------- Mechanik ----------
TH('wurf', 'Bahnkurve, Reichweite und Einfluss des quadratischen Luftwiderstands',
  ['Im homogenen Schwerefeld mit einem Luftwiderstand proportional zu $v^2$ gilt', r`\dot{\vec v} = -g\,\vec e_y - k\,|\vec v|\,\vec v`],
  ['Ohne Luft ($k=0$) entkoppeln die Komponenten. Eliminiert man die Zeit, bleibt eine Parabel:', r`y(x) = h_0 + x\tan\alpha - \frac{g\,x^2}{2v_0^2\cos^2\alpha}`],
  [r`Die Bedingung $y=0$ liefert die Reichweite. Sie ist nur für $h_0=0$ bei $45^\circ$ maximal, sonst beim Winkel $\alpha^*$:`, r`R = \frac{v_0\cos\alpha}{g}\left(v_0\sin\alpha + \sqrt{v_0^2\sin^2\alpha + 2gh_0}\right),\qquad \tan\alpha^* = \frac{v_0}{\sqrt{v_0^2+2gh_0}}`],
  ['Mit Luftwiderstand sind die Gleichungen gekoppelt und werden numerisch integriert. Beim Fallen strebt die Geschwindigkeit gegen', r`v_\infty = \sqrt{g/k}`]);
TH('ebene', 'Kräftezerlegung, Haftbedingung und Gleitreibung',
  ['Zerlegung der Gewichtskraft parallel und senkrecht zur Ebene, senkrecht herrscht Gleichgewicht:', r`F_\mathrm{H} = mg\sin\alpha,\qquad F_\mathrm{N} = mg\cos\alpha`],
  [r`Der Körper haftet, solange $F_\mathrm{H} \le \mu_\mathrm{H}F_\mathrm{N}$ ist. Der Grenzwinkel hängt nicht von der Masse ab:`, r`\tan\alpha_\mathrm{max} = \mu_\mathrm{H}`],
  ['Beim Gleiten nach unten lautet die Bewegungsgleichung', r`m\ddot s = mg\sin\alpha - \mu_\mathrm{G}\,mg\cos\alpha \;\Rightarrow\; a = g(\sin\alpha - \mu_\mathrm{G}\cos\alpha)`],
  ['Von der frei werdenden Lageenergie geht der folgende Anteil in Wärme über:', r`\frac{W_\mathrm{R}}{mg\,s\sin\alpha} = \frac{\mu_\mathrm{G}}{\tan\alpha}`]);
TH('stoss', 'Eindimensionaler Stoß mit Stoßzahl $k$ zwischen vollkommen unelastisch und elastisch',
  ['Der Gesamtimpuls ist erhalten, die Stoßzahl verknüpft die Relativgeschwindigkeiten vor und nach dem Stoß:', r`m_1v_1 + m_2v_2 = m_1v_1' + m_2v_2',\qquad v_2'-v_1' = k\,(v_1-v_2)`],
  ['Auflösen des linearen Gleichungssystems:', r`v_1' = \frac{m_1v_1+m_2v_2 - k\,m_2(v_1-v_2)}{m_1+m_2},\qquad v_2' = \frac{m_1v_1+m_2v_2 + k\,m_1(v_1-v_2)}{m_1+m_2}`],
  [r`Im Schwerpunktsystem sieht man den Energieverlust direkt, mit der reduzierten Masse $\mu$:`, r`\Delta E = -\tfrac12\,\mu\,(1-k^2)\,(v_1-v_2)^2,\qquad \mu = \frac{m_1m_2}{m_1+m_2}`]);
TH('auftrieb', 'Hydrostatischer Druck, Archimedisches Prinzip und Schwimmgleichgewicht',
  [r`In der ruhenden Flüssigkeit wächst der Druck linear mit der Tiefe $z$:`, r`p(z) = p_0 + \rho_\mathrm{F}\,g\,z`],
  ['Integration über die benetzte Oberfläche und der Gaußsche Satz ergeben die Auftriebskraft:', r`\vec F_\mathrm{A} = -\oint p\,\mathrm d\vec A = -\int \nabla p\,\mathrm dV,\qquad |\vec F_\mathrm{A}| = \rho_\mathrm{F}\,g\,V_\text{verdrängt}`],
  [r`Gleichgewicht mit der Gewichtskraft liefert für einen Würfel der Kante $a$ die Eintauchtiefe`, r`h_\mathrm{e} = a\,\frac{\rho_\mathrm{K}}{\rho_\mathrm{F}}\qquad(\rho_\mathrm{K}<\rho_\mathrm{F})`],
  ['Kleine Auslenkungen führen zu Schwingungen. Ohne mitbewegte Flüssigkeit ist', r`\omega = \sqrt{\frac{\rho_\mathrm{F}\,g}{\rho_\mathrm{K}\,a}}`]);
TH('orbit', 'Zentralkraftproblem: Kegelschnitte, Drehimpuls und Bahnenergie',
  ['Bewegungsgleichung im Gravitationsfeld einer ruhenden Zentralmasse:', r`\ddot{\vec r} = -\frac{GM}{r^2}\,\frac{\vec r}{r}`],
  [r`Die Kraft ist zentral, also ist der Drehimpuls $\ell$ konstant. Das ist der Flächensatz:`, r`\frac{\mathrm dA}{\mathrm dt} = \tfrac12 r^2\dot\varphi = \frac{\ell}{2m} = \text{konst.}`],
  ['Die Lösungen sind Kegelschnitte. Ellipse, Parabel und Hyperbel unterscheiden sich durch das Vorzeichen der Energie $E$:', r`r(\varphi) = \frac{p}{1+\varepsilon\cos\varphi},\quad p = \frac{\ell^2}{GMm^2},\quad \varepsilon = \sqrt{1+\frac{2E\ell^2}{G^2M^2m^3}}`],
  [r`Aus der Energieerhaltung folgt die Vis-viva-Gleichung mit der großen Halbachse $a$:`, r`v^2 = GM\left(\frac2r-\frac1a\right)`]);
TH('pendel', 'Nichtlineare Schwingung mit Dämpfung und Amplitudenabhängigkeit der Periode',
  [r`Aus der Lagrange-Funktion $\mathcal L = \tfrac12 mL^2\dot\varphi^2 + mgL\cos\varphi$ und geschwindigkeitsproportionaler Dämpfung folgt`, r`\ddot\varphi + 2\delta\,\dot\varphi + \frac gL\sin\varphi = 0`],
  [r`Für kleine Winkel ist $\sin\varphi\approx\varphi$. Das Pendel schwingt harmonisch mit`, r`T_0 = 2\pi\sqrt{\frac Lg}`],
  ['Ohne Dämpfung lässt sich die Periode für beliebige Amplituden als vollständiges elliptisches Integral $K$ angeben:', r`T = 4\sqrt{\frac Lg}\;K\!\left(\sin\frac{\varphi_0}{2}\right) = T_0\left(1+\frac{\varphi_0^2}{16}+\frac{11\,\varphi_0^4}{3072}+\dots\right)`]);
TH('feder', 'Gedämpfter Oszillator mit periodischer Anregung: Amplitude, Phase, Güte',
  ['Bewegungsgleichung bei bewegtem Aufhängepunkt:', r`m\ddot x + b\,\dot x + D\,x = D A\sin\omega t`],
  [r`Der Ansatz $x = \hat x\sin(\omega t-\varphi)$ beschreibt den eingeschwungenen Zustand:`, r`\hat x = \frac{DA}{\sqrt{(D-m\omega^2)^2+(b\omega)^2}},\qquad \tan\varphi = \frac{b\,\omega}{D-m\omega^2}`],
  ['Das Maximum liegt etwas unterhalb der Eigenfrequenz:', r`\omega_\mathrm{R} = \sqrt{\omega_0^2-\frac{b^2}{2m^2}},\qquad \omega_0=\sqrt{\frac Dm}`],
  ['Die Schärfe der Resonanz misst der Gütefaktor:', r`Q = \frac{\sqrt{mD}}{b}`]);
TH('doppelpendel', 'Nichtlineare Dynamik mit empfindlicher Abhängigkeit von den Anfangsbedingungen',
  ['Lagrange-Funktion des ebenen Doppelpendels:', r`\begin{aligned}\mathcal L ={}& \tfrac12(m_1+m_2)L_1^2\dot\varphi_1^2 + \tfrac12m_2L_2^2\dot\varphi_2^2\\ &+ m_2L_1L_2\dot\varphi_1\dot\varphi_2\cos(\varphi_1-\varphi_2)\\ &+ (m_1+m_2)gL_1\cos\varphi_1 + m_2gL_2\cos\varphi_2\end{aligned}`],
  [r`Für kleine Winkel, gleiche Massen und Längen gibt es zwei Eigenschwingungen:`, r`\omega_\pm^2 = \frac gL\,(2\pm\sqrt2)`],
  ['Bei großer Energie trennen sich benachbarte Bahnen exponentiell. Ein positiver Lyapunov-Exponent bedeutet Chaos:', r`\lambda = \lim_{t\to\infty}\,\lim_{\Delta_0\to0}\frac1t\ln\frac{\Delta(t)}{\Delta_0}`],
  [r`Die Vorhersagezeit wächst dadurch nur logarithmisch mit der Genauigkeit des Startwerts:`, r`t_\mathrm{V} \approx \frac1\lambda\ln\frac{\Delta_\text{max}}{\Delta_0}`]);
TH('kraftstoss', 'Impulssatz in vektorieller Form',
  ['Integration des zweiten Newtonschen Gesetzes über die Dauer der Krafteinwirkung:', r`\Delta\vec p = \int_{t_1}^{t_2}\vec F\,\mathrm dt`],
  ['Bei konstanter Kraft und Masse addiert sich eine Geschwindigkeitsänderung in Kraftrichtung:', r`\vec v\,' = \vec v + \frac{\vec F\,\Delta t}{m}`],
  ['Steht die Kraft anfangs senkrecht zur Bewegung, folgt der Ablenkwinkel aus', r`\tan\vartheta = \frac{F\,\Delta t}{m\,v}`]);
TH('beschleunigung', 'Zweites Newtonsches Gesetz im direkten Vergleich zweier Körper',
  ['Kraft ist die zeitliche Änderung des Impulses. Bei konstanter Masse gilt', r`\vec F = \frac{\mathrm d\vec p}{\mathrm dt} = m\,\vec a`],
  ['Zweimalige Integration aus der Ruhe:', r`v(t) = \frac Fm\,t,\qquad s(t) = \frac{F}{2m}\,t^2`],
  [r`Laufzeit und Endgeschwindigkeit für die Strecke $s$ hängen nur vom Verhältnis $F/m$ ab:`, r`t = \sqrt{\frac{2ms}{F}},\qquad v = \sqrt{\frac{2Fs}{m}}`]);
TH('fall', 'Freier Fall und Fall mit Newtonscher Reibung',
  ['Gewichtskraft und Strömungswiderstand wirken gegeneinander:', r`m\dot v = mg - \tfrac12 c_\mathrm{w}\,\rho A\,v^2`],
  ['Im Kräftegleichgewicht stellt sich die Grenzgeschwindigkeit ein:', r`v_\infty = \sqrt{\frac{2mg}{c_\mathrm{w}\,\rho A}}`],
  ['Trennung der Variablen führt auf eine geschlossene Lösung:', r`v(t) = v_\infty\tanh\frac{gt}{v_\infty},\qquad s(t) = \frac{v_\infty^2}{g}\ln\cosh\frac{gt}{v_\infty}`],
  [r`Für $t\ll v_\infty/g$ ergibt sich wieder der freie Fall $s=\tfrac12gt^2$, bei dem die Masse keine Rolle spielt.`]);
TH('kraefte', 'Vektorsumme und Gleichgewichtsbedingung',
  ['Kräfte an einem Punkt addieren sich komponentenweise:', r`\vec F_\mathrm{res} = \vec F_1+\vec F_2 = \begin{pmatrix}F_1\cos\varphi_1+F_2\cos\varphi_2\\F_1\sin\varphi_1+F_2\sin\varphi_2\end{pmatrix}`],
  [r`Der Betrag folgt aus dem Kosinussatz mit dem Zwischenwinkel $\gamma$:`, r`F_\mathrm{res} = \sqrt{F_1^2+F_2^2+2F_1F_2\cos\gamma}`],
  ['Ein ausgedehnter starrer Körper ruht nur, wenn sich auch die Drehmomente aufheben:', r`\sum_i\vec F_i = 0,\qquad \sum_i\vec r_i\times\vec F_i = 0`]);
TH('hooke', 'Lineare Elastizität und Kombination von Federn',
  ['Jedes Potential ist nahe seinem Minimum näherungsweise parabelförmig. Daraus folgt ein lineares Kraftgesetz:', r`V(s) \approx V(0) + \tfrac12 V''(0)\,s^2 \;\Rightarrow\; F = -D\,s,\quad D = V''(0)`],
  [r`Für eine Schraubenfeder aus Draht (Durchmesser $d$, Schubmodul $G$, $n$ Windungen vom mittleren Durchmesser $D_\mathrm{m}$) gilt`, r`D = \frac{G\,d^4}{8\,n\,D_\mathrm{m}^3}`],
  ['Reihen- und Parallelschaltung:', r`\frac1{D_\text{Reihe}} = \sum_i\frac1{D_i},\qquad D_\text{parallel} = \sum_i D_i`],
  ['Gespeicherte Energie:', r`W = \int_0^s D s'\,\mathrm ds' = \tfrac12 D s^2`]);
TH('achterbahn', 'Energiesatz auf einer vorgegebenen Bahn mit Reibung',
  ['Die Zwangskraft steht senkrecht zur Bahn und verrichtet keine Arbeit. Ohne Reibung bleibt die Energie erhalten:', r`\tfrac12mv^2 + mgh = \text{konst.} \;\Rightarrow\; v = \sqrt{v_0^2+2g(h_0-h)}`],
  [r`Die Normalkraft enthält neben der Gewichtskomponente die Zentripetalkraft, in Tälern positiv und auf Kuppen negativ:`, r`F_\mathrm{N} = m\left(g\cos\alpha \pm \frac{v^2}{\varrho}\right)`],
  [r`Reibung entzieht die Energie $\mathrm dW = \mu F_\mathrm{N}\,\mathrm ds$. Bei schwacher Krümmung zählt dabei nur die waagrechte Strecke:`, r`W_\mathrm{R} \approx \int \mu\,mg\cos\alpha\,\mathrm ds = \mu\,mg\,\Delta x`]);
TH('arbeit', 'Arbeit als Wegintegral und Prinzip der virtuellen Arbeit',
  ['Arbeit und Leistung sind definiert durch', r`W = \int\vec F\cdot\mathrm d\vec s,\qquad P = \frac{\mathrm dW}{\mathrm dt} = \vec F\cdot\vec v`],
  [r`Im Gleichgewicht verschwindet die Summe der virtuellen Arbeiten. Für einen Flaschenzug mit $n$ tragenden Seilen und $\delta s = n\,\delta h$ heißt das`, r`F\,\delta s = mg\,\delta h \;\Rightarrow\; F = \frac{mg}{n}`],
  ['Auf der reibungsfreien Rampe sinkt die Kraft im selben Maß, wie der Weg wächst:', r`F = mg\sin\alpha,\quad s = \frac h{\sin\alpha} \;\Rightarrow\; W = mgh`]);
TH('stoss2d', 'Stoß zweier Scheiben mit Stoßparameter, zerlegt nach Stoßnormale und Tangente',
  [r`Ohne Reibung wirkt der Kraftstoß $J$ nur längs der Verbindungslinie $\vec n$ der Mittelpunkte:`, r`J = (1+k)\,\mu\,(\vec v_1-\vec v_2)\cdot\vec n,\qquad \mu = \frac{m_1m_2}{m_1+m_2}`],
  ['Damit ändern sich die Geschwindigkeiten um', r`\vec v_1\,' = \vec v_1-\frac J{m_1}\vec n,\qquad \vec v_2\,' = \vec v_2+\frac J{m_2}\vec n`],
  [r`Für $m_1=m_2$, $k=1$ und ruhenden Partner folgt aus Impuls- und Energiesatz $\vec v_1\,'\cdot\vec v_2\,'=0$. Die Bahnen stehen nach einem nicht zentralen Stoß senkrecht aufeinander.`]);
TH('rueckstoss', 'Impulserhaltung bei innerer Kraft und Energieaufteilung',
  ['Innere Kräfte ändern den Gesamtimpuls nicht. Aus der Ruhe heraus gilt', r`m_1\vec v_1 + m_2\vec v_2 = 0`],
  [r`Mit der frei werdenden Energie $E$ folgt`, r`v_1 = \sqrt{\frac{2E\,m_2}{m_1(m_1+m_2)}},\qquad \frac{E_1}{E_2} = \frac{m_2}{m_1}`],
  [r`Stößt ein Körper laufend Masse mit der Relativgeschwindigkeit $v_\mathrm{e}$ aus, führt dieselbe Bilanz auf die Raketengleichung:`, r`\Delta v = v_\mathrm{e}\ln\frac{m_0}{m}`]);
TH('diagramme', 'Ableitung und Integral in der Kinematik',
  ['Geschwindigkeit und Beschleunigung sind die Ableitungen des Ortes nach der Zeit:', r`v = \frac{\mathrm dx}{\mathrm dt},\qquad a = \frac{\mathrm dv}{\mathrm dt} = \frac{\mathrm d^2x}{\mathrm dt^2}`],
  ['Umgekehrt entsteht der Ort als Fläche unter der Geschwindigkeitskurve:', r`x(t) = x_0 + \int_0^t v(t')\,\mathrm dt'`],
  ['Zwischen den Stützstellen verläuft $v(t)$ hier linear. Die Trapezregel ist dann exakt, und $x(t)$ setzt sich aus Parabelstücken zusammen:', r`x_{i+1} = x_i + \tfrac12(v_i+v_{i+1})\,\Delta t`]);
TH('waagrecht', 'Unabhängigkeit der Bewegungskomponenten',
  ['Ohne Luftwiderstand sind die Komponenten entkoppelt:', r`\ddot x = 0,\qquad \ddot y = -g`],
  ['Mit den Anfangsbedingungen des waagrechten Wurfs ergibt sich', r`x = v_0t,\quad y = h-\tfrac12gt^2 \;\Rightarrow\; y(x) = h-\frac{g\,x^2}{2v_0^2}`],
  ['Fallzeit und Auftreffwinkel:', r`t_\mathrm{F} = \sqrt{\frac{2h}g},\qquad \tan\beta = \frac{\sqrt{2gh}}{v_0}`]);
TH('kreis', 'Winkelgeschwindigkeit, Zentripetalbeschleunigung und Trägheitsgesetz',
  ['Ortsvektor auf der Kreisbahn:', r`\vec r(t) = r\begin{pmatrix}\cos\omega t\\\sin\omega t\end{pmatrix}`],
  ['Zweimaliges Ableiten zeigt, dass die Beschleunigung zum Mittelpunkt weist:', r`\ddot{\vec r} = -\omega^2\,\vec r,\qquad a = \omega^2r = \frac{v^2}r`],
  ['Entfällt die Zentripetalkraft, bewegt sich der Körper nach dem Trägheitsgesetz geradlinig auf der Tangente weiter:', r`\vec r(t) = \vec r_0 + \vec v_0\,(t-t_0)`]);
TH('kanone', 'Bahnformen in Abhängigkeit von der Startgeschwindigkeit',
  [r`Bei waagrechtem Start im Abstand $r_0$ vom Erdmittelpunkt ist die numerische Exzentrizität`, r`\varepsilon = \left|\frac{r_0v_0^2}{GM}-1\right|`],
  ['Die Kreisbahn ist der Fall, in dem die Gravitation genau die Zentripetalkraft liefert:', r`\frac{mv^2}{r_0} = \frac{GMm}{r_0^2} \;\Rightarrow\; v_1 = \sqrt{\frac{GM}{r_0}} \approx 7{,}9\ \mathrm{km/s}`],
  ['Verschwindet die Gesamtenergie, verlässt der Körper das Schwerefeld:', r`v_2 = \sqrt{\frac{2GM}{r_0}} = \sqrt2\,v_1 \approx 11{,}2\ \mathrm{km/s}`]);
TH('harmonisch', 'Lineare Schwingungsgleichung und Zeigerdarstellung',
  ['Ein lineares Kraftgesetz führt auf die Schwingungsgleichung', r`\ddot y + \omega^2y = 0,\qquad \omega = \sqrt{\frac Dm}`],
  ['Ihre Lösung ist die Projektion eines rotierenden Zeigers auf eine Achse:', r`y(t) = A\sin(\omega t+\varphi_0) = \operatorname{Im}\!\left(A\,e^{i(\omega t+\varphi_0)}\right)`],
  ['Kinetische und potentielle Energie wechseln sich ab, ihre Summe ist konstant:', r`E = \tfrac12m\dot y^2+\tfrac12Dy^2 = \tfrac12DA^2`]);
TH('schritte', 'Euler-Verfahren für Bewegungsgleichungen: Fehlerordnung und Stabilität',
  ['Das explizite Euler-Verfahren ersetzt die Ableitung durch einen Differenzenquotienten:', r`v_{n+1} = v_n+a(y_n,v_n)\,\Delta t,\qquad y_{n+1} = y_n+v_n\,\Delta t`],
  [r`Der Fehler je Schritt ist von der Ordnung $\Delta t^2$, über eine feste Zeit summiert er sich zu`, r`|y_N-y(t)| = \mathcal O(\Delta t)`],
  ['Beim harmonischen Oszillator wächst die Amplitude in jedem Euler-Schritt um den Faktor', r`\sqrt{1+\omega^2\Delta t^2} > 1`],
  [r`Verwendet man für den Ort schon die neue Geschwindigkeit $v_{n+1}$, ist das Verfahren symplektisch: Die Energie schwankt nur und wächst nicht an. Das klassische Runge-Kutta-Verfahren erreicht den Fehler $\mathcal O(\Delta t^4)$.`]);
TH('karussell', 'Kräftegleichgewicht im rotierenden System',
  ['Die Kettenkraft trägt das Gewicht und liefert zugleich die Zentripetalkraft:', r`F_\mathrm{K}\cos\alpha = mg,\qquad F_\mathrm{K}\sin\alpha = m\omega^2R`],
  [r`Der Bahnradius hängt selbst vom Winkel ab, $R = r+l\sin\alpha$. Es entsteht eine transzendente Gleichung, die numerisch gelöst wird:`, r`\tan\alpha = \frac{\omega^2\,(r+l\sin\alpha)}{g}`],
  [r`Für $r=0$ (Kegelpendel) ist sie geschlossen lösbar. Eine Auslenkung gibt es dann erst oberhalb von $\omega=\sqrt{g/l}$:`, r`\cos\alpha = \frac{g}{\omega^2l}`]);

// ---------- Wellen und Optik ----------
TH('saite', 'Eigenmoden der eingespannten Saite',
  ['Kräftebilanz an einem Saitenelement bei kleiner Auslenkung:', r`\frac{\partial^2y}{\partial t^2} = c^2\,\frac{\partial^2y}{\partial x^2},\qquad c = \sqrt{\frac F\mu}`],
  ['Hin- und rücklaufende Welle überlagern sich zur stehenden Welle:', r`y(x,t) = \hat y\,\sin(kx)\cos(\omega t),\qquad \omega = c\,k`],
  [r`Die Randbedingungen wählen Eigenfrequenzen aus. Am festen Ende gilt $y=0$, am losen Ende $\partial y/\partial x=0$:`, r`f_n = n\,\frac{c}{2L}\ \text{(fest-fest)},\qquad f_n = (2n-1)\,\frac c{4L}\ \text{(fest-lose)}`]);
TH('interferenz', 'Überlagerung kohärenter Wellen mehrerer Punktquellen',
  ['Am Beobachtungsort addieren sich die Auslenkungen, nicht die Intensitäten:', r`u(\vec r,t) = \operatorname{Re}\sum_{j=1}^N a(r_j)\,e^{i(kr_j-\omega t+\varphi_j)}`],
  ['Das zeitliche Mittel enthält für zwei Quellen den Interferenzterm:', r`I = I_1+I_2+2\sqrt{I_1I_2}\,\cos(k\,\Delta s+\Delta\varphi)`],
  [r`Weit entfernt von $N$ gleichen Quellen im Abstand $d$ gilt`, r`I(\alpha) = I_1\,\frac{\sin^2(N\delta/2)}{\sin^2(\delta/2)},\qquad \delta = kd\sin\alpha+\Delta\varphi`]);
TH('doppler', 'Frequenzverschiebung bewegter Quellen und Mach-Kegel',
  [r`Zwischen zwei Wellenbergen nähert sich die Quelle dem Beobachter um $vT_0\cos\vartheta$. Der empfangene Abstand verkürzt sich entsprechend:`, r`f = \frac{f_0}{1-\dfrac vc\cos\vartheta}`],
  [r`$\vartheta$ ist der Winkel zwischen Flugrichtung und Blickrichtung zum Beobachter im Moment der Aussendung. Für $v>c$ überlagern sich die Wellenfronten auf einem Kegel:`, r`\sin\beta = \frac cv = \frac1{\mathrm{Ma}}`],
  ['Bei Licht gibt es kein Medium. Es zählt nur die Relativgeschwindigkeit, bei direkter Annäherung', r`f = f_0\sqrt{\frac{1+v/c}{1-v/c}}`]);
TH('linse', 'Paraxiale Abbildung mit dünnen Linsen in Matrixdarstellung',
  [r`Ein achsnaher Strahl wird durch Höhe und Winkel $(y,\vartheta)$ beschrieben. Vom Gegenstand durch die Linse zum Bild führt`, r`M = \begin{pmatrix}1&b\\0&1\end{pmatrix}\begin{pmatrix}1&0\\-1/f&1\end{pmatrix}\begin{pmatrix}1&g\\0&1\end{pmatrix}`],
  ['Ein scharfes Bild entsteht, wenn der Bildort nicht vom Startwinkel abhängt, also das Element oben rechts verschwindet:', r`g+b-\frac{g\,b}f = 0 \;\Rightarrow\; \frac1f = \frac1g+\frac1b`],
  ['Abbildungsmaßstab mit Vorzeichen (negativ heißt umgekehrt):', r`\frac BG = 1-\frac bf = -\frac bg`],
  ['Die Brennweite folgt aus Brechzahl und Krümmungsradien (Linsenschleiferformel):', r`\frac1f = (n-1)\left(\frac1{R_1}-\frac1{R_2}\right)`]);
TH('brechung', 'Snelliussches Gesetz, Fresnelsche Formeln und Totalreflexion',
  ['An der Grenzfläche ist die Tangentialkomponente des Wellenvektors stetig:', r`k_1\sin\alpha = k_2\sin\beta \;\Rightarrow\; n_1\sin\alpha = n_2\sin\beta`],
  ['Die Stetigkeit der Felder bestimmt, wie viel reflektiert wird. Für Polarisation senkrecht und parallel zur Einfallsebene gilt', r`r_\perp = \frac{n_1\cos\alpha-n_2\cos\beta}{n_1\cos\alpha+n_2\cos\beta},\qquad r_\parallel = \frac{n_2\cos\alpha-n_1\cos\beta}{n_2\cos\alpha+n_1\cos\beta}`],
  [r`Am Brewster-Winkel verschwindet $r_\parallel$, oberhalb des Grenzwinkels wird alles reflektiert:`, r`\tan\alpha_\mathrm{B} = \frac{n_2}{n_1},\qquad \sin\alpha_\mathrm{G} = \frac{n_2}{n_1}\quad(n_1>n_2)`],
  ['Auch bei Totalreflexion dringt ein exponentiell abklingendes Feld in das dünnere Medium ein:', r`E \propto e^{-\kappa z},\qquad \kappa = \frac{2\pi}{\lambda_0}\sqrt{n_1^2\sin^2\alpha-n_2^2}`]);
TH('spalt', 'Fraunhofer-Beugung an $N$ gleichen Spalten',
  ['Im Fernfeld ist die Amplitude die Fourier-Transformierte der Spaltöffnung. Für $N$ Spalte der Breite $b$ im Abstand $d$:', r`I(\alpha) = I_0\left(\frac{\sin u}{u}\right)^2\left(\frac{\sin Nw}{N\sin w}\right)^2,\quad u = \frac{\pi b\sin\alpha}\lambda,\quad w = \frac{\pi d\sin\alpha}\lambda`],
  [r`Der zweite Faktor hat Hauptmaxima bei $d\sin\alpha=n\lambda$, der erste begrenzt sie als Einhüllende.`],
  ['Je mehr Spalte, desto schärfer die Linien. Das Auflösungsvermögen in der Ordnung $n$ ist', r`\frac{\lambda}{\Delta\lambda} = n\,N`],
  ['Die Fernfeldnäherung setzt einen großen Schirmabstand voraus:', r`L \gg \frac{(Nd)^2}{\lambda}`]);
TH('spiegel', 'Reflexion an ebenen und gekrümmten Flächen, sphärische Aberration',
  ['Das Reflexionsgesetz folgt aus dem Fermatschen Prinzip: Der Lichtweg über den Spiegel ist extremal.', r`\delta\!\int n\,\mathrm ds = 0 \;\Rightarrow\; \alpha = \alpha'`],
  [r`Ein achsenparalleler Strahl in der Höhe $h$ trifft den Kugelspiegel unter dem Winkel $\sin\beta=h/r$ und schneidet die Achse im Abstand`, r`f(h) = r-\frac r{2\cos\beta} \approx \frac r2-\frac{h^2}{4r}`],
  ['Nur achsnahe Strahlen treffen sich bei $r/2$. Die Abweichung ist die sphärische Aberration, ein Parabolspiegel vermeidet sie für achsenparalleles Licht. In paraxialer Näherung gilt', r`\frac1g+\frac1b = \frac2r`]);
TH('auge', 'Akkommodation, Fernpunkt und Brechkraft der Korrekturlinse',
  [r`Vom Gegenstand bis zur Netzhaut (Abstand $b$, Brechzahl des Glaskörpers $n'\approx1{,}34$) muss gelten`, r`D_\text{Auge} = \frac1g+\frac{n'}b`],
  [r`Das Auge kann $D$ nur um die Akkommodationsbreite $\Delta D$ ändern. Fern- und Nahpunkt hängen deshalb zusammen:`, r`\frac1{g_\text{nah}}-\frac1{g_\text{fern}} = \Delta D`],
  [r`Die Korrekturlinse bildet weit entfernte Gegenstände in den Fernpunkt ab. Ohne den Abstand zwischen Brille und Auge ist`, r`D_\text{Brille} = -\frac1{g_\text{fern}}`],
  [r`Eine Fehlbrechung $\delta D$ erzeugt bei der Pupille $p$ einen Zerstreuungskreis mit dem Sehwinkel`, r`\vartheta \approx p\;\delta D`]);
TH('lichtleiter', 'Totalreflexion, numerische Apertur und Moden der Stufenindexfaser',
  [r`Geführt werden Strahlen, die den Mantel flacher als unter dem Grenzwinkel treffen. Am Eintritt entspricht das der numerischen Apertur`, r`\mathrm{NA} = \sin\alpha_\mathrm{max} = \sqrt{n_1^2-n_2^2}`],
  [r`Wellenoptisch gibt es nur endlich viele Moden. Ihre Zahl bestimmt der Faserparameter mit dem Kernradius $a$:`, r`V = \frac{2\pi a}\lambda\,\mathrm{NA},\qquad \text{einmodig für } V<2{,}405`],
  ['In mehrmodigen Fasern laufen Strahlen verschieden lang. Ein Lichtpuls verbreitert sich auf der Länge $L$ um', r`\Delta t = \frac{L\,n_1}{c}\left(\frac{n_1}{n_2}-1\right)`]);
TH('farbmischung', 'Farbvalenzen: additive Mischung von Licht, multiplikative Wirkung von Filtern',
  ['Farbreize aus mehreren Lichtquellen addieren sich spektral:', r`\varPhi(\lambda) = \sum_i a_i\,\varPhi_i(\lambda)`],
  ['Das Auge bewertet das Spektrum mit drei Empfindlichkeitskurven. Eine Farbe ist damit ein Punkt in einem dreidimensionalen Raum:', r`X = \int\varPhi(\lambda)\,\bar x(\lambda)\,\mathrm d\lambda,\quad Y = \int\varPhi\,\bar y\,\mathrm d\lambda,\quad Z = \int\varPhi\,\bar z\,\mathrm d\lambda`],
  ['Hintereinanderliegende Filter oder Farbschichten multiplizieren dagegen ihre Transmissionsgrade:', r`\varPhi(\lambda) = \varPhi_0(\lambda)\prod_i T_i(\lambda)`]);
TH('prisma', 'Dispersion und Ablenkung im Prisma',
  [r`Für den brechenden Winkel $\varepsilon$ ist die Gesamtablenkung`, r`\delta = \alpha_1+\alpha_2-\varepsilon`],
  ['Sie ist bei symmetrischem Durchgang minimal. Daraus lässt sich die Brechzahl präzise bestimmen:', r`n = \frac{\sin\frac{\delta_\text{min}+\varepsilon}2}{\sin\frac\varepsilon2}`],
  ['Die Farben trennen sich, weil die Brechzahl von der Wellenlänge abhängt. Im Sichtbaren genügt oft die Cauchy-Formel:', r`n(\lambda) \approx A+\frac B{\lambda^2}`],
  [r`Auflösungsvermögen eines voll ausgeleuchteten Prismas mit der Basislänge $s$:`, r`\frac\lambda{\Delta\lambda} = s\left|\frac{\mathrm dn}{\mathrm d\lambda}\right|`]);
TH('laengsquer', 'Phasengeschwindigkeit transversaler und longitudinaler Wellen',
  ['Harmonische Lösung der Wellengleichung:', r`y(x,t) = A\sin(kx-\omega t),\qquad c = \frac\omega k = \lambda f`],
  ['Die Teilchen schwingen nur um ihre Ruhelage. Ihre Geschwindigkeit ist nicht die der Welle:', r`\frac{\partial y}{\partial t} = -\omega A\cos(kx-\omega t),\qquad v_\text{max} = \omega A`],
  ['Welche Ausbreitungsgeschwindigkeit sich einstellt, bestimmen Rückstellkraft und Trägheit:', r`c_\text{Seil} = \sqrt{\frac F\mu},\qquad c_\text{Stab} = \sqrt{\frac E\rho},\qquad c_\text{Gas} = \sqrt{\frac{\kappa RT}M}`],
  [r`Für Luft bei $20\,^\circ\mathrm C$ liefert die letzte Formel rund $343\ \mathrm{m/s}$.`]);
TH('beugung', 'Huygens-Fresnel-Prinzip und Beugung am Einzelspalt',
  ['Jeder Punkt der Öffnung sendet eine Elementarwelle aus. Das Feld dahinter ist ihre Überlagerung:', r`u(P) \propto \int_{-b/2}^{b/2} \frac{e^{ikr(\xi)}}{\sqrt{r(\xi)}}\,\mathrm d\xi`],
  ['In großer Entfernung ergibt sich', r`I(\alpha) = I_0\left(\frac{\sin u}u\right)^2,\qquad u = \frac{\pi b\sin\alpha}\lambda`],
  [r`Minima liegen bei $b\sin\alpha=n\lambda$. Für $b<\lambda$ gibt es keines, die Welle breitet sich dann fast halbkreisförmig aus.`],
  [r`Ob Nah- oder Fernfeld vorliegt, entscheidet die Fresnel-Zahl:`, r`F = \frac{(b/2)^2}{\lambda L},\qquad F\ll1:\ \text{Fernfeld}`]);
TH('klang', 'Fourier-Analyse periodischer Schallsignale',
  ['Jedes periodische Signal lässt sich in Grund- und Oberschwingungen zerlegen:', r`p(t) = \sum_{n=1}^\infty a_n\sin(2\pi nft+\varphi_n)`],
  ['Die Koeffizienten folgen aus der Orthogonalität der Sinusfunktionen (hier ohne Phasenverschiebung):', r`a_n = \frac2T\int_0^T p(t)\,\sin(2\pi nft)\,\mathrm dt`],
  [r`Die Tonhöhe hängt von $f$ ab, die Klangfarbe vom Spektrum $\{a_n\}$, die Lautstärke vom Schalldruckpegel mit $p_0=20\ \mathrm{\mu Pa}$:`, r`L_p = 20\,\lg\frac{p_\text{eff}}{p_0}\ \mathrm{dB}`]);
TH('farben', 'Spektrale Reflexion und Farbreiz',
  [r`Ins Auge gelangt das Produkt aus dem Spektrum der Lampe $S(\lambda)$ und dem Reflexionsgrad $R(\lambda)$ der Oberfläche:`, r`\varPhi(\lambda) = S(\lambda)\,R(\lambda)`],
  ['Die drei Zapfentypen integrieren diesen Reiz mit ihren Empfindlichkeiten:', r`L,M,S = \int S(\lambda)\,R(\lambda)\,\{\bar l,\bar m,\bar s\}(\lambda)\,\mathrm d\lambda`],
  ['Verschiedene Spektren können dieselben drei Werte ergeben (Metamerie). Deshalb sehen zwei Stoffe unter Tageslicht gleich und unter Lampenlicht verschieden aus.']);
TH('schatten', 'Zentralprojektion bei punktförmiger und ausgedehnter Lichtquelle',
  [r`Eine Punktquelle im Abstand $d$ vom Körper (Radius $R$) wirft auf den Schirm im Abstand $D$ von der Quelle einen Schatten mit dem Radius`, r`r = R\,\frac Dd`],
  [r`Eine Quelle mit dem Radius $a$ erzeugt Kernschatten und Halbschatten:`, r`r_\text{Kern} = R+(R-a)\frac{D-d}d,\qquad r_\text{Halb} = R+(R+a)\frac{D-d}d`],
  [r`Für $a>R$ läuft der Kernschatten spitz zu. Seine Länge hinter dem Körper ist`, r`\ell = \frac{d\,R}{a-R}`]);
TH('mond', 'Phasenwinkel, beleuchteter Anteil und synodischer Monat',
  [r`Von der Erde aus erscheint die Tag-Nacht-Grenze als Halbellipse. Mit dem Winkelabstand $\eta$ zur Sonne ist der beleuchtete Anteil der Mondscheibe`, r`k = \tfrac12\,(1-\cos\eta)`],
  ['Während eines Mondumlaufs läuft die Erde um die Sonne weiter. Von Neumond zu Neumond vergeht deshalb mehr Zeit als für einen Umlauf gegenüber den Sternen:', r`\frac1{T_\text{syn}} = \frac1{T_\text{sid}}-\frac1{T_\text{Erde}},\qquad T_\text{sid} = 27{,}32\ \mathrm d \;\Rightarrow\; T_\text{syn} = 29{,}53\ \mathrm d`]);
TH('finsternis', 'Länge des Kernschattens und Bedingungen für totale Finsternisse',
  ['Aus ähnlichen Dreiecken folgt die Länge des Kernschattens des Mondes:', r`\ell = \frac{d_\mathrm{S}\,R_\mathrm{M}}{R_\mathrm{S}-R_\mathrm{M}} \approx 3{,}74\cdot10^5\ \mathrm{km}`],
  [r`Der Mond ist zwischen $3{,}56\cdot10^5$ und $4{,}07\cdot10^5\ \mathrm{km}$ entfernt. Je nach Abstand erreicht der Kernschatten die Erde (total) oder nicht (ringförmig).`],
  [r`Der Kernschatten der Erde ist rund $1{,}38\cdot10^6\ \mathrm{km}$ lang und am Ort des Mondes noch deutlich breiter als dieser. Weil die Mondbahn um etwa $5{,}1^\circ$ geneigt ist, gibt es trotzdem nicht jeden Monat eine Finsternis.`]);
TH('polarisation', 'Projektion der Feldstärke, Gesetz von Malus und Jones-Formalismus',
  ['Ein idealer Polarisator lässt nur die Feldkomponente längs seiner Durchlassrichtung durch:', r`E' = E\cos\alpha \;\Rightarrow\; I = I_0\cos^2\alpha`],
  [r`Als Projektionsoperator (Jones-Matrix) für die Richtung $\vartheta$:`, r`P(\vartheta) = \begin{pmatrix}\cos^2\vartheta&\sin\vartheta\cos\vartheta\\\sin\vartheta\cos\vartheta&\sin^2\vartheta\end{pmatrix}`],
  [r`Projektionen vertauschen im Allgemeinen nicht. Ein Zwischenfilter unter $\beta$ lässt daher Licht durch gekreuzte Filter, bei $\beta=45^\circ$ ein Viertel:`, r`I = I_0\,\cos^2\beta\,\cos^2(\alpha-\beta)`]);

// ---------- Elektrizität und Magnetismus ----------
TH('efeld', 'Superposition, Potential und Gaußsches Gesetz',
  ['Die Felder ruhender Punktladungen addieren sich:', r`\vec E(\vec r) = \frac1{4\pi\varepsilon_0}\sum_i Q_i\,\frac{\vec r-\vec r_i}{|\vec r-\vec r_i|^3}`],
  ['Das elektrostatische Feld ist wirbelfrei und besitzt ein Potential. Äquipotentiallinien stehen deshalb senkrecht auf den Feldlinien:', r`\vec E = -\nabla\varphi,\qquad \varphi(\vec r) = \frac1{4\pi\varepsilon_0}\sum_i\frac{Q_i}{|\vec r-\vec r_i|}`],
  ['Quellen des Feldes sind die Ladungen:', r`\nabla\cdot\vec E = \frac\varrho{\varepsilon_0},\qquad \oint\vec E\cdot\mathrm d\vec A = \frac{Q_\text{innen}}{\varepsilon_0}`]);
TH('fadenstrahl', 'Lorentzkraft, spezifische Ladung und Geschwindigkeitsfilter',
  ['Bewegungsgleichung eines geladenen Teilchens:', r`m\dot{\vec v} = q\,(\vec E+\vec v\times\vec B)`],
  ['Ohne elektrisches Feld ändert sich nur die Richtung der Geschwindigkeit. Aus Zentripetalkraft und Beschleunigungsspannung folgt', r`\frac{mv^2}r = evB,\quad eU = \tfrac12mv^2 \;\Rightarrow\; \frac em = \frac{2U}{r^2B^2}`],
  [r`In gekreuzten Feldern bleiben Teilchen mit $v=E/B$ unabgelenkt.`],
  [r`Die nichtrelativistische Rechnung ist gerechtfertigt, denn bei $U=200\ \mathrm V$ beträgt $v/c$ nur etwa $0{,}03$.`]);
TH('kondensator', 'Relaxation im $RC$-Glied und Energiebilanz',
  [r`Maschenregel beim Laden mit $I=\dot Q$:`, r`U_0 = R\,\dot Q+\frac QC`],
  [r`Lösung der linearen Differentialgleichung für $Q(0)=0$:`, r`U_C(t) = U_0\left(1-e^{-t/\tau}\right),\quad I(t) = \frac{U_0}R\,e^{-t/\tau},\quad \tau = RC`],
  [r`Die Quelle liefert $CU_0^2$, davon bleibt genau die Hälfte im Kondensator. Der Rest wird im Widerstand zu Wärme, unabhängig von $R$:`, r`W_R = \int_0^\infty RI^2\,\mathrm dt = \tfrac12CU_0^2`]);
TH('ladung', 'Coulomb-Gesetz und Gleichgewicht zweier Pendelkugeln',
  ['Kraft zwischen zwei Punktladungen:', r`F_\mathrm{C} = \frac1{4\pi\varepsilon_0}\,\frac{Q_1Q_2}{r^2}`],
  [r`Eine am Faden aufgehängte Kugel stellt sich so ein, dass Faden, Gewichts- und Coulomb-Kraft im Gleichgewicht sind:`, r`\tan\vartheta = \frac{F_\mathrm{C}}{mg}`],
  [r`Da $r$ selbst von $\vartheta$ abhängt, ist die Gleichung nichtlinear. Bei leitenden Kugeln verschiebt Influenz außerdem die Ladungen, das Punktladungsgesetz gilt dann nur für große Abstände.`]);
TH('stromkreis', 'Ladungstransport im Drude-Modell und elektrische Leistung',
  ['Leitungselektronen werden vom Feld beschleunigt und durch Stöße gebremst. Im Mittel stellt sich eine Driftgeschwindigkeit ein:', r`\vec j = \sigma\vec E,\qquad \sigma = \frac{n\,e^2\tau}m`],
  [r`Sie ist sehr klein. Für $1\ \mathrm A$ in einem Kupferdraht mit $1\ \mathrm{mm^2}$ Querschnitt:`, r`v_\mathrm{D} = \frac I{neA} \approx 0{,}07\ \mathrm{mm/s}`],
  ['Im Verbraucher wird die Leistung', r`P = U\,I = R\,I^2`],
  ['umgesetzt. Bei Wechselspannung zählen die Effektivwerte:', r`U_\text{eff} = \frac{\hat U}{\sqrt2}`]);
TH('schaltung', 'Kirchhoffsche Regeln und Ersatzwiderstände',
  ['Ladungserhaltung im Knoten und Wirbelfreiheit des Feldes in der Masche:', r`\sum_k I_k = 0,\qquad \sum_k U_k = 0`],
  ['Reihenschaltung mit Spannungsteiler:', r`R = \sum_i R_i,\qquad \frac{U_i}{U} = \frac{R_i}{R}`],
  ['Parallelschaltung mit Stromteiler:', r`\frac1R = \sum_i\frac1{R_i},\qquad \frac{I_i}{I} = \frac{R}{R_i}`]);
TH('kennlinie', 'Gleichstromwiderstand, differentieller Widerstand und nichtlineare Bauteile',
  ['Bei gekrümmter Kennlinie muss man zwei Größen unterscheiden:', r`R = \frac UI,\qquad r = \frac{\mathrm dU}{\mathrm dI}`],
  ['Der Widerstand von Metallen steigt mit der Temperatur:', r`R(T) \approx R_0\left[1+\alpha\,(T-T_0)\right]`],
  [r`Der Glühdraht gibt seine Leistung fast nur als Strahlung ab, $UI\propto T^4$. Mit $R\propto T$ ergibt sich näherungsweise`, r`I \propto U^{3/5}`]);
TH('solarzelle', 'Kennlinie der beleuchteten Diode, Arbeitspunkt und Füllfaktor',
  ['Das Licht erzeugt einen Photostrom, dem der Diodenstrom entgegenwirkt:', r`I(U) = I_\mathrm{Ph}-I_0\left(e^{eU/(nk_\mathrm{B}T)}-1\right)`],
  ['Leerlaufspannung und Kurzschlussstrom:', r`U_\mathrm{oc} = \frac{nk_\mathrm{B}T}e\ln\!\left(\frac{I_\mathrm{Ph}}{I_0}+1\right),\qquad I_\mathrm{sc} = I_\mathrm{Ph}`],
  ['Am Punkt maximaler Leistung (MPP) gilt', r`\frac{\mathrm d(UI)}{\mathrm dU} = 0,\qquad \mathrm{FF} = \frac{P_\text{max}}{U_\mathrm{oc}\,I_\mathrm{sc}}`],
  [r`Für eine einzelne Halbleiterschicht liegt die theoretische Obergrenze des Wirkungsgrads bei rund $33\,\%$ (Shockley-Queisser-Grenze).`]);
TH('hoehenmodell', 'Elektrisches Potential und Spannung als Potentialdifferenz',
  ['Im elektrostatischen Feld hängt die Arbeit an einer Ladung nicht vom Weg ab:', r`\oint\vec E\cdot\mathrm d\vec s = 0 \;\Rightarrow\; \vec E = -\nabla\varphi`],
  ['Die Spannung zwischen zwei Punkten ist die Potentialdifferenz und damit die Energie je Ladung:', r`U_{AB} = \varphi_A-\varphi_B = \frac{\Delta E}Q`],
  ['Ein Umlauf führt auf das Ausgangspotential zurück. Was die Batterie zuführt, geben die Widerstände ab:', r`U = I R_1+I R_2,\qquad P = U I`]);
TH('wirkungsgrad', 'Energiebilanz und thermodynamische Obergrenze',
  ['Nach dem ersten Hauptsatz geht keine Energie verloren, sie wird nur entwertet:', r`E_\text{zu} = E_\text{nutz}+E_\text{ab},\qquad \eta = \frac{E_\text{nutz}}{E_\text{zu}}`],
  ['Bei mehreren Wandlern hintereinander multiplizieren sich die Wirkungsgrade:', r`\eta = \prod_i\eta_i`],
  ['Für Wärmekraftmaschinen setzt der zweite Hauptsatz eine Grenze, die nur von den Temperaturen abhängt:', r`\eta_\mathrm{C} = 1-\frac{T_\text{kalt}}{T_\text{warm}}`]);
TH('magnet', 'Ferromagnetismus in Molekularfeldnäherung',
  [r`Jedes magnetische Moment $\mu$ spürt außer dem äußeren Feld auch die Magnetisierung seiner Umgebung:`, r`B_\text{eff} = B+\lambda M`],
  ['Im thermischen Gleichgewicht ergibt sich für zwei mögliche Orientierungen eine Selbstkonsistenzgleichung:', r`\frac M{M_\mathrm{S}} = \tanh\!\left(\frac{\mu\,(B+\lambda M)}{k_\mathrm{B}T}\right)`],
  [r`Unterhalb der Curie-Temperatur hat sie auch für $B=0$ eine Lösung $M\neq0$. Für Eisen ist $T_\mathrm{C}=1043\ \mathrm K$:`, r`T_\mathrm{C} = \frac{\lambda\,\mu\,M_\mathrm{S}}{k_\mathrm{B}}`]);
TH('stabmagnet', 'Dipolfeld und Drehmoment auf eine Kompassnadel',
  [r`In großer Entfernung wirkt jeder Magnet wie ein Dipol mit dem Moment $\vec m$:`, r`\vec B(\vec r) = \frac{\mu_0}{4\pi}\,\frac{3(\vec m\cdot\hat r)\,\hat r-\vec m}{r^3}`],
  ['Es gibt keine magnetischen Ladungen. Feldlinien sind geschlossen:', r`\nabla\cdot\vec B = 0`],
  ['Auf die Nadel wirkt ein Drehmoment, bis sie in Feldrichtung zeigt:', r`\vec M = \vec m_\mathrm{N}\times\vec B`],
  [r`Für das Dipolfeld der Erde hängt die Inklination $I$ von der magnetischen Breite $\beta$ ab:`, r`\tan I = 2\tan\beta`]);
TH('leiterschaukel', 'Von der Lorentzkraft zur Kraft auf einen stromdurchflossenen Leiter',
  [r`Summiert man die Lorentzkraft über alle Leitungselektronen im Drahtstück der Länge $l$, bleibt die Stromstärke übrig:`, r`F = N e\,v_\mathrm{D}B = (nAl)\,e\,v_\mathrm{D}B = I\,l\,B`],
  ['Allgemein, für beliebige Richtungen und Felder:', r`\vec F = I\int\mathrm d\vec s\times\vec B`],
  ['Die Schaukel kommt dort zur Ruhe, wo Magnetkraft und Gewichtskraft zusammen in Richtung der Aufhängung zeigen:', r`\tan\vartheta = \frac{B\,I\,l}{mg}`]);
TH('motor', 'Drehmoment, Gegenspannung und Drehzahlkennlinie',
  [r`Drehmoment auf eine Spule mit $n$ Windungen der Fläche $A$:`, r`M = n\,I\,A\,B\,\sin\varphi`],
  [r`Der Kommutator richtet es gleich. Gemittelt ist $M = k\,I$ und die induzierte Gegenspannung $U_\text{ind} = k\,\omega$:`, r`U = R\,I+k\,\omega`],
  ['Daraus folgt die lineare Kennlinie des Gleichstrommotors mit Leerlaufdrehzahl $U/k$:', r`M(\omega) = \frac kR\,(U-k\,\omega)`],
  ['Blockiert der Motor, fehlt die Gegenspannung, und der Strom erreicht seinen Höchstwert $U/R$.']);
TH('induktion', 'Induktionsgesetz und Lenzsche Regel',
  [r`Ein sich ändernder magnetischer Fluss $\varPhi=\int\vec B\cdot\mathrm d\vec A$ erzeugt eine Spannung:`, r`U_\text{ind} = -n\,\frac{\mathrm d\varPhi}{\mathrm dt}`],
  ['Dahinter steht für ruhende Leiter die Maxwell-Gleichung', r`\nabla\times\vec E = -\frac{\partial\vec B}{\partial t}`],
  ['Das Vorzeichen drückt die Energieerhaltung aus: Der Induktionsstrom hemmt seine Ursache.'],
  ['Das Zeitintegral der Spannung hängt nicht davon ab, wie schnell der Magnet bewegt wird:', r`\int U_\text{ind}\,\mathrm dt = -n\,\Delta\varPhi`]);
TH('generator', 'Drehende Spule im homogenen Magnetfeld',
  ['Der Fluss durch die Spule ändert sich mit dem Drehwinkel:', r`\varPhi(t) = B A\cos\omega t`],
  ['Ableiten ergibt eine sinusförmige Wechselspannung:', r`U(t) = nBA\,\omega\sin\omega t,\qquad \hat U = nBA\,\omega`],
  ['Effektivwert und, mit Kommutator, Mittelwert der gleichgerichteten Spannung:', r`U_\text{eff} = \frac{\hat U}{\sqrt2},\qquad \overline{|U|} = \frac2\pi\,\hat U`],
  ['Die abgegebene elektrische Leistung muss als Drehmoment zugeführt werden:', r`M = \frac{U I}\omega`]);
TH('trafo', 'Gemeinsamer Fluss, Übersetzung und transformierte Last',
  ['Beide Spulen umschließen denselben magnetischen Fluss:', r`U_1 = n_1\,\dot\varPhi,\quad U_2 = n_2\,\dot\varPhi \;\Rightarrow\; \frac{U_1}{U_2} = \frac{n_1}{n_2}`],
  ['Ohne Verluste ist die Leistung auf beiden Seiten gleich:', r`U_1I_1 = U_2I_2 \;\Rightarrow\; \frac{I_1}{I_2} = \frac{n_2}{n_1}`],
  [r`Von der Primärseite aus erscheint die Last $R$ verändert:`, r`R' = \left(\frac{n_1}{n_2}\right)^2R`],
  [r`Bei Gleichspannung ist $\dot\varPhi=0$, es wird nichts übertragen. Reale Transformatoren verlieren Leistung durch Drahtwiderstand, Wirbelströme und Hysterese.`]);
TH('diode', 'pn-Übergang: Raumladungszone und Shockley-Gleichung',
  ['Elektronen und Löcher diffundieren über die Grenze, bis das Feld der zurückbleibenden Ionen sie aufhält. Es entsteht die Diffusionsspannung', r`U_\mathrm{D} = \frac{k_\mathrm{B}T}e\ln\frac{N_\mathrm{A}N_\mathrm{D}}{n_\mathrm{i}^2}`],
  ['Eine äußere Spannung verändert die Breite der ladungsträgerarmen Zone:', r`w = \sqrt{\frac{2\varepsilon}e\left(\frac1{N_\mathrm{A}}+\frac1{N_\mathrm{D}}\right)(U_\mathrm{D}-U)}`],
  ['Der Strom wächst in Durchlassrichtung exponentiell und ist in Sperrrichtung winzig:', r`I = I_\mathrm{S}\left(e^{eU/(nk_\mathrm{B}T)}-1\right)`]);
TH('transistor', 'Bipolartransistor: Stromverstärkung, Steuerkennlinie, Sättigung',
  ['Die Basis ist dünn. Fast alle vom Emitter kommenden Elektronen erreichen den Kollektor:', r`I_\mathrm{E} = I_\mathrm{B}+I_\mathrm{C},\qquad I_\mathrm{C} = B\,I_\mathrm{B}`],
  [r`Gesteuert wird über die Basis-Emitter-Spannung, mit $U_T=k_\mathrm{B}T/e\approx25\ \mathrm{mV}$:`, r`I_\mathrm{C} = I_\mathrm{S}\,e^{U_\mathrm{BE}/U_T}`],
  ['Mehr Strom, als der Lastwiderstand zulässt, kann nicht fließen. Der Transistor ist dann gesättigt und arbeitet als geschlossener Schalter:', r`I_\mathrm{C} \le \frac{U-U_\mathrm{CE,sat}}{R_\mathrm{L}}`]);
TH('energienetz', 'Erzeugung, Speicherung und Last im Tagesverlauf',
  ['Erzeugung und Verbrauch müssen in jedem Augenblick übereinstimmen:', r`P_\text{Wind}+P_\text{Solar}+P_\text{Gas}+P_\text{Speicher} = P_\text{Last}`],
  [r`Windleistung wächst mit der dritten Potenz der Windgeschwindigkeit. Der Leistungsbeiwert ist durch das Betzsche Gesetz begrenzt:`, r`P = \tfrac12\,\rho A\,c_P\,v^3,\qquad c_P \le \tfrac{16}{27} \approx 0{,}593`],
  [r`Ein Ungleichgewicht $\Delta P$ ändert die Netzfrequenz. Die Schwungmassen der Generatoren (Trägheitskonstante $H$, Nennleistung $S$) bestimmen, wie schnell:`, r`\frac{\mathrm df}{\mathrm dt} = \frac{f_0}{2H}\,\frac{\Delta P}{S}`]);
TH('fernleitung', 'Leitungsverluste in Abhängigkeit von der Übertragungsspannung',
  [r`Leitungswiderstand für Länge $l$ und Querschnitt $A$:`, r`R = \varrho\,\frac lA`],
  ['Bei fester übertragener Leistung sinkt der Strom mit der Spannung, die Verluste sinken quadratisch:', r`I = \frac PU \;\Rightarrow\; \frac{P_\mathrm{V}}P = \frac{P\,R}{U^2}`],
  [r`Im Drehstromnetz verteilt sich der Strom auf drei Leiter. Mit der Spannung $U$ zwischen den Leitern gilt`, r`P = \sqrt3\,U I\cos\varphi,\qquad P_\mathrm{V} = 3I^2R`]);
TH('platte', 'Homogenes Feld, Kapazität und Energiedichte',
  [r`Der Gaußsche Satz liefert für große Platten mit der Flächenladung $\sigma=Q/A$`, r`E = \frac\sigma{\varepsilon_0\varepsilon_\mathrm{r}},\qquad U = E\,d`],
  ['Daraus folgt die Kapazität. Ein Dielektrikum schwächt das Feld und erhöht sie:', r`C = \frac QU = \varepsilon_0\varepsilon_\mathrm{r}\,\frac Ad`],
  ['Die Energie steckt im Feld:', r`W = \tfrac12CU^2 = \tfrac12\,\varepsilon_0\varepsilon_\mathrm{r}E^2\cdot Ad`],
  [r`Zieht man die Platten auseinander, sinkt $W$ bei angeschlossener Quelle ($U$ konstant) und steigt bei getrennter Quelle ($Q$ konstant). Die Anziehungskraft ist`, r`F = \tfrac12\,Q\,E`]);
TH('querfeld', 'Ablenkung im homogenen Querfeld (Elektronenstrahlröhre)',
  ['Geschwindigkeit nach der Beschleunigungsspannung:', r`v_0 = \sqrt{\frac{2eU_\mathrm{B}}m}`],
  [r`Zwischen den Platten (Länge $l$, Abstand $d$) wirkt eine konstante Querkraft, die Bahn ist eine Parabel:`, r`y = \frac12\,\frac{eU_y}{md}\left(\frac l{v_0}\right)^2 = \frac{U_y\,l^2}{4\,d\,U_\mathrm{B}}`],
  ['Danach fliegt das Elektron geradlinig weiter, als käme es aus der Plattenmitte. Auf einem Schirm im Abstand $s$ hinter den Platten:', r`Y = \frac{U_y\,l}{2\,d\,U_\mathrm{B}}\left(s+\frac l2\right)`],
  [r`Ladung und Masse kürzen sich heraus. Zur Bestimmung von $e/m$ braucht man deshalb ein Magnetfeld.`]);
TH('massenspek', 'Geschwindigkeitsfilter und Massentrennung im Magnetfeld',
  [r`Durch den Filter gelangen nur Ionen, bei denen sich elektrische und magnetische Kraft aufheben:`, r`qE = qvB_1 \;\Rightarrow\; v = \frac E{B_1}`],
  ['Im zweiten Magnetfeld beschreiben sie Halbkreise. Der Radius ist proportional zur Masse:', r`r = \frac{m\,v}{q\,B_2} \;\Rightarrow\; m = \frac{q\,B_1B_2\,r}{E}`],
  ['Isotope treffen im Abstand des doppelten Radiusunterschieds auf. Daraus ergibt sich das Auflösungsvermögen:', r`\Delta x = \frac{2v}{qB_2}\,\Delta m,\qquad \frac m{\Delta m} = \frac r{\Delta r}`]);
TH('hall', 'Hall-Spannung, Ladungsträgerdichte und Vorzeichen der Träger',
  ['Die Lorentzkraft verschiebt Ladungen zum Rand, bis das elektrische Querfeld sie ausgleicht:', r`e\,\frac{U_\mathrm{H}}b = e\,v_\mathrm{D}B`],
  [r`Mit $I = n\,e\,v_\mathrm{D}\,b\,d$ fällt die Breite $b$ heraus:`, r`U_\mathrm{H} = R_\mathrm{H}\,\frac{I\,B}d,\qquad R_\mathrm{H} = \frac1{n\,e}`],
  ['Das Vorzeichen verrät, ob Elektronen oder Löcher den Strom tragen. Bei beiden Sorten zugleich zählen auch die Beweglichkeiten:', r`R_\mathrm{H} = \frac{p\,\mu_p^2-n\,\mu_n^2}{e\,(p\,\mu_p+n\,\mu_n)^2}`],
  ['In sehr dünnen Schichten, bei tiefen Temperaturen und starken Feldern ist der Hall-Widerstand quantisiert:', r`R_{xy} = \frac h{\nu e^2},\qquad \frac h{e^2} \approx 25{,}8\ \mathrm{k\Omega}`]);
TH('zyklotron', 'Resonanzbedingung, Endenergie und relativistische Grenze',
  ['Die Umlaufdauer hängt nicht von der Geschwindigkeit ab:', r`\frac{mv^2}r = evB \;\Rightarrow\; \omega = \frac{eB}m`],
  [r`Eine Wechselspannung mit dieser Frequenz beschleunigt zweimal je Umlauf. Die Endenergie begrenzt der Radius $R$ der Elektroden:`, r`E_\text{max} = \frac{(eBR)^2}{2m}`],
  ['Bei höheren Energien nimmt die Umlauffrequenz ab, und die Teilchen geraten außer Takt:', r`\omega = \frac{eB}{\gamma\,m},\qquad \gamma = 1+\frac{E_\text{kin}}{mc^2}`],
  ['Synchrozyklotrone passen deshalb die Frequenz an, Isochronzyklotrone lassen das Feld nach außen zunehmen.']);
TH('selbstinduktion', 'Einschaltvorgang im $RL$-Glied',
  ['Eine Stromänderung induziert in der Spule selbst eine Gegenspannung:', r`U = R\,I+L\,\frac{\mathrm dI}{\mathrm dt}`],
  ['Der Strom steigt deshalb verzögert an:', r`I(t) = \frac UR\left(1-e^{-t/\tau}\right),\qquad \tau = \frac LR`],
  [r`Induktivität einer langen Spule und Energie ihres Magnetfelds:`, r`L = \mu_0\mu_\mathrm{r}\,\frac{n^2A}l,\qquad W = \tfrac12LI^2`],
  [r`Unterbricht man den Strom schnell, wird $|L\,\mathrm dI/\mathrm dt|$ sehr groß. Eine Freilaufdiode schützt Schaltungen vor dieser Spannungsspitze.`]);
TH('schwingkreis', 'Gedämpfte elektromagnetische Schwingung',
  [r`Maschenregel mit $I=\dot Q$:`, r`L\,\ddot Q+R\,\dot Q+\frac QC = 0`],
  ['Bei schwacher Dämpfung schwingt die Ladung mit abnehmender Amplitude:', r`Q(t) \approx Q_0\,e^{-\delta t}\cos\omega t,\qquad \delta = \frac R{2L},\quad \omega = \sqrt{\frac1{LC}-\delta^2}`],
  [r`Elektrische und magnetische Energie wechseln sich ab, der Widerstand entzieht laufend Energie:`, r`\frac{\mathrm d}{\mathrm dt}\left(\frac{Q^2}{2C}+\frac{LI^2}2\right) = -R\,I^2`],
  [r`Ab $R = 2\sqrt{L/C}$ gibt es keine Schwingung mehr (aperiodischer Grenzfall). Die Güte ist`, r`G = \frac1R\sqrt{\frac LC}`]);
TH('zeiger', 'Komplexe Impedanz, Phasenverschiebung und Wirkleistung',
  [r`Mit $U = \hat U e^{i\omega t}$ wird aus Ableitungen eine Multiplikation mit $i\omega$. Für die Reihenschaltung gilt`, r`\underline Z = R+i\left(\omega L-\frac1{\omega C}\right)`],
  ['Betrag und Phase der Impedanz:', r`Z = \sqrt{R^2+\left(\omega L-\frac1{\omega C}\right)^2},\qquad \tan\varphi = \frac{\omega L-\frac1{\omega C}}R`],
  ['Im zeitlichen Mittel nimmt nur der Widerstand Leistung auf:', r`P = U_\text{eff}\,I_\text{eff}\cos\varphi`],
  [r`Bei $\omega_0=1/\sqrt{LC}$ heben sich die Blindwiderstände auf, der Strom ist maximal und in Phase mit der Spannung.`]);
TH('dipol', 'Abstrahlung eines schwingenden elektrischen Dipols',
  [r`Im Fernfeld ($r\gg\lambda$) eines Dipols $p(t)=p_0\cos\omega t$ ist die Feldstärke`, r`E(r,\vartheta,t) = -\frac{p_0\,\omega^2}{4\pi\varepsilon_0c^2}\,\frac{\sin\vartheta}r\,\cos\!\left(\omega\left(t-\frac rc\right)\right)`],
  [r`In Richtung der Dipolachse wird nichts abgestrahlt, die Intensität ist proportional zu $\sin^2\vartheta/r^2$. Die gesamte mittlere Leistung wächst mit $\omega^4$:`, r`P = \frac{p_0^2\,\omega^4}{12\pi\varepsilon_0c^3}`],
  [r`Im Nahfeld ($r\ll\lambda/2\pi$) überwiegt das Feld des ruhenden Dipols, das mit $1/r^3$ abfällt. Eine Stabantenne ist in Resonanz bei`, r`l \approx \frac\lambda2`]);
TH('emwelle', 'Ebene Welle als Lösung der Maxwell-Gleichungen',
  ['Im Vakuum lassen sich die Maxwell-Gleichungen zu Wellengleichungen zusammenfassen:', r`\nabla^2\vec E = \mu_0\varepsilon_0\,\frac{\partial^2\vec E}{\partial t^2},\qquad c = \frac1{\sqrt{\mu_0\varepsilon_0}}`],
  [r`Die Felder stehen senkrecht aufeinander und zur Ausbreitungsrichtung $\hat k$ und schwingen in Phase:`, r`\vec B = \frac1c\,\hat k\times\vec E`],
  ['Energietransport und mittlere Intensität:', r`\vec S = \frac1{\mu_0}\,\vec E\times\vec B,\qquad I = \tfrac12\,\varepsilon_0c\,E_0^2`]);
TH('emspektrum', 'Frequenz, Wellenlänge und Photonenenergie über viele Größenordnungen',
  ['Im Vakuum gilt für jede elektromagnetische Welle', r`c = \lambda f,\qquad E = h f = \frac{hc}\lambda`],
  [r`Merkhilfe für die Umrechnung:`, r`E \approx \frac{1240\ \mathrm{eV\,nm}}\lambda`],
  [r`Danach reicht die Photonenenergie von rund $1\ \mathrm{\mu eV}$ bei $\lambda=1\ \mathrm m$ bis über $1\ \mathrm{MeV}$ bei $\lambda=1\ \mathrm{pm}$. Erst ab einigen Elektronvolt können Photonen Atome ionisieren. Thermische Strahlung hat ihr Maximum bei`, r`\lambda_\text{max} = \frac{2{,}898\ \mathrm{mm\,K}}T`]);

// ---------- Wärme und Teilchen ----------
TH('gas', 'Kinetische Gastheorie und Maxwell-Verteilung',
  ['Der Druck ist der Impulsübertrag der Teilchen auf die Wand:', r`p = \frac13\,\frac NV\,m\,\overline{v^2}`],
  ['Der Vergleich mit dem Gasgesetz verknüpft Temperatur und mittlere kinetische Energie:', r`pV = Nk_\mathrm{B}T \;\Rightarrow\; \tfrac12m\overline{v^2} = \tfrac32k_\mathrm{B}T`],
  ['Die Beträge der Geschwindigkeiten sind verteilt nach', r`f(v) = 4\pi\left(\frac m{2\pi k_\mathrm{B}T}\right)^{3/2}v^2\,e^{-mv^2/(2k_\mathrm{B}T)}`],
  ['Wahrscheinlichste, mittlere und quadratisch gemittelte Geschwindigkeit:', r`\sqrt{\frac{2k_\mathrm{B}T}m} \;<\; \sqrt{\frac{8k_\mathrm{B}T}{\pi m}} \;<\; \sqrt{\frac{3k_\mathrm{B}T}m}`]);
TH('dichte', 'Dichtebestimmung und Fortpflanzung der Messunsicherheit',
  ['Bei homogenen Körpern ist die Dichte', r`\rho = \frac mV`],
  ['Sind die Unsicherheiten von Masse und Volumen unabhängig, addieren sich ihre relativen Werte quadratisch:', r`\frac{\Delta\rho}\rho = \sqrt{\left(\frac{\Delta m}m\right)^2+\left(\frac{\Delta V}V\right)^2}`],
  [r`Meist begrenzt die Ablesung am Messzylinder das Ergebnis. Genauer ist die hydrostatische Wägung, bei der man die scheinbare Masse $m'$ des eingetauchten Körpers misst:`, r`\rho = \rho_\mathrm{F}\,\frac m{m-m'}`]);
TH('aggregat', 'Zwischenmolekulares Potential und Phasenübergänge',
  ['Anziehung auf mittlere und Abstoßung auf kurze Entfernung beschreibt näherungsweise das Lennard-Jones-Potential:', r`V(r) = 4\varepsilon\left[\left(\frac\sigma r\right)^{12}-\left(\frac\sigma r\right)^6\right],\qquad r_\text{min} = 2^{1/6}\,\sigma`],
  [r`Entscheidend ist das Verhältnis von thermischer Energie zu Bindungsenergie: Für $k_\mathrm{B}T\ll\varepsilon$ bleibt der Stoff fest, für $k_\mathrm{B}T\gg\varepsilon$ ist er gasförmig.`],
  [r`Die Grenzlinien zwischen den Phasen folgen der Gleichung von Clausius und Clapeyron ($L$ Umwandlungswärme, $\Delta V$ Volumenänderung):`, r`\frac{\mathrm dp}{\mathrm dT} = \frac L{T\,\Delta V}`]);
TH('schmelzen', 'Latente Wärme und Heizkurve',
  [r`Bei konstanter Heizleistung $P$ steigt die Temperatur innerhalb einer Phase linear:`, r`P = m\,c\,\frac{\mathrm dT}{\mathrm dt}`],
  [r`Während der Umwandlung fließt die Energie in das Lösen von Bindungen. Die Temperatur bleibt konstant für die Dauer`, r`\Delta t = \frac{m\,L}P`],
  [r`Beide Phasen haben dort dieselbe freie Enthalpie. Beim Schmelzen von Eis nimmt die Entropie zu um`, r`\frac{\Delta S}m = \frac{L_\mathrm{S}}T = \frac{334\ \mathrm{kJ/kg}}{273\ \mathrm K} \approx 1{,}22\ \mathrm{\frac{kJ}{kg\,K}}`]);
TH('druckausgleich', 'Effusion, Relaxation und Entropie',
  [r`Durch eine Öffnung der Fläche $A$ treten je Sekunde`, r`\dot N = \tfrac14\,\frac NV\,\bar v\,A`],
  [r`Teilchen. Für zwei gleiche Kammern mit je dem Volumen $V$ klingt der Unterschied exponentiell ab:`, r`N_1-N_2 \propto e^{-t/\tau},\qquad \tau = \frac{2V}{\bar v\,A}`],
  [r`Umkehrbar wäre der Vorgang durchaus, nur extrem unwahrscheinlich. Alle $N$ Teilchen in einer bestimmten Hälfte findet man mit der Wahrscheinlichkeit`, r`w = 2^{-N},\qquad \Delta S = Nk_\mathrm{B}\ln2`]);
TH('waermekapazitaet', 'Spezifische Wärmekapazität und Freiheitsgrade',
  ['Die Wärmekapazität gibt an, wie stark die innere Energie mit der Temperatur wächst:', r`C_V = \left(\frac{\partial U}{\partial T}\right)_V,\qquad \Delta E = c\,m\,\Delta T`],
  [r`In einem Festkörper trägt jedes Atom sechs Freiheitsgrade zu je $\tfrac12k_\mathrm{B}T$. Bei genügend hoher Temperatur gilt die Regel von Dulong und Petit mit der molaren Masse $M$:`, r`c \approx \frac{3R}M`],
  ['Wasser liegt weit über diesem Wert, weil beim Erwärmen zusätzlich Wasserstoffbrücken gelöst werden. Mischt man zwei Stoffe, stellt sich ein', r`T = \frac{m_1c_1T_1+m_2c_2T_2}{m_1c_1+m_2c_2}`]);
TH('waermeleitung', 'Fouriersches Gesetz und Wärmeleitungsgleichung',
  ['Wärme fließt entgegen dem Temperaturgefälle:', r`\vec j = -\lambda\,\nabla T`],
  ['Mit der Energieerhaltung folgt eine Diffusionsgleichung:', r`\frac{\partial T}{\partial t} = a\,\frac{\partial^2T}{\partial x^2},\qquad a = \frac\lambda{\rho\,c}`],
  [r`Eine Störung braucht für die Strecke $L$ eine Zeit, die quadratisch wächst:`, r`t \sim \frac{L^2}a`],
  [r`Im stationären Zustand ist das Temperaturprofil linear, und es fließt der Wärmestrom`, r`\dot Q = \lambda\,A\,\frac{\Delta T}L`]);
TH('konvektion', 'Auftriebsströmung und Rayleigh-Zahl',
  ['Warme Luft dehnt sich aus und ist leichter:', r`\rho(T) \approx \rho_0\left[1-\beta\,(T-T_0)\right]`],
  ['In der Boussinesq-Näherung geht dieser Dichteunterschied nur in den Auftrieb ein:', r`\frac{\partial\vec v}{\partial t}+(\vec v\cdot\nabla)\vec v = -\frac{\nabla p}{\rho_0}+\nu\nabla^2\vec v+g\beta\,(T-T_0)\,\vec e_z`],
  ['Ob eine Strömung einsetzt, entscheidet das Verhältnis von Auftrieb zu Zähigkeit und Wärmeleitung. Zwischen zwei waagrechten Platten liegt die Schwelle bei', r`\mathrm{Ra} = \frac{g\,\beta\,\Delta T\,L^3}{\nu\,a} > 1708`],
  [r`In einem Wohnraum ist $\mathrm{Ra}\sim10^{10}$, die Luft strömt dort immer und meist turbulent.`]);
TH('treibhaus', 'Strahlungsgleichgewicht im Ein-Schicht-Modell',
  [r`Die Erde fängt Sonnenlicht auf der Fläche $\pi R^2$ auf und strahlt über $4\pi R^2$ ab. Eine Schicht mit dem Emissionsgrad $\varepsilon$ nimmt Wärmestrahlung des Bodens auf und strahlt nach oben und unten gleich viel ab:`, r`\varepsilon\,\sigma T_\mathrm{B}^4 = 2\,\varepsilon\,\sigma T_\mathrm{A}^4`],
  ['Bilanz am oberen Rand der Atmosphäre:', r`\frac S4\,(1-\alpha) = (1-\varepsilon)\,\sigma T_\mathrm{B}^4+\varepsilon\,\sigma T_\mathrm{A}^4`],
  ['Elimination der Schichttemperatur:', r`T_\mathrm{B} = \left(\frac{S\,(1-\alpha)}{4\sigma\,(1-\varepsilon/2)}\right)^{1/4}`],
  [r`Ohne Treibhausgase wären es $255\ \mathrm K$, mit $\varepsilon\approx0{,}78$ sind es $288\ \mathrm K$. Den Strahlungsantrieb durch Kohlendioxid beschreibt näherungsweise`, r`\Delta F \approx 5{,}35\,\ln\frac{c}{c_0}\ \mathrm{\frac{W}{m^2}}`]);
TH('albedo', 'Rückkopplung, Stabilität und Bifurkation im Energiebilanzmodell',
  ['Die Albedo hängt von der Temperatur ab, die Bilanz wird dadurch nichtlinear:', r`C\,\frac{\mathrm dT}{\mathrm dt} = \underbrace{\frac S4\bigl(1-\alpha(T)\bigr)}_{A(T)}-\underbrace{\left(1-\frac\varepsilon2\right)\sigma T^4}_{B(T)}`],
  ['Gleichgewichte sind die Schnittpunkte beider Kurven. Stabil sind sie nur, wenn die Abstrahlung dort steiler wächst als die Aufnahme:', r`\frac{\mathrm dB}{\mathrm dT} > \frac{\mathrm dA}{\mathrm dT}`],
  ['Ändert man die Sonnenstrahlung langsam, verschwindet an einem Kipppunkt ein stabiles Gleichgewicht zusammen mit dem instabilen (Sattel-Knoten-Bifurkation). Der Rückweg verläuft anders, das System zeigt Hysterese.']);
TH('epizykel', 'Relativbewegung zweier Planeten und Rückläufigkeit',
  ['Von der Erde aus sieht man die Differenz der Bahnvektoren:', r`\vec\varrho(t) = \vec r_\mathrm{P}(t)-\vec r_\mathrm{E}(t)`],
  ['Die Überlagerung zweier Kreisbewegungen ist genau die Epizykelbahn des Ptolemäus. Rückläufig erscheint der Planet, wenn', r`\left(\vec\varrho\times\dot{\vec\varrho}\right)_z < 0`],
  ['Bei äußeren Planeten geschieht das um die Opposition herum, einmal je synodischer Umlaufzeit:', r`\frac1{T_\text{syn}} = \left|\frac1{T_\mathrm{E}}-\frac1{T_\mathrm{P}}\right|,\qquad T_\text{syn}(\text{Mars}) \approx 2{,}14\ \mathrm a`]);
TH('expansion', 'Skalenfaktor, Hubble-Parameter und Rotverschiebung',
  [r`In einem gleichmäßig wachsenden Raum sind alle Abstände proportional zum Skalenfaktor $a(t)$:`, r`d(t) = a(t)\,\chi \;\Rightarrow\; \dot d = \frac{\dot a}a\,d = H\,d`],
  ['Dieses Gesetz sieht von jedem Ort gleich aus, einen Mittelpunkt gibt es nicht. Licht wird mit gedehnt:', r`1+z = \frac{\lambda_\text{beob}}{\lambda_\text{em}} = \frac{a(t_0)}{a(t_\text{em})}`],
  [r`Der Kehrwert von $H_0$ gibt eine Größenordnung für das Alter. Für $H_0=70\ \mathrm{km/(s\,Mpc)}$:`, r`\frac1{H_0} \approx 14{,}0\ \text{Mrd. Jahre}`],
  ['Den zeitlichen Verlauf bestimmt die Friedmann-Gleichung:', r`H^2 = \frac{8\pi G}3\,\rho-\frac{k\,c^2}{a^2}+\frac{\Lambda c^2}3`]);

// ---------- Relativität ----------
TH('gleichzeitig', 'Lorentz-Transformation und Ordnung von Ereignissen',
  [r`Zwischen dem Zug (gestrichen) und dem Bahnsteig vermittelt die Lorentz-Transformation:`, r`\Delta t = \gamma\left(\Delta t'+\frac{v\,\Delta x'}{c^2}\right)`],
  [r`Im Zug erreicht das Licht beide Türen zugleich, $\Delta t'=0$ und $\Delta x'=L$. Vom Bahnsteig aus liegt dazwischen die Zeit`, r`\Delta t = \gamma\,\frac{v\,L}{c^2}`],
  ['Unabhängig vom Bezugssystem ist nur der Raumzeitabstand:', r`s^2 = c^2\Delta t^2-\Delta x^2`],
  [r`Für $s^2<0$ hängt die Reihenfolge vom Beobachter ab. Kein Signal kann solche Ereignisse verbinden, Ursache und Wirkung bleiben also geordnet.`]);
TH('lichtuhr', 'Folgerungen aus der Konstanz der Lichtgeschwindigkeit am Beispiel der Lichtuhr',
  [r`Im ruhenden System legt das Licht der bewegten Uhr je Tickhälfte eine Diagonale zurück:`, r`\left(\frac{c\,\Delta t}2\right)^2 = \left(\frac{v\,\Delta t}2\right)^2+\left(\frac{c\,\Delta t'}2\right)^2`],
  ['Auflösen ergibt die Zeitdilatation:', r`\Delta t = \gamma\,\Delta t',\qquad \gamma = \frac1{\sqrt{1-v^2/c^2}}`],
  ['Eine Länge misst man durch gleichzeitiges Ablesen beider Enden. In Bewegungsrichtung ist sie verkürzt:', r`l = \frac{l'}\gamma`],
  [r`Nachweis: Myonen aus der Höhenstrahlung ($\tau=2{,}2\ \mathrm{\mu s}$) kämen ohne Zeitdilatation im Mittel nur rund $660\ \mathrm m$ weit, erreichen aber den Erdboden.`]);

// ---------- Atome und Quanten ----------
TH('photoeffekt', 'Einsteinsche Gleichung und Bestimmung der Planck-Konstante',
  ['Ein Photon gibt seine ganze Energie an ein Elektron ab. Nach der Austrittsarbeit bleibt höchstens', r`E_\text{max} = h f-W_\mathrm{A}`],
  ['Die Gegenspannung, die den Strom gerade unterdrückt, ist linear in der Frequenz. Die Steigung ist für alle Metalle gleich:', r`U_\mathrm{G} = \frac he\,f-\frac{W_\mathrm{A}}e`],
  [r`Die Lichtleistung $P$ bestimmt nur die Zahl der Elektronen. Mit der Quantenausbeute $\eta$ gilt für den Sättigungsstrom`, r`I = \eta\,e\,\frac P{h f}`],
  ['Im realen Versuch geht statt der Austrittsarbeit der Kathode die der Anode in den Achsenabschnitt ein, weil sich eine Kontaktspannung ausbildet. Die Steigung bleibt davon unberührt.']);
TH('energiestufen', 'Diskrete Energien und Übergänge im Wasserstoffatom',
  ['Die Schrödinger-Gleichung mit Coulomb-Potential hat gebundene Zustände nur bei', r`E_n = -\frac{m_e e^4}{8\varepsilon_0^2h^2}\,\frac1{n^2} = -\frac{13{,}6\ \mathrm{eV}}{n^2}`],
  ['Aufgenommen oder abgegeben wird genau die Differenz zweier Niveaus:', r`h f = E_m-E_n`],
  ['Für die Wellenlängen folgt die Rydberg-Formel:', r`\frac1\lambda = R_\infty\left(\frac1{n^2}-\frac1{m^2}\right),\qquad R_\infty = 1{,}097\cdot10^7\ \mathrm{m^{-1}}`],
  [r`Ab $13{,}6\ \mathrm{eV}$ wird das Atom aus dem Grundzustand ionisiert, dann sind beliebige Energien möglich.`]);
TH('spektren', 'Linienspektren und thermische Strahlung',
  ['Freie Atome senden nur Licht aus, das zu Differenzen ihrer Energiestufen passt:', r`\lambda = \frac{hc}{E_m-E_n}`],
  ['Dichte, heiße Körper strahlen dagegen kontinuierlich nach dem Planckschen Gesetz:', r`B_\lambda(T) = \frac{2hc^2}{\lambda^5}\,\frac1{e^{hc/(\lambda k_\mathrm{B}T)}-1},\qquad \lambda_\text{max}\,T = 2{,}898\ \mathrm{mm\,K}`],
  [r`Auch Linien haben eine Breite. In heißen Gasen überwiegt meist der Doppler-Effekt der Atombewegung:`, r`\frac{\Delta\lambda}\lambda = \sqrt{\frac{8\,k_\mathrm{B}T\ln2}{m\,c^2}}`]);
TH('roentgen', 'Bremsspektrum, charakteristische Linien und Moseleysches Gesetz',
  ['Gibt ein Elektron seine gesamte Energie an ein Photon ab, entsteht die kürzeste Wellenlänge:', r`e\,U = \frac{hc}{\lambda_\text{min}}`],
  ['Den kontinuierlichen Teil beschreibt näherungsweise die Formel von Kramers:', r`I(\lambda) \propto Z\left(\frac\lambda{\lambda_\text{min}}-1\right)\frac1{\lambda^2}`],
  [r`Schlägt das Elektron ein Atom in der K-Schale an, füllt ein äußeres Elektron die Lücke. Für den Übergang $2\to1$ mit abgeschirmter Kernladung gilt`, r`E_{K\alpha} \approx 13{,}6\ \mathrm{eV}\,(Z-1)^2\left(\frac1{1^2}-\frac1{2^2}\right)`],
  [r`Nur ein kleiner Bruchteil der Leistung wird zu Strahlung, bei üblichen Röhren unter etwa $1\,\%$. Der Rest heizt die Anode.`]);
TH('bragg', 'Beugung am Kristallgitter',
  [r`Strahlen, die an benachbarten Netzebenen reflektiert werden, haben den Gangunterschied $2d\sin\vartheta$. Verstärkung tritt ein für`, r`2d\sin\vartheta = n\,\lambda`],
  [r`Gleichwertig ist die Laue-Bedingung: Die Änderung des Wellenvektors muss ein reziproker Gittervektor sein.`, r`\Delta\vec k = \vec G,\qquad |\vec G| = \frac{2\pi n}d`],
  [r`In kubischen Kristallen mit der Gitterkonstante $a$ haben die Netzebenen den Abstand`, r`d_{hkl} = \frac a{\sqrt{h^2+k^2+l^2}}`],
  [r`Beobachtbar ist Beugung nur für $\lambda\le2d$. Sichtbares Licht ist dafür zu langwellig.`]);
TH('quantenspalt', 'Wahrscheinlichkeitsamplituden und Weginformation',
  ['Sind beide Wege möglich, addieren sich die Amplituden:', r`P(x) = |\psi_1+\psi_2|^2 = |\psi_1|^2+|\psi_2|^2+2\operatorname{Re}\left(\psi_1^*\psi_2\right)`],
  [r`Ein Detektor am Spalt verschränkt den Weg mit seinem eigenen Zustand:`, r`|\Psi\rangle = \tfrac1{\sqrt2}\bigl(|\psi_1\rangle|d_1\rangle+|\psi_2\rangle|d_2\rangle\bigr)`],
  [r`Der Interferenzterm wird mit $\langle d_1|d_2\rangle$ multipliziert. Sind die Detektorzustände unterscheidbar, verschwindet er.`],
  [r`Zwischen Kontrast $\mathcal V$ und Unterscheidbarkeit $\mathcal D$ der Wege gilt allgemein`, r`\mathcal V^2+\mathcal D^2 \le 1`]);
TH('elektronenbeugung', 'Materiewellen und Debye-Scherrer-Ringe',
  ['De-Broglie-Wellenlänge nach der Beschleunigung, rechts mit relativistischer Korrektur:', r`\lambda = \frac h{\sqrt{2m_eeU}}\left(1+\frac{eU}{2m_ec^2}\right)^{-1/2}`],
  [r`Bei $5\ \mathrm{kV}$ sind das $17{,}3\ \mathrm{pm}$, die Korrektur beträgt nur etwa $0{,}2\,\%$.`],
  [r`In der Graphitfolie finden sich immer Kriställchen im passenden Winkel. Aus der Bragg-Bedingung entstehen Kegel und auf dem Schirm im Abstand $L$ Ringe mit dem Radius`, r`r = L\tan2\vartheta \approx \frac{\lambda\,L}d`],
  [r`Die beiden innersten Ringe gehören zu den Netzebenenabständen $213\ \mathrm{pm}$ und $123\ \mathrm{pm}$.`]);
TH('machzehnder', 'Einzelnes Photon als Überlagerung zweier Wege',
  ['Ein symmetrischer Strahlteiler wirkt auf die beiden Wege als unitäre Matrix:', r`S = \frac1{\sqrt2}\begin{pmatrix}1&i\\i&1\end{pmatrix}`],
  ['Strahlteiler, Phasenverschiebung und zweiter Strahlteiler nacheinander:', r`S\begin{pmatrix}e^{i\varphi}&0\\0&1\end{pmatrix}S`],
  ['Daraus folgen die Wahrscheinlichkeiten an den Detektoren:', r`P(D_1) = \cos^2\frac\varphi2,\qquad P(D_2) = \sin^2\frac\varphi2`],
  [r`Fehlt der zweite Strahlteiler oder wird der Weg gemessen, gibt es keine Interferenz, und beide Detektoren sprechen mit der Wahrscheinlichkeit $\tfrac12$ an.`]);
TH('wellenpaket', 'Gaußsches Wellenpaket: Unschärfe und Zerfließen',
  [r`Ein freies Teilchen wird durch die Überlagerung ebener Wellen beschrieben. Für den Startzustand`, r`\psi(x,0) = \frac1{(2\pi\sigma^2)^{1/4}}\,e^{-x^2/(4\sigma^2)}\,e^{ik_0x}`],
  [r`ist auch die Impulsverteilung gaußförmig mit $\Delta p=\hbar/(2\sigma)$. Das Gauß-Paket erreicht damit die Untergrenze:`, r`\Delta x\,\Delta p = \frac\hbar2`],
  [r`Der Schwerpunkt bewegt sich mit der Gruppengeschwindigkeit $v_\mathrm{g}=\hbar k_0/m$. Weil $\omega\propto k^2$ ist, wird das Paket mit der Zeit breiter:`, r`\Delta x(t) = \sigma\sqrt{1+\left(\frac{\hbar\,t}{2m\sigma^2}\right)^2}`]);
TH('topf', 'Gebundene Zustände im unendlich und im endlich tiefen Kasten',
  ['Im Inneren gilt die freie Schrödinger-Gleichung:', r`-\frac{\hbar^2}{2m}\,\psi'' = E\,\psi`],
  [r`Unendlich hohe Wände erzwingen $\psi(0)=\psi(L)=0$:`, r`\psi_n(x) = \sqrt{\frac2L}\,\sin\frac{n\pi x}L,\qquad E_n = \frac{h^2}{8mL^2}\,n^2`],
  [r`Bei endlicher Tiefe $V_0$ dringt die Wellenfunktion in die Wände ein. Stetigkeit von $\psi$ und $\psi'$ führt für gerade und ungerade Zustände auf`, r`k\tan\frac{kL}2 = \kappa,\qquad -k\cot\frac{kL}2 = \kappa,\qquad \kappa = \frac{\sqrt{2m(V_0-E)}}\hbar`],
  ['Es gibt nur endlich viele gebundene Zustände, mindestens aber einen:', r`N = \left\lceil\frac{L\sqrt{2mV_0}}{\pi\hbar}\right\rceil`]);
TH('tunnel', 'Transmission durch eine Rechteckbarriere',
  [r`In der Barriere ist $E<V_0$, die Wellenfunktion klingt dort exponentiell ab:`, r`\psi \propto e^{-\kappa x},\qquad \kappa = \frac{\sqrt{2m(V_0-E)}}\hbar`],
  [r`Stetigkeit von $\psi$ und $\psi'$ an beiden Rändern ergibt für eine ebene Welle exakt`, r`T = \left[1+\frac{V_0^2\,\sinh^2(\kappa b)}{4E\,(V_0-E)}\right]^{-1}`],
  [r`Für $\kappa b\gg1$ überwiegt der Exponentialfaktor:`, r`T \approx 16\,\frac E{V_0}\left(1-\frac E{V_0}\right)e^{-2\kappa b}`],
  ['Das Wellenpaket in der Animation enthält viele Energien. Sein durchgelassener Anteil ist der über diese Verteilung gemittelte Transmissionsgrad.']);
TH('orbital', 'Lösungen der Schrödinger-Gleichung im Coulomb-Potential',
  ['Wegen der Kugelsymmetrie zerfällt die Wellenfunktion in Radial- und Winkelanteil:', r`\psi_{nlm}(r,\vartheta,\varphi) = R_{nl}(r)\,Y_l^m(\vartheta,\varphi)`],
  [r`Für $u=r\,R_{nl}$ bleibt eine eindimensionale Gleichung mit Zentrifugalbarriere:`, r`-\frac{\hbar^2}{2m}\,u''+\left[\frac{\hbar^2\,l(l+1)}{2mr^2}-\frac{e^2}{4\pi\varepsilon_0r}\right]u = E\,u`],
  ['Erlaubt sind', r`n = 1,2,\dots,\qquad l = 0,\dots,n-1,\qquad m = -l,\dots,l`],
  [r`Die Energie hängt nur von $n$ ab, jedes Niveau ist mit Spin $2n^2$-fach entartet. Die Punkte im Bild sind Zufallsproben aus der Aufenthaltswahrscheinlichkeit $|\psi|^2$.`]);
TH('franckhertz', 'Unelastische Stöße als Nachweis diskreter Energiestufen',
  [r`Bei elastischen Stößen verliert ein Elektron wegen des Massenverhältnisses fast nichts:`, r`\frac{\Delta E}E \le \frac{4m_eM}{(m_e+M)^2} \approx \frac{4m_e}M`],
  [r`Erst wenn seine Energie die Anregungsenergie $\Delta E$ erreicht, gibt es sie an ein Atom ab und kommt nicht mehr gegen die Gegenspannung an. Der Strom bricht ein, periodisch im Abstand`, r`\Delta U = \frac{\Delta E}e`],
  [r`Bei Quecksilber sind es $4{,}9\ \mathrm V$. Die angeregten Atome senden Licht der passenden Wellenlänge aus:`, r`\lambda = \frac{hc}{\Delta E} \approx 254\ \mathrm{nm}`],
  ['Die absolute Lage des ersten Maximums ist durch die Kontaktspannung verschoben, die Abstände sind es nicht.']);

// ---------- Kerne und Teilchen ----------
TH('zerfall', 'Zerfallsgesetz, Statistik und Zerfallskette',
  ['Jeder Kern zerfällt unabhängig mit konstanter Wahrscheinlichkeit je Zeit:', r`\frac{\mathrm dN}{\mathrm dt} = -\lambda N \;\Rightarrow\; N(t) = N_0\,e^{-\lambda t}`],
  [r`Zerfälle sind Zufallsereignisse. Gezählte Ereignisse folgen einer Poisson-Verteilung mit der Streuung`, r`\sigma = \sqrt{\overline n}`],
  ['Zerfällt auch das Tochternuklid, gilt für dessen Anzahl', r`N_2(t) = N_0\,\frac{\lambda_1}{\lambda_2-\lambda_1}\left(e^{-\lambda_1t}-e^{-\lambda_2t}\right)`]);
TH('strahlung', 'Wechselwirkung ionisierender Strahlung mit Materie',
  ['Geladene Teilchen verlieren ihre Energie in vielen kleinen Stößen. Grob gilt (Bethe-Formel ohne Logarithmus)', r`-\frac{\mathrm dE}{\mathrm dx} \propto \frac{z^2\,Z\rho}{A\,\beta^2}`],
  [r`Alphateilchen sind langsam und doppelt geladen, sie haben eine kurze, scharf begrenzte Reichweite. Gammaquanten werden dagegen einzeln absorbiert oder gestreut:`, r`I(x) = I_0\,e^{-\mu x},\qquad d_{1/2} = \frac{\ln2}\mu`],
  ['Im Magnetfeld trennt sich die Strahlung nach Ladung und Impuls:', r`r = \frac p{|q|\,B}`]);
TH('nuklid', 'Verschiebungssätze, Zerfallsreihen und radioaktives Gleichgewicht',
  ['Alpha- und Betazerfall in Kurzschreibweise:', r`{}^A_Z\mathrm X \to {}^{A-4}_{Z-2}\mathrm Y+\alpha,\qquad {}^A_Z\mathrm X \to {}^A_{Z+1}\mathrm Y+e^-+\bar\nu_e`],
  [r`Die Massenzahl ändert sich nur in Viererschritten, daher gibt es vier getrennte Reihen. Von $^{238}\mathrm U$ bis $^{206}\mathrm{Pb}$ sind es`, r`n_\alpha = \frac{238-206}4 = 8,\qquad n_\beta = 2n_\alpha-(92-82) = 6`],
  [r`Ist das Anfangsnuklid viel langlebiger als alle folgenden, stellt sich ein Gleichgewicht mit gleichen Aktivitäten ein:`, r`\lambda_1N_1 = \lambda_2N_2 = \lambda_3N_3 = \dots`]);
TH('beta', 'Schwache Wechselwirkung auf Quarkebene',
  [r`Ein d-Quark wandelt sich unter Aussendung eines virtuellen $W^-$-Bosons in ein u-Quark um:`, r`d \to u+W^-,\qquad W^- \to e^-+\bar\nu_e`],
  ['Frei werdende Energie beim Zerfall des Neutrons:', r`Q = (m_n-m_p-m_e)\,c^2 = 0{,}782\ \mathrm{MeV}`],
  [r`Elektron und Antineutrino teilen sich diese Energie. Das Elektronenspektrum ist deshalb kontinuierlich ($T$ kinetische Energie, $F$ Fermi-Funktion):`, r`\frac{\mathrm dN}{\mathrm dp} \propto F(Z,T)\,p^2\,(Q-T)^2`]);
TH('abstand', 'Dosisleistung einer Punktquelle mit Abschirmung',
  [r`Die Photonen einer Punktquelle mit der Aktivität $A$ verteilen sich auf eine Kugelfläche. Mit der Dosisleistungskonstante $\varGamma$ gilt`, r`\dot H = \varGamma\,\frac A{r^2}`],
  [r`Eine Abschirmung der Dicke $d$ schwächt exponentiell. Der Aufbaufaktor $B\ge1$ berücksichtigt gestreute Photonen:`, r`\dot H = \varGamma\,\frac A{r^2}\,B\,e^{-\mu d}`],
  ['Über die Aufenthaltsdauer summiert:', r`H = \dot H\,t`],
  [r`Zum Vergleich: Der Grenzwert für die Bevölkerung aus genehmigten Tätigkeiten beträgt $1\ \mathrm{mSv}$ im Jahr.`]);
TH('rutherford', 'Coulomb-Streuung und Wirkungsquerschnitt',
  [r`Im Coulomb-Feld eines schweren Kerns ist die Bahn eine Hyperbel. Zum Stoßparameter $b$ gehört der Streuwinkel`, r`\tan\frac\vartheta2 = \frac{2Ze^2}{8\pi\varepsilon_0\,E\,b}`],
  ['Gemittelt über alle Stoßparameter ergibt sich die Rutherfordsche Streuformel:', r`\frac{\mathrm d\sigma}{\mathrm d\varOmega} = \left(\frac{2Ze^2}{16\pi\varepsilon_0E}\right)^2\frac1{\sin^4(\vartheta/2)}`],
  [r`Beim zentralen Stoß kehrt das Teilchen um im Abstand`, r`r_\text{min} = \frac{2Ze^2}{4\pi\varepsilon_0E}`],
  [r`Für Gold und $5\ \mathrm{MeV}$ sind das rund $46\ \mathrm{fm}$, etwa das Sechsfache des Kernradius. Weicht die Zählrate bei höherer Energie von der Formel ab, wird die Ausdehnung des Kerns sichtbar.`]);
TH('quarks', 'Quantenzahlen, Farbladung und Massen der Hadronen',
  ['Ladung und Baryonenzahl eines Hadrons sind die Summen über seine Quarks:', r`Q = \sum_i q_i,\qquad B = \tfrac13\,(n_q-n_{\bar q})`],
  [r`Frei beobachtet man nur farbneutrale Zustände: drei Quarks (Baryon) oder Quark und Antiquark (Meson).`],
  [r`Die Quarkmassen erklären nur rund ein Prozent der Protonenmasse. Der Rest ist Bewegungs- und Feldenergie der starken Wechselwirkung:`, r`2m_u+m_d \approx 9\ \mathrm{MeV}/c^2 \;\ll\; m_p = 938\ \mathrm{MeV}/c^2`]);
TH('bindung', 'Massendefekt und Bethe-Weizsäcker-Formel',
  ['Ein Kern ist leichter als seine freien Bausteine:', r`B(Z,N) = \bigl[Z\,m_p+N\,m_n-m_\text{Kern}\bigr]\,c^2`],
  ['Das Tröpfchenmodell beschreibt die Bindungsenergie durch Volumen-, Oberflächen-, Coulomb-, Asymmetrie- und Paarungsanteil:', r`B = a_VA-a_SA^{2/3}-a_C\frac{Z(Z-1)}{A^{1/3}}-a_A\frac{(N-Z)^2}A\pm\delta`],
  [r`mit etwa $a_V=15{,}8$, $a_S=18{,}3$, $a_C=0{,}71$ und $a_A=23{,}2\ \mathrm{MeV}$. Das Maximum von $B/A$ liegt mit $8{,}8\ \mathrm{MeV}$ in der Nähe von Eisen und Nickel. Energie wird frei, wenn leichte Kerne verschmelzen oder schwere sich spalten.`]);
TH('c14', 'Radiokarbonmethode und Unsicherheit des Alters',
  ['Nach dem Tod wird kein Kohlenstoff mehr aufgenommen, die Aktivität sinkt exponentiell:', r`t = \frac{T_{1/2}}{\ln2}\,\ln\frac{A_0}A`],
  ['Fehlerfortpflanzung: Die Unsicherheit des Alters hängt nur von der relativen Unsicherheit der Messung ab.', r`\Delta t = \frac{T_{1/2}}{\ln2}\,\frac{\Delta A}A`],
  [r`Ein Prozent Messunsicherheit entspricht rund $83$ Jahren. Weil der C-14-Gehalt der Atmosphäre schwankte, werden Messungen zusätzlich mit Baumringen kalibriert.`]);
TH('kettenreaktion', 'Multiplikationsfaktor und Reaktordynamik',
  [r`Aus $N$ Neutronen einer Generation werden $k\,N$ in der nächsten. Mit der mittleren Lebensdauer $\ell$ einer Generation gilt`, r`\frac{\mathrm dN}{\mathrm dt} = \frac{k-1}\ell\,N \;\Rightarrow\; N(t) = N_0\,e^{(k-1)t/\ell}`],
  ['Den Multiplikationsfaktor eines großen thermischen Reaktors bestimmen vier Faktoren (Neutronenausbeute, Schnellspaltung, Resonanzdurchlass, thermische Nutzung):', r`k_\infty = \eta\,\varepsilon\,p\,f`],
  [r`Steuerbar ist ein Reaktor nur, weil bei U-235 etwa $0{,}65\,\%$ der Neutronen verzögert freigesetzt werden. Der Betrieb bleibt deshalb unterhalb der prompten Kritikalität:`, r`k\,(1-\beta) < 1`]);

// ---------- Sachliche Titel; die bisherigen Namen findet die Suche weiterhin ----------
const TITEL = { achterbahn: 'Energieerhaltung auf einer Bahn', ladung: 'Coulomb-Kraft zwischen geladenen Kugeln', auge: 'Auge und Fehlsichtigkeit', kraftstoss: 'Kraftstoß und Impulsänderung', beschleunigung: 'Kraft, Masse und Beschleunigung', kraefte: 'Vektoraddition von Kräften', farbmischung: 'Additive und subtraktive Farbmischung', prisma: 'Dispersion im Prisma', quarks: 'Quarkaufbau der Hadronen', kanone: 'Vom Wurf zur Umlaufbahn', magnet: 'Ferromagnetismus und Elementarmagnete', farben: 'Körperfarben', hoehenmodell: 'Potential und Spannung', abstand: 'Strahlenschutz und Dosis', energienetz: 'Leistungsbilanz im Stromnetz', fernleitung: 'Energieübertragung mit Hochspannung', schritte: 'Numerische Integration', gas: 'Ideales Gas im Kolben', stoss: 'Zentraler Stoß', feder: 'Federpendel und Resonanz', lichtuhr: 'Zeitdilatation und Längenkontraktion', wellenpaket: 'Wellenpaket und Unbestimmtheit', c14: 'Radiokarbondatierung' };
for (const v of VERSUCHE) if (TITEL[v.id] && TITEL[v.id] !== v.n) { v.alt = v.n; v.n = TITEL[v.id]; }
