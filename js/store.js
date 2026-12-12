// Stare + logică de joc. Datele sunt păstrate local, pe dispozitiv (localStorage).
import { uid, dayStr, addDays, hash, bank, mc, num, esc, shuffle } from './util.js';
import { MATH, GEOM } from './content-math.js';
import { PHYS } from './content-physics.js';
import { defaultAvatar, ITEMS } from './avatar.js';

const KEY = 'cubiq:v1';
const blank = () => ({ v: 1, parent: null, students: [], custom: [], assignments: [], rewards: [], session: null, settings: { sound: true } });
function load() {
  // progresul vechi de la geometrie (pe vremea când era în „Matematică”) se mută la materia Geometrie
  try { return { ...blank(), ...JSON.parse((localStorage.getItem(KEY) || '{}').replace(/mate\/(unghiuri|paralele|triunghi)/g, 'geo/$1')) }; } catch { return blank(); }
}
export let db = load();
export const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { /* spațiu plin */ } };
export const exportData = () => JSON.stringify(db);
export function importData(text) {
  const d = JSON.parse(text);
  if (!d || !Array.isArray(d.students)) throw new Error('format');
  db = { ...blank(), ...d, session: null }; save();
}

/* ───── Materii ───── */
const toQ = q => q.type === 'mc'
  ? mc(esc(q.q), q.answer, q.wrongs || [], esc(q.explain || ''))
  : num(esc(q.q), Number(String(q.answer).replace(',', '.')), esc(q.explain || ''));
const toSubject = c => ({
  id: c.id, name: c.name, emoji: c.emoji || '📘', color: c.color || '#ff8a00', color2: c.color || '#ffb703', custom: true,
  chapters: c.chapters.map(ch => ({
    id: ch.id, name: ch.name, emoji: '📘', world: ch.name,
    lessons: [{ id: 'ex', title: 'Exerciții', slides: ch.note ? [{ t: esc(ch.name), h: `<p>${esc(ch.note).replace(/\n/g, '<br>')}</p>` }] : [],
      gens: ch.questions.length ? [bank(ch.questions.map(q => () => toQ(q)))] : [], max: ch.questions.length }],
  })),
});
export const subjects = () => [MATH, GEOM, PHYS, ...db.custom.map(toSubject)];
export const subject = id => subjects().find(s => s.id === id);
export const chKey = (s, c) => `${s.id}/${c.id}`;
export const lsKey = (s, c, l) => `${s.id}/${c.id}/${l.id}`;
export function find(key) {
  const [sid, cid, lid] = key.split('/'), s = subject(sid), c = s?.chapters.find(x => x.id === cid), l = c?.lessons.find(x => x.id === lid);
  return { s, c, l };
}
export const chapterGens = c => c.lessons.flatMap(l => l.gens);

/* ───── Elevi ───── */
export function newStudent({ name, clasa, about, pass }) {
  const st = {
    id: uid(), name: name.trim(), clasa: clasa || 'a VI-a', about: about || '', pass: pass ? hash(pass) : null,
    avatar: defaultAvatar(), owned: [], xp: 0, coins: 30, streak: { count: 0, last: null },
    lessons: {}, tests: {}, unlocked: {}, badges: [], daily: null, log: [], days: {}, redeemed: [],
    stats: { correct: 0, total: 0, sessions: 0, maxCombo: 0, missions: 0, secs: 0 }, created: dayStr(),
  };
  db.students.push(st); save(); return st;
}
export const student = id => db.students.find(s => s.id === id);
export const current = () => (db.session?.role === 'student' ? student(db.session.id) : null);
export const checkPass = (obj, p) => !obj.pass || obj.pass === hash(p);

export const xpFor = l => 50 * l * (l - 1);
export const level = xp => { let l = 1; while (xpFor(l + 1) <= xp) l++; return l; };
export const RANKS = ['Începător', 'Începător', 'Explorator', 'Explorator', 'Constructor', 'Constructor', 'Aventurier', 'Aventurier', 'Pro', 'Pro', 'Maestru', 'Maestru', 'Campion', 'Campion', 'Legendă'];
export const rank = l => RANKS[Math.min(l, RANKS.length) - 1];
export const streakNow = st => ([dayStr(), dayStr(addDays(-1))].includes(st.streak.last) ? st.streak.count : 0);

