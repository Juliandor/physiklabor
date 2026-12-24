// Klasse 7: Magnetismus, Dichte, Licht und Schatten, Stromkreis
V_({
  id: 'magnet', n: 'Elementarmagnete', q: 'Warum wird Eisen neben einem Magneten selbst magnetisch?', zieh: 'Jede Nadel ist ein Elementarmagnet. Rot ist Nord, Grün ist Süd.',
  p: [R_('H', 'Nähe des Magneten', '', '%', 0, 100, 5, 70), R_('T', 'Hitze oder Erschütterung', '', '%', 0, 100, 5, 10), W_('mat', 'Material des Stabs', [[0, 'Weicheisen'], [1, 'Stahl']], 0), S_('teil', 'Stab durchbrechen', 0)],
  init(s) { s.a = Array.from({ length: 84 }, () => ({ z: Math.random() * TAU, a: Math.random() * TAU })); s.M = 0; },
  step(s, P, dt) { s.t += dt; let M = 0; for (const e of s.a) { let d = -P.H / 100 * 6 * Math.sin(e.a); if (P.mat) { if (Math.abs(d) < 1.1 && P.T < 70) d = 0; } else d += 1.1 * Math.sin(e.z - e.a); e.a += d * dt + normal() * Math.sqrt(dt) * (P.T / 100) ** 2 * 6; M += Math.cos(e.a); } s.M = M / s.a.length; },
  draw(g, s, P) {
    const x0 = 150, w = 400, y0 = 130, h = 150, l = P.teil ? 40 : 0, m = klemm(Math.abs(s.M) * 1.2, 0, 1); g.magnet(130 - 95 - (100 - P.H) * 1.2, 205, 190, 70);
    const teile = P.teil ? [[x0, w / 2], [x0 + w / 2 + l, w / 2]] : [[x0, w]]; for (const [x, b] of teile) { g.kasten(x, y0, b, h, { f: g.grau, fa: .45, w: 2 }); if (m > .25) for (const [t, q, f] of [['S', x, g.gruen], ['N', x + b, g.rot]]) { g.c.globalAlpha = m; g.kreis(q, y0 - 24, 15, { f }); g.c.globalAlpha = 1; g.text(t, q, y0 - 23, { halo: false, c: g.auf, b: 700, s: 17 }); } }
    s.a.forEach((e, i) => { const c = i % 14, r = Math.floor(i / 14); g.nadel(x0 + (c + .5) * w / 14 + (c > 6 ? l : 0), y0 + (r + .5) * h / 6, e.a, 9); });
    g.text(m > .7 ? 'Der Stab ist magnetisch' : m > .25 ? 'Der Stab ist schwach magnetisch' : 'Der Stab ist unmagnetisch', 350, 330, { s: 18, b: 700 });
  },
  out: s => [['Ausgerichtet', '', Math.abs(s.M) * 100, '%', 0]], gr: [{ n: 'Ausrichtung', u: '%', y: [['Ausrichtung', s => Math.abs(s.M) * 100]] }],
  m: 'Weicheisen verliert seine Ausrichtung, sobald der Magnet weg ist. Stahl behält sie, bis er stark erhitzt oder erschüttert wird. Jedes Bruchstück hat wieder zwei Pole.',
  tips: [['Magnet wegnehmen: Weicheisen vergisst', { H: 0 }], ['Erhitzen zerstört die Ordnung', { H: 40, T: 100 }], ['Zerbrechen: zwei neue Magnete', { H: 100, teil: 1 }]]
});

