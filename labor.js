// Oberfläche: Auswahl, Regler, Zeitablauf, Diagramm, Messreihe
{
const $ = i => document.getElementById(i), el = (t, a = {}, ...k) => { const e = document.createElement(t); for (const [n, v] of Object.entries(a)) n === 'on' ? Object.entries(v).forEach(([x, f]) => e.addEventListener(x, f)) : n in e && n !== 'style' && n !== 'list' ? e[n] = v : e.setAttribute(n, v); e.append(...k); return e; };
const htmlZeichen = s => { const [a, b] = s.split('_'); return `<i>${a}</i>${b ? `<sub>${b}</sub>` : ''}`; };

// ---------- Formelsatz ----------
// Kurze Formeln stehen als HTML in den Versuchen und werden hier nach LaTeX übersetzt; ohne KaTeX bleibt das HTML stehen
const GRIECH = { α: 'alpha', β: 'beta', γ: 'gamma', δ: 'delta', ε: 'varepsilon', η: 'eta', ϑ: 'vartheta', κ: 'kappa', λ: 'lambda', μ: 'mu', µ: 'mu', ν: 'nu', π: 'pi', ρ: 'rho', σ: 'sigma', τ: 'tau', φ: 'varphi', ψ: 'psi', ω: 'omega', Δ: 'Delta', Φ: 'varPhi', Ω: 'Omega', ħ: 'hbar', '·': 'cdot', '√': 'surd', '≤': 'le', '≥': 'ge', '≈': 'approx', '~': 'sim', '→': 'to', '∞': 'infty' }, TIEF = '₀₁₂₃₄₅₆₇₈₉', HOCHZ = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const FEST = { '−': '-', '½': '\\tfrac12 ', '′': "'", '″': "''", '\u00a0': '\\;', '°': '^\\circ ', '%': '\\%', 'Û': '\\hat U ', 'Î': '\\hat I ', '&': '\\&' };
function texText(t, kursiv) {
  let o = ''; const teile = t.replace(/^½(?=$)/, '½').match(/\d+,\d+|(?:arcsin|sin|cos|tan|ln|lg|log)(?![a-zäöü])|[A-Za-zÄÖÜäöüß]+\.?(?:[ -]+[A-Za-zÄÖÜäöüß]{2,}\.?)*|x̂|ν̄|./gsu) ?? [];
  for (const q of teile) {
    if (/^\d+,\d+$/.test(q)) o += q.replace(',', '{,}'); else if (/^(arcsin|sin|cos|tan|ln|lg|log)$/.test(q)) o += '\\' + q + ' '; else if (q === 'x̂') o += '\\hat x '; else if (q === 'ν̄') o += '\\bar\\nu ';
    else if (/^[A-Za-zÄÖÜäöüß]/.test(q)) o += kursiv ? q : `\\text{${q}}`; else if (GRIECH[q]) o += '\\' + GRIECH[q] + ' '; else if (q in FEST) o += FEST[q]; else if (TIEF.includes(q)) o += '_' + TIEF.indexOf(q); else if (HOCHZ.includes(q)) o += '^' + HOCHZ.indexOf(q);
    else if (q === ' ') o += '\\ '; else if (q === '-') o += '\\text{-}'; else o += q;
  }
  return o;
}
function texAus(k, kursiv) {
  let o = ''; for (const n of k.childNodes) {
    if (n.nodeType === 3) { o += texText(n.data, kursiv); continue; } const c = n.className, i = () => texAus(n, kursiv);
    if (c === 'fr') o += `\\frac{${texAus(n.children[0])}}{${texAus(n.children[1])}}`; else if (c === 'wz') o += `\\sqrt{${texAus(n.children[0])}}`; else if (c === 'ue') o += n.textContent.length === 1 ? `\\vec{${i()}}` : `\\overline{${i()}}`;
    else if (n.localName === 'i') o += texAus(n, true); else if (n.localName === 'sub') o += `_{${/^[iknxyz]$/.test(n.textContent) ? n.textContent : i()}}`; else if (n.localName === 'sup') o += `^{${i()}}`; else o += i();
  }
  return o.replace(/([Tt])('?)\\tfrac12 ('?)/g, '$1$2$3_{1/2}').replace(/\\surd 2/g, '\\sqrt 2').replace(/(\\(?:arcsin|sin|cos|tan|ln|lg|log) (?:\^2)?)(\\ )+/g, '$1').replace(/([a-zA-Z0-9}\]])(?:\\ )(?=[a-zA-Z0-9\\(])(?!\\(?:text|le|ge|approx|sim|to|cdot)\b)/g, '$1\\,').replace(/(\\ )+(=|\\approx |\\le |\\ge |\\sim |\\to |\\cdot |\+|-|<|>)(\\ )+/g, ' $2 ').replace(/\\ $/, '');
}
const huelle = document.createElement('template'), tex = (t, gross) => { try { return katex.renderToString(t, { displayMode: !!gross, throwOnError: false, strict: 'ignore' }); } catch { return ''; } };
const formelHtml = h => { huelle.innerHTML = h; return tex(`\\displaystyle ${texAus(huelle.content)}`) || h; }, zMerk = {}, zeichen = s => zMerk[s] ??= formelHtml(htmlZeichen(s)).replace('\\displaystyle', '');
const klar = q => q.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// Klammer davor und Satzzeichen danach bleiben an kurzen Formeln hängen
// Zahl und Einheit bleiben in einer Zeile
const einheit = q => q.replace(/(\d) (?=(?:[kMGmµnpfc]?(?:m|s|g|N|J|W|V|A|Ω|Hz|eV|T|C|F|H|Sv|Pa|K|l)|min|h|bar|%|°C|u|AE|pc)(?![A-Za-zäöüß]))/g, '$1\u00a0');
const satz = t => t.split(/(\(?\$[^$]*\$[).,;:]*)/).map((q, i) => { if (!(i % 2)) return einheit(klar(q.replace(/ = (?=\S{1,7}(\s|$))/g, '\u00a0=\u00a0').replace(/°\)/g, '°\u2009)'))); const [, a, f, e] = q.match(/^(\(?)\$([^$]*)\$(.*)$/), h = a + (tex(f) || `<i>${klar(f)}</i>`) + e; return (a || e) && f.length < 34 ? `<span class="fest">${h}</span>` : h; }).join('');
// Zu breite Gleichungen brechen vor einem Relationszeichen um, notfalls werden sie etwas kleiner gesetzt
function passen() { for (const e of document.querySelectorAll('#herleitung [data-g]')) { e.style.fontSize = ''; if (e.dataset.um) { e.innerHTML = tex(e.dataset.g, 1) || klar(e.dataset.g); delete e.dataset.um; } if (e.scrollWidth <= e.clientWidth) continue; const h = tex('\\displaystyle ' + e.dataset.g); if (!h) continue; e.innerHTML = h; e.dataset.um = 1; if (e.scrollWidth > e.clientWidth) e.style.fontSize = Math.max(.8, e.clientWidth / e.scrollWidth - .01) + 'em'; } }
let passenbald; addEventListener('resize', () => { clearTimeout(passenbald); passenbald = setTimeout(passen, 150); }); document.fonts?.ready.then(passen);
// Mehrere Gleichungen in einer Zeile werden einzeln gesetzt, damit sie auf schmalen Schirmen umbrechen
const absatz = g => { const T = []; let tief = 0, a = 0; for (let i = 0; i < g.length; i++) { if (g[i] === '{') tief++; else if (g[i] === '}') tief--; else if (!tief && (g.startsWith('\\qquad', i) || g.startsWith('\\quad', i) && /,\s*$/.test(g.slice(a, i)))) { T.push(g.slice(a, i)); a = i + (g[i + 2] === 'q' ? 6 : 5); } } T.push(g.slice(a)); return /\\begin|\\left/.test(g) && T.some(q => (q.match(/\\left/g) || []).length !== (q.match(/\\right(?!arrow)/g) || []).length || (q.match(/\\begin/g) || []).length !== (q.match(/\\end/g) || []).length) ? [g] : T; };
const SCHLUESSEL = 'physiklabor-1', ruhig = matchMedia('(prefers-reduced-motion: reduce)'), nacht = matchMedia('(prefers-color-scheme: dark)');
let lager = { id: '', kl: 7, P: {}, M: {}, A: {} };
let V, P, s, laeuft = false, neuZeichnen = true, dunkel = false, thema, gi = 0, hist, tempo = 1, griff = null, zeiger = null, kurveCache = null, ui = {}, letzteWerte = 0;