/* ───── Progres și deblocări ───── */
export const stars = (st, key) => st.lessons[key]?.stars || 0;
export const testBest = (st, key) => st.tests[key]?.best || 0;
export function lessonOpen(st, s, ci, li) {
  const c = s.chapters[ci];
  if (st.unlocked[chKey(s, c)]) return true;
  if (li > 0) return stars(st, lsKey(s, c, c.lessons[li - 1])) >= 1;
  if (ci === 0) return true;
  return testBest(st, chKey(s, s.chapters[ci - 1])) >= 5;
}
export function testOpen(st, s, ci) {
  const c = s.chapters[ci];
  if (!chapterGens(c).length) return false;
  return !!st.unlocked[chKey(s, c)] || c.lessons.every(l => stars(st, lsKey(s, c, l)) >= 1);
}
export function subjectProgress(st, s) {
  let got = 0, max = 0;
  s.chapters.forEach(c => { c.lessons.forEach(l => { got += stars(st, lsKey(s, c, l)); max += 3; }); });
  return max ? got / max : 0;
}
export function nextLesson(st, sid) {
  const list = sid ? [subject(sid)] : subjects();
  for (const s of list) for (let ci = 0; ci < s.chapters.length; ci++) {
    const c = s.chapters[ci];
    for (let li = 0; li < c.lessons.length; li++) {
      const l = c.lessons[li];
      if (l.gens.length && lessonOpen(st, s, ci, li) && stars(st, lsKey(s, c, l)) === 0) return { s, c, l };
    }
  }
  return null;
}
export const totalStars = st => Object.values(st.lessons).reduce((a, l) => a + (l.stars || 0), 0);

/* ───── Misiuni zilnice ───── */
const QUESTS = [
  { id: 'correct', text: g => `Răspunde corect la ${g} întrebări`, g: 15, reward: 20, emoji: '🎯' },
  { id: 'sessions', text: g => `Termină ${g} lecții sau teste`, g: 2, reward: 20, emoji: '📚' },
  { id: 'combo', text: g => `Fă un combo de ${g} răspunsuri corecte la rând`, g: 5, reward: 15, emoji: '🔥' },
  { id: 'xp', text: g => `Câștigă ${g} XP`, g: 120, reward: 20, emoji: '⚡' },
  { id: 'perfect', text: () => 'Termină o rundă fără nicio greșeală', g: 1, reward: 30, emoji: '💎' },
];
export const questInfo = q => { const d = QUESTS.find(x => x.id === q.id); return { ...d, label: d.text(d.g) }; };
export function ensureDaily(st) {
  if (st.daily?.date !== dayStr()) { st.daily = { date: dayStr(), quests: shuffle(QUESTS).slice(0, 3).map(q => ({ id: q.id, p: 0, claimed: false })) }; save(); }
  return st.daily.quests;
}
export function claimQuest(st, id) {
  const q = st.daily.quests.find(x => x.id === id), d = questInfo(q);
  if (!q || q.claimed || q.p < d.g) return 0;
  q.claimed = true; st.coins += d.reward; save(); return d.reward;
}

/* ───── Insigne ───── */
export const BADGES = [
  { id: 'first', emoji: '👣', name: 'Primul pas', desc: 'Termină prima rundă', ok: st => st.stats.sessions >= 1 },
  { id: 'streak3', emoji: '🔥', name: 'Pe val', desc: '3 zile la rând', ok: st => st.streak.count >= 3 },
  { id: 'streak7', emoji: '🌋', name: 'De neoprit', desc: '7 zile la rând', ok: st => st.streak.count >= 7 },
  { id: 'c100', emoji: '🎯', name: 'Țintaș', desc: '100 de răspunsuri corecte', ok: st => st.stats.correct >= 100 },
  { id: 'c500', emoji: '🏹', name: 'Ochi de șoim', desc: '500 de răspunsuri corecte', ok: st => st.stats.correct >= 500 },
  { id: 'combo10', emoji: '⚡', name: 'Combo x10', desc: '10 corecte la rând', ok: st => st.stats.maxCombo >= 10 },
  { id: 'nota10', emoji: '🏆', name: 'Nota 10', desc: 'Ia 10 la un test', ok: st => Object.values(st.tests).some(t => t.best >= 10) },
  { id: 'stars15', emoji: '⭐', name: 'Colecționar', desc: 'Adună 15 stele', ok: st => totalStars(st) >= 15 },
  { id: 'stars45', emoji: '🌟', name: 'Galaxie', desc: 'Adună 45 de stele', ok: st => totalStars(st) >= 45 },
  { id: 'lvl5', emoji: '🚀', name: 'Nivel 5', desc: 'Ajungi la nivelul 5', ok: st => level(st.xp) >= 5 },
  { id: 'shop', emoji: '🛍️', name: 'Stilist', desc: 'Cumpără 3 obiecte', ok: st => st.owned.length >= 3 },
  { id: 'mission', emoji: '📬', name: 'De încredere', desc: 'Termină o misiune de la părinte', ok: st => st.stats.missions >= 1 },
  { id: 'phys', emoji: '🧪', name: 'Mic fizician', desc: 'O stea la fiecare lecție de fizică', ok: st => PHYS.chapters.every(c => c.lessons.every(l => stars(st, lsKey(PHYS, c, l)) >= 1)) },
  { id: 'tri', emoji: '🔺', name: 'Stăpânul triunghiului', desc: 'Nota ≥ 9 la testul „Triunghiul”', ok: st => testBest(st, 'geo/triunghi') >= 9 },
];

