// Utilitare comune
export const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
export const pick = a => a[rnd(0, a.length - 1)];
export const shuffle = a => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ESC[c]);
export const gcd = (a, b) => (b ? gcd(b, a % b) : a);
export const lcm = (a, b) => (a / gcd(a, b)) * b;
export const fmt = n => String(Math.round(n * 100) / 100).replace('.', ',');
export const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
export const dayStr = (d = new Date()) => {
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};
export const addDays = (n, d = new Date()) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
export const hash = s => { // hash simplu, doar pentru parole locale
  let h = 5381;
  for (const c of 'cubiq' + s) h = ((h << 5) + h + c.charCodeAt(0)) >>> 0;
  return h.toString(36);
};
export const set = a => '{' + a.join(', ') + '}';
export const frac = (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;

// Constructori de întrebări
export function mc(q, correct, wrongs, explain, extra = {}) {
  correct = String(correct);
  const w = shuffle([...new Set(wrongs.map(String))].filter(o => o !== correct)).slice(0, 3);
  const options = extra.keepOrder ? [...new Set([...extra.keepOrder.map(String)])] : shuffle([correct, ...w]);
  return { type: 'mc', q, options, answer: correct, explain, ...extra };
}
export const tf = (q, isTrue, explain, extra = {}) =>
  mc(q, isTrue ? 'Adevărat' : 'Fals', [], explain, { ...extra, keepOrder: ['Adevărat', 'Fals'] });
export const yn = (q, yes, explain, extra = {}) =>
  mc(q, yes ? 'Da' : 'Nu', [], explain, { ...extra, keepOrder: ['Da', 'Nu'] });
export const num = (q, answer, explain, extra = {}) => ({ type: 'num', q, answer, explain, ...extra });
// generator dintr-o listă fixă de întrebări
export const bank = list => () => { const f = pick(list); return typeof f === 'function' ? f() : { ...f }; };

export function checkAnswer(q, given) {
  if (q.type === 'mc') return String(given) === String(q.answer);
  const v = parseFloat(String(given).replace(',', '.').replace(/[^\d.\-]/g, ''));
  return !isNaN(v) && Math.abs(v - q.answer) < 0.011;
}
export const answerText = q => (q.type === 'mc' ? q.answer : fmt(q.answer) + (q.unit ? ' ' + q.unit : ''));

// Construiește n întrebări unice din generatoare
export function buildQuestions(gens, n) {
  const out = [], seen = new Set();
  const order = shuffle(gens);
  for (let i = 0; out.length < n && i < n * 12; i++) {
    const q = order[i % order.length]();
    if (!q || seen.has(q.q)) continue;
    seen.add(q.q); out.push(q);
  }
  return out;
}
