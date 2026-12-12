// Ilustrații SVG generate din cod
const R = Math.PI / 180;
const svg = (w, h, body, cls = '') =>
  `<svg class="fig ${cls}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img">${body}</svg>`;
const C = { line: '#2b2d5b', a: '#7c4dff', b: '#ff5c8a', c: '#19b6ff', g: '#22c55e', y: '#ffb703' };
const pt = (x, y, r, deg) => [x + r * Math.cos(deg * R), y - r * Math.sin(deg * R)];
const ln = (x1, y1, x2, y2, col = C.line, w = 4) =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
const tx = (x, y, t, col = C.line, size = 16) =>
  `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" fill="${col}" font-size="${size}" font-weight="800" text-anchor="middle" dominant-baseline="middle">${t}</text>`;
// sector colorat între două direcții (grade, sens trigonometric)
function wedge(x, y, r, from, to, col) {
  const [x1, y1] = pt(x, y, r, from), [x2, y2] = pt(x, y, r, to);
  const big = to - from > 180 ? 1 : 0;
  return `<path d="M${x} ${y} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 ${big} 0 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${col}" fill-opacity=".28" stroke="${col}" stroke-width="2"/>`;
}
const lab = (x, y, r, from, to, t, col) => { const [lx, ly] = pt(x, y, r, (from + to) / 2); return tx(lx, ly, t, col, 15); };

export function angle(deg, label) {
  const x = 150, y = 150, r = 120;
  const [ex, ey] = pt(x, y, r, deg);
  const square = deg === 90 ? `<rect x="${x}" y="${y - 22}" width="22" height="22" fill="${C.a}" fill-opacity=".28" stroke="${C.a}" stroke-width="2"/>` : wedge(x, y, 38, 0, deg, C.a);
  return svg(300, 175, square + ln(x, y, x + r, y) + ln(x, y, ex, ey) +
    `<circle cx="${x}" cy="${y}" r="5" fill="${C.line}"/>` + (label ? lab(x, y, 62, 0, deg, label, C.a) : ''));
}

// Dreaptă cu o semidreaptă: unghiuri suplementare
export function linear(a, l1, l2) {
  const x = 150, y = 140;
  const [ex, ey] = pt(x, y, 115, a);
  return svg(300, 165, wedge(x, y, 36, 0, a, C.a) + wedge(x, y, 30, a, 180, C.b) + ln(20, y, 280, y) + ln(x, y, ex, ey) +
    `<circle cx="${x}" cy="${y}" r="5" fill="${C.line}"/>` + lab(x, y, 58, 0, a, l1, C.a) + lab(x, y, 52, a, 180, l2, C.b));
}

// Unghi drept împărțit: complementare
export function complement(a, l1, l2) {
  const x = 90, y = 150;
  const [ex, ey] = pt(x, y, 150, a);
  return svg(300, 175, wedge(x, y, 44, 0, a, C.a) + wedge(x, y, 38, a, 90, C.b) + ln(x, y, 270, y) + ln(x, y, x, 15) + ln(x, y, ex, ey) +
    `<circle cx="${x}" cy="${y}" r="5" fill="${C.line}"/>` + lab(x, y, 72, 0, a, l1, C.a) + lab(x, y, 66, a, 90, l2, C.b));
}

// Două drepte care se intersectează; labels = [dreapta, sus, stânga, jos]
export function cross(a, labels) {
  const x = 150, y = 90, r = 125;
  const [x1, y1] = pt(x, y, r * .75, a), [x2, y2] = pt(x, y, r * .75, a + 180);
  const cols = [C.a, C.b, C.a, C.b], parts = [[0, a], [a, 180], [180, 180 + a], [180 + a, 360]];
  let w = '', t = '';
  parts.forEach(([f, to], i) => { if (labels[i]) { w += wedge(x, y, 30, f, to, cols[i]); t += lab(x, y, 50, f, to, labels[i], cols[i]); } });
  return svg(300, 180, w + ln(x - r, y, x + r, y) + ln(x1, y1, x2, y2) + `<circle cx="${x}" cy="${y}" r="5" fill="${C.line}"/>` + t);
}