// Feld aus parallelen Drähten (ebener Schnitt durch Stabmagnet und Spule) oder Dipol der Erde
const MW = 110, MH = 34, DRAHT = Array.from({ length: 12 }, (_, i) => -MW + (i + .5) * 2 * MW / 12);
function magFeld(art, x, y) { // y nach oben, Nordpol rechts; Erde: Feld tritt im Süden aus
  let a = 0, b = 0; if (art === 2) { const r2 = x * x + y * y || 1; return [2 * -y * x / r2 / r2 * 1e4, (2 * -y * y / r2 + 1) / r2 * 1e4]; }
  for (const u of DRAHT) for (const q of [1, -1]) { const dx = x - u, dy = y - q * MH, r2 = Math.max(dx * dx + dy * dy, 30); a += q * -dy / r2; b += q * dx / r2; } return [a * 10, b * 10];
}
const LINIEN = {};
function magLinien(art) {
  if (LINIEN[art]) return LINIEN[art]; const L = [], spur = (x, y, sg) => { const p = [[x, y]], x0 = x, y0 = y; for (let i = 0; i < 1500; i++) { const dir = (u, v) => { const [a, b] = magFeld(art, u, v), l = Math.hypot(a, b) || 1; return [sg * a / l, sg * b / l]; }, h = 3 * Math.max(1, Math.hypot(x, y) / 320), [a, b] = dir(x, y), [c, d] = dir(x + a * h / 2, y + b * h / 2); x += c * h; y += d * h; p.push([x, y]); if (Math.hypot(x, y) > 1500 || (art === 2 && Math.hypot(x, y) < 59) || (i > 20 && Math.hypot(x - x0, y - y0) < h * .8)) break; } return p; };
  if (art === 2) for (const w of [8, 18, 28, 38, 49, 62, 76]) for (const q of [1, -1]) L.push(spur(61 * Math.sin(q * w * RAD), -61 * Math.cos(w * RAD), 1)); else for (let i = 1; i < 12; i++) { const y = -MH + 2 * MH * i / 12; L.push(spur(0, y, 1)); if (i === 6) L.push(spur(0, y, -1).reverse()); }
  return LINIEN[art] = L;
}
V_({
  id: 'stabmagnet', n: 'Magnetfeld und Kompass', q: 'Wohin zeigt eine Kompassnadel?', zieh: 'Den Kompass verschieben. Das rote Ende der Nadel zeigt in Richtung der Feldlinien.', still: 1, lebt: 1,
  p: [W_('art', 'Feld von', [[0, 'Stabmagnet'], [1, 'Spule mit Strom'], [2, 'Erde']], 0), S_('li', 'Feldlinien', 1), S_('na', 'Viele kleine Nadeln', 0)], zusatz: { x: 180, y: 110 },
  init(s) { s.a = 0; s.v = 0; }, ziel: P => { const [a, b] = magFeld(P.art, P.zu.x, P.zu.y); return [Math.atan2(-b, a), Math.hypot(a, b)]; },
  step(s, P, dt) { const [z] = this.ziel(P); teil(dt, .01, h => { s.v += (-60 * Math.sin(s.a - z) - 3 * s.v) * h; s.a += s.v * h; }); },
  draw(g, s, P) {
    const X = 320, Y = 200, px = ([x, y]) => [X + x, Y - y];
    if (P.li) for (const l of magLinien(P.art)) { const q = l.map(px); g.pfad(q, { w: 1.5, c: g.matt }); for (const f of [.25, .75]) { const i = Math.min(q.length - 2, Math.floor(q.length * f)), [a, b] = [q[i], q[i + 1]], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; if (a[0] > 0 && a[0] < 640 && a[1] > 0 && a[1] < 400) g.pfeil(...a, (b[0] - a[0]) / d * 8, (b[1] - a[1]) / d * 8, { w: 1, k: 8, c: g.matt }); } }
    if (P.na) for (let x = 24; x < 640; x += 37) for (let y = 20; y < 400; y += 36) { const u = x - X, v = Y - y; if (P.art === 2 ? Math.hypot(u, v) < 70 : Math.abs(u) < MW + 12 && Math.abs(v) < MH + 12) continue; const [a, b] = magFeld(P.art, u, v); g.nadel(x, y, Math.atan2(-b, a), 11); }
    if (P.art === 0) g.magnet(X, Y, 2 * MW, 2 * MH); else if (P.art === 1) { g.kasten(X - MW, Y - MH, 2 * MW, 2 * MH, { w: 1.5, dash: [4, 5] }); for (const u of DRAHT) { g.kreis(X + u, Y - MH, 8, { f: g.bg, w: 2 }); g.kreis(X + u, Y - MH, 2.5, { f: g.ink }); g.kreis(X + u, Y + MH, 8, { f: g.bg, w: 2 }); g.linie(X + u - 4, Y + MH - 4, X + u + 4, Y + MH + 4, { w: 2 }); g.linie(X + u + 4, Y + MH - 4, X + u - 4, Y + MH + 4, { w: 2 }); } g.text('N', X + MW + 22, Y, { b: 700, s: 20, c: g.rot }); g.text('S', X - MW - 22, Y, { b: 700, s: 20, c: g.gruen }); }
    else { g.kreis(X, Y, 58, { f: g.hi, w: 2.5 }); g.c.save(); g.c.globalAlpha = .8; g.magnet(X, Y, 84, 22, Math.PI / 2); g.c.restore(); g.text('Nordpol der Erde', X, Y - 74, { s: 14, b: 600 }); g.text('Südpol der Erde', X, Y + 76, { s: 14, b: 600 }); }
    const [x, y] = px([P.zu.x, P.zu.y]); g.kreis(x, y, 27, { f: g.bg, w: 3 }); g.nadel(x, y, s.a, 21); g.kreis(x, y, 3, { f: g.ink });
  },
  hit: (s, P, x, y) => Math.hypot(x - 320 - P.zu.x, y - 200 + P.zu.y) < 38 ? 'k' : null, drag(s, P, x, y) { P.zu.x = klemm(x, 28, 612) - 320; P.zu.y = 200 - klemm(y, 28, 372); },
  out(s, P) { const [z, B] = this.ziel(P); return [['Richtung der Nadel gegen rechts', '', -z / RAD, '°', 0], ['Stärke, verglichen mit der Startstelle', '', 100 * B / Math.hypot(...magFeld(P.art, 180, 110)), '%', 0]]; },
  m: 'Ebener Schnitt durch das Feld. Im Inneren der Erde liegt der magnetische Südpol im geografischen Norden, darum zeigt das Nordende der Nadel nach Norden. Die Neigung der Magnetachse gegen die Erdachse ist weggelassen.',
  tips: [['Eine Spule wirkt wie ein Stabmagnet', { art: 1, na: 1 }], ['Das Erdmagnetfeld', { art: 2, zu: { x: 130, y: 60 } }], ['Eisenfeilspäne nachgeahmt', { na: 1, li: 0 }]]
});