// ---------- Farben ----------
// Farben tragen im Bild eine Bedeutung: rot = Plus oder Nordpol, blau = Minus oder Elektron, grün = Südpol, gelb = Licht
// Sieben Klassen, sieben Spektralfarben: Klasse 7 langwellig (rot), Klasse 13 kurzwellig (violett). Das Arbeitsblatt bleibt weiß.
// nacht: Grund der Bilder, akz: Schrift darauf, papier: Grund zum Lesen (hell, dunkel), druck: Schrift darauf, netz: Millimeterpapier (hell, dunkel)
const WELT = {
  7: { nacht: '#370711', akz: '#feb4b5', papier: ['#fef3f3', '#43171d'], druck: '#7d222d', netz: [['#f9dfdf', '#f0c5c5', '#de9495'], ['#3b1e1f', '#492829', '#6f4142']] },
  8: { nacht: '#350f01', akz: '#feb898', papier: ['#fff3ee', '#3f1e11'], druck: '#772e00', netz: [['#f7e1d7', '#eec7b6', '#db997b'], ['#3a2014', '#482a1d', '#6e4431']] },
  9: { nacht: '#2c1a00', akz: '#f2c26f', papier: ['#fbf5ec', '#382609'], druck: '#5f4200', netz: [['#f0e5d2', '#e3cead', '#c9a567'], ['#33250b', '#403012', '#624c23']] },
  10: { nacht: '#002513', akz: '#8fe0a5', papier: ['#eff9f1', '#103120'], druck: '#005729', netz: [['#d9ecdd', '#badbc1', '#7fbc8f'], ['#152e1c', '#1e3a26', '#335a3e']] },
  11: { nacht: '#002327', akz: '#5de1e8', papier: ['#ecf9f9', '#013135'], druck: '#035256', netz: [['#d2ecee', '#abdbde', '#5dbcc1'], ['#022e30', '#083a3d', '#165a5e']] },
  12: { nacht: '#06193f', akz: '#adccff', papier: ['#f1f6fe', '#142649'], druck: '#1a448a', netz: [['#dce7fa', '#bed2f3', '#8aace4'], ['#1a283e', '#24334c', '#3b5074']] },
  13: { nacht: '#220f3b', akz: '#d6bcff', papier: ['#f7f4fe', '#2e1d46'], druck: '#55327e', netz: [['#e9e2f6', '#d7caed', '#b59edb'], ['#2c223a', '#382d48', '#56476e']] }
};
let W = WELT[11], NACHT = W.nacht;
function welt(kl) {
  W = WELT[kl] ?? WELT[11]; NACHT = W.nacht; const r = document.documentElement.style; for (const [n, v] of [['nacht', W.nacht], ['akz', W.akz], ['papier', `light-dark(${W.papier})`], ['druck', `light-dark(${W.druck}, ${W.akz})`], ['x', (kl - 6.5) / 7 * 100 + '%']]) r.setProperty('--' + n, v);
}
// Kennfarbe je Teilgebiet in den Bildern
const FELD = { mech: '#ffbe5c', strom: '#7fe0a4', waerme: '#ff9068', welle: '#62d6cd', atom: '#b7a1ff', optik: '#8fc9ff' }, saetze = {};
function palette(f, druck) {
  return saetze[f + NACHT + !!druck] ??= (() => { const bg = druck ? '#ffffff' : NACHT, m = t => misch(bg, druck ? '#000000' : '#e2ecff', t);
    if (druck && f !== 'optik') return { dunkel: 0, auf: '#ffffff', bg, ink: '#111111', hi: '#ffffff', aufHi: '#111111', kante: '#111111', matt: m(.66), grau: m(.2), stahl: '#4a4a4a', erde: m(.08), rot: '#c4221a', blau: '#174a9e', gruen: '#17733f', gelb: '#d96f00', licht: '#ffe27a', schein: '#fff27a', wasser: '#8ec5ea', lo: '#174a9e', wm: bg, top: '#c4221a', akz: '#174a9e' };
    const n = q => misch(NACHT, '#e2ecff', q), T = { dunkel: 1, auf: '#05070f', bg: NACHT, tief: '#02030a', ink: '#f3f7ff', hi: n(.26), aufHi: '#ffffff', kante: '#f3f7ff', matt: n(.7), grau: n(.3), stahl: n(.58), balken: n(.72), erde: n(.07), netz: '#4fb3ad', rot: '#ff6d5a', blau: '#6fb6ff', gruen: '#4fd8b0', gelb: '#ffb648', licht: '#ffe3a1', schein: '#ffcf6b', wasser: '#2b7f9e', lo: '#3f7fe0', wm: NACHT, top: '#a6f3e6', akz: FELD[f] };
    T.leucht = new Set([T.rot, T.blau, T.gruen, T.gelb, T.licht, T.schein, T.akz, T.top]); return T; })();
}
const papierfarben = () => { const [fein, halb, grob] = W.netz[+dunkel]; return { bg: W.papier[+dunkel], ink: dunkel ? '#f5f6fa' : '#16181d', matt: dunkel ? '#b9bec9' : '#50555f', fein, halb, grob }; };
function faerben() { const a = document.documentElement.dataset.theme; dunkel = !!(a ? a === 'dark' : nacht.matches); if (V) thema = palette(GEBIET[V.id]); neuZeichnen = true; if (V) legende(); for (const k of karten) k.frisch = false; malen(); if (V) punktBild(); }
nacht.addEventListener('change', () => faerben()); new MutationObserver(() => faerben()).observe(document.documentElement, { attributeFilter: ['data-theme'] });

// ---------- Speicher ----------
let sp; const sichern = () => { clearTimeout(sp); sp = setTimeout(() => { try { localStorage.setItem(SCHLUESSEL, JSON.stringify(lager)); } catch {} }, 250); };
const grund = v => ({ ...Object.fromEntries(v.p.filter(p => !p.lies).map(p => [p.k, p.d])), ...(v.zusatz ? { zu: structuredClone(v.zusatz) } : {}) });

// ---------- Leinwand ----------
const cv = $('bild'), st = new Stift(cv.getContext('2d')), gc = $('graf'), gs = new Stift(gc.getContext('2d')), mc = $('punkte'), ms = new Stift(mc.getContext('2d')), mass = { b: [0, 0], g: [0, 0], m: [0, 0] };
function groesse(c, k) { const r = c.parentElement.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2), w = Math.round(r.width), h = Math.round(r.height); if (!w || !h) return; mass[k] = [w, h]; c.width = w * d; c.height = h * d; c.getContext('2d').setTransform(d, 0, 0, d, 0, 0); neuZeichnen = true; }
const wacht = new ResizeObserver(() => { groesse(cv, 'b'); groesse(gc, 'g'); groesse(mc, 'm'); if (V) punktBild(); }); for (const c of [cv, gc, mc]) wacht.observe(c.parentElement);
Promise.all(['italic 19px KaTeX_Math', '19px KaTeX_Main', '300 14px Jost', '400 14px Jost', '600 14px Jost'].map(f => document.fonts.load(f, 'Fxλ1'))).catch(() => {}).then(() => { neuZeichnen = true; for (const k of karten) k.frisch = false; malen(); });

// ---------- Ablauf ----------
const zGraf = () => V.gr.filter(g => g.y);
function vonVorn(alt) {
  s = { t: 0 }; V.init(s, P, alt); s.t ||= 0; hist = { t: [], y: zGraf().map(g => g.y.map(() => [])), sp: zGraf().map(() => [0, 0]) }; kurveCache = null; neuZeichnen = true; merken(true);
}
const fenster = () => typeof V.win === 'function' ? V.win(s, P) : V.win ?? 10;
function merken(zwang) {
  if (V.still || !hist) return; const l = hist.t.at(-1), w = fenster(); if (!zwang && l != null && s.t - l < w / 500 && !s.done) return; if (l === s.t) return;
  hist.t.push(s.t); zGraf().forEach((g, i) => g.y.forEach(([, f], j) => { const v = f(s, P); hist.y[i][j].push(v); if (isFinite(v)) { hist.sp[i][0] = Math.min(hist.sp[i][0], v); hist.sp[i][1] = Math.max(hist.sp[i][1], v); } }));
  if (!V.einmal && hist.t.length > 1400) { const n = hist.t.findIndex(t => t > s.t - w * 1.05); if (n > 100) { hist.t.splice(0, n); hist.y.forEach(a => a.forEach(b => b.splice(0, n))); } }
}
const rate = () => typeof V.rate === 'function' ? V.rate(s, P) : V.rate ?? s.rate ?? 1;
function schrittVor(dt) { if (s.done) return; V.step(s, P, dt * rate()); merken(); neuZeichnen = true; if (s.done) { merken(true); laeuft = false; knopf(); } }
const knopf = () => { $('start').textContent = laeuft ? 'Pause' : s.done ? 'Noch einmal' : s.t ? 'Weiter' : 'Start'; };
function los() { if (V.still) return; if (s.done) vonVorn(s); laeuft = true; knopf(); }
let zuletzt = 0;
function bild(jetzt) {
  const dt = Math.min(.05, (jetzt - zuletzt) / 1000); zuletzt = jetzt; if (V) schwenken(dt); beleben(dt); let neu = false;
  if (!V); else if (laeuft && !griff) schrittVor(dt * tempo); else if (laeuft && griff && V.live) schrittVor(dt * tempo); else if (V.lebt && !ruhig.matches) { V.step(s, P, dt); neuZeichnen = true; }
  if (V) klingen();
  if (V && neuZeichnen && mass.b[0]) {
    neuZeichnen = false; neu = true; malenGross(); $('zeit').textContent = V.still ? '' : V.tf ? V.tf(s.t) : z(s.t, 2) + ' s';
    if (jetzt - letzteWerte > 110 || !laeuft) { letzteWerte = jetzt; werte(); } if (V.gr.length) grafik();
  }
  geist.takt(neu, geistDa());
  requestAnimationFrame(bild);
}

// ---------- Ton ----------
let ac, osz, laut, tonAn = false;
function klingen() {
  if (!tonAn || !ac) { if (V.klang) s.klick = 0; return; }
  const t = laeuft && V.ton ? V.ton(s, P) : null; if (t) osz.frequency.setTargetAtTime(t[0], ac.currentTime, .012); const kl = t && t[2] ? t[2].join() : ''; if (kl !== osz.kl) { osz.kl = kl; if (kl) osz.setPeriodicWave(ac.createPeriodicWave(new Float32Array(t[2].length + 1), new Float32Array([0, ...t[2]]))); else osz.type = 'triangle'; } laut.gain.setTargetAtTime(t ? t[1] * .16 : 0, ac.currentTime, .02);
  if (V.klang) for (let n = Math.min(V.klang(s), 5); n > 0; n--) { const q = ac.createBufferSource(), b = ac.createBuffer(1, 90, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < 90; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / 90) * .35; q.buffer = b; q.connect(ac.destination); q.start(ac.currentTime + Math.random() * .02); }
}
$('ton').onclick = () => { tonAn = !tonAn; if (tonAn) try { ac ??= new AudioContext(); ac.resume().catch(() => {}); if (!osz) { osz = ac.createOscillator(); laut = ac.createGain(); osz.type = 'triangle'; laut.gain.value = 0; osz.connect(laut).connect(ac.destination); osz.start(); } } catch { tonAn = false; } $('ton').setAttribute('aria-pressed', tonAn); $('ton').textContent = tonAn ? 'Ton aus' : 'Ton an'; };

