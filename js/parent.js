// Zona părinților: progres, deblocări, misiuni, materii proprii, premii
import { esc, uid, dayStr, hash } from './util.js';
import * as G from './store.js';
import { db, save } from './store.js';
import { avatarSVG } from './avatar.js';
import { weekChart, mins } from './app.js';

const PTABS = [['progres', '📊', 'Progres'], ['debloc', '🔓', 'Deblocări'], ['misiuni', '📬', 'Misiuni'], ['materii', '📚', 'Materii'], ['premii', '🎁', 'Premii']];
const COIN = '<span class="coin" role="img" aria-label="cuburi"></span>';
const bar = (p, col = '') => `<div class="bar"><i style="width:${Math.round(Math.min(1, p) * 100)}%;${col ? 'background:' + col : ''}"></i></div>`;
const sel = ui => G.student(ui.pStudent) || db.students[0];
const del = (ui, a, id, extra = '') => `<button class="btn tiny ${ui.sure === a + id ? 'red' : 'ghost'}" data-a="${a}" data-id="${id}" ${extra}>${ui.sure === a + id ? 'Sigur?' : '🗑'}</button>`;
const nota = n => `<span class="nota n${n >= 9 ? 'a' : n >= 5 ? 'b' : 'c'}">${n}</span>`;

export function parentView(ui) {
  const st = sel(ui);
  const body = !st && ['progres', 'debloc', 'misiuni'].includes(ui.ptab) ? noStudent() : { progres: progres, debloc: debloc, misiuni: misiuni, materii: materii, premii: premii }[ui.ptab](ui, st);
  return `<header class="hdr"><div class="me"><span class="p-ico">👨‍👩‍👧</span><span><b>Zona părinților</b><small>${esc(db.parent.name)}</small></span></div><button class="chip" data-a="logout">🚪 Ieșire</button></header>
  <main class="view" data-tab="p-${ui.ptab}">${db.students.length && ['progres', 'debloc', 'misiuni'].includes(ui.ptab) ? `<div class="subj-chips">${db.students.map(s => `<button class="${st.id === s.id ? 'on' : ''}" style="--c:#7c4dff" data-a="pStudent" data-id="${s.id}">${esc(s.name)}</button>`).join('')}</div>` : ''}${body}</main>
  <nav class="nav five">${PTABS.map(([id, e, n]) => `<button class="${ui.ptab === id ? 'on' : ''}" data-a="ptab" data-tab="${id}"><i>${e}</i><span>${n}</span></button>`).join('')}</nav>`;
}
const noStudent = () => `<div class="card form"><h2>Niciun elev încă</h2><p class="muted">Adaugă profilul copilului. Poate intra apoi doar cu numele, fără parolă.</p>
  <form data-f="pNewStudent" class="form"><label>Prenume<input name="name" required maxlength="20"></label><label>Clasa<select name="clasa">${['a V-a', 'a VI-a', 'a VII-a', 'a VIII-a'].map(c => `<option ${c === 'a VI-a' ? 'selected' : ''}>${c}</option>`).join('')}</select></label><button class="btn primary">Adaugă elev</button></form></div>`;