const STOFFE = [[2.7, 'Aluminium'], [7.87, 'Eisen'], [8.96, 'Kupfer'], [11.34, 'Blei'], [19.3, 'Gold']];
V_({
  id: 'dichte', n: 'Dichte bestimmen', q: 'Wie findet man heraus, aus welchem Stoff ein Körper ist?', einmal: 1, live: 0, zieh: 'Erst wiegen, dann eintauchen: Der Anstieg des Wassers ist das Volumen.',
  p: [W_('r', 'Material', STOFFE, 7.87), R_('V', 'Volumen des Körpers', 'V', 'cm³', 10, 90, 1, 40)], step(s, P, dt) { s.t += dt; if (s.t > 4.4) { s.t = 4.4; s.done = 1; } },
  draw(g, s, P) {
    const a = 13 * Math.cbrt(P.V), t = s.t, auf = sanft(1.2, 1.8, t), quer = sanft(1.7, 2.7, t), ab = sanft(2.8, 3.9, t), boden = 350, pv = 1.35, steig = P.V * sanft(3.15, 3.7, t), wy = boden - (100 + steig) * pv, x = 170 + 270 * quer, unten = 262 - auf * 190 + ab * (boden - 72 - 4), y = unten - a, f = { 2.7: '#c3c8cd', 7.87: '#7d8389', 8.96: '#c8744a', 11.34: '#5f6672', 19.3: '#e3b23c' }[P.r];
    g.kasten(100, 262, 140, 12, { f: g.ink }); g.kasten(110, 274, 120, 60, { f: g.grau, w: 2 }); g.kasten(125, 287, 90, 32, { f: g.ink, r: 3 }); g.text(t < 1.25 ? z(P.r * P.V, 0) + ' g' : '0 g', 170, 304, { halo: false, c: g.bg, b: 700, s: 18 }); g.kasten(60, 334, 220, 6, { f: g.ink });
    g.kasten(380, wy, 120, boden - wy, { f: g.wasser }); g.linie(x, 0, x, y, { w: 1.5 }); g.kasten(x - a / 2, y, a, a, { f, w: 2 }); g.pfad([[380, 95], [380, boden], [500, boden], [500, 95]], { w: 4 });
    for (let v = 0; v <= 180; v += 10) { g.linie(500, boden - v * pv, 500 - (v % 50 ? 10 : 20), boden - v * pv, { w: 1.5 }); if (v % 50 === 0) g.text(v + ' ml', 510, boden - v * pv, { al: 'left', s: 14 }); } g.linie(374, wy, 340, wy, { w: 2, c: g.blau }); g.text(z(100 + steig, 0) + ' ml', 334, wy, { al: 'right', b: 700, s: 17 });
  },
  out: (s, P) => [['Masse', 'm', P.r * P.V, 'g', 0], ['Wasseranstieg', 'V', s.t > 3.7 ? P.V : null, 'cm³', 0], ['Dichte', 'ρ', s.t > 3.7 ? P.r : null, 'g/cm³', 2], ['Material', '', s.t > 3.7 ? STOFFE.find(q => q[0] === P.r)[1] : 'noch unbekannt', '']],
  gr: [{ n: 'Masse und Volumen', u: 'g', xn: 'Volumen', xu: 'cm³', kurve: (s, P) => ({ x: [0, 100], s: [{ n: 'm', p: [[0, 0], [100, 100 * P.r]] }], m: [P.V, P.r * P.V, z(P.r * P.V, 0) + ' g'] }) }],
  f: [['Dichte', `<i>ρ</i> = ${fr('<i>m</i>', '<i>V</i>')}`]], m: 'Dichten bei Raumtemperatur. Im Messzylinder stehen am Anfang 100 ml Wasser.',
  tips: [['Gleiches Volumen, doppelt so schwer wie Kupfer', { r: 19.3 }], ['Doppeltes Volumen, gleiche Dichte', { V: 80 }]]
});

