// Wärme und Atome: Gas im Kolben, radioaktiver Zerfall, Photoeffekt

// ---------- Gas im Kolben ----------
const KB = 1.380649e-23, GASE = [[4, 'Helium'], [28, 'Stickstoff'], [44, 'Kohlendioxid'], [131, 'Xenon']];
const gasSig = P => Math.sqrt(KB * P.T / (P.M * 1.66054e-27)); // Streuung einer Geschwindigkeitskomponente in m/s
const gasP = (P, V = P.V) => P.N * 1e21 * KB * P.T / (V / 1000) / 1000; // kPa
const GK = 9e-4, gasB = V => 2.1 * V / 10; // Bildmaßstab: m/s → Kastenhöhen je Sekunde, Kastenbreite je Volumen
VERSUCHE.push({
  id: 'gas', n: 'Gas im Kolben', live: 1,
  q: 'Wie hängen Druck, Volumen und Temperatur zusammen?', zieh: 'Den Kolben am Griff ziehen. Jeder Punkt steht für 10²¹ Teilchen.',
  p: [R_('V', 'Volumen', 'V', 'l', 1, 10, .1, 6), R_('T', 'Temperatur', 'T', 'K', 50, 1000, 5, 300), R_('N', 'Teilchen im Bild', 'N', '', 10, 400, 5, 150), W_('M', 'Gas', GASE, 4)],
  init(s, P) { s.q = []; s.T = P.T; s.M = P.M; s.imp = 0; s.zeit = 0; s.b = gasB(P.V); this.fuell(s, P); },
  fuell(s, P) { const g = gasSig(P) * GK; while (s.q.length > P.N) s.q.pop(); while (s.q.length < P.N) s.q.push([Math.random() * s.b, Math.random(), normal() * g, normal() * g]); },
  step(s, P, dt) {
    if (s.T !== P.T || s.M !== P.M) { const k = Math.sqrt(P.T / s.T * s.M / P.M); for (const p of s.q) { p[2] *= k; p[3] *= k; } s.T = P.T; s.M = P.M; s.imp = s.zeit = 0; }
    if (s.q.length !== P.N) { this.fuell(s, P); s.imp = s.zeit = 0; } const b = gasB(P.V); if (Math.abs(b - s.b) > 1e-9) { s.b = b; s.imp = s.zeit = 0; for (const p of s.q) if (p[0] > b) p[0] = b * (1 - Math.random() * .05); }
    teil(dt, .01, h => { for (const p of s.q) { p[0] += p[2] * h; p[1] += p[3] * h; if (p[0] < 0) { p[0] = -p[0]; p[2] = Math.abs(p[2]); s.imp += 2 * p[2]; } else if (p[0] > b) { p[0] = 2 * b - p[0]; p[2] = -Math.abs(p[2]); s.imp -= 2 * p[2]; } if (p[1] < 0) { p[1] = -p[1]; p[3] = Math.abs(p[3]); s.imp += 2 * p[3]; } else if (p[1] > 1) { p[1] = 2 - p[1]; p[3] = -Math.abs(p[3]); s.imp -= 2 * p[3]; } } });
    s.t += dt; s.zeit += dt; if (s.zeit > 8) { s.imp *= .5; s.zeit *= .5; }
  },
  mess(s, P) { if (s.zeit < 1) return null; const b = s.b, soll = P.N * (gasSig(P) * GK) ** 2 / b, ist = s.imp / s.zeit / (2 * (b + 1)); return gasP(P) * ist / soll; },
  draw(g, s, P) {
    const S = Math.min((g.w - 96) / 2.1, g.h - 74), x0 = Math.max(14, (g.w - 2.1 * S - 70) / 2), y0 = (g.h - S) / 2 + 8, b = gasB(P.V), xk = x0 + b * S; s.g = [x0, S, y0]; const heiss = klemm((P.T - 50) / 950, 0, 1);
    g.kasten(x0, y0, b * S, S, { f: g.hi, fa: g.dunkel ? .12 + .3 * heiss : .35 + .5 * heiss }); g.pfad([[x0 + 2.1 * S + 14, y0 - 5], [x0 - 5, y0 - 5], [x0 - 5, y0 + S + 5], [x0 + 2.1 * S + 14, y0 + S + 5]], { w: 9 });
    const r = 3 + 2.2 * Math.cbrt(P.M / 40); for (const p of s.q) g.kreis(x0 + klemm(p[0], 0, b) * S, y0 + p[1] * S, r, { f: g.ink });
    g.kasten(xk, y0, 18, S, { f: g.ink }); g.kasten(xk + 18, y0 + S / 2 - 6, Math.max(20, 46), 12, { f: g.ink }); s.k = [xk + 64, y0 + S / 2]; g.griff(...s.k, 14);
    const p = gasP(P); g.text(z(p) + ' kPa', x0 + 6, y0 - 26 > 10 ? y0 - 27 : 16, { al: 'left', s: 20, b: 700 }); g.text(z(P.T - 273.15, 0) + ' °C', x0 + 2.1 * S + 12, y0 - 26 > 10 ? y0 - 27 : 16, { al: 'right', s: 16, b: 600 });
  },
  hit: (s, P, x, y) => s.k && Math.abs(x - s.k[0] + 30) < 60 && Math.abs(y - s.k[1]) < 60 ? 'k' : null, drag(s, P, x, y, h, set) { set({ V: klemm((x - 64 - s.g[0]) / s.g[1] / 2.1 * 10, 1, 10) }); }, tf: () => '',
  out(s, P) { const v = Math.sqrt(3) * gasSig(P); return [['Druck nach Gasgesetz', 'p', gasP(P), 'kPa', 1], ['Druck aus Wandstößen im Bild', '', this.mess(s, P), 'kPa', 0], ['p · V', '', gasP(P) * P.V, 'J', 0], ['Stoffmenge', 'n', P.N * 1e21 / 6.02214e23, 'mol', 3], ['Mittleres Tempo (Effektivwert)', 'v', v, 'm/s', 0]]; },
  gr: [{ n: 'Geschwindigkeiten in der Bildebene', u: 'Punkte', xn: 'Geschwindigkeit', xu: 'm/s', immer: 1, kurve(s, P) { const X = 4 * Math.sqrt(KB * 1000 / (P.M * 1.66054e-27)), n = 26, d = X / n, h = Array(n).fill(0), g = gasSig(P), p = []; for (const q of s.q) { const i = Math.floor(Math.hypot(q[2], q[3]) / GK / d); if (i < n) h[i]++; } for (let i = 0; i <= 200; i++) { const v = i / 200 * X; p.push([v, P.N * d * v / (g * g) * Math.exp(-v * v / (2 * g * g))]); } return { x: [0, X], balken: h.map((c, i) => [i * d, (i + 1) * d, c]), bn: 'gezählt', s: [{ n: 'Maxwell-Verteilung', p, k: 1 }] }; } },
    { n: 'Druck bei dieser Temperatur', u: 'kPa', xn: 'Volumen', xu: 'l', kurve(s, P) { const p = []; for (let v = 1; v <= 10; v += .05) p.push([v, gasP(P, v)]); return { x: [0, 10], s: [{ n: 'p', p }], m: [P.V, gasP(P), z(gasP(P), 0) + ' kPa'] }; } }],
  f: [['Gasgesetz', '<i>p V</i> = <i>N k</i><sub>B</sub> <i>T</i> = <i>n R T</i>'], ['Mittlere Energie', '½ <i>m</i> <span class="ue"><i>v</i>²</span> = <span class="fr"><span>3</span><span>2</span></span> <i>k</i><sub>B</sub> <i>T</i>'], ['Mittleres Tempo', `<i>v</i> = ${wz(fr('3 <i>k</i><sub>B</sub> <i>T</i>', '<i>m</i>'))}`]],
  m: 'Ideales Gas: Die Teilchen stoßen nur gegen die Wände. Der Kasten wird auf der eingestellten Temperatur gehalten, auch beim Zusammendrücken. Der Druck aus Wandstößen schwankt, weil nur wenige Punkte gezählt werden.',
  tips: [['Halbes Volumen, doppelter Druck', { V: 3 }], ['Doppelte Temperatur, doppelter Druck', { T: 600 }], ['Schweres Gas ist langsamer, der Druck gleich', { M: 131 }], ['Wenige Teilchen: Der Druck zittert', { N: 15 }]]
});