// ---------- Regler ----------
const wert = p => p.lies ? p.lies(P) : P[p.k], runde = (p, v, fein) => { if (p.lg) return +klemm(v, p.a, p.b).toPrecision(fein ? 5 : 2); const st = !fein ? p.st : p.u || p.st < 1 ? p.st / 10 : 1; return +(Math.round((klemm(v, p.a, p.b) - p.a) / st) * st + p.a).toFixed(6); }; // getippte Werte dürfen feiner sein als die Reglerschritte
const lgOrt = (p, v) => Math.log(v / p.a) / Math.log(p.b / p.a) * 300, lgWert = (p, q) => p.a * (p.b / p.a) ** (q / 300); // Regler über mehrere Zehnerpotenzen
const zahl = (p, v) => { let d = stellen(p.st); while (d < 6 && Math.abs(+v.toFixed(d) - v) > 1e-7) d++; return z(v, d); };
function reglerZeigen() { for (const p of V.p) { const u = ui[p.k], v = wert(p); if (p.tg) u.checked = !!v; else if (p.op) u.value = v; else { if (p.lg) u.r.setAttribute('aria-valuetext', `${zahl(p, v)} ${p.u}`); u.r.value = p.lg ? lgOrt(p, v) : v; u.r.style.setProperty('--q', p.lg ? lgOrt(p, v) / 3 + '%' : (v - p.a) / (p.b - p.a) * 100 + '%'); if (document.activeElement !== u.t) u.t.value = zahl(p, v); } } }
function setze(o, fertig, fein) {
  let neu = false; for (const [k, v] of Object.entries(o)) { const p = V.p.find(q => q.k === k), w = p.tg ? (v ? 1 : 0) : p.op ? +v : runde(p, v, fein); if (w === wert(p)) continue; if (p.setz) p.setz(P, w); else P[k] = w; if (p.neu || !(p.live ?? V.live)) neu = true; }
  if (neu) { vonVorn(s); if (V.einmal && !fertig) laeuft = false; } if (fertig && !ruhig.matches && !V.still && (neu || (V.einmal && !s.t))) laeuft = true;
  kurveCache = null; neuZeichnen = true; reglerZeigen(); knopf(); sichern();
}
function reglerBauen() {
  ui = {}; const zl = V.p.map(p => {
    const id = `${V.id}-${p.k}`;
    if (p.tg) { ui[p.k] = el('input', { type: 'checkbox', id, on: { change: e => setze({ [p.k]: e.target.checked }, 1) } }); return el('label', { className: 'schalter', htmlFor: id }, ui[p.k], el('span', {}, p.n)); }
    if (p.op) { ui[p.k] = el('select', { id, on: { change: e => setze({ [p.k]: e.target.value }, 1) } }, ...p.op.map(([v, n]) => el('option', { value: v }, n))); return el('div', { className: 'wahl' }, el('label', { htmlFor: id }, p.n), ui[p.k]); }
    const r = el('input', { type: 'range', id, min: p.lg ? 0 : p.a, max: p.lg ? 300 : p.b, step: p.lg ? 1 : p.st, on: { input: e => setze({ [p.k]: p.lg ? lgWert(p, +e.target.value) : +e.target.value }), change: () => { if (V.einmal) setzeLos(); } } });
    const t = el('input', { type: 'text', inputMode: 'decimal', id: id + '-zahl', autocomplete: 'off', 'aria-label': `${p.n}${p.u ? ' in ' + p.u : ''}`, on: { change: e => { let x = e.target.value.replace(/\s/g, '').replace('−', '-'); if (p.b >= 1000 && /^-?\d{1,3}(\.\d{3})+(,\d*)?$/.test(x)) x = x.replaceAll('.', ''); const v = parseFloat(x.replace(',', '.')); if (isFinite(v)) setze({ [p.k]: v }, 1, 1); e.target.value = zahl(p, wert(p)); }, keydown: e => { if (e.key === 'Enter') e.target.blur(); }, focus: e => e.target.select() } });
    ui[p.k] = { r, t }; const l = el('label', { htmlFor: id }, p.n); if (p.s) { const q = el('span', { className: 'sym' }); q.innerHTML = zeichen(p.s); l.append(' ', q); }
    return el('div', { className: 'zeile' }, l, el('span', { className: 'feld' }, t, el('span', {}, p.u)), r);
  }), n = zl.length > 5 ? 4 : 5; $('regler').replaceChildren(...zl.slice(0, n)); $('regler2').replaceChildren(...zl.slice(n)); $('mehrregler').hidden = zl.length <= n; $('mehrregler').open = false;
  $('knoepfe').replaceChildren(...(V.btn ?? []).map(([n, f]) => el('button', { type: 'button', on: { click: () => { f(s, P); kurveCache = null; neuZeichnen = true; reglerZeigen(); sichern(); } } }, n)));
  reglerZeigen();
}
function setzeLos() { if (!laeuft && !s.t && !ruhig.matches) { laeuft = true; knopf(); } }

// ---------- Ablesen ----------
let wKey = '';
function werte() {
  const o = V.out(s, P), key = V.id + o.map(r => r[0]).join('|'), n = o.length > 5 ? 4 : 5;
  if (key !== wKey) { wKey = key; const zl = o.map(([n, sy]) => { const dt = el('dt', {}, n); if (sy) { const q = el('span', { className: 'sym' }); q.innerHTML = zeichen(sy); dt.append(' ', q); } return el('div', {}, dt, el('dd', {}, el('b'), el('span'))); }); $('werte').replaceChildren(...zl.slice(0, n)); $('werte2').replaceChildren(...zl.slice(n)); $('mehrwerte').hidden = o.length <= n; $('ablesen').hidden = !o.length; }
  [...$('werte').children, ...$('werte2').children].forEach((d, i) => { const [, , v, u, st] = o[i], b = d.querySelector('b'), t = z(v, st); if (b.textContent !== t) b.textContent = t; b.className = typeof v === 'string' ? 'wort' : ''; d.querySelector('dd span').textContent = t === '–' || !u ? '' : u; });
}

