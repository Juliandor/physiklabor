// Bewegungen der Oberfläche: Flaschengeist und Walze. Wer im System „weniger Bewegung“ eingestellt hat, sieht nur Anfang und Ende

// Beim Herunterscrollen fließt das Bild wie ein Flaschengeist in die Ecke und läuft dort klein weiter.
// grund() liefert die Farbe des Hintergrunds, cv: große Leinwand, klein: Kasten in der Ecke mit eigener Leinwand, luft: Leinwand über der ganzen Seite für den Übergang
function flaschengeist(cv, klein, luft, ruhig, grund) {
  const kc = klein.querySelector('canvas'), kg = kc.getContext('2d'), lg = luft.getContext('2d'), weich = q => { q = klemm(q, 0, 1); return q * q * (3 - 2 * q); }, misch1 = (a, b, q) => a + (b - a) * q; let alt = -1, aus = false, breite = 0, spur = null;
  function fliessen(b, q) {
    const d = Math.min(devicePixelRatio || 1, 2), W = innerWidth, H = innerHeight, t = klein.getBoundingClientRect(); if (luft.width !== Math.round(W * d) || luft.height !== Math.round(H * d)) { luft.width = Math.round(W * d); luft.height = Math.round(H * d); spur = null; }
    lg.setTransform(d, 0, 0, d, 0, 0); if (spur) lg.clearRect(...spur); else lg.clearRect(0, 0, W, H);
    // Erst biegen sich die Seiten zur Ecke, dann rutscht das Bild hinein. Jede Zeile holt sich ihren Streifen aus dem großen Bild
    const e1 = weich(q / .6), e2 = weich((q - .12) / .88), A = misch1(b.top, t.top, e2), B = misch1(b.height, t.height, e2), von = Math.max(0, Math.floor(A)), bis = Math.min(H, A + B), k = cv.height / B; lg.fillStyle = grund(); let l = W, r = 0;
    for (let y = von; y < bis; y += 2) { const s = weich((y - b.top) / (t.top - b.top)) * e1, L = misch1(b.left, t.left, s), R = misch1(b.right, t.right, s), h = Math.min(2, bis - y), sy = Math.max(0, (y - A) * k), sh = Math.min(h * k, cv.height - sy); if (sh <= 0) break; lg.fillRect(L, y, R - L, h + .5); lg.drawImage(cv, 0, sy, cv.width, sh, L, y, R - L, h + .5); l = Math.min(l, L); r = Math.max(r, R); }
    spur = [l - 2, von - 2, r - l + 4, bis - von + 5];
  }
  return {
    aus() { aus = true; }, stand: () => alt,
    // jedes Bild: neu sagt, ob sich das große Bild geändert hat
    takt(neu, da) {
      const b = cv.getBoundingClientRect(); let q = da && !aus && !document.fullscreenElement && b.height ? klemm((-b.top / b.height - .3) / .7, 0, 1) : 0; if (ruhig.matches) q = q < 1 ? 0 : 1; if (q === alt && !(q && neu) && breite === innerWidth) return; breite = innerWidth;
      if (q !== alt) { cv.style.opacity = q ? 0 : ''; luft.hidden = !(q > 0 && q < 1); klein.classList.toggle('sanft', !da); klein.classList.toggle('da', q === 1); if (b.height) klein.style.aspectRatio = `${b.width}/${b.height}`; } alt = q;
      if (q > 0 && q < 1) fliessen(b, q); else if (q === 1 && kc.clientWidth) { const w = Math.round(kc.clientWidth * 2), h = Math.round(kc.clientHeight * 2); if (kc.width !== w || kc.height !== h) { kc.width = w; kc.height = h; } kg.fillStyle = grund(); kg.fillRect(0, 0, w, h); kg.imageSmoothingQuality = 'medium'; kg.drawImage(cv, 0, 0, w, h); }
    }
  };
}

// Sonnenspektrum von 700 bis 388 nm mit den stärksten Fraunhoferlinien: Wellenlänge und Breite in nm, Tiefe
const FRAUNHOFER = [[686.7, .9, .85], [656.3, .6, .95], [627.7, .5, .4], [589.6, .4, .9], [589, .4, .9], [527, .5, .8], [518.4, .4, .75], [517.3, .4, .75], [516.7, .4, .65], [495.8, .4, .5], [486.1, .6, .97], [466.8, .4, .4], [438.4, .4, .6], [434, .5, .85], [430.8, .7, .9], [422.7, .4, .6], [410.2, .5, .85], [404.6, .4, .5], [396.8, 1.3, 1], [393.4, 1.5, 1]];
const SONNENFARBE = [[700, '#5e0a12'], [680, '#93121a'], [652, '#cf2420'], [622, '#ec4d1f'], [602, '#f5801f'], [586, '#f8b429'], [573, '#f0d63a'], [555, '#b3d53e'], [535, '#5fc44b'], [515, '#26b368'], [500, '#13ad92'], [488, '#169dc2'], [472, '#2380dc'], [455, '#365bd8'], [440, '#4b43c6'], [425, '#5733ab'], [410, '#4b2587'], [388, '#26124a']];
function sonnenspektrum(c) {
  const g = c.getContext('2d'), n = c.width; for (let x = 0; x < n; x++) { const l = 700 - x / n * 312, q = FRAUNHOFER.reduce((a, [m, b, t]) => a * (1 - t * Math.exp(-(((l - m) / b) ** 2))), 1); const i = Math.max(1, SONNENFARBE.findIndex(f => f[0] <= l)), [a, u] = SONNENFARBE[i - 1], [b, v] = SONNENFARBE[i]; g.fillStyle = hex(rgb(misch(u, v, klemm((a - l) / (a - b), 0, 1))).map(w => w * (.04 + .96 * q))); g.fillRect(x, 0, 1, 1); }
}