function progres(ui, st) {
  const acc = st.stats.total ? Math.round(st.stats.correct / st.stats.total * 100) : 0, lv = G.level(st.xp);
  const weak = Object.entries(st.lessons).filter(([, l]) => l.total >= 5 && l.correct / l.total < 0.65).map(([k, l]) => ({ ...G.find(k), p: l.correct / l.total })).filter(x => x.l).sort((a, b) => a.p - b.p).slice(0, 4);
  const today = st.days[dayStr()];
  return `<div class="card kid-card">${avatarSVG(st.avatar, 'av-md')}<div><h2>${esc(st.name)}</h2><small>Clasa ${esc(st.clasa)}${st.about ? ' · ' + esc(st.about) : ''}</small><p><b>Nivel ${lv}</b> · ${G.rank(lv)} · 🔥 ${G.streakNow(st)} ${G.streakNow(st) === 1 ? 'zi' : 'zile'} · ${COIN} ${st.coins}</p>
    <small>Azi: ${today ? `${today.c}/${today.t} corecte · ${mins(today.secs)}` : 'încă nu a lucrat'}</small></div></div>
  <div class="stats"><div class="stat"><b>${st.xp}</b><small>XP total</small></div><div class="stat"><b>${acc}%</b><small>acuratețe (${st.stats.correct}/${st.stats.total})</small></div><div class="stat"><b>${mins(st.stats.secs || 0)}</b><small>timp de lucru</small></div><div class="stat"><b>${st.stats.sessions}</b><small>runde terminate</small></div></div>
  <h3 class="sec">📅 Ultimele 7 zile (XP)</h3><div class="card">${weekChart(st)}</div>
  ${weak.length ? `<h3 class="sec">⚠️ De exersat</h3><div class="card">${weak.map(w => `<div class="logrow"><span>${w.s.emoji} ${esc(w.l.title)}<small> · ${esc(w.c.name)}</small></span><b class="warn">${Math.round(w.p * 100)}%</b></div>`).join('')}<p class="muted">Sugestie: trimite o misiune din aceste lecții (tabul Misiuni).</p></div>` : ''}
  <h3 class="sec">🗺️ Pe capitole</h3>
  ${G.subjects().map(s => `<details class="card subj-d" ${s.id === 'mate' ? 'open' : ''}><summary>${s.emoji} <b>${esc(s.name)}</b> <span>${Math.round(G.subjectProgress(st, s) * 100)}%</span></summary>${bar(G.subjectProgress(st, s), s.color)}
    ${s.chapters.map(c => { const tb = G.testBest(st, G.chKey(s, c)); return `<div class="ch-row"><div class="logrow"><b>${c.emoji} ${esc(c.name)}</b>${tb ? `<span>Test: ${nota(tb)}</span>` : '<small>test nedat</small>'}</div>
      ${c.lessons.map(l => { const L = st.lessons[G.lsKey(s, c, l)]; return `<div class="logrow sub"><span>${esc(l.title)}</span><small>${L ? `${'★'.repeat(L.stars)}${'☆'.repeat(3 - L.stars)} · ${Math.round(L.correct / L.total * 100)}% · ${L.plays} runde` : '—'}</small></div>`; }).join('')}</div>`; }).join('')}</details>`).join('')}
  <h3 class="sec">🕑 Activitate recentă</h3><div class="card">${st.log.length ? st.log.slice(0, 15).map(l => `<div class="logrow"><span>${{ practice: '🎮', test: '📝', mission: '📬', quick: '⚡' }[l.mode]} ${esc(l.title)}<small> · ${l.d.slice(8)}.${l.d.slice(5, 7)}</small></span><b>${l.mode === 'test' ? nota(l.nota) : `${l.c}/${l.t}`}</b></div>`).join('') : '<p class="muted">Nicio activitate încă.</p>'}</div>
  <h3 class="sec">⚙️ Administrare</h3><div class="card btns">
    ${st.pass ? `<button class="btn ghost" data-a="pResetPass" data-id="${st.id}">🔑 Șterge parola lui ${esc(st.name)}</button>` : ''}
    <button class="btn ghost" data-a="pExport">💾 Salvează o copie de rezervă</button>
    <label class="btn ghost file">📂 Restaurează din copie<input type="file" accept="application/json,.json" data-c="import" hidden></label>
    <button class="btn ${ui.sure === 'pDelStudent' + st.id ? 'red' : 'ghost'}" data-a="pDelStudent" data-id="${st.id}">${ui.sure === 'pDelStudent' + st.id ? 'Sigur ștergi profilul și tot progresul?' : `🗑 Șterge profilul lui ${esc(st.name)}`}</button>
    <details><summary class="muted">+ Adaugă alt elev</summary><form data-f="pNewStudent" class="form"><label>Prenume<input name="name" required maxlength="20"></label><input type="hidden" name="clasa" value="a VI-a"><button class="btn primary">Adaugă</button></form></details></div>`;
}