// ---------- Diagramm ----------
const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim(), farbe = i => { const gr = W === WELT[10] || W === WELT[11]; return (dunkel ? [W.akz, '#ffffff', gr ? '#ffb27a' : '#63d39d'] : [W.druck, '#16181d', gr ? '#a63f10' : '#0d7a4b'])[i]; }, STRICH = [[], [9, 5], [2, 5]];
function grafWahl() {
  if (!V.gr.length) return; gi = Math.min(gi, V.gr.length - 1); const g = V.gr[gi]; $('grafname').textContent = V.gr.length > 1 ? '' : g.n; kurveCache = null; neuZeichnen = true;
  $('grafwahl').replaceChildren(...(V.gr.length > 1 ? V.gr.map((g, i) => el('button', { type: 'button', 'aria-pressed': i === gi, on: { click: () => { gi = i; grafWahl(); } } }, g.n)) : []));
  legende();
}
function legende() { const g = V.gr[gi], n = g.y ? g.y.map(y => y[0]) : g.bn ? [g.bn, 'Maxwell-Verteilung'] : (V.gr[gi].leg ?? []); $('legende').replaceChildren(...(n.length > 1 ? n.map((t, i) => { const q = el('span', {}); q.innerHTML = `<svg width="30" height="10" aria-hidden="true"><line x1="2" y1="5" x2="28" y2="5" stroke="${farbe(i)}" stroke-width="2.5" stroke-dasharray="${STRICH[i]}"/></svg>`; q.append(t); return q; }) : [])); }
// Millimeterpapier mit Achsen: Die kräftigen Linien liegen auf den beschrifteten Werten
function papier(g, w, h, T, xr, yr, oben, unten) {
  if (yr[1] - yr[0] < 1e-9) yr[1] = yr[0] + 1; const sy = schritt(yr[1] - yr[0], Math.max(2, h / 60)); yr = [Math.floor(yr[0] / sy + 1e-6) * sy, Math.ceil(yr[1] / sy - 1e-6) * sy];
  const dy = stellen(sy), c = g.c; c.font = `500 13px ${SANS}`; const lab = []; for (let v = yr[0]; v <= yr[1] + sy * .01; v += sy) lab.push(v); const L = Math.max(...lab.map(v => c.measureText(z(v, dy)).width)) + 16, R = w - 24, O = 36, U = h - 48, X = v => L + (v - xr[0]) / (xr[1] - xr[0]) * (R - L), Y = v => U - (v - yr[0]) / (yr[1] - yr[0]) * (U - O);
  const sx = schritt(xr[1] - xr[0], Math.max(3, (R - L) / 85)), dx = stellen(sx), x0 = X(Math.ceil(xr[0] / sx - 1e-6) * sx), px = X(xr[0] + sx) - L, py = U - Y(yr[0] + sy);
  const blatt = (a, p, l, senk, art) => { const n = p >= 62 ? 10 : p >= 30 ? 5 : 2, q = p / n; for (let i = Math.ceil(-a / q); a + i * q <= l; i++) { const k = ((i % n) + n) % n, t = Math.round(a + i * q) + .5; if ((!k ? 2 : n === 10 && k === 5 ? 1 : 0) !== art) continue; c.beginPath(); senk ? (c.moveTo(t, 0), c.lineTo(t, h)) : (c.moveTo(0, t), c.lineTo(w, t)); c.lineWidth = 1; c.strokeStyle = [T.fein, T.halb, T.grob][art]; c.stroke(); } };
  for (const art of [0, 1, 2]) { blatt(x0, px, w, 1, art); blatt(U, py, h, 0, art); }
  for (const v of lab) { g.linie(L - 4, Y(v), L + 4, Y(v), { w: 1.6 }); g.text(z(v, dy), L - 9, Y(v), { al: 'right', s: 14 }); }
  for (let v = Math.ceil(xr[0] / sx - 1e-6) * sx; v <= xr[1] + sx * .001; v += sx) { const x = X(v); g.linie(x, U - 4, x, U + 4, { w: 1.6 }); g.text(z(v, dx), klemm(x, L, R - 8), U + 16, { s: 14 }); }
  const null0 = yr[0] < 0 && yr[1] > 0 ? Y(0) : U; if (null0 !== U) g.linie(L, null0, R, null0, { w: 1.2 }); g.pfeil(L, U, R - L + 12, 0, { w: 2, k: 10 }); g.pfeil(L, U, 0, O - U - 12, { w: 2, k: 10 });
  g.text(oben, L + 12, 13, { al: 'left', s: 15, b: 600 }); g.text(unten, R, h - 11, { al: 'right', s: 15, b: 600 }); return { L, R, O, U, X, Y };
}
function grafik() {
  const [w, h] = mass.g; if (!w) return; const G = V.gr[gi], T = papierfarben(); gs.neu(w, h, T); const g = gs, matt = T.matt;
  let xr, yr, reihen, m = null, balken = null, xn, xu;
  if (G.y) {
    const i = zGraf().indexOf(G), F = fenster(), t1 = Math.max(F, s.t); xr = [V.einmal ? 0 : Math.max(0, t1 - F), t1]; yr = [...hist.sp[i]]; reihen = G.y.map(([n], j) => ({ n, p: hist.t.map((t, k) => [t, hist.y[i][j][k]]) })); xn = 'Zeit'; xu = V.tu ?? 's';
  } else {
    if (!kurveCache || G.immer) kurveCache = G.kurve(s, P); const k = kurveCache; xr = k.x; reihen = k.s; m = k.m; balken = k.balken; xn = G.xn; xu = G.xu; if (k.y) yr = [...k.y]; else { yr = [0, 0]; for (const r of reihen) for (const [, y] of r.p) if (isFinite(y)) { yr[0] = Math.min(yr[0], y); yr[1] = Math.max(yr[1], y); } if (balken) for (const b of balken) yr[1] = Math.max(yr[1], b[2]); }
  }
  const einzel = reihen.length === 1 && !balken && reihen[0].n && (G.u ?? '').length < 9 ? reihen[0].n + (G.u ? ' in ' + G.u : '') : G.u, { L, R, O, U, X, Y } = papier(gs, w, h, T, xr, yr, einzel, `${xn}${xu ? ' in ' + xu : ''}`), c = g.c;
  c.save(); c.beginPath(); c.rect(L - 1, O - 4, R - L + 6, U - O + 8); c.clip();
  if (balken) for (const [a, b, v] of balken) if (v) { c.beginPath(); c.rect(X(a) + .5, Y(v), Math.max(1, X(b) - X(a) - 1), U - Y(v)); g.flaeche(farbe(0), .75); }
  reihen.forEach((r, j) => { const i = r.k ?? j; g.pfad(r.p.map(([x, y]) => [X(x), Y(y)]), { c: farbe(i), w: 2.5, dash: STRICH[i] }); }); c.restore();
  if (m && m[0] >= xr[0] && m[0] <= xr[1]) { const x = X(m[0]), y = klemm(Y(m[1]), O, U); g.linie(x, y, x, U, { c: matt, w: 1.2, dash: [3, 4] }); g.kreis(x, y, 5.4, { f: farbe(1), w: 2, c: T.bg }); if (!zeiger && m[2]) g.text(m[2], klemm(x + 12, L, R - 60), y - 14 < O ? y + 16 : y - 14, { al: 'left', s: 15, b: 700 }); }
  if (zeiger != null && zeiger >= L && zeiger <= R) {
    const v = xr[0] + (zeiger - L) / (R - L) * (xr[1] - xr[0]), zl = [`${xn} ${z(v)} ${xu ?? ''}`]; g.linie(zeiger, O, zeiger, U, { c: matt, w: 1 });
    if (balken) { const b = balken.find(b => v >= b[0] && v < b[1]); if (b) zl.push(`gezählt: ${b[2]}`); }
    reihen.forEach((r, j) => { let n = null, d = Infinity; for (const q of r.p) { const e = Math.abs(q[0] - v); if (e < d) { d = e; n = q; } } if (n && isFinite(n[1]) && d < (xr[1] - xr[0]) * .03) { g.kreis(X(n[0]), Y(n[1]), 5, { f: farbe(r.k ?? j), w: 2, c: T.bg }); zl.push(`${r.n}: ${z(n[1])} ${G.u.length < 8 ? G.u : ''}`); } });
    c.font = `600 14px ${SANS}`; const b = Math.max(...zl.map(t => c.measureText(t).width)) + 20, hh = zl.length * 19 + 12, x = zeiger + 12 + b > w ? zeiger - 12 - b : zeiger + 12; g.kasten(x, O + 2, b, hh, { f: T.bg, w: 1.5, c: T.ink }); zl.forEach((t, i) => g.text(t, x + 10, O + 18 + i * 19, { al: 'left', s: 14, b: i ? 600 : 500, halo: false }));
  }
}
const zeig = e => { zeiger = e.clientX - gc.getBoundingClientRect().left; neuZeichnen = true; }; gc.addEventListener('pointermove', zeig); gc.addEventListener('pointerdown', zeig); gc.addEventListener('pointerleave', () => { zeiger = null; neuZeichnen = true; });

// ---------- Ziehen im Bild ----------
const ort = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left - st.ox) / st.k, (e.clientY - r.top - st.oy) / st.k]; }, trifft = (x, y) => V.hit ? V.hit(s, P, x, y) : null;
cv.addEventListener('pointerdown', e => { const [x, y] = ort(e); if (raumAn()) return drehenAn(e, x, y); const h = trifft(x, y); if (!h) return; griff = h; try { cv.setPointerCapture(e.pointerId); } catch {} V.griffen?.(s, P, h); reglerZeigen(); neuZeichnen = true; cv.style.cursor = 'grabbing'; });
cv.addEventListener('pointermove', e => { const [x, y] = ort(e); if (raumAn()) return drehenBei(e, x, y); if (!griff) { cv.style.cursor = trifft(x, y) ? 'grab' : ''; return; } V.drag(s, P, x, y, griff, setze); kurveCache = null; neuZeichnen = true; });
const lassen = e => { if (finger.delete(e.pointerId) && !griff && !finger.size && e.type === 'pointerup' && stoss && e.timeStamp - stoss.t < Math.max(110, stoss.dt * 1600) && !ruhig.matches && Math.hypot(...stoss.v) > 25) schwung = stoss.v; if (!finger.size) cv.classList.remove('dreht'); if (!griff) return; griff = null; cv.style.cursor = ''; const r = typeof V.drop === 'function' ? V.drop(s, P) : V.drop; if (r === 'play') los(); sichern(); neuZeichnen = true; };
cv.addEventListener('pointerup', lassen); cv.addEventListener('pointercancel', lassen);
cv.addEventListener('touchstart', e => { const q = ort(e.touches[0]); if (raumAn() ? e.touches.length > 1 || nahGriff(...q) : trifft(...q)) e.preventDefault(); }, { passive: false });