const lampen = P => P.art === 0 ? [P.zu.ly] : P.art === 1 ? [P.zu.ly - P.b * 5, P.zu.ly + P.b * 5] : Array.from({ length: 21 }, (_, i) => P.zu.ly + (i / 20 - .5) * P.b * 10);
function schattenAuf(P) { const X = 560, h = P.zu, iv = lampen(P).map(y => [-1, 1].map(q => y + (h.y + q * P.r * 10 - y) * (X - 70) / (h.x - 70))); return { iv, kern: [Math.max(...iv.map(i => i[0])), Math.min(...iv.map(i => i[1]))], ganz: [Math.min(...iv.map(i => i[0])), Math.max(...iv.map(i => i[1]))] }; }
V_({
  id: 'schatten', n: 'Kern- und Halbschatten', q: 'Wann bekommt ein Schatten weiche Ränder?', still: 1, zieh: 'Den Körper und die Lampe verschieben. Rechts steht der Schirm.',
  p: [W_('art', 'Licht', [[0, 'Eine kleine Lampe'], [1, 'Zwei kleine Lampen'], [2, 'Eine breite Lampe']], 1), R_('b', 'Abstand oder Breite', '', 'cm', 1, 20, .5, 8), R_('r', 'Radius des Körpers', '', 'cm', 1, 8, .5, 4)], zusatz: { x: 280, y: 200, ly: 200 },
  draw(g, s, P) {
    const { iv, kern, ganz } = schattenAuf(P), L = lampen(P), H = P.zu, r = P.r * 10, al = 1 - .3 ** (1 / L.length); g.kasten(70, 0, 490, 400, { f: '#e3c873' });
    L.forEach((y, i) => g.pfad([[H.x, H.y - r], [560, iv[i][0]], [560, iv[i][1]], [H.x, H.y + r]], { zu: 1, f: '#0d1230', fa: al * .95, w: 0 }));
    if (L.length < 3) L.forEach((y, i) => { for (const q of [0, 1]) g.linie(70, y, 560, iv[i][q], { w: 1.2, c: '#111111', a: .6 }); });
    for (let y = 0; y < 400; y += 4) { const n = iv.filter(i => y < i[0] || y > i[1]).length / L.length; g.kasten(560, y, 26, 4.5, { f: misch('#1c1b1a', '#ffe9a8', n) }); } g.linie(560, 0, 560, 400, { w: 2 });
    g.kreis(H.x, H.y, r, { f: g.ink }); if (P.art === 2) g.kasten(60, L[0], 14, L[20] - L[0], { f: g.gelb, w: 2, r: 5 }); else for (const y of L) g.kreis(70, y, 11, { f: g.gelb, w: 2 });
    if (kern[1] > kern[0]) g.text('Kernschatten', 594, klemm((kern[0] + kern[1]) / 2, 12, 388), { al: 'left', s: 14, b: 700, rand: 1 }); if (L.length > 1 && (ganz[1] - kern[1]) > 14) g.text('Halbschatten', 540, klemm((Math.max(kern[1], ganz[0]) + ganz[1]) / 2, 12, 388), { al: 'right', s: 14, b: 600 });
  },
  hit: (s, P, x, y) => Math.hypot(x - P.zu.x, y - P.zu.y) < P.r * 10 + 12 ? 'k' : Math.abs(x - 70) < 40 && Math.abs(y - P.zu.ly) < 30 + P.b * 5 ? 'l' : null, drag(s, P, x, y, h) { if (h === 'l') P.zu.ly = klemm(y, 20, 380); else { P.zu.x = klemm(x, 170, 500); P.zu.y = klemm(y, 20, 380); } },
  out(s, P) { const { kern, ganz } = schattenAuf(P), k = Math.max(0, kern[1] - kern[0]) / 10; return [['Kernschatten auf dem Schirm', '', k, 'cm', 1], ['Schatten mit Halbschatten', '', (ganz[1] - ganz[0]) / 10, 'cm', 1], ['Durchmesser des Körpers', '', 2 * P.r, 'cm', 1]]; },
  m: 'Licht breitet sich geradlinig aus. Bei zwei Lampen, die weit auseinander stehen, kann der Kernschatten ganz verschwinden.', tips: [['Punktlampe: scharfer Rand', { art: 0 }], ['Breite Lampe: weicher Übergang', { art: 2, b: 12 }], ['Kein Kernschatten mehr', { b: 20, r: 2 }]]
});