function debloc(ui, st) {
  return `<p class="muted pad">În mod normal, copilul deschide lecțiile pe rând, iar o lume nouă se deschide după un test cu nota ≥ 5. De aici poți deschide direct orice capitol (de exemplu, cel la care a ajuns la școală).</p>
  ${G.subjects().map(s => `<h3 class="sec">${s.emoji} ${esc(s.name)} <button class="btn tiny ghost" data-a="pUnlockAll" data-id="${s.id}">Deblochează tot</button></h3>
    ${s.chapters.length ? s.chapters.map((c, ci) => { const k = G.chKey(s, c), forced = !!st.unlocked[k], natural = (() => { const u = st.unlocked[k]; delete st.unlocked[k]; const o = G.lessonOpen(st, s, ci, 0); if (u) st.unlocked[k] = u; return o; })();
      return `<div class="card test"><span class="big-emoji">${c.emoji}</span><div><b>${esc(c.name)}</b><em>${forced ? '🔓 Deblocat de tine (toate lecțiile + testul)' : natural ? '✅ Deschis prin progres' : '🔒 Blocat'}</em></div>
        <button class="switch ${forced ? 'on' : ''}" data-a="pUnlock" data-key="${k}" aria-label="Deblochează ${esc(c.name)}"><i></i></button></div>`; }).join('') : '<p class="muted pad">Fără capitole.</p>'}`).join('')}`;
}