// ---------- Räumliche Ansicht ----------
// blick: Drehung a, Höhe e in Grad und Vergrößerung gegenüber der Vorgabe der Szene; fahrt: Kamera fährt gerade
const GERADE = { a: 0, e: 0, zoom: 1 }; let blick = { ...GERADE }, fahrt = null, schwung = null, stoss = null, szene = null, lage = 'raum'; const finger = new Map();
const raumAn = () => lage !== 'flach' && !!V?.raum && GL3.da(), nahGriff = (x, y) => szene?.griffe.map(q => { const [a, b] = szene.ort(q.p); return [Math.hypot(a - x, b - y), q]; }).filter(q => q[0] < Math.max(26, 24 / st.k)).sort((a, b) => a[0] - b[0])[0]?.[1];
function malenGross() {
  if (raumAn()) { const [w, h] = mass.b, k = Math.min(w / 640, h / 400); st.neu(w, h, thema, [w / k, h / k]); szene = raumBild(st, V, s, P, blick); } else { szene = null; st.neu(...mass.b, thema, V.feld); V.draw(st, s, P); } st.fertig();
}
function fahre(nach, sek = .7) { fahrt = schwung = null; const von = { ...blick }; von.a -= Math.round((von.a - nach.a) / 360) * 360; if (ruhig.matches || !sek) blick = { ...nach }; else { blick = von; fahrt = { von, nach, t: 0, sek }; } neuZeichnen = true; }
// Nach dem Loslassen dreht sich das Bild mit Schwung weiter und wird langsamer
function schwenken(dt) {
  if (schwung) { if (!raumAn()) schwung = null; else { const q = Math.exp(-2.3 * dt); schwung = [schwung[0] * q, schwung[1] * q]; drehe(schwung[0] * dt, schwung[1] * dt); if (Math.hypot(...schwung) < 2.5) schwung = null; } }
  if (!fahrt) return; const f = fahrt; f.t = Math.min(1, f.t + dt / f.sek); const q = 1 - (1 - f.t) ** 3; for (const k in GERADE) blick[k] = f.von[k] + (f.nach[k] - f.von[k]) * q; if (f.t === 1) fahrt = null; neuZeichnen = true;
}
const LAGEN = { raum: () => GERADE, oben: k => ({ a: -k.a, e: 90 - k.e, zoom: k.oben ?? 1 }), seite: k => ({ a: -k.a, e: 4 - k.e, zoom: 1 }) };
function ansicht() {
  const kann = !!V.raum && GL3.da(), an = kann && lage !== 'flach'; $('ansicht').hidden = !kann; $('zoom').hidden = !an; for (const b of $('ansicht').children) b.setAttribute('aria-pressed', b.dataset.a === lage);
  $('zieh').textContent = an ? 'Ziehen dreht das Bild. ' + V.raum.h : V.zieh ?? ''; cv.tabIndex = an ? 0 : -1; cv.setAttribute('role', an ? 'application' : 'img'); cv.setAttribute('aria-label', `Animation ${V.n}: ${THEORIE[V.id].u.replace(/\$/g, '').replace(/[^.!?]$/, '$&.')}` + (an ? ' Pfeiltasten drehen das Bild, Plus und Minus vergrößern und verkleinern.' : '')); cv.style.cursor = ''; neuZeichnen = true;
}
// Beim Wechsel zwischen räumlicher Ansicht und Zeichnung deckt eine Kante das neue Bild auf, dasselbe Motiv steht darunter an derselben Zeit
function blende(rueck) {
  for (const e of document.querySelectorAll('.blende')) e.remove(); if (ruhig.matches || !cv.animate || !cv.width) return; const k = el('canvas', { className: 'blende', width: cv.width, height: cv.height, 'aria-hidden': 'true' }), l = el('i', { className: 'blende' }), c = k.getContext('2d'), o = { duration: 650, easing: 'cubic-bezier(.45,.05,.25,1)', fill: 'forwards' };
  c.fillStyle = NACHT; c.fillRect(0, 0, k.width, k.height); c.drawImage(cv, 0, 0); cv.after(k, l); k.animate({ clipPath: ['inset(0 0 0 0)', rueck ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)'] }, o).onfinish = () => { k.remove(); l.remove(); }; l.animate({ left: rueck ? ['100%', '0%'] : ['0%', '100%'] }, o);
}
function stelleAnsicht(a) { const war = lage; if ((war === 'flach') !== (a === 'flach')) blende(war === 'flach'); schwung = null; lage = a; griff = null; if (a === 'flach') lager.A[V.id] = a; else { delete lager.A[V.id]; fahre(LAGEN[a](V.raum.k), war === 'flach' ? 0 : .7); } ansicht(); sichern(); }
for (const b of $('ansicht').children) b.onclick = () => stelleAnsicht(b.dataset.a);
function naeher(f) { fahrt = null; blick.zoom = klemm(blick.zoom * f, .5, 3); neuZeichnen = true; }
function drehe(a, e) { fahrt = null; blick.a += a; blick.e = klemm(blick.e + e, -8 - V.raum.k.e, 90 - V.raum.k.e); if (lage !== '') { lage = ''; for (const b of $('ansicht').children) b.setAttribute('aria-pressed', false); } neuZeichnen = true; }
$('nah').onclick = () => naeher(1.25); $('fern').onclick = () => naeher(.8);
function drehenAn(e, x, y) {
  if (e.button) return; schwung = stoss = null; try { cv.setPointerCapture(e.pointerId); } catch {} const q = !finger.size && nahGriff(x, y); finger.set(e.pointerId, [e.clientX, e.clientY, e.pointerType !== 'touch' || finger.size > 0]); if (!q) { cv.classList.add('dreht'); return; }
  const o = szene.strahl(x, y, q.i, q.p); griff = { q, i: szene.griffe.indexOf(q), ab: o ? plus3(q.p, o, -1) : [0, 0, 0] }; q.start?.(); reglerZeigen(); neuZeichnen = true; cv.style.cursor = 'grabbing';
}
function drehenBei(e, x, y) {
  if (griff) { const q = griff.q, o = szene?.strahl(x, y, q.i, q.p); if (!o) return; q.zieh(plus3(o, griff.ab), setze); kurveCache = null; neuZeichnen = true; return; }
  const alt = finger.get(e.pointerId); if (!alt) { cv.style.cursor = nahGriff(x, y) ? 'grab' : ''; return; } const neu = [e.clientX, e.clientY, true];
  if (!alt[2] && finger.size < 2 && Math.abs(neu[0] - alt[0]) < 9) return; // senkrechtes Wischen soll die Seite bewegen
  if (finger.size > 1) { const [b] = [...finger].filter(q => q[0] !== e.pointerId).map(q => q[1]), l = p => Math.hypot(p[0] - b[0], p[1] - b[1]); naeher(klemm(l(neu) / Math.max(20, l(alt)), .8, 1.25)); } else { const a = (neu[0] - alt[0]) * .4, h = (neu[1] - alt[1]) * .3, dt = Math.max(6, e.timeStamp - (stoss?.t ?? e.timeStamp - 16)) / 1000; drehe(a, h); stoss = { t: e.timeStamp, dt, v: [a / dt, h / dt].map((v, i) => klemm(.5 * v + .5 * (stoss?.v[i] ?? v), -420, 420)) }; } finger.set(e.pointerId, neu);
}
cv.addEventListener('keydown', e => { if (!raumAn()) return; schwung = null; const q = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, 6], ArrowDown: [0, -6] }[e.key]; if (q) drehe(...q); else if (e.key === '+' || e.key === '-') naeher(e.key === '+' ? 1.25 : .8); else return; e.preventDefault(); });
// Nimmt das Gerät die Grafik weg oder gibt sie zurück, wechselt die Seite zur Zeichnung und wieder zurück
for (const n of ['raumweg', 'raumda']) addEventListener(n, () => { if (V) ansicht(); for (const k of karten) k.frisch = false; malen(); });

// ---------- Messreihe ----------
function tabelle() {
  const M = lager.M[V.id] ?? [], sp = spalten(M), T = $('tabelle'); $('t-mess').hidden = !M.length; T.replaceChildren(); if (!M.length) return;
  T.append(el('thead', {}, el('tr', {}, el('th', { className: 'name', scope: 'col' }, 'Nr.'), ...sp.map(n => el('th', { scope: 'col' }, n)))), el('tbody', {}, ...M.map((m, i) => { const o = Object.fromEntries(m.map(q => [q[0], q[1]])); return el('tr', {}, el('td', { className: 'name' }, String(i + 1)), ...sp.map(n => el('td', {}, o[n] == null ? '–' : z(o[n])))); }))); punkteWaehlen();
}
// Messpunkte: Zur Wahl stehen nur Größen, die sich in der Messreihe wirklich ändern
const spalten = M => [...new Set(M.flatMap(m => m.map(q => q[0])))], werteVon = (M, n) => M.map(m => m.find(q => q[0] === n)?.[1]);
function punkteWaehlen() {
  const M = lager.M[V.id] ?? [], sp = spalten(M).filter(n => new Set(werteVon(M, n).filter(v => typeof v === 'number' && isFinite(v))).size > 1), fest = new Set(V.p.map(p => p.n + (p.u ? ` (${p.u})` : ''))), x = $('achse-x'), y = $('achse-y'), ax = x.value, ay = y.value;
  $('t-punkte').hidden = sp.length < 2; if (sp.length < 2) return; for (const q of [x, y]) q.replaceChildren(...sp.map(n => el('option', { value: n }, n)));
  x.value = sp.includes(ax) ? ax : sp.find(n => fest.has(n)) ?? sp[0]; y.value = sp.includes(ay) && ay !== x.value ? ay : sp.find(n => n !== x.value && !fest.has(n) && !n.startsWith('Zeit (')) ?? sp.find(n => n !== x.value); groesse(mc, 'm'); punktBild();
}
function punktBild() {
  const [w, h] = mass.m; if (!w || $('t-punkte').hidden || $('t-mess').hidden) return; const M = lager.M[V.id] ?? [], nx = $('achse-x').value, ny = $('achse-y').value, X0 = werteVon(M, nx), Y0 = werteVon(M, ny), p = X0.map((x, i) => [x, Y0[i]]).filter(q => q.every(v => typeof v === 'number' && isFinite(v))); if (p.length < 2) return;
  const T = papierfarben(), n = p.length, sum = f => p.reduce((a, q) => a + f(q), 0), mx = sum(q => q[0]) / n, my = sum(q => q[1]) / n, null1 = $('ursprung').checked, qx = null1 ? sum(q => q[0] ** 2) : sum(q => (q[0] - mx) ** 2), m = qx ? (null1 ? sum(q => q[0] * q[1]) : sum(q => (q[0] - mx) * (q[1] - my))) / qx : NaN, t = null1 ? 0 : my - m * mx, sp = l => { const a = Math.min(0, ...l), b = Math.max(0, ...l), r = (b - a) * .06; return [a && a - r, b && b + r]; };
  ms.neu(w, h, T); const { L, R, O, U, X, Y } = papier(ms, w, h, T, sp(p.map(q => q[0])), sp(p.map(q => q[1])), ny, nx), c = ms.c;
  if (isFinite(m)) { const a = (L - X(0)) / (X(1) - X(0)), b = (R - X(0)) / (X(1) - X(0)); c.save(); c.beginPath(); c.rect(L, O, R - L, U - O); c.clip(); ms.linie(L, Y(m * a + t), R, Y(m * b + t), { c: farbe(0), w: 2.2 }); c.restore(); }
  for (const [x, y] of p) { ms.linie(X(x) - 5, Y(y) - 5, X(x) + 5, Y(y) + 5, { w: 2.2 }); ms.linie(X(x) - 5, Y(y) + 5, X(x) + 5, Y(y) - 5, { w: 2.2 }); }
  $('gerade').textContent = isFinite(m) ? `Ausgleichsgerade: Steigung ${z(m)}${null1 ? '' : `, Achsenabschnitt ${z(Math.abs(t) < 1e-9 * Math.abs(my) ? 0 : t)}`}` : '';
}
for (const i of ['achse-x', 'achse-y', 'ursprung']) $(i).onchange = punktBild;
$('notiz').onclick = () => {
  const m = []; if (!V.still && z(1) && !(V.tf && V.tf(1) === '')) m.push([`Zeit (${V.tu ?? 's'})`, s.t]);
  for (const p of V.p) { if (p.tg) continue; const v = wert(p); m.push([p.n + (p.u ? ` (${p.u})` : ''), p.op ? p.op.find(o => o[0] === v)?.[1] : v]); }
  for (const [n, , v, u] of V.out(s, P)) m.push([n + (u ? ` (${u})` : ''), typeof v === 'number' && !isFinite(v) ? null : v]);
  (lager.M[V.id] ??= []).push(m); if (lager.M[V.id].length > 200) lager.M[V.id].shift(); tabelle(); sichern(); melden($('notiz'), `Zeile ${lager.M[V.id].length} notiert`);
};
const melden = (b, t) => { b.dataset.t ??= b.textContent; b.textContent = t; clearTimeout(b.uhr); b.uhr = setTimeout(() => { b.textContent = b.dataset.t; b.scharf = 0; }, 1800); };
$('kopie').onclick = async () => { const roh = v => typeof v === 'number' ? String(+v.toPrecision(6)).replace('.', ',') : v ?? '', M = lager.M[V.id], sp = [...new Set(M.flatMap(m => m.map(q => q[0])))]; try { await navigator.clipboard.writeText([['Nr.', ...sp], ...M.map((m, i) => { const o = Object.fromEntries(m.map(q => [q[0], q[1]])); return [i + 1, ...sp.map(n => roh(o[n]))]; })].map(r => r.join('\t')).join('\n')); melden($('kopie'), 'Kopiert'); } catch { getSelection().selectAllChildren($('tabelle')); melden($('kopie'), 'Markiert, jetzt Strg+C'); } };
$('zurueck').onclick = () => { lager.M[V.id].pop(); tabelle(); sichern(); };
$('leer').onclick = () => { if (!$('leer').scharf) { melden($('leer'), 'Wirklich alles löschen?'); $('leer').scharf = 1; return; } delete lager.M[V.id]; $('leer').scharf = 0; $('leer').textContent = $('leer').dataset.t; tabelle(); sichern(); };