const PHASEN = ['Neumond', 'Zunehmende Sichel', 'Erstes Viertel (Halbmond)', 'Zunehmender Mond', 'Vollmond', 'Abnehmender Mond', 'Letztes Viertel (Halbmond)', 'Abnehmende Sichel'];
function mondbild(g, x, y, R, a) { g.kreis(x, y, R, { f: '#3a3a40' }); const p = [], c = Math.cos(a), zu = Math.sin(a) >= 0; for (let i = -30; i <= 30; i++) { const v = i / 30, w = Math.sqrt(1 - v * v); p.push([x + (zu ? 1 : -1) * R * w, y + R * v]); } for (let i = 30; i >= -30; i--) { const v = i / 30, w = Math.sqrt(1 - v * v); p.push([x + (zu ? 1 : -1) * R * w * c, y + R * v]); } g.pfad(p, { zu: 1, f: '#f6edcf', w: 0 }); g.kreis(x, y, R, { w: 1.5, c: g.matt }); }
V_({
  id: 'mond', n: 'Mondphasen', q: 'Warum sieht der Mond jede Woche anders aus?', zieh: 'Den Mond auf seiner Bahn ziehen. Das Sonnenlicht kommt von links, der Blick geht von oben auf den Nordpol der Erde.', p: [R_('v', 'Tage je Sekunde', '', 'd/s', 0, 6, .5, 2)],
  init(s) { s.a = 1.2; }, step(s, P, dt) { if (!s.halt) s.a = (s.a + TAU * P.v * dt / 29.53) % TAU; s.t += dt; },
  draw(g, s) {
    const X = 230, Y = 200, R = 135, halb = (x, y, r, f) => { g.kreis(x, y, r, { f: '#26262b', eben: 1 }); g.c.beginPath(); g.c.arc(x, y, r, Math.PI / 2, Math.PI * 1.5); g.flaeche(f); g.kreis(x, y, r, { w: 1.5, c: g.matt }); }; for (let y = 40; y <= 360; y += 40) g.pfeil(8, y, 46, 0, { c: g.gelb, w: 3 });
    g.kreis(X, Y, R, { w: 1.5, dash: [4, 6], c: g.matt }); halb(X, Y, 30, g.blau); g.text('Erde', X, Y + 46, { s: 14 }); const x = X - R * Math.cos(s.a), y = Y + R * Math.sin(s.a); s.m = [x, y]; g.linie(X, Y, x, y, { w: 1.2, dash: [3, 5], c: g.matt }); halb(x, y, 15, '#f6edcf');
    mondbild(g, 510, 170, 78, s.a); g.text('So steht er am Himmel', 510, 70, { s: 14, c: g.matt }); g.text(PHASEN[Math.round(s.a / TAU * 8) % 8], 510, 276, { s: 18, b: 700 });
  },
  hit: (s, P, x, y) => s.m && Math.hypot(x - s.m[0], y - s.m[1]) < 34 ? 'm' : null, drag(s, P, x, y) { s.halt = 1; s.a = (Math.atan2(y - 200, 230 - x) + TAU) % TAU; }, drop(s) { s.halt = 0; }, tf: () => '',
  out: s => [['Phase', '', PHASEN[Math.round(s.a / TAU * 8) % 8], ''], ['Tage seit Neumond', '', s.a / TAU * 29.53, 'd', 1], ['Beleuchtet', '', 50 * (1 - Math.cos(s.a)), '%', 0]],
  m: 'Abstände und Größen sind nicht maßstäblich. Von Neumond zu Neumond vergehen im Mittel 29,5 Tage. Die Ansicht gilt für die Nordhalbkugel.'
});

V_({
  id: 'finsternis', n: 'Sonnen- und Mondfinsternis', q: 'Wer steht wem im Licht?', zieh: 'Den Mond auf und ab ziehen.', p: [W_('art', 'Finsternis', [[0, 'Sonnenfinsternis'], [1, 'Mondfinsternis']], 0), R_('v', 'Tempo des Mondes', '', '', 0, 3, .1, 1)],
  init(s) { s.y = -48; s.r = 1; }, step(s, P, dt) { s.t += dt; if (s.halt) return; s.y += s.r * P.v * 16 * dt; if (s.y > 56) s.r = -1; if (s.y < -56) s.r = 1; },
  draw(g, s, P) {
    const S = [50, 200, 60], son = !P.art, K = son ? [470, 200 + s.y, 14] : [330, 200, 34], Z = son ? [560, 200, 34] : [530, 200 + s.y, 10], ende = 640; g.kasten(0, 0, 640, 400, { f: g.bg });
    const grenze = (q, k) => { const y1 = S[1] + q * S[2], y2 = K[1] + k * K[2]; return X => y1 + (y2 - y1) * (X - S[0]) / (K[0] - S[0]); }, o1 = grenze(1, -1), u1 = grenze(-1, 1), o2 = grenze(-1, -1), u2 = grenze(1, 1);
    g.pfad([[S[0], S[1] - S[2]], [ende, 200 - 190], [ende, 200 + 190], [S[0], S[1] + S[2]]], { zu: 1, f: '#8a7738', w: 0 }); g.pfad([[K[0], K[1] - K[2]], [ende, o1(ende)], [ende, u1(ende)], [K[0], K[1] + K[2]]], { zu: 1, f: '#000', fa: .45, w: 0 });
    const ap = K[0] + K[2] * (K[0] - S[0]) / (S[2] - K[2]), e = Math.min(ap, ende); g.pfad([[K[0], K[1] - K[2]], [e, o2(e)], [e, u2(e)], [K[0], K[1] + K[2]]], { zu: 1, f: '#000', fa: .8, w: 0 });
    g.kreis(...S, { f: g.gelb }); const tief = !son && Math.abs(s.y) < 34 * (1 - 200 / (34 * 280 / 26)) + 4; for (const [k, f] of son ? [[Z, '#4d86d8'], [K, '#a9a59a']] : [[K, '#4d86d8'], [Z, tief ? '#a4502f' : '#d8d2bf']]) g.kreis(...k, { f });
    if (son) { const y = K[1], h = Math.max(0, (o2(526) < u2(526) ? (u2(526) - o2(526)) / 2 : 0)); if (Math.abs(y - 200) < 34) g.kreis(560 - Math.sqrt(Math.max(0, 34 * 34 - (o2(528) + h - 200) ** 2)), klemm(o2(528) + h, 168, 232), 4, { f: '#000' }); }
    const t = { halo: false, c: '#f2efe8', s: 14 }; g.text('Sonne', 50, 278, t); g.text('Erde', son ? 560 : 330, 252, t); g.text('Mond', son ? 470 : 530, (son ? K : Z)[1] - 24, t); s.k = son ? K : Z;
    g.kasten(214, 292, 212, 100, { f: '#0a0e22' }); g.c.save(); g.c.beginPath(); g.c.rect(214, 292, 212, 100); g.c.clip(); if (son) { const o = s.y * 2.2; if (Math.abs(o) < 3) g.kreis(320, 342, 52, { f: '#fff', fa: .18 }); g.kreis(320, 342, 34, { f: g.gelb }); g.kreis(320 + o, 342, 35, { f: Math.abs(o) < 69 ? '#1d2338' : '#0a0e22', eben: 1 }); } else { const o = s.y * 3; g.kreis(320, 342, 30, { f: '#e9e2cb' }); g.c.beginPath(); g.c.arc(320, 342, 30, 0, TAU); g.c.clip(); g.kreis(320 - o, 342, 44, { f: '#6b2a18', fa: .88 }); } g.c.restore(); g.text(son ? 'Blick zur Sonne' : 'Blick zum Mond', 320, 281, t);
  },
  hit: (s, P, x, y) => s.k && Math.hypot(x - s.k[0], y - s.k[1]) < 34 ? 'm' : null, drag(s, P, x, y) { s.halt = 1; s.y = klemm(y - 200, -56, 56); }, drop(s) { s.halt = 0; }, tf: () => '',
  out: (s, P) => [['Gerade zu sehen', '', !P.art ? (Math.abs(s.y * 2.2) < 1.5 ? 'totale Sonnenfinsternis' : Math.abs(s.y * 2.2) < 69 ? 'teilweise Sonnenfinsternis' : 'volle Sonne') : (Math.abs(s.y * 3) < 14 ? 'totale Mondfinsternis' : Math.abs(s.y * 3) < 74 ? 'teilweise Mondfinsternis' : 'Vollmond'), '']],
  m: 'Größen und Abstände sind stark verzerrt. In Wirklichkeit ist die Mondbahn um etwa 5° geneigt, darum gibt es nicht jeden Monat eine Finsternis.'
});