// Unghiuri în jurul unui punct
export function around(angles, labels) {
  const x = 150, y = 95, cols = [C.a, C.b, C.c, C.g];
  let s = '', rays = '', t = '', acc = 20;
  angles.forEach((a, i) => {
    s += wedge(x, y, 34, acc, acc + a, cols[i % 4]);
    t += lab(x, y, 56, acc, acc + a, labels[i], cols[i % 4]);
    const [ex, ey] = pt(x, y, 85, acc); rays += ln(x, y, ex, ey);
    acc += a;
  });
  return svg(300, 190, s + rays + `<circle cx="${x}" cy="${y}" r="5" fill="${C.line}"/>` + t);
}

// Paralele tăiate de o secantă. marks: {pos: text}, pos ∈ tUR,tUL,tLL,tLR,bUR,bUL,bLL,bLR
export function parallel(a, marks) {
  const yT = 55, yB = 135, cx = 150;
  const dx = (yB - yT) / 2 / Math.tan(a * R);
  const P = { t: [cx + dx, yT], b: [cx - dx, yB] };
  const ext = 42 / Math.sin(a * R);
  const [sx1, sy1] = pt(P.t[0], P.t[1], ext, a), [sx2, sy2] = pt(P.b[0], P.b[1], ext, a + 180);
  const reg = { UR: [0, a], UL: [a, 180], LL: [180, 180 + a], LR: [180 + a, 360] };
  const cols = [C.a, C.b, C.c, C.g];
  let w = '', t = '', i = 0;
  for (const [k, text] of Object.entries(marks)) {
    const [px, py] = P[k[0]], [f, to] = reg[k.slice(1)], col = cols[i++ % 4];
    w += wedge(px, py, 24, f, to, col); t += lab(px, py, 40, f, to, text, col);
  }
  return svg(300, 190, w + ln(15, yT, 285, yT) + ln(15, yB, 285, yB) + ln(sx1, sy1, sx2, sy2, C.y, 4) +
    tx(24, yT - 14, 'a', C.line, 14) + tx(24, yB - 14, 'b', C.line, 14) + t);
}
export const PAR_VAL = (a, pos) => (['UR', 'LL'].includes(pos.slice(1)) ? a : 180 - a);

// Triunghi desenat la scară după unghiuri. opts: labels [A,B,C] la unghiuri, sides [AB,BC,CA], ext (unghi exterior în B)
export function triangle(A, B, opts = {}) {
  const Cg = 180 - A - B;
  const ab = 200, ac = ab * Math.sin(B * R) / Math.sin(Cg * R);
  let p = [[0, 0], [ab, 0], [ac * Math.cos(A * R), -ac * Math.sin(A * R)]];
  const minX = Math.min(...p.map(q => q[0])), maxX = Math.max(...p.map(q => q[0])), minY = Math.min(...p.map(q => q[1]));
  const k = Math.min(210 / (maxX - minX), 125 / -minY);
  const ox = (300 - (maxX - minX) * k) / 2 - minX * k - (opts.ext ? 15 : 0), oy = 160;
  p = p.map(([x, y]) => [ox + x * k, oy + y * k]);
  const [a, b, c] = p, names = opts.names || ['A', 'B', 'C'];
  const L = opts.labels || [];
  const dirs = [[0, A], [180 - B, 180], [180 + A, 360 - B]];
  let w = '', t = '';
  p.forEach((q, i) => {
    if (L[i]) {
      const right = L[i] === '90°';
      w += right ? '' : wedge(q[0], q[1], 22, dirs[i][0], dirs[i][1], [C.a, C.b, C.c][i]);
      const th = (dirs[i][1] - dirs[i][0]) / 2 * R, rr = Math.min(64, Math.max(36, 17 / Math.sin(th)));
      t += lab(q[0], q[1], right ? 26 : rr, dirs[i][0], dirs[i][1], right ? '∟' : L[i], [C.a, C.b, C.c][i]);
    }
  });
  const nm = tx(a[0] - 12, a[1] + 12, names[0]) + tx(b[0] + 12, b[1] + 12, names[1]) + tx(c[0], c[1] - 13, names[2]);
  let sd = '';
  if (opts.sides) {
    const mid = (u, v, dx, dy, s) => s ? tx((u[0] + v[0]) / 2 + dx, (u[1] + v[1]) / 2 + dy, s, C.g, 14) : '';
    sd = mid(a, b, 0, 15, opts.sides[0]) + mid(b, c, 22, -4, opts.sides[1]) + mid(c, a, -22, -4, opts.sides[2]);
  }
  let ex = '';
  if (opts.ext) { ex = ln(b[0], b[1], b[0] + 45, b[1], C.line, 4) + wedge(b[0], b[1], 20, 0, 180 - B, C.y) + lab(b[0], b[1], 36, 0, 180 - B, opts.ext, '#c98a00'); }
  return svg(300, 185, w + `<polygon points="${p.map(q => q.map(n => n.toFixed(1)).join(',')).join(' ')}" fill="#fff" fill-opacity=".5" stroke="${C.line}" stroke-width="4" stroke-linejoin="round"/>` + ex + w + t + nm + sd);
}