// ---------- Auswertung ----------
function auswertung() { $('t-graf').hidden = !V.gr.length; $('t-tipps').hidden = !V.tips.length; $('auswertung').hidden = !V.gr.length && !V.tips.length; $('auswertung').classList.toggle('ohne', !V.gr.length); $('notiz').hidden = !V.out(s, P).length; groesse(gc, 'g'); neuZeichnen = true; }

// ---------- Vorschaubilder ----------
let karten = []; const sicht = new IntersectionObserver(l => { for (const e of l) { const k = karten.find(k => k.c === e.target); if (k) k.da = e.isIntersecting; } malen(); }, { rootMargin: '200px' });
const ratenwert = (v, s, P) => typeof v.rate === 'function' ? v.rate(s, P) : v.rate ?? s.rate ?? 1;
function vorbereiten(k) { const v = k.v; k.P = grund(v); k.s = { t: 0 }; v.init(k.s, k.P, null); k.s.t ||= 0; if (!v.still || v.lebt) { const n = Math.round((v.vor ?? 1.8) / .025); for (let i = 0; i < n && !k.s.done; i++) v.step(k.s, k.P, .025 * ratenwert(v, k.s, k.P)); } }
function karteMalen(k) {
  const c = k.c, w = k.leit ? Math.max(320, Math.min(1100, c.clientWidth)) : 320, h = w * .625, d = k.leit ? Math.min(devicePixelRatio || 1, 2) : 2, b = Math.round(w * d); if (c.width !== b) { c.width = b; c.height = Math.round(h * d); k.g = new Stift(c.getContext('2d')); }
  const g = k.g; g.c.setTransform(d, 0, 0, d, 0, 0); g.stumm = true; g.neu(w, h, palette(k.f), [640, 400]); if (k.v.raum && GL3.da()) raumBild(g, k.v, k.s, k.P); else k.v.draw(g, k.s, k.P); g.fertig(); k.frisch = true; c.dataset.fertig = 1;
  // Der Tropfen unter der Maus zeigt zur räumlichen Ansicht die Zeichnung
  if (k.tr) { const x = g.c, p = palette(k.f); x.save(); x.scale(w / 640, h / 400); tropfen.pfad(x, k.tr, 2.6); x.fillStyle = p.akz; x.fill(); tropfen.pfad(x, k.tr, 0); x.clip(); x.fillStyle = NACHT; x.fillRect(0, 0, 640, 400); x.scale(640 / w, 400 / h); g.neu(w, h, p, [640, 400]); k.v.draw(g, k.s, k.P); g.fertig(); x.restore(); }
}
let malt = 0; function malen() { if (malt) return; const nah = karten.find(k => k.da && !k.frisch), k = nah ?? karten.find(k => !k.frisch); if (!k) return; malt = setTimeout(() => { malt = 0; if (k.c.isConnected) { if (!k.s) vorbereiten(k); karteMalen(k); } else k.frisch = true; malen(); }, nah ? 0 : 60); }
// Es laufen das Bild der Übersicht, die vordere Karte der Walze und die Karte unter dem Zeiger
let lebend = null; function lebt(k, dt) {
  if (!k.s || k.v.still && !k.v.lebt) return; if (k.s.done) { k.ruhe = (k.ruhe ?? 0) + dt; if (k.ruhe > 1.2) { k.ruhe = 0; const a = k.s; k.s = { t: 0 }; k.v.init(k.s, k.P, a); k.s.t ||= 0; } else return; } else k.v.step(k.s, k.P, dt * ratenwert(k.v, k.s, k.P)); karteMalen(k); return true;
}
const beleben = dt => { if (ruhig.matches) return; for (const k of karten) { const naß = k.tr && k.s; if (naß && !tropfen.schritt(k.tr, dt)) k.tr = null; if (!((k === lebend || (k.leit || k.vorn) && k.offen) && lebt(k, dt)) && naß) karteMalen(k); } };
const buehnen = new IntersectionObserver(l => { for (const e of l) { const k = karten.find(k => k.c === e.target); if (k) k.offen = e.isIntersecting; } }, { threshold: .35 });
const trennbar = n => n.replace(/beugungsröhre|datierung|übertragung/, '\u00ad$&');
function karte(id, leit) {
  const v = VERSUCHE.find(v => v.id === id), c = el('canvas', { 'aria-hidden': 'true' }), k = { v, c, f: GEBIET[id], leit }; karten.push(k); sicht.observe(c); if (leit) buehnen.observe(c);
  const an = () => { lebend = k; }, aus = () => { if (lebend === k) lebend = null; if (k.tr) k.tr.da = false; }, ueber = e => { if (e.pointerType !== 'mouse' || e.buttons || !k.v.raum || ruhig.matches || !GL3.da()) return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 640, y = (e.clientY - r.top) / r.height * 400; if (y > 400) { if (k.tr) k.tr.da = false; return; } if (k.tr) { k.tr.m = [x, y]; k.tr.da = true; } else k.tr = tropfen.neu(x, y); };
  return el('a', { className: 'karte', href: '#' + id, on: { pointerenter: an, pointermove: ueber, pointerleave: aus, focus: an, blur: aus } }, c, el('b', {}, trennbar(v.n)));
}
let leser = null, gerollt = false; for (const e of ['touchmove', 'wheel']) addEventListener(e, () => { gerollt = true; }, { passive: true }); addEventListener('resize', () => { for (const k of karten) if (k.leit) k.frisch = false; malen(); });
// Links alle Themen als Verzeichnis, rechts ein einziges laufendes Bild. Es zeigt das Thema, auf das man gerade deutet.
// Ein Lernbereich ist [Nummer, Name, [[Thema, [[id, Zusatz], ...]], ...]], bei der Suche ohne Nummer und Name
function verzeichnis(bereiche, erstes) {
  const bild = karte(erstes, true), k = karten.at(-1), c = k.c, b = bild.lastChild, frage = el('span'), links = []; bild.classList.add('tafel'); bild.append(el('span', { className: 'unter' }, b, ' ', frage)); let uhr;
  const zeige = id => { clearTimeout(uhr); for (const a of links) a.classList.toggle('gezeigt', a.hash === '#' + id); frage.textContent = VERSUCHE.find(v => v.id === id).q; if (k.v.id === id) return; if (c.dataset.fertig && !ruhig.matches && c.animate) { bild.querySelector('.alt')?.remove(); const a = el('canvas', { className: 'alt', width: c.width, height: c.height, 'aria-hidden': 'true' }), fort = () => a.remove(); a.getContext('2d').drawImage(c, 0, 0); bild.append(a); a.animate({ opacity: [1, 0] }, { duration: 420, easing: 'ease-out', fill: 'forwards' }).finished.then(fort, fort); }
    Object.assign(k, { v: VERSUCHE.find(v => v.id === id), f: GEBIET[id], s: null, tr: null, frisch: false }); bild.href = '#' + id; b.textContent = trennbar(k.v.n); vorbereiten(k); karteMalen(k); };
  const themen = gruppen => el('div', { className: 'themen' }, ...gruppen.map(([n, l]) => el('section', { className: 'thema' }, el('h3', {}, n), el('ul', {}, ...l.map(([id, zusatz]) => { const a = el('a', { href: '#' + id, on: { pointerenter: e => { clearTimeout(uhr); if (e.pointerType === 'mouse') uhr = setTimeout(zeige, 90, id); }, pointerleave: () => clearTimeout(uhr), focus: () => zeige(id), click: () => zeige(id) } }, trennbar(VERSUCHE.find(v => v.id === id).n), ...(zusatz ? [' ', el('small', {}, zusatz)] : [])); links.push(a); return el('li', {}, a); })))));
  $('bereiche').replaceChildren(bild, el('div', { className: 'verzeichnis' }, ...bereiche.map(([nr, n, g]) => el('section', { className: 'bereich', id: nr ? 'lb-' + nr : '' }, ...(nr ? [el('h2', {}, el('span', {}, nr), el('span', {}, n))] : []), themen(g))))); zeige(erstes);
  // Ohne Maus zeigt die Bühne beim Scrollen das Thema, das gerade in der Mitte der Liste steht
  leser?.disconnect(); gerollt = false; if (matchMedia('(hover:none)').matches) { leser = new IntersectionObserver(l => { const e = l.findLast(e => e.isIntersecting); if (e && gerollt) { clearTimeout(uhr); uhr = setTimeout(zeige, 130, e.target.hash.slice(1)); } }, { rootMargin: '-60% 0px -34% 0px' }); for (const a of links) leser.observe(a); }
}
const leeren = () => { for (const k of karten) { sicht.unobserve(k.c); buehnen.unobserve(k.c); } karten = []; lebend = null; };