const LICHT = [[7, 'Weiß'], [4, 'Rot'], [2, 'Grün'], [1, 'Blau'], [6, 'Gelb']], DING = [[7, 'Weißes Papier'], [4, 'Rote Tomate'], [2, 'Grüner Apfel'], [1, 'Blauer Ball'], [6, 'Gelbe Zitrone'], [0, 'Schwarze Kohle']], farbe3 = b => hex([b & 4 ? 235 : 28, b & 2 ? 225 : 28, b & 1 ? 235 : 28]), FN = { 0: 'Schwarz', 1: 'Blau', 2: 'Grün', 3: 'Blaugrün', 4: 'Rot', 5: 'Purpur', 6: 'Gelb', 7: 'Weiß' };
V_({
  id: 'farben', n: 'Farben von Gegenständen', q: 'Welche Farbe hat eine Tomate in blauem Licht?', zieh: 'Der Gegenstand verschluckt einen Teil des Lichts. Der Rest kommt ins Auge.', p: [W_('l', 'Farbe des Lichts', LICHT, 7), W_('d', 'Gegenstand', DING, 4)],
  init(s) { s.q = []; s.n = 0; }, step(s, P, dt) { s.t += dt; s.n += dt * 16; const an = [4, 2, 1].filter(b => P.l & b); while (s.n > 1) { s.n--; s.q.push({ b: an[Math.floor(Math.random() * an.length)], u: 0, d: (Math.random() - .5) * 44 }); } for (const q of s.q) q.u += dt * .8; s.q = s.q.filter(q => q.u < (P.d & q.b ? 2 : 1)); },
  draw(g, s, P) {
    const A = [90, 90], B = [320, 285], C = [548, 100], c = { 4: '#e23b2e', 2: '#2fa04e', 1: '#2f6fd0' }; g.kasten(0, 334, 640, 4, { f: g.matt }); g.kreis(...B, 50, { f: farbe3(P.l & P.d), w: 2.5 });
    for (const q of s.q) { const [a, b] = q.u < 1 ? [A, B] : [B, C], u = q.u % 1, L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = q.d * (q.u < 1 ? .3 + .7 * u : 1 - .8 * u), x = a[0] + (b[0] - a[0]) * (q.u < 1 ? u * .86 : .14 + u * .8), y = a[1] + (b[1] - a[1]) * (q.u < 1 ? u * .86 : .14 + u * .8); g.kreis(x - (b[1] - a[1]) / L * n, y + (b[0] - a[0]) / L * n, 5.5, { f: c[q.b] }); }
    g.kreis(...A, 30, { f: farbe3(P.l), w: 2.5 }); g.text('Lampe', A[0], A[1] - 46, { s: 15 }); const [x, y] = C; g.c.beginPath(); g.c.moveTo(x - 44, y); g.c.quadraticCurveTo(x, y - 44, x + 44, y); g.c.quadraticCurveTo(x, y + 44, x - 44, y); g.flaeche(g.bg); g.strich({ w: 2.5 }); g.kreis(x, y, 17, { f: farbe3(P.l & P.d), w: 2 }); g.kreis(x, y, 7, { f: '#000', eben: 1 });
    g.text('Du siehst: ' + FN[P.l & P.d], x - 10, y + 56, { b: 700, s: 17, rand: 1 }); g.text('Verschluckt: ' + ([4, 2, 1].filter(b => P.l & b && !(P.d & b)).map(b => FN[b]).join(' und ') || 'nichts'), 320, 366, { s: 15 });
  }, tf: () => '',
  out: (s, P) => [['Ins Auge kommt', '', FN[P.l & P.d], '']], m: 'Vereinfacht auf drei Lichtanteile: Rot, Grün und Blau. Zusammen ergeben sie Weiß. Echte Gegenstände werfen von jeder Farbe einen kleinen Rest zurück.',
  tips: [['Rote Tomate in blauem Licht', { l: 1, d: 4 }], ['Weißes Papier in gelbem Licht', { l: 6, d: 7 }], ['Schwarz schluckt alles', { l: 7, d: 0 }]]
});