// Diagrama Venn
export function venn(a, both, b, la = 'A', lb = 'B') {
  return svg(300, 160, `<circle cx="115" cy="85" r="68" fill="${C.a}" fill-opacity=".3" stroke="${C.a}" stroke-width="3"/>
  <circle cx="185" cy="85" r="68" fill="${C.b}" fill-opacity=".3" stroke="${C.b}" stroke-width="3"/>` +
    tx(80, 85, a, C.line, 15) + tx(150, 85, both, C.line, 15) + tx(220, 85, b, C.line, 15) + tx(62, 22, la, C.a, 17) + tx(238, 22, lb, C.b, 17));
}

// Mediatoare / perpendiculară
export function mediator() {
  return svg(300, 170, ln(40, 120, 260, 120) + ln(150, 15, 150, 160, C.a) +
    `<rect x="150" y="104" width="16" height="16" fill="none" stroke="${C.a}" stroke-width="2"/>` +
    ln(92, 113, 98, 127, C.b, 3) + ln(202, 113, 208, 127, C.b, 3) + ln(40, 120, 150, 40, C.g, 2) + ln(260, 120, 150, 40, C.g, 2) +
    `<circle cx="40" cy="120" r="5" fill="${C.line}"/><circle cx="260" cy="120" r="5" fill="${C.line}"/><circle cx="150" cy="120" r="5" fill="${C.a}"/><circle cx="150" cy="40" r="5" fill="${C.g}"/>` +
    tx(32, 140, 'A') + tx(268, 140, 'B') + tx(138, 136, 'M', C.a) + tx(166, 34, 'P', C.g) + tx(178, 20, 'd', C.a, 14));
}
export function distPoint() {
  return svg(300, 160, ln(20, 130, 280, 130) + ln(150, 35, 150, 130, C.g) + ln(150, 35, 70, 130, C.b, 2) + ln(150, 35, 245, 130, C.b, 2) +
    `<rect x="150" y="114" width="16" height="16" fill="none" stroke="${C.g}" stroke-width="2"/><circle cx="150" cy="35" r="6" fill="${C.a}"/>` +
    tx(150, 18, 'P', C.a) + tx(265, 146, 'd', C.line, 14) + tx(180, 85, 'cel mai scurt!', C.g, 12));
}

// Drum cu borne kilometrice
export function road(xi, xf, unit = 'km', vehicle = '🚗') {
  return svg(300, 130, `<rect x="0" y="62" width="300" height="34" rx="6" fill="#4b5170"/>
  <line x1="8" y1="79" x2="292" y2="79" stroke="#fff" stroke-width="3" stroke-dasharray="14 12"/>
  <path d="M55 48 H245" stroke="${C.a}" stroke-width="3" stroke-dasharray="5 5"/><path d="M245 48 l-9 -6 v12 z" fill="${C.a}"/>` +
    tx(150, 34, 'Δd = ?', C.a, 15) +
    [[50, xi], [250, xf]].map(([x, v]) => `<rect x="${x - 3}" y="92" width="6" height="14" fill="#8b8fa8"/><rect x="${x - 26}" y="103" width="52" height="22" rx="6" fill="#fff" stroke="${C.line}" stroke-width="2"/>` + tx(x, 115, v + ' ' + unit, C.line, 12)).join('') +
    `<g transform="translate(64 84) scale(-1 1)"><text font-size="26" text-anchor="middle">${vehicle}</text></g>`);
}