// ---------- Walze und kleines Bild ----------
const rad = walze($('walze'), $('nachbarn'), ruhig, a => { for (const k of karten) k.vorn = k.c.parentElement === a; }), geist = flaschengeist(cv, $('klein'), $('luft'), ruhig, () => NACHT);
// Sobald die Walze am Ende der Seite kommt, macht das kleine Bild ihr Platz
const geistDa = () => !!V && $('walze').getBoundingClientRect().top > innerHeight - 90;
$('wzurueck').onclick = () => rad.weiter(-1); $('wvor').onclick = () => rad.weiter(1);
$('kleinhin').onclick = () => { $('titel').scrollIntoView(gleiten()); if (cv.tabIndex === 0) cv.focus({ preventScroll: true }); }; $('kleinweg').onclick = () => { geist.aus(); };

// ---------- Übersicht ----------
const liste = b => b.v.split(' ').map(t => { const id = t.replace(/\*$/, ''); return { id, ea: t.endsWith('*') }; }).filter(q => VERSUCHE.some(v => v.id === q.id));
const zahlwort = n => n === 1 ? '1 Animation' : `${n} Animationen`, gleiten = () => ({ behavior: ruhig.matches ? 'auto' : 'smooth' });
sonnenspektrum($('spektrum')); $('klassen').append(...LEHRPLAN.map(k => el('a', { href: '#klasse-' + k.k, 'aria-label': 'Klasse ' + k.k }, String(k.k))));
// Deutet man auf eine Klasse, wandert das Licht im Spektrum dorthin
[...$('klassen').querySelectorAll('a')].forEach((a, i) => { a.onpointerenter = e => { if (e.pointerType === 'mouse') $('klassen').style.setProperty('--x', (i + .5) / 7 * 100 + '%'); }; a.onpointerleave = () => $('klassen').style.removeProperty('--x'); });
function kopf(suche) { for (const a of $('klassen').querySelectorAll('a')) { const an = !suche && a.hash === '#klasse-' + lager.kl; an ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); } $('band').classList.toggle('ganz', !!suche); }
function uebersicht(kl) {
  const war = V?.id; V = null; laeuft = false; if (kl) lager.kl = kl; lager.id = ''; leeren(); const such = $('suche').value.trim().toLowerCase(); welt(lager.kl); kopf(such); $('versuch').hidden = true; $('uebersicht').hidden = false; document.body.classList.add('ueb');
  if (such) {
    const w = such.split(/\s+/), t = VERSUCHE.filter(v => { const wo = LEHRPLAN.flatMap(k => k.lb.filter(b => liste(b).some(q => q.id === v.id)).map(b => b.n + ' ' + b.t)).join(' '), a = (v.n + ' ' + (v.alt ?? '') + ' ' + v.q + ' ' + THEORIE[v.id].u.replace(/\$/g, '') + ' ' + v.p.map(p => p.n).join(' ') + ' ' + wo).toLowerCase(); return w.every(x => a.includes(x)); }).sort((a, b) => b.n.toLowerCase().includes(such) - a.n.toLowerCase().includes(such));
    document.title = 'Suche im Physiklabor'; $('klassentitel').className = ''; $('klassentitel').textContent = `Suche nach „${$('suche').value.trim()}“`; $('klassentext').textContent = t.length ? zahlwort(t.length) + ' aus allen Klassen' : 'Nichts gefunden. Versuche ein kürzeres Wort, zum Beispiel „Strom“ oder „Welle“.';
    const g = Object.keys(FELD).map(f => [f, t.filter(v => GEBIET[v.id] === f)]).filter(q => q[1].length).sort((a, b) => t.indexOf(a[1][0]) - t.indexOf(b[1][0])).map(([f, l]) => [GEBIETE[f], l.map(v => [v.id, 'Klasse ' + LEHRPLAN.filter(k => k.lb.some(b => liste(b).some(q => q.id === v.id))).map(k => k.k).join(', ')])]);
    if (t.length) verzeichnis([['', '', g]], g[0][1][0][0]); else $('bereiche').replaceChildren();
  } else {
    const k = LEHRPLAN.find(k => k.k === lager.kl), alle = k.lb.flatMap(liste); document.title = `Physik Klasse ${k.k}, Physiklabor`; $('klassentitel').className = 'nurton'; $('klassentitel').textContent = 'Klasse ' + k.k; $('klassentext').textContent = k.text; $('ea').hidden = !alle.some(q => q.ea);
    // Als Erstes ist das Thema zu sehen, aus dem man gerade kommt, sonst das Titelbild der Klasse
    verzeichnis(k.lb.map(b => [b.nr, b.n, b.th.map(([n, v]) => [n, liste({ v }).map(q => [q.id, q.ea ? 'eA' : ''])])]), alle.some(q => q.id === war) ? war : k.bild);
  }
  sichern();
}
$('suche').oninput = () => uebersicht(); $('marke').onclick = () => { $('suche').value = ''; };

// Aufgabe vorn, Lösung auf der Rückseite. Die abgewandte Seite ist für Tastatur und Vorleser gesperrt
function wendekarte(nr, a, b) {
  const hin = el('button', { type: 'button', on: { click: () => um(true) } }, 'Lösung'), her = el('button', { type: 'button', on: { click: () => um(false) } }, 'Zurück zur Aufgabe'), v = el('div', {}, el('h3', {}, 'Aufgabe ' + nr), a[0], el('div', { className: 'reihe' }, hin, ...a.slice(1))), h = el('div', { inert: true }, ...b, el('div', { className: 'reihe' }, her)), w = el('div', { className: 'wende' }, v, h);
  function um(q) { w.classList.toggle('um', q); v.inert = q; h.inert = !q; (q ? her : hin).focus({ preventScroll: true }); } return el('li', {}, w);
}