V_({
  id: 'ladung', n: 'Anziehen und Abstoßen', q: 'Was tun geladene Kugeln miteinander?', live: 0, zieh: 'Zwei leichte Metallkugeln hängen an Fäden. Berühren sie sich, gleichen sich ihre Ladungen aus.', p: [R_('a', 'Ladung links', 'Q₁', 'nC', -40, 40, 5, 30), R_('b', 'Ladung rechts', 'Q₂', 'nC', -40, 40, 5, 30)],
  init(s, P) { s.q = [P.a, P.b]; s.y = [0, 0, 0, 0]; s.F = 0; },
  step(s, P, dt) {
    const L = .24, D = .09, m = 5e-4, r = .014; teil(dt, .002, h => {
      s.t += h; const [a, va, b, vb] = s.y, xa = L * Math.sin(a), xb = D + L * Math.sin(b), dy = L * (Math.cos(b) - Math.cos(a)), dx = xb - xa, d = Math.max(Math.hypot(dx, dy), 2 * r), F = 8.98755e9 * s.q[0] * s.q[1] * 1e-18 / (d * d); s.F = F; const ux = dx / d, uy = dy / d;
      const ta = -F * (ux * Math.cos(a) - uy * Math.sin(a)), tb = F * (ux * Math.cos(b) - uy * Math.sin(b)); const na = va + (ta / (m * L) - 9.81 / L * Math.sin(a) - .9 * va) * h, nb = vb + (tb / (m * L) - 9.81 / L * Math.sin(b) - .9 * vb) * h; let A = a + na * h, B = b + nb * h, vA = na, vB = nb;
      if (D + L * (Math.sin(B) - Math.sin(A)) < 2 * r) { const q = (s.q[0] + s.q[1]) / 2; s.q = [q, q]; const mi = (Math.sin(A) + Math.sin(B)) / 2, ab = (D - 2 * r) / (2 * L); A = Math.asin(mi + ab); B = Math.asin(mi - ab); vA = vB = (vA + vB) / 2; } s.y = [A, vA, B, vB];
    });
  },
  draw(g, s) {
    const S = 1150, X = 320 - .045 * S, Y = 34; g.kasten(200, 22, 240, 10, { f: g.ink }); [0, 1].forEach(i => { const a = s.y[2 * i], x = X + i * .09 * S + .24 * S * Math.sin(a), y = Y + .24 * S * Math.cos(a), q = s.q[i], n = Math.round(Math.abs(q) / 5); g.linie(X + i * .09 * S, Y, x, y, { w: 1.5 }); g.kreis(x, y, 17, { f: q > 0 ? g.rot : q < 0 ? g.blau : g.grau, w: 2 }); for (let k = 0; k < n; k++) { const w = k / n * TAU; g.text(q > 0 ? '+' : '−', x + 28 * Math.cos(w), y + 28 * Math.sin(w), { b: 700, s: 17, c: q > 0 ? g.rot : g.blau }); } });
    g.text(!s.q[0] && !s.q[1] ? 'Ungeladen: keine Kraft' : s.F > 0 ? 'Gleiche Ladungen stoßen sich ab' : s.F < 0 ? 'Verschiedene Ladungen ziehen sich an' : 'Eine Kugel ist ungeladen', 320, 380, { s: 17, b: 700 });
  }, win: 8,
  out: s => [['Ladung links', 'Q₁', s.q[0], 'nC', 1], ['Ladung rechts', 'Q₂', s.q[1], 'nC', 1], ['Kraft', 'F', Math.abs(s.F) * 1000, 'mN', 2], ['Ausschlag rechts', '', s.y[2] / RAD, '°', 1]], gr: [{ n: 'Ausschlag', u: '°', y: [['links', s => s.y[0] / RAD], ['rechts', s => s.y[2] / RAD]] }],
  m: 'Kugeln mit 0,5 g an 24 cm langen Fäden. Dass auch eine ungeladene Kugel leicht angezogen wird (Influenz), ist hier weggelassen.', tips: [['Verschieden geladen', { a: 40, b: -40 }], ['Ungleich: Nach der Berührung abstoßen', { a: 40, b: -15 }], ['Beide negativ', { a: -30, b: -30 }]]
});