// ---------- Zerfall ----------
VERSUCHE.push({
  id: 'zerfall', n: 'Radioaktiver Zerfall', einmal: 1,
  q: 'Wann zerfällt ein einzelner Kern, und wann die Hälfte?', zieh: 'Jeder Punkt ist ein Kern. Wann er zerfällt, ist reiner Zufall. Mit „Ton an“ knackt jeder Zerfall wie im Geigerzähler.',
  p: [R_('N', 'Kerne am Anfang', 'N₀', '', 20, 1000, 20, 500), R_('h', 'Halbwertszeit', 'T½', 's', 1, 60, .5, 4), R_('h2', 'Tochterkerne (0 = stabil)', 'T½′', 's', 0, 60, .5, 0)],
  init(s, P) { s.k = new Uint8Array(P.N); s.bl = new Float32Array(P.N).fill(-9); s.A = P.N; s.B = s.C = 0; s.klick = 0; s.halb = null; },
  step(s, P, dt) {
    teil(dt, .02, h => { const a = 1 - 2 ** (-h / P.h), b = P.h2 ? 1 - 2 ** (-h / P.h2) : 0; s.t += h;
      for (let i = 0; i < P.N; i++) { if (s.k[i] === 0) { if (Math.random() < a) { s.k[i] = 1; s.A--; s.B++; s.bl[i] = s.t; s.klick++; } } else if (s.k[i] === 1 && b && Math.random() < b) { s.k[i] = 2; s.B--; s.C++; s.bl[i] = s.t; s.klick++; } }
      if (s.halb == null && s.A <= P.N / 2) s.halb = s.t; if (!s.A && (!P.h2 || !s.B)) { s.done = 1; return false; } });
  },
  draw(g, s, P) {
    const oben = 34, W = g.w - 32, H = g.h - oben - 14, d = Math.sqrt(W * H / P.N); let c = Math.ceil(W / d), D = Math.min(W / c, H / Math.ceil(P.N / c)); for (let q = c - 3; q < c + 6; q++) { if (q < 1) continue; const e = Math.min(W / q, H / Math.ceil(P.N / q)); if (e > D) { D = e; c = q; } }
    const x0 = (g.w - c * D) / 2, y0 = oben + (H - Math.ceil(P.N / c) * D) / 2, r = Math.min(D * .38, 20);
    for (let i = 0; i < P.N; i++) { const x = x0 + (i % c + .5) * D, y = y0 + (Math.floor(i / c) + .5) * D, k = s.k[i]; if (k === 0) g.kreis(x, y, r, { f: g.ink }); else if (k === 1) g.kreis(x, y, r, { f: g.hi, fa: P.h2 ? 1 : .55 }); else g.kreis(x, y, r * .8, { w: 1.5 }); }
    // Der alte Kern zerstiebt in Funken, zuerst auf einer Seite, dann auf der anderen
    const F = [[], [], [], []], n = P.N > 400 ? 7 : P.N > 150 ? 12 : 26; for (let i = 0; i < P.N; i++) { const q = (s.t - s.bl[i]) / .9; if (q < 0 || q >= 1) continue; const x = x0 + (i % c + .5) * D, y = y0 + (Math.floor(i / c) + .5) * D; for (let j = 0; j < n; j++) { const a = (i * 7 + j) * 2.39996, d = r * Math.sqrt((j + .5) / n), u = d * Math.cos(a), v = d * Math.sin(a), w = klemm(q * 1.5 - .25 * (1 + u / r), 0, 1); if (w >= 1) continue; const o = r * w * (1.6 + (j * 5 + i) % 7 * .3), k = Math.max(1, r * .17) * (1 - .6 * w); F[Math.min(3, Math.floor(w * 4))].push([x + u + o * (Math.cos(a) * .8 + .5) + 3 * w * Math.sin(a * 3 + w * 5), y + v + o * (Math.sin(a) * .8 - .45), k]); } }
    F.forEach((l, i) => { if (!l.length) return; const e = g.c; e.globalAlpha = 1 - i * .24; e.fillStyle = i < 2 ? g.schein : g.gelb; e.beginPath(); for (const [x, y, k] of l) { e.moveTo(x + k, y); e.arc(x, y, k, 0, TAU); } e.fill(); e.globalAlpha = 1; });
    g.text(`${s.A} von ${P.N} Kernen übrig`, g.w / 2, 18, { s: 17, b: 700 });
  },
  klang: s => { const k = s.klick; s.klick = 0; return k; }, win: (s, P) => Math.max(s.t, 5 * P.h),
  out(s, P) { const l = Math.LN2 / P.h; return [['Noch nicht zerfallen', 'N', s.A, '', 0], ['Nach dem Gesetz erwartet', '', P.N * 2 ** (-s.t / P.h), '', 0], ['Tochterkerne', '', s.B, '', 0], ...(P.h2 ? [['Endkerne', '', s.C, '', 0]] : []), ['Zerfallskonstante', 'λ', l, '1/s', 4], ['Erwartete Aktivität', 'A', l * s.A, 'Bq', 1], ['Hälfte war weg nach', '', s.halb, 's', 1]]; },
  gr: [{ n: 'Anzahl der Kerne', u: '', y: [['gezählt', s => s.A], ['Zerfallsgesetz', (s, P) => P.N * 2 ** (-s.t / P.h)], ['Tochterkerne', s => s.B]] }],
  f: [['Zerfallsgesetz', '<i>N</i> = <i>N</i>₀ · e<sup>−<i>λt</i></sup> = <i>N</i>₀ · 2<sup>−<i>t</i>/<i>T</i>½</sup>'], ['Zerfallskonstante', `<i>λ</i> = ${fr('ln 2', '<i>T</i>½')}`], ['Aktivität', '<i>A</i> = <i>λ N</i>']],
  m: 'Jeder Kern wird in jedem Zeitschritt unabhängig ausgelost. Darum weicht jede Messung etwas vom Gesetz ab, bei wenigen Kernen stärker.',
  tips: [['Nur 20 Kerne: Das Gesetz wird ungenau', { N: 20 }], ['1000 Kerne folgen der Kurve genau', { N: 1000 }], ['Radon-220: Halbwertszeit knapp eine Minute', { h: 55.5, N: 1000 }], ['Zerfallskette mit zwei Stufen', { N: 1000, h: 3, h2: 6 }]]
});