// Karten auf einer Walze: ziehen, anstoßen, mit den Knöpfen weiterdrehen. Nach einem Stoß läuft sie aus und rastet bei einer Karte ein
function walze(feld, ring, ruhig, vorn) {
  let karten = [], st = 30, R = 400, w = 0, ziel = 0, zug = null, takt = 0, zuletzt = 0, dabei = -1, gezogen = false;
  const legen = () => {
    if (!karten.length) return; const b = ring.offsetWidth; st = 360 / karten.length; R = (b + 26) / 2 / Math.tan(Math.PI / karten.length); ring.style.transform = `translateZ(${-R}px) rotateY(${w}deg)`;
    karten.forEach((k, i) => { const c = Math.cos((i * st + w) * RAD); k.style.transform = `rotateY(${i * st}deg) translateZ(${R}px)`; k.style.opacity = klemm(.1 + .9 * c, 0, 1).toFixed(3); k.style.visibility = c > .12 ? '' : 'hidden'; });
    const n = ((Math.round(-w / st) % karten.length) + karten.length) % karten.length; if (n !== dabei) { dabei = n; vorn(karten[n]); }
  };
  const lauf = t => { takt = 0; const dt = Math.min(.05, (t - zuletzt) / 1000); zuletzt = t; if (zug) return; w = ruhig.matches ? ziel : ziel + (w - ziel) * Math.exp(-3.4 * dt); if (Math.abs(ziel - w) < .05) w = ziel; legen(); if (w !== ziel) takt = requestAnimationFrame(lauf); };
  const los = () => { if (!takt) { zuletzt = performance.now(); takt = requestAnimationFrame(lauf); } };
  feld.addEventListener('pointerdown', e => { if (e.button) return; gezogen = false; zug = { x: e.clientX, w, v: 0, t: e.timeStamp, l: e.clientX, id: e.pointerId }; });
  feld.addEventListener('pointermove', e => { if (!zug || e.pointerId !== zug.id) return; const d = e.clientX - zug.x; if (!gezogen) { if (Math.abs(d) < 6) return; gezogen = true; try { feld.setPointerCapture(e.pointerId); } catch {} } const dt = Math.max(6, e.timeStamp - zug.t); zug.dt = dt; zug.v = zug.v * .5 + (e.clientX - zug.l) / dt * 500; zug.l = e.clientX; zug.t = e.timeStamp; w = zug.w + d / R / RAD; legen(); });
  // Ein knappes Drittel einer Karte genügt, um zur nächsten zu kommen
  const ende = e => { if (!zug || e.pointerId !== zug.id) return; const v = e.type === 'pointerup' && e.timeStamp - zug.t < Math.max(110, (zug.dt ?? 0) * 1.6) ? zug.v : 0, weg = w - zug.w; zug = null; if (!gezogen) return; ziel = Math.round((w + klemm(v / R / RAD / 3.4, -170, 170)) / st + Math.sign(weg) * .2) * st; los(); };
  feld.addEventListener('pointerup', ende); feld.addEventListener('pointercancel', ende);
  feld.addEventListener('click', e => { if (gezogen) { e.preventDefault(); e.stopPropagation(); gezogen = false; } }, true); feld.addEventListener('dragstart', e => e.preventDefault());
  // Kommt der Tastaturfokus auf eine Karte, dreht sie sich nach vorn
  ring.addEventListener('focusin', e => { const i = karten.indexOf(e.target.closest('.karte')); if (i < 0 || !e.target.matches(':focus-visible')) return; ziel = -i * st; ziel += Math.round((w - ziel) / 360) * 360; los(); });
  new ResizeObserver(legen).observe(ring);
  return { fuelle(l) { karten = l; w = ziel = 0; dabei = -1; zug = null; ring.replaceChildren(...l); legen(); }, weiter(n) { ziel = Math.round(ziel / st) * st - n * st; los(); }, stand: () => [w, ziel, dabei] };
}

// Tropfen unter dem Mauszeiger: folgt zäh, zieht einen Schweif und schließt sich beim Verlassen
const tropfen = {
  neu: (x, y) => ({ da: true, r: 0, t: 0, m: [x, y], p: Array.from({ length: 5 }, () => [x, y]) }),
  schritt(q, dt) { q.t += dt; q.r += ((q.da ? 96 : 0) - q.r) * (1 - Math.exp(-dt * (q.da ? 7 : 11))); let z = q.m; q.p.forEach((p, i) => { const f = 1 - Math.exp(-dt * (i ? 13 : 18)); p[0] += (z[0] - p[0]) * f; p[1] += (z[1] - p[1]) * f; z = p; }); return q.da || q.r > 2; },
  pfad(c, q, rand) { c.beginPath(); for (let i = 0; i <= 24; i++) { const u = i / 24 * 4, j = Math.min(3, Math.floor(u)), f = u - j, x = q.p[j][0] + (q.p[j + 1][0] - q.p[j][0]) * f, y = q.p[j][1] + (q.p[j + 1][1] - q.p[j][1]) * f, r = Math.max(0, q.r * (1 - .15 * u) * (1 + .045 * Math.sin(q.t * 5 + u * 2)) + rand); c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); } }
};