const KREIS = [[120, 214], [120, 320], [520, 320], [520, 90], [120, 90], [120, 186]];
V_({
  id: 'stromkreis', n: 'Einfacher Stromkreis', q: 'Was bewirkt elektrischer Strom?', zieh: 'Blaue Punkte sind Elektronen. Der Pfeil zeigt die vereinbarte Stromrichtung von Plus nach Minus.',
  p: [S_('ein', 'Schalter geschlossen', 1), W_('b', 'Bauteil', [[0, 'Lampe (Licht)'], [1, 'Heizdraht (Wärme)'], [2, 'Elektromagnet']], 0), R_('U', 'Spannung', 'U', 'V', 0, 12, .5, 6), S_('ac', 'Wechselstrom', 0)],
  init(s) { s.ph = 0; s.w = 0; }, I(s, P) { return P.ein ? P.U / 20 * (P.ac ? Math.sin(TAU * .5 * s.t) : 1) : 0; }, step(s, P, dt) { s.t += dt; const I = this.I(s, P); s.ph += I * 130 * dt; s.w += ((P.ein ? P.U / 12 : 0) - s.w) * dt * 1.6; },
  draw(g, s, P) {
    const I = this.I(s, P), a = Math.abs(I) / .6; g.pfad(KREIS, { w: 4 }); g.kasten(262, 80, 76, 20, { f: g.bg }); g.kreis(262, 90, 5, { f: g.ink }); g.kreis(338, 90, 5, { f: g.ink }); P.ein ? g.linie(262, 90, 338, 90, { w: 5 }) : g.linie(262, 90, 326, 48, { w: 5 }); g.perlen(P.ein ? KREIS : [...KREIS.slice(0, 4), [338, 90], null, [262, 90], ...KREIS.slice(4)], s.ph, 28);
    if (P.ac) { g.kasten(100, 186, 40, 30, { f: g.bg }); g.kreis(120, 200, 20, { f: g.bg, w: 2.5 }); g.text('~', 120, 200, { s: 24, b: 700, halo: false }); g.text(z(P.U, 1) + ' V', 90, 200, { al: 'right', b: 700 }); } else g.batterie(120, 200, z(P.U, 1) + ' V');
    if (P.b === 0) g.lampe(520, 205, 30, P.ac ? a : s.w * (P.ein ? 1 : .3)); else if (P.b === 1) { g.kasten(505, 150, 30, 110, { f: g.bg }); g.pfad(Array.from({ length: 15 }, (_, i) => [520 + (i === 0 || i === 14 ? 0 : i % 2 ? 14 : -14), 150 + i * 110 / 14]), { w: 5, c: misch(g.ink, '#ff5a1f', klemm(s.w * 1.2, 0, 1)) }); for (let i = 0; i < 4; i++) { const y = 300 - ((s.t * 40 + i * 45) % 180); g.pfad(Array.from({ length: 9 }, (_, k) => [560 + i % 2 * 24 + 5 * Math.sin(k), y - k * 4]), { w: 2, c: g.rot, a: s.w * .8 }); } }
    else { g.kasten(508, 140, 24, 130, { f: g.grau, w: 2 }); for (let i = 0; i < 9; i++) g.linie(500, 154 + i * 12, 540, 148 + i * 12, { w: 4, c: '#c8744a' }); const h = P.ac ? a : s.w; for (let i = 0; i < 5; i++) { const y = 292 + (1 - klemm(h * 2.2, 0, 1)) * 66; g.linie(498 + i * 11, y, 510 + i * 11, y + 9 - (i % 3) * 4, { w: 3, c: g.matt }); } g.text('Nägel', 590, 350, { s: 14, c: g.matt }); }
    if (Math.abs(I) > .01) g.pfeil(I > 0 ? 400 : 460, 64, I > 0 ? 60 : -60, 0, { w: 3, c: g.rot, l: 'I' });
  },
  hit: (s, P, x, y) => Math.abs(x - 300) < 60 && Math.abs(y - 75) < 45 ? 's' : null, griffen(s, P) { P.ein = P.ein ? 0 : 1; }, drag() {},
  out(s, P) { const I = this.I(s, P); return [['Stromstärke', 'I', I * 1000, 'mA', 0], ['Spannung', 'U', P.U, 'V', 1], ['Strom fließt', '', !P.ein ? 'nicht, der Kreis ist offen' : P.ac ? 'hin und her' : 'in eine Richtung', '']]; },
  m: 'Die Elektronen wandern in Wirklichkeit nur Bruchteile eines Millimeters je Sekunde. Der Wechselstrom ist hundertfach verlangsamt.', tips: [['Schalter offen', { ein: 0 }], ['Elektromagnet hebt Nägel', { b: 2, U: 10 }], ['Wechselstrom', { ac: 1 }]]
});