/* ───── Înregistrarea unei runde ───── */
export function recordSession(st, r) {
  // r: { mode: 'practice'|'test'|'mission'|'quick', key, title, correct, total, maxCombo, secs, missionId }
  const before = level(st.xp), ratio = r.total ? r.correct / r.total : 0, out = { stars: 0, nota: 0, newBadges: [] };
  let xp = r.correct * 10 + Math.max(0, r.maxCombo - 2) * 2, coins = r.correct * 2;
  if (r.mode === 'practice') {
    out.stars = ratio >= 0.85 ? 3 : ratio >= 0.6 ? 2 : ratio >= 0.4 ? 1 : 0;
    const L = (st.lessons[r.key] ||= { stars: 0, plays: 0, correct: 0, total: 0 });
    out.firstTime = L.stars === 0 && out.stars > 0;
    L.plays++; L.correct += r.correct; L.total += r.total; L.stars = Math.max(L.stars, out.stars);
    xp += out.stars * 10; coins += out.stars * 5;
  } else if (r.mode === 'test') {
    out.nota = Math.max(1, Math.round(1 + 9 * ratio));
    const T = (st.tests[r.key] ||= { best: 0, tries: [] });
    T.best = Math.max(T.best, out.nota); T.tries.push({ d: dayStr(), nota: out.nota, c: r.correct, t: r.total }); T.tries = T.tries.slice(-10);
    xp = r.correct * 15 + (out.nota >= 9 ? 50 : 0); coins = out.nota * 5;
  } else if (r.mode === 'mission') {
    const m = db.assignments.find(a => a.id === r.missionId);
    if (m && !m.done) { m.done = { d: dayStr(), c: r.correct, t: r.total }; coins += m.reward; out.missionReward = m.reward; st.stats.missions++; }
  }
  st.xp += xp; st.coins += coins;
  const today = dayStr();
  if (st.streak.last !== today) { st.streak.count = st.streak.last === dayStr(addDays(-1)) ? st.streak.count + 1 : 1; st.streak.last = today; }
  Object.assign(st.stats, { correct: st.stats.correct + r.correct, total: st.stats.total + r.total, sessions: st.stats.sessions + 1, maxCombo: Math.max(st.stats.maxCombo, r.maxCombo), secs: (st.stats.secs || 0) + r.secs });
  const D = (st.days[today] ||= { xp: 0, c: 0, t: 0, secs: 0 });
  D.xp += xp; D.c += r.correct; D.t += r.total; D.secs += r.secs;
  st.log.unshift({ d: today, ts: Date.now(), mode: r.mode, title: r.title, c: r.correct, t: r.total, nota: out.nota, stars: out.stars, secs: r.secs });
  st.log = st.log.slice(0, 60);
  ensureDaily(st).forEach(q => {
    if (q.id === 'correct') q.p += r.correct; if (q.id === 'sessions') q.p += 1; if (q.id === 'xp') q.p += xp;
    if (q.id === 'combo') q.p = Math.max(q.p, r.maxCombo); if (q.id === 'perfect' && r.total >= 5 && r.correct === r.total) q.p = 1;
  });
  out.newBadges = checkBadges(st);
  out.xp = xp; out.coins = coins; out.levelUp = level(st.xp) > before ? level(st.xp) : 0;
  if (out.levelUp) { st.coins += 25; out.coins += 25; }
  save(); return out;
}
export function checkBadges(st) {
  const fresh = BADGES.filter(b => !st.badges.includes(b.id) && b.ok(st));
  fresh.forEach(b => st.badges.push(b.id));
  return fresh;
}

/* ───── Magazin ───── */
export const owns = (st, item) => item.price === 0 || st.owned.includes(item.id);
export function buy(st, id) {
  const it = ITEMS.find(i => i.id === id);
  if (!it || owns(st, it) || st.coins < it.price) return false;
  st.coins -= it.price; st.owned.push(id); st.avatar[it.type] = id; checkBadges(st); save(); return true;
}
export const missionsFor = st => db.assignments.filter(a => a.studentId === st.id);