// Triunghiul magic d = v · t
export function magic(hide) {
  const cell = (x, y, t, k, col) => `<text x="${x}" y="${y}" font-size="${k === hide ? 30 : 34}" font-weight="900" text-anchor="middle" fill="${k === hide ? '#fff' : col}" ${k === hide ? `stroke="${col}" stroke-width="2"` : ''}>${k === hide ? '?' : t}</text>`;
  return svg(300, 180, `<path d="M150 14 L270 166 H30 Z" fill="#fff7d6" stroke="${C.y}" stroke-width="5" stroke-linejoin="round"/>
  <line x1="88" y1="92" x2="212" y2="92" stroke="${C.y}" stroke-width="4"/><line x1="150" y1="92" x2="150" y2="166" stroke="${C.y}" stroke-width="4"/>` +
    cell(150, 78, 'd', 'd', C.a) + cell(105, 146, 'v', 'v', C.b) + cell(195, 146, 't', 't', C.c) + tx(150, 132, '×', C.line, 18));
}

// Grafic distanță–timp. pts: [[t,d],...]
export function graph(pts, tMax, dMax, tU = 'min', dU = 'm', tStep = 1, dStep = 100) {
  const X = t => 44 + (t / tMax) * 236, Y = d => 150 - (d / dMax) * 128;
  let g = '';
  for (let t = 0; t <= tMax; t += tStep) g += `<line x1="${X(t)}" y1="22" x2="${X(t)}" y2="150" stroke="#d9dcf0" stroke-width="1"/>` + tx(X(t), 163, t, '#6b6f95', 10);
  for (let d = 0; d <= dMax; d += dStep) g += `<line x1="44" y1="${Y(d)}" x2="280" y2="${Y(d)}" stroke="#d9dcf0" stroke-width="1"/>` + `<text x="38" y="${Y(d) + 3}" font-size="10" font-weight="700" fill="#6b6f95" text-anchor="end">${d}</text>`;
  const path = pts.map(([t, d], i) => (i ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(d).toFixed(1)).join(' ');
  return svg(300, 185, g + ln(44, 150, 286, 150, C.line, 2.5) + ln(44, 150, 44, 14, C.line, 2.5) +
    `<path d="${path}" fill="none" stroke="${C.a}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>` +
    pts.map(([t, d]) => `<circle cx="${X(t)}" cy="${Y(d)}" r="4.5" fill="#fff" stroke="${C.a}" stroke-width="3"/>`).join('') +
    `<text x="48" y="12" font-size="11" font-weight="800" fill="${C.line}">d (${dU})</text><text x="284" y="178" font-size="11" font-weight="800" fill="${C.line}" text-anchor="end">t (${tU})</text>`);
}

// Scene animate (HTML + CSS)
export const scene = (kind = 'car') => ({
  car: `<div class="scene"><div class="sun">☀️</div><div class="tree">🌳</div><div class="house">🏠</div><div class="mover"><span>🚗</span></div><div class="ground"></div></div>`,
  bus: `<div class="scene"><div class="sun">☀️</div><div class="tree">🌳</div><div class="house">🏫</div><div class="mover slow"><span>🚌</span></div><div class="ground"></div></div>`,
  race: `<div class="scene tall"><div class="sun">☀️</div><div class="mover fast"><span>🐆</span></div><div class="mover r2"><span>🚴</span></div><div class="mover slow r3"><span>🐢</span></div><div class="ground"></div></div>`,
  ball: `<div class="scene"><div class="sun">☀️</div><div class="hoop">🏀</div><div class="arc"><span>⚽</span></div><div class="ground"></div></div>`,
}[kind]);