// ---------- Versuch wechseln ----------
function waehle(id) {
  V = VERSUCHE.find(v => v.id === id); lager.id = id; $('uebersicht').hidden = true; $('versuch').hidden = false; document.body.classList.remove('ueb'); leeren();
  const hat = k => k.lb.find(b => liste(b).some(q => q.id === id)), kl = LEHRPLAN.find(k => k.k === lager.kl && hat(k)) ?? LEHRPLAN.find(hat), lb = kl && (kl.lb.find(b => b.nr === lager.nr && liste(b).some(q => q.id === id)) ?? hat(kl)); if (kl) { lager.kl = kl.k; lager.nr = lb.nr; } welt(lager.kl); thema = palette(GEBIET[id]); kopf();
  const g = grund(V); P = lager.P[V.id] = { ...g, ...lager.P[V.id] }; for (const k of Object.keys(P)) if (!(k in g)) delete P[k]; gi = 0; griff = null; zeiger = null; wKey = '';
  vonVorn(null); laeuft = !V.still && !ruhig.matches; $('titel').textContent = V.n; $('modell').innerHTML = satz(V.m ?? '');
  lage = lager.A[id] ?? 'raum'; finger.clear(); szene = null; fahrt = null; blick = { a: -34, e: 14, zoom: .82 }; ansicht(); fahre(GERADE, 1.3);
  document.title = V.n + ', Physiklabor'; $('frage').textContent = V.q; $('zurueckzu').textContent = kl ? `Klasse ${kl.k}, ${lb.kurz ?? lb.n}` : 'Übersicht'; $('zurueckzu').href = '#klasse-' + lager.kl + (lb ? '/' + lb.nr : '');
  $('lauf').hidden = !!V.still; $('ton').hidden = !(V.ton || V.klang); reglerBauen(); grafWahl(); tabelle(); knopf(); auswertung(); groesse(cv, 'b');
  $('tipps').replaceChildren(...V.tips.map(([t, o]) => el('button', { type: 'button', on: { click: () => stelle(o) } }, t)));
  const u = UNTERRICHT[id]; $('merksatz').innerHTML = satz(u.merk.replace(/\\frac/g, '\\dfrac')); $('aufgaben').replaceChildren(...u.a.map(([a, l, o, wo], i) => { const p = el('p'), d = el('p'); p.innerHTML = satz(a); d.innerHTML = satz(l); return wendekarte(i + 1, [p, ...(o ? [el('button', { type: 'button', className: 'nach', on: { click: () => { stelle(o); if (wo) zeigeWert(wo); } } }, 'In der Animation nachprüfen')] : [])], [el('h3', {}, 'Lösung'), d]); }));
  $('formeln').innerHTML = V.f.map(([a, b]) => `<div><dt>${a}</dt><dd>${formelHtml(b)}</dd></div>`).join(''); $('kernformeln').hidden = !V.f.length; $('grenzen').hidden = !V.m; $('herleitung').innerHTML = THEORIE[id].s.map(([t, g]) => `<p>${satz(t)}</p>` + (g ? `<div class="gl"><div>${absatz(g).map(q => `<div data-g="${klar(q).replace(/"/g, '&quot;')}">${tex(q, 1) || klar(q)}</div>`).join('')}</div></div>` : '')).join('');
  // Weiter geht es in der Reihenfolge des Lehrplans, am Ende eines Lernbereichs von vorn
  const alle = lb ? [...new Map(liste(lb).map(q => [q.id, q])).values()] : [], danach = kl ? kl.lb.flatMap(b => b === lb ? alle : liste(b)) : [], n = danach[danach.findIndex(q => q.id === id) + 1];
  const j = danach.findIndex(q => q.id === id), rund = [...new Set([...danach.slice(j + 1), ...danach.slice(0, j)].map(q => q.id))].filter(q => q !== id).slice(0, 12); $('weiter').hidden = !rund.length; $('weitertitel').textContent = kl ? 'Weiter in Klasse ' + kl.k : ''; rad.fuelle(rund.map(q => { const a = karte(q); buehnen.observe(a.firstChild); return a; })); $('naechste').hidden = !n; if (n) { $('naechste').href = '#' + n.id; $('naechste').textContent = 'Nächste: ' + VERSUCHE.find(v => v.id === n.id).n; } passen(); sichern();
}
// Vorgegebene Einstellungen übernehmen, alles andere auf den Grundwert
function stelle(o) { const alt = s; Object.keys(P).forEach(k => delete P[k]); Object.assign(P, grund(V), structuredClone(o)); vonVorn(alt); laeuft = !V.still; reglerZeigen(); knopf(); sichern(); const r = cv.getBoundingClientRect(); if (r.bottom < 200 || r.top < -80) $('titel').scrollIntoView(gleiten()); }
let wertUhr; function zeigeWert(n) { werte(); clearTimeout(wertUhr); for (const d of document.querySelectorAll('#ablesen dl>div')) { const an = d.querySelector('dt').textContent.startsWith(n); d.classList.toggle('gesucht', an); if (an && d.closest('details')) d.closest('details').open = true; } wertUhr = setTimeout(() => document.querySelectorAll('.gesucht').forEach(d => d.classList.remove('gesucht')), 9000); }
// Adressen: #klasse-8, #klasse-8/3.1 (Lernbereich), #pendel, #pendel?L=2&a=10 (mit Einstellungen)
function weg() {
  const [h, q] = decodeURIComponent(location.hash.slice(1)).split('?'), k = /^klasse-(\d+)(?:\/([\d.]+))?$/.exec(h);
  if (VERSUCHE.some(v => v.id === h)) {
    if (V?.id !== h) { waehle(h); scrollTo(0, 0); }
    if (q) { const o = {}; for (const [k, w] of new URLSearchParams(q)) { const p = V.p.find(p => p.k === k), v = +w; if (p && isFinite(v) && (!p.op || p.op.some(x => +x[0] === v))) o[k] = v; } Object.keys(P).forEach(k => delete P[k]); Object.assign(P, grund(V)); setze(o, 1, 1); vonVorn(s); history.replaceState(null, '', '#' + h); }
    return true;
  }
  if (k && LEHRPLAN.some(q => q.k === +k[1])) {
    const da = !V && !$('uebersicht').hidden && $('bereiche').children.length && lager.kl === +k[1] && !$('suche').value; if (!da) { $('suche').value = ''; uebersicht(+k[1]); } const z = k[2] && $('lb-' + k[2]); z ? z.scrollIntoView(da ? gleiten() : {}) : scrollTo(0, 0); return true;
  }
  if (h === 'start') { uebersicht(); scrollTo(0, 0); return true; } return false;
}
// Flug durch die Karte: Das angeklickte Bild wächst zur Bühne, die übrige Seite zieht an der Kamera vorbei. Zurück geht es rückwärts
let sprung = null; addEventListener('click', e => { const a = e.target.closest?.('a[href^="#"]'); sprung = a && !e.defaultPrevented && !e.button && !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) ? { a, t: performance.now() } : null; });
addEventListener('hashchange', () => {
  const f = sprung, R = document.documentElement, war = V?.id, ziel = VERSUCHE.some(v => '#' + v.id === location.hash.split('?')[0]); sprung = null; if (!f || performance.now() - f.t > 800 || ruhig.matches || !document.startViewTransition) return void weg();
  // Von Klasse zu Klasse geht die Farbe weich über
  if (!ziel && !V) { if (/^#klasse-\d+$/.test(location.hash) && location.hash !== '#klasse-' + lager.kl) { R.dataset.flug = 'wechsel'; const t = document.startViewTransition(() => void weg()); t.ready.catch(() => {}); t.finished.catch(() => {}).finally(() => { delete R.dataset.flug; }); } else weg(); return; }
  const feld = cv.parentElement, da = e => { const r = e.getBoundingClientRect(); return r.width && r.bottom > 60 && r.top < innerHeight - 60; }, name = (e, n) => e?.style.setProperty('view-transition-name', n), tafel = f.a.closest('#bereiche')?.querySelector('.tafel canvas'), alt = f.a.querySelector('canvas') ?? (tafel && da(tafel) ? tafel : da(feld) ? feld : null), r = (alt ?? f.a).getBoundingClientRect(); let neu = null;
  R.dataset.flug = ziel ? 'hinein' : 'hinaus'; R.style.setProperty('--fx', r.x + r.width / 2 + 'px'); R.style.setProperty('--fy', r.y + r.height / 2 + 'px'); name(alt, 'flug');
  const t = document.startViewTransition(() => { name(alt, ''); weg(); geist.takt(false, geistDa()); if (V) { fahre(GERADE, 0); malenGross(); neu = feld; } else { const k = karten.find(k => k.v.id === war && da(k.c)); if (k) { if (!k.s) vorbereiten(k); karteMalen(k); neu = k.c; } } name(neu, 'flug'); });
  t.ready.catch(() => {}); t.finished.catch(() => {}).finally(() => { name(neu, ''); delete R.dataset.flug; });
});

$('start').onclick = () => { if (laeuft) { laeuft = false; knopf(); } else los(); };
$('neu').onclick = () => { vonVorn(s); if (V.einmal) laeuft = false; knopf(); };
$('einzel').onclick = () => { laeuft = false; if (s.done) vonVorn(s); schrittVor(.05 * tempo); knopf(); };
$('grund').onclick = () => { const alt = s; Object.keys(P).forEach(k => delete P[k]); Object.assign(P, grund(V)); vonVorn(alt); laeuft = !V.still && !V.einmal && !ruhig.matches; reglerZeigen(); knopf(); sichern(); };
$('tempo').onchange = e => { tempo = +e.target.value; };
addEventListener('keydown', e => { if (e.code === 'Space' && !e.target.closest('input,button,select,a,summary') && V && !V.still) { e.preventDefault(); $('start').click(); } });

// ---------- Für den Unterricht: Vollbild, Link, Arbeitsblatt ----------
$('vollbild').hidden = !document.fullscreenEnabled;
$('vollbild').onclick = () => document.fullscreenElement ? document.exitFullscreen() : $('tafelgrund').requestFullscreen().catch(() => melden($('vollbild'), 'Hier nicht möglich'));
document.addEventListener('fullscreenchange', () => { $('vollbild').textContent = document.fullscreenElement ? 'Vollbild beenden' : 'Vollbild'; });
const adresse = mit => { const g = grund(V), o = mit ? V.p.filter(p => p.lies || P[p.k] !== g[p.k]).map(p => `${p.k}=${+wert(p).toPrecision(8)}`) : []; return location.href.split('#')[0] + '#' + V.id + (o.length ? '?' + o.join('&') : ''); };
$('link').onclick = async () => { const a = adresse(1); try { await navigator.clipboard.writeText(a); melden($('link'), 'Link kopiert'); } catch { prompt('Link zu dieser Animation', a); } };
// Das Arbeitsblatt zeigt das Bild so, wie es gerade steht, auf weißem Grund. Lichtbilder bleiben dunkel, sonst sieht man die Strahlen nicht.
$('druck').onclick = async () => {
  const c = el('canvas', { width: 1600, height: 1000 }), g = new Stift(c.getContext('2d')), f = GEBIET[V.id], u = UNTERRICHT[V.id], T = palette(f, 1); g.c.setTransform(2.5, 0, 0, 2.5, 0, 0);
  g.neu(640, 400, T, [640, 400]); V.draw(g, s, P); g.fertig(); neuZeichnen = true; const b = el('img', { src: c.toDataURL(), alt: '' }), html = (t, k) => { const e = el(t); e.innerHTML = satz(k); return e; };
  const ein = V.p.filter(p => !p.tg).map(p => { const v = wert(p); return `${p.n}: ${p.op ? p.op.find(o => +o[0] === +v)?.[1] : zahl(p, v) + (p.u ? ' ' + p.u : '')}`; });
  $('blatt').replaceChildren(el('p', { className: 'namen' }, el('span', {}, 'Name'), el('span', {}, 'Klasse'), el('span', {}, 'Datum')), el('h1', {}, V.n), el('p', {}, V.q), b, el('p', { className: 'klein' }, ein.join('; ')),
    el('ol', {}, ...u.a.map(q => { const l = el('li', {}, html('p', q[0])); l.append(...[1, 2, 3, 4].map(() => el('hr'))); return l; })), el('div', { className: 'merkfeld' }, el('b', {}, 'Merke'), ...[1, 2, 3].map(() => el('hr'))), el('p', { className: 'klein' }, 'Animation zum Nachprüfen: ' + adresse()));
  $('blatt').hidden = false; await b.decode().catch(() => {}); print();
};
addEventListener('afterprint', () => { $('blatt').hidden = true; });

function anfang(d) {
  let q = null; try { q = d?.P ? d : JSON.parse(localStorage.getItem(SCHLUESSEL)); } catch {} if (q?.P) lager = { id: q.id, kl: LEHRPLAN.some(k => k.k === q.kl) ? q.kl : 7, nr: q.nr, P: q.P, M: q.M ?? {}, A: q.A ?? {} };
  faerben(); if (!weg()) d?.P && VERSUCHE.some(v => v.id === q.id) ? waehle(q.id) : uebersicht(); requestAnimationFrame(t => { zuletzt = t; bild(t); });
}
anfang();
window.LABOR = { thema: () => thema, palette: id => palette(GEBIET[id]), grund, stand: () => ({ V, P, s, laeuft, lage, blick, szene, schwung, geist: geist.stand(), walze: rad.stand() }), setze, waehle, schrittVor, stelleAnsicht, raumAn, ruhe: () => { fahrt = schwung = null; blick = { ...GERADE }; malenGross(); } };
}