function misiuni(ui, st) {
  const m = ui.mform, s = G.subject(m.subjectId) || G.subjects()[0], c = s.chapters.find(x => x.id === m.chapterId) || s.chapters[0];
  const list = G.missionsFor(st).slice().reverse();
  return `<form class="card form" data-f="pMission"><h2>Trimite exerciții lui ${esc(st.name)}</h2>
    <label>Materie<select name="subjectId" data-c="mform">${G.subjects().map(x => `<option value="${x.id}" ${x.id === s.id ? 'selected' : ''}>${x.emoji} ${esc(x.name)}</option>`).join('')}</select></label>
    ${c ? `<label>Capitol<select name="chapterId" data-c="mform">${s.chapters.map(x => `<option value="${x.id}" ${x.id === c.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></label>
    <label>Lecție<select name="lessonId"><option value="">Tot capitolul (amestecat)</option>${c.lessons.map(l => `<option value="${l.id}">${esc(l.title)}</option>`).join('')}</select></label>
    <div class="row2"><label>Câte exerciții<select name="count">${[5, 8, 10, 15, 20].map(n => `<option ${n === 10 ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    <label>Recompensă (cuburi)<select name="reward">${[10, 20, 30, 50, 100].map(n => `<option ${n === 30 ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>
    <label>Mesaj / titlu <small>(opțional)</small><input name="title" maxlength="40" placeholder="ex.: Pregătire pentru lucrare"></label>
    <button class="btn primary big">📬 Trimite misiunea</button>` : '<p class="muted">Materia nu are capitole.</p>'}</form>
  <h3 class="sec">Misiuni trimise</h3>${list.length ? list.map(a => `<div class="card test"><span class="big-emoji">${a.done ? '✅' : '⏳'}</span><div><b>${esc(a.title)}</b><em>${a.done ? `Rezolvată pe ${a.done.d.slice(8)}.${a.done.d.slice(5, 7)} · ${a.done.c}/${a.done.t} corecte` : `În așteptare · ${a.count} exerciții · ${a.reward} cuburi`}</em></div>${del(ui, 'pDelMission', a.id)}</div>`).join('') : '<p class="muted pad">Nicio misiune trimisă încă.</p>'}`;
}

function materii(ui) {
  const e = ui.pEdit, S = db.custom.find(x => x.id === e.subj), C = S?.chapters.find(x => x.id === e.ch);
  if (C) return `<button class="btn ghost small" data-a="pBack">← ${esc(S.name)}</button><h2 class="pad">${esc(C.name)}</h2>
    <form class="card form" data-f="pAddQ"><h3>Întrebare nouă</h3>
      <label>Tip<select name="type" data-c="qtype"><option value="mc" ${e.qtype !== 'num' ? 'selected' : ''}>Variante de răspuns</option><option value="num" ${e.qtype === 'num' ? 'selected' : ''}>Răspuns numeric</option></select></label>
      <label>Întrebarea<textarea name="q" required rows="2" maxlength="300"></textarea></label>
      <label>Răspunsul corect<input name="answer" required maxlength="80" ${e.qtype === 'num' ? 'inputmode="decimal" placeholder="ex.: 12,5"' : ''}></label>
      ${e.qtype === 'num' ? '' : `<label>Variante greșite<input name="w1" required maxlength="80" placeholder="greșit 1"><input name="w2" maxlength="80" placeholder="greșit 2 (opțional)"><input name="w3" maxlength="80" placeholder="greșit 3 (opțional)"></label>`}
      <label>Explicație <small>(apare după răspuns, opțional)</small><input name="explain" maxlength="200"></label>
      <button class="btn primary">Adaugă întrebarea</button></form>
    <h3 class="sec">Întrebări (${C.questions.length})</h3>${C.questions.map(q => `<div class="card test"><div><b>${esc(q.q)}</b><em>✔ ${esc(q.answer)}${q.wrongs?.length ? ' · ✘ ' + q.wrongs.map(esc).join(', ') : ''}</em></div>${del(ui, 'pDelQ', q.id)}</div>`).join('') || '<p class="muted pad">Adaugă cel puțin 3–5 întrebări ca să apară un test.</p>'}`;
  if (S) return `<button class="btn ghost small" data-a="pBack">← Toate materiile</button><h2 class="pad">${S.emoji} ${esc(S.name)}</h2>
    ${S.chapters.map(c => `<div class="card test"><span class="big-emoji">📘</span><div><b>${esc(c.name)}</b><em>${c.questions.length} întrebări</em></div><button class="btn small primary" data-a="pOpenCh" data-id="${c.id}">Deschide</button>${del(ui, 'pDelCh', c.id)}</div>`).join('') || '<p class="muted pad">Niciun capitol încă.</p>'}
    <form class="card form" data-f="pAddCh"><h3>Capitol nou</h3><label>Nume<input name="name" required maxlength="40" placeholder="ex.: Substantivul"></label><label>Teorie / notițe <small>(opțional, apare la „Învață”)</small><textarea name="note" rows="3" maxlength="1200"></textarea></label><button class="btn primary">Adaugă capitol</button></form>`;
  return `<p class="muted pad">Algebra, Geometria și Fizica sunt incluse. Aici poți crea materii proprii (Română, Engleză, Geografie…) cu întrebările tale — apar automat la copil, cu lecții, teste, stele și recompense.</p>
    ${G.subjects().filter(s => !s.custom).map(s => `<div class="card test"><span class="big-emoji">${s.emoji}</span><div><b>${esc(s.name)}</b><em>inclusă · ${s.chapters.length} capitole · ${s.chapters.reduce((a, c) => a + c.lessons.length, 0)} lecții</em></div></div>`).join('')}
    ${db.custom.map(s => `<div class="card test"><span class="big-emoji">${s.emoji}</span><div><b>${esc(s.name)}</b><em>${s.chapters.length} capitole · ${s.chapters.reduce((a, c) => a + c.questions.length, 0)} întrebări</em></div><button class="btn small primary" data-a="pOpenSubj" data-id="${s.id}">Editează</button>${del(ui, 'pDelSubj', s.id)}</div>`).join('')}
    <form class="card form" data-f="pAddSubj"><h3>Materie nouă</h3><label>Nume<input name="name" required maxlength="24" placeholder="ex.: Limba română"></label>
      <div class="row2"><label>Emoji<select name="emoji">${['📘', '📖', '🌍', '🇬🇧', '🧬', '🎵', '🏛️', '💻', '🎨', '🧪'].map(x => `<option>${x}</option>`).join('')}</select></label>
      <label>Culoare<select name="color">${[['#ff8a00', 'Portocaliu'], ['#22c55e', 'Verde'], ['#ff5c8a', 'Roz'], ['#00b8a9', 'Turcoaz'], ['#e63946', 'Roșu']].map(([v, n]) => `<option value="${v}">${n}</option>`).join('')}</select></label></div>
      <button class="btn primary">Creează materia</button></form>`;
}

function premii(ui) {
  const pend = db.students.flatMap(s => s.redeemed.filter(r => r.status === 'pending').map(r => ({ s, r })));
  return `<p class="muted pad">Leagă efortul de recompense reale: copilul strânge cuburi ${COIN} din exerciții și le poate schimba pe premiile stabilite de tine.</p>
    ${pend.length ? `<h3 class="sec">⏳ Cereri de premii</h3>${pend.map(({ s, r }) => `<div class="card test"><span class="big-emoji">🎁</span><div><b>${esc(r.title)}</b><em>${esc(s.name)} · ${r.cost} cuburi · ${r.d.slice(8)}.${r.d.slice(5, 7)}</em></div><button class="btn small green" data-a="pGive" data-id="${r.id}">✔ Oferit</button></div>`).join('')}` : ''}
    <h3 class="sec">Premii disponibile</h3>${db.rewards.map(r => `<div class="card test"><span class="big-emoji">🎁</span><div><b>${esc(r.title)}</b><em>${r.cost} cuburi</em></div>${del(ui, 'pDelReward', r.id)}</div>`).join('') || '<p class="muted pad">Niciun premiu încă.</p>'}
    <form class="card form" data-f="pAddReward"><h3>Premiu nou</h3><label>Ce primește?<input name="title" required maxlength="40" placeholder="ex.: 30 de minute de joc în plus"></label><label>Preț (cuburi)<select name="cost">${[50, 100, 150, 200, 300, 500, 1000].map(n => `<option ${n === 200 ? 'selected' : ''}>${n}</option>`).join('')}</select></label><button class="btn primary">Adaugă premiu</button></form>
    <p class="muted pad">Reper: o lecție bine făcută aduce ~30 de cuburi, un test ~40–50.</p>`;
}

/* ───── Acțiuni ───── */
export function parentActions({ ui, toast }) {
  const sure = (a, id, fn) => { if (ui.sure === a + id) { ui.sure = null; fn(); save(); } else ui.sure = a + id; };
  const S = () => db.custom.find(x => x.id === ui.pEdit.subj), C = () => S()?.chapters.find(x => x.id === ui.pEdit.ch);
  return {
    ptab: d => { ui.ptab = d.tab; ui.sure = null; },
    pStudent: d => { ui.pStudent = d.id; },
    pUnlock: d => { const st = sel(ui); if (st.unlocked[d.key]) delete st.unlocked[d.key]; else st.unlocked[d.key] = true; save(); },
    pUnlockAll: d => { const st = sel(ui), s = G.subject(d.id); s.chapters.forEach(c => { st.unlocked[G.chKey(s, c)] = true; }); save(); toast('🔓 Toate capitolele sunt deschise.'); },
    pDelMission: d => sure('pDelMission', d.id, () => { db.assignments = db.assignments.filter(a => a.id !== d.id); }),
    pOpenSubj: d => { ui.pEdit = { subj: d.id }; },
    pOpenCh: d => { ui.pEdit.ch = d.id; },
    pBack: () => { if (ui.pEdit.ch) delete ui.pEdit.ch; else ui.pEdit = {}; },
    pDelSubj: d => sure('pDelSubj', d.id, () => { db.custom = db.custom.filter(s => s.id !== d.id); }),
    pDelCh: d => sure('pDelCh', d.id, () => { const s = S(); s.chapters = s.chapters.filter(c => c.id !== d.id); }),
    pDelQ: d => sure('pDelQ', d.id, () => { const c = C(); c.questions = c.questions.filter(q => q.id !== d.id); }),
    pDelReward: d => sure('pDelReward', d.id, () => { db.rewards = db.rewards.filter(r => r.id !== d.id); }),
    pGive: d => { db.students.forEach(s => s.redeemed.forEach(r => { if (r.id === d.id) r.status = 'given'; })); save(); toast('✔ Marcat ca oferit.'); },
    pResetPass: d => { G.student(d.id).pass = null; save(); toast('Parola a fost ștearsă.'); },
    pDelStudent: d => sure('pDelStudent', d.id, () => { db.students = db.students.filter(s => s.id !== d.id); db.assignments = db.assignments.filter(a => a.studentId !== d.id); ui.pStudent = null; }),
    pExport: () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([G.exportData()], { type: 'application/json' })); a.download = `mintos-backup-${dayStr()}.json`; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000); return false;
    },
  };
}
export function parentForms({ ui, toast }) {
  return {
    parentAuth: f => {
      if (!db.parent) { db.parent = { name: f.name.trim(), pass: hash(f.pass) }; toast('Cont de părinte creat ✔'); }
      else if (db.parent.pass !== hash(f.pass)) { toast('Parolă greșită'); return false; }
      db.session = { role: 'parent' }; save();
    },
    pNewStudent: f => { if (f.name.trim()) { const s = G.newStudent(f); ui.pStudent = s.id; toast('Profil creat ✔'); } },
    pMission: f => {
      const st = sel(ui), s = G.subject(f.subjectId), c = s.chapters.find(x => x.id === f.chapterId), l = c.lessons.find(x => x.id === f.lessonId);
      if (!G.chapterGens(c).length) { toast('Capitolul nu are exerciții.'); return false; }
      db.assignments.push({ id: uid(), studentId: st.id, subjectId: s.id, chapterId: c.id, lessonId: f.lessonId || null, count: +f.count, reward: +f.reward, title: f.title.trim() || (l ? l.title : c.name), created: dayStr(), done: null });
      save(); toast(`📬 Misiune trimisă lui ${esc(st.name)}!`);
    },
    pAddSubj: f => { const s = { id: 'c' + uid(), name: f.name.trim(), emoji: f.emoji, color: f.color, chapters: [] }; db.custom.push(s); ui.pEdit = { subj: s.id }; save(); },
    pAddCh: f => { const s = db.custom.find(x => x.id === ui.pEdit.subj), c = { id: 'h' + uid(), name: f.name.trim(), note: f.note.trim(), questions: [] }; s.chapters.push(c); ui.pEdit.ch = c.id; save(); },
    pAddQ: f => {
      const c = db.custom.find(x => x.id === ui.pEdit.subj).chapters.find(x => x.id === ui.pEdit.ch), num = f.type === 'num';
      if (num && isNaN(parseFloat(f.answer.replace(',', '.')))) { toast('Răspunsul trebuie să fie un număr.'); return false; }
      c.questions.push({ id: uid(), type: f.type, q: f.q.trim(), answer: f.answer.trim(), wrongs: num ? [] : [f.w1, f.w2, f.w3].map(x => (x || '').trim()).filter(Boolean), explain: (f.explain || '').trim() });
      save(); toast('Întrebare adăugată ✔');
    },
    pAddReward: f => { db.rewards.push({ id: uid(), title: f.title.trim(), cost: +f.cost }); save(); },
  };
}
export function parentChange({ ui, render, toast }, el) {
  const k = el.dataset.c;
  if (k === 'mform') { ui.mform[el.name] = el.value; if (el.name === 'subjectId') delete ui.mform.chapterId; return; }
  if (k === 'qtype') { ui.pEdit.qtype = el.value; return; }
  if (k === 'import') {
    const file = el.files[0]; if (!file) return false;
    file.text().then(t => { try { const p = db.parent; G.importData(t); G.db.session = G.db.parent && p && G.db.parent.pass === p.pass ? { role: 'parent' } : null; save(); toast('Copie restaurată ✔'); } catch { toast('Fișier invalid.'); } render(); });
    return false;
  }
  return false;
}