// ---------- Photoeffekt ----------
const HC = 1239.84, METALL = [[1.95, 'Cäsium (1,95 eV)'], [2.29, 'Kalium (2,29 eV)'], [2.36, 'Natrium (2,36 eV)'], [4.3, 'Zink (4,3 eV)'], [4.65, 'Kupfer (4,65 eV)']];
const pho = P => { const E = HC / P.l, K = E - P.W; return { E, K, an: K > 0 ? klemm(1 - P.U / K, 0, 1) : 0 }; };
VERSUCHE.push({
  id: 'photoeffekt', n: 'Photoeffekt', live: 1,
  q: 'Warum löst schwaches blaues Licht Elektronen, starkes rotes aber nicht?', zieh: 'Links die beleuchtete Metallplatte, rechts die Auffangplatte. Die Gegenspannung bremst die Elektronen.',
  p: [R_('l', 'Wellenlänge des Lichts', 'λ', 'nm', 150, 750, 5, 400), R_('I', 'Lichtstärke', '', '%', 0, 100, 5, 60), R_('U', 'Gegenspannung', 'U', 'V', 0, 6, .05, .3), W_('W', 'Metall', METALL, 2.29)],
  init(s) { s.ph = []; s.el = []; s.a = 0; s.b = 0; },
  step(s, P, dt) {
    const { K } = pho(P); s.t += dt; s.a += dt * P.I * .22; while (s.a > 1) { s.a--; s.ph.push([0, Math.random()]); }
    for (const p of s.ph) { p[0] += dt * 1.1; if (p[0] >= 1 && !p[2]) { p[2] = 1; if (K > 0 && Math.random() < .7) s.el.push([0, p[1], 0, K * Math.sqrt(Math.random()), 1]); } } s.ph = s.ph.filter(p => !p[2]);
    // Elektron: v² ∝ Energie, konstante Bremsung durch die Gegenspannung
    for (const e of s.el) { const k = .55; e[2] ||= k * Math.sqrt(e[3]); const a = -P.U * k * k / 2; e[0] += e[2] * dt + .5 * a * dt * dt; e[2] += a * dt || 1e-9; if (e[0] >= 1) { e[4] = 0; s.b++; } if (e[0] < 0) e[4] = 0; } s.el = s.el.filter(e => e[4]);
  },
  draw(g, s, P) {
    const { E, K, an } = pho(P), xl = Math.max(50, g.w * .13), xr = g.w - xl, y0 = g.h * .3, y1 = g.h - 34, H = y1 - y0, sicht = lichtfarbe(P.l), fa = sicht ? hex(sicht) : '#b79bff';
    g.kasten(xl - 26, y0 - 40, xr - xl + 52, H + 62, { w: 2.5, r: 40, f: g.hi, fa: .28 }); g.kasten(xl - 7, y0 - 8, 12, H + 16, { f: g.ink }); g.kasten(xr - 5, y0 - 8, 12, H + 16, { f: g.ink });
    const q0 = [g.w * .62, -14]; g.c.save(); for (const p of s.ph) { const zy = y0 + p[1] * H, dx = xl + 5 - q0[0], dy = zy - q0[1], L = Math.hypot(dx, dy), u = dx / L, v = dy / L, x = q0[0] + dx * p[0], y = q0[1] + dy * p[0], n = 56, w = []; for (let i = 0; i <= n; i++) { const t = (i / n - .5) * 48, a = 8 * Math.sin(t * TAU / klemm(P.l / 34, 6, 22)) * Math.cos(t / 48 * Math.PI); w.push([x + u * t - v * a, y + v * t + u * a]); } g.pfad(w, { w: 2.4, c: fa }); } g.c.restore();
    for (const e of s.el) { const x = xl + 5 + e[0] * (xr - xl - 10), y = y0 + e[1] * H; g.kreis(x, y, 8, { f: g.blau }); g.text('−', x, y, { halo: false, c: g.auf, s: 14, b: 700 }); }
    g.text(z(P.l, 0) + ' nm ' + (sicht ? '' : P.l < 380 ? '(UV)' : ''), 14, 20, { al: 'left', s: 18, b: 700 }); g.text(K <= 0 ? 'Energie reicht nicht' : an ? 'Strom fließt' : 'Gegenspannung stoppt alle', g.w - 14, 20, { al: 'right', s: 18, b: 700 });
    if (P.U) { g.text('+', xl + 2, y0 - 22, { s: 22, b: 700, halo: false }); g.text('−', xr - 2, y0 - 22, { s: 22, b: 700, halo: false }); }
  },
  tf: () => '',
  out(s, P) { const { E, K, an } = pho(P); return [['Energie eines Photons', 'h·f', E, 'eV', 2], ['Schnellste Elektronen', 'E_max', K > 0 ? K : 'keine Elektronen', K > 0 ? 'eV' : '', 2], ['Nötige Gegenspannung', 'U_G', K > 0 ? K : null, 'V', 2], ['Tempo der schnellsten', 'v', K > 0 ? Math.sqrt(2 * EM * K) / 1000 : null, 'km/s', 0], ['Grenzwellenlänge', 'λ_G', HC / P.W, 'nm', 0], ['Fotostrom, gemessen am Höchstwert', '', P.I * an, '%', 0]]; },
  gr: [{ n: 'Energie der schnellsten Elektronen', u: 'eV', xn: 'Frequenz', xu: 'THz', kurve(s, P) { const p = [], { K } = pho(P), f = 299792 / P.l; for (let q = 400; q <= 2000; q += 4) p.push([q, Math.max(0, 4.135668e-3 * q - P.W)]); return { x: [400, 2000], s: [{ n: 'E max', p }], m: [f, Math.max(0, K), z(Math.max(0, K), 2) + ' eV'] }; } },
    { n: 'Fotostrom', u: '%', xn: 'Gegenspannung', xu: 'V', kurve(s, P) { const p = []; for (let u = 0; u <= 6; u += .02) p.push([u, P.I * pho({ ...P, U: u }).an]); const v = P.I * pho(P).an; return { x: [0, 6], y: [0, 100], s: [{ n: 'Strom', p }], m: [P.U, v, z(v, 0) + ' %'] }; } }],
  f: [['Einstein-Gleichung', '<i>E</i><sub>max</sub> = <i>h f</i> − <i>W</i><sub>A</sub>'], ['Gegenspannung', '<i>e U</i><sub>G</sub> = <i>E</i><sub>max</sub>'], ['Photonenenergie', `<i>E</i> = <i>h f</i> = ${fr('<i>h c</i>', '<i>λ</i>')} ≈ ${fr('1240 eV nm', '<i>λ</i>')}`]],
  m: 'Austrittsarbeiten sind Richtwerte, sie schwanken je nach Oberfläche. Wie der Strom mit der Gegenspannung abnimmt, ist als einfache Gerade angesetzt. Die Farbe der Lichtteilchen entspricht der Wellenlänge, UV ist hell gezeichnet.',
  tips: [['Rotes Licht, volle Stärke: nichts passiert', { l: 650, I: 100, W: 2.29 }], ['Schwaches UV-Licht genügt', { l: 300, I: 15 }], ['Zink braucht UV', { W: 4.3, l: 250 }], ['Gegenspannung genau treffen', { l: 400, U: .8 }]]
});
