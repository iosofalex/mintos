import { esc, fmt, dayStr, addDays, uid, shuffle, buildQuestions, checkAnswer, answerText } from './util.js';
import * as G from './store.js';
import { db, save } from './store.js';
import { avatarSVG, ITEMS, TYPES, OPTIONAL } from './avatar.js';
import { parentView, parentActions, parentForms, parentChange } from './parent.js';

const root = document.getElementById('app');
export const ui = {
  auth: { mode: 'role' }, tab: 'home', subj: 'mate', sheet: null, theory: null, run: null, result: null, shop: null,
  ptab: 'progres', pStudent: null, pEdit: {}, mform: {}, toast: null,
};
const me = () => G.current();
const COIN = '<span class="coin" role="img" aria-label="cuburi"></span>';

/* ───────── Sunete și efecte ───────── */
let actx;
function beep(kind) {
  if (!db.settings.sound) return;
  try {
    actx ||= new (window.AudioContext || window.webkitAudioContext)();
    const seq = { ok: [660, 880], bad: [220, 180], win: [523, 659, 784, 1047], tap: [520], coin: [988, 1319] }[kind] || [440];
    seq.forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * 0.09;
      o.type = kind === 'bad' ? 'sawtooth' : 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + 0.18);
    });
  } catch { /* fără sunet */ }
}
export function toast(msg) {
  document.querySelectorAll('.toast').forEach(t => t.remove());
  const el = document.createElement('div'); el.className = 'toast'; el.innerHTML = msg;
  document.body.appendChild(el); setTimeout(() => el.remove(), 2400);
}
function confetti() {
  const box = document.createElement('div'); box.className = 'confetti';
  const cols = ['#7c4dff', '#ff5c8a', '#ffc531', '#22c55e', '#19b6ff', '#ff8a00'];
  box.innerHTML = Array.from({ length: 46 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${cols[i % 6]};animation-delay:${Math.random() * 0.5}s;animation-duration:${1.6 + Math.random() * 1.4}s;transform:rotate(${Math.random() * 360}deg)"></i>`).join('');
  document.body.appendChild(box); setTimeout(() => box.remove(), 3400);
}

/* ───────── Bun venit (prima deschidere) ───────── */
let installEvt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (ui.intro) render(); });
window.addEventListener('appinstalled', () => { installEvt = null; toast('✔ Mintos este acum pe ecranul tău!'); if (ui.intro) render(); });
const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const li = (e, t) => `<li><i>${e}</i><span>${t}</span></li>`;
function installHTML() {
  if (isStandalone()) return `<div class="ex">✔ Aplicația este deja instalată pe acest dispozitiv.</div>`;
  const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), android = /Android/.test(ua);
  const steps = {
    ios: ['iPhone / iPad (Safari)', ['Deschide pagina în <b>Safari</b>.', 'Apasă butonul <b>Partajare</b> <span class="key">⬆︎</span> din bara de jos.', 'Alege <b>„Adaugă pe ecranul principal”</b>.', 'Apasă <b>Adaugă</b> — iconița Mintos apare lângă celelalte aplicații.']],
    android: ['Android (Chrome)', ['Apasă meniul <span class="key">⋮</span> din dreapta sus.', 'Alege <b>„Instalează aplicația”</b> sau <b>„Adaugă pe ecranul de pornire”</b>.', 'Confirmă cu <b>Instalează</b>.']],
    pc: ['Calculator (Chrome / Edge)', ['Apasă iconița <span class="key">⊕</span> din dreapta barei de adrese.', 'Alege <b>Instalează</b> — Mintos se deschide în fereastra lui, ca un program.']],
  };
  const order = ios ? ['ios', 'android', 'pc'] : android ? ['android', 'ios', 'pc'] : ['pc', 'android', 'ios'];
  return (installEvt ? `<button class="btn gold big" data-a="install">📲 Instalează acum</button>` : '') +
    order.map((k, i) => `<details class="card how" ${i === 0 ? 'open' : ''}><summary>${steps[k][0]}${i === 0 ? ' <em>dispozitivul tău</em>' : ''}</summary><ol>${steps[k][1].map(x => `<li>${x}</li>`).join('')}</ol></details>`).join('') +
    `<p class="tip">💡 După instalare, aplicația merge și <b>fără internet</b>, iar progresul rămâne salvat pe dispozitiv.</p>`;
}
const INTRO = [
  () => ({ art: `<img class="intro-icon" src="icons/icon.svg" alt="">`, t: `Salut${db.students.length === 1 ? ', ' + esc(db.students[0].name) : ''}! Bun venit în Mintos 👋`, h: `<p>Aplicația care transformă <b>matematica</b> și <b>fizica</b> de clasa a VI-a într-un joc.</p><p>Durează un minut să-ți arăt ce poți face aici.</p>` }),
  () => ({ art: `<div class="intro-emoji"><span>📖</span><span>🎮</span><span>📝</span></div>`, t: 'Înveți, exersezi, dai teste', h: `<ul class="feat">${li('📖', '<b>Lecții scurte</b>, pe cartonașe, cu desene și exemple din viața reală.')}${li('🎮', '<b>Exerciții mereu noi</b>: numerele se schimbă la fiecare rundă, iar după fiecare răspuns primești explicația.')}${li('📝', '<b>Teste cu notă</b> la fiecare capitol, ca la școală — și vezi exact ce ai greșit.')}${li('🧮', 'Mulțimi, divizibilitate, proporții, unghiuri, paralele, triunghiul · mișcare, distanță, timp, viteză.')}</ul>` }),
  () => ({ art: avatarSVG({ hair: 'hair_spiky', shirt: 'fit_armor', back: 'back_sword', pet: 'pet_dragon' }, 'av-xl bounce'), t: 'Joci ca să înveți', h: `<ul class="feat">${li('🗺️', 'Parcurgi <b>lumi</b> cu platforme: fiecare lecție terminată o deschide pe următoarea.')}${li('⭐', 'Câștigi <b>stele, XP și niveluri</b>, faci combo-uri și păstrezi șirul de zile 🔥.')}${li('🛍️', 'Strângi <b>cuburi</b> și îți îmbraci personajul: păr, costume, sabie, aripi, companioni.')}${li('🏅', 'Primești <b>misiuni zilnice</b> și colecționezi insigne.')}</ul>` }),
  () => ({ art: `<div class="phone"><img src="icons/icon.svg" alt=""><small>Mintos</small></div>`, t: 'Pune Mintos pe ecran', h: `<p>Instalează aplicația ca să o deschizi dintr-o atingere, ca pe orice joc.</p>${installHTML()}` }),
];
function introView() {
  const n = INTRO.length, i = Math.min(ui.intro.i, n - 1), s = INTRO[i](), last = i === n - 1;
  return `<div class="full intro"><div class="run-top"><div class="dots">${INTRO.map((_, k) => `<i class="${k === i ? 'on' : k < i ? 'past' : ''}"></i>`).join('')}</div>${last ? '' : '<button class="skip" data-a="introDone">Sari peste</button>'}</div>
    <div class="slide" data-k="${i}"><div class="intro-art">${s.art}</div><h2>${s.t}</h2>${s.h}</div>
    <div class="run-bottom two">${i ? '<button class="btn ghost big" data-a="introNav" data-d="-1">←</button>' : '<span></span>'}
      ${last ? '<button class="btn primary big" data-a="introDone">Hai să începem! 🚀</button>' : '<button class="btn primary big" data-a="introNav" data-d="1">Mai departe →</button>'}</div></div>`;
}

/* ───────── Autentificare ───────── */
const logo = `<div class="logo"><img class="logo-cube" src="icons/icon.svg" alt=""><div><h1>Min<span>tos</span></h1><p>Învață. Joacă. Urcă de nivel.</p></div></div>`;
function authView() {
  const a = ui.auth;
  if (a.mode === 'new') return `<div class="auth">${logo}
    <form class="card form" data-f="newStudent"><h2>Elev nou 🎒</h2>
      <label>Cum te cheamă?<input name="name" required maxlength="20" placeholder="Prenumele tău" autocomplete="off"></label>
      <label>În ce clasă ești?<select name="clasa">${['a V-a', 'a VI-a', 'a VII-a', 'a VIII-a'].map(c => `<option ${c === 'a VI-a' ? 'selected' : ''}>${c}</option>`).join('')}</select></label>
      <label>Ce îți place? <small>(opțional)</small><input name="about" maxlength="40" placeholder="ex.: fotbal, jocuri, desen" autocomplete="off"></label>
      <label>Parolă <small>(opțional — poți lăsa gol)</small><input name="pass" type="password" maxlength="20" placeholder="fără parolă" autocomplete="new-password"></label>
      <button class="btn primary big">Hai să începem! 🚀</button>
      <button type="button" class="btn ghost" data-a="authMode" data-mode="role">Înapoi</button></form></div>`;
  if (a.mode === 'pass') { const s = G.student(a.id); return `<div class="auth">${logo}
    <form class="card form center" data-f="studentPass">${avatarSVG(s.avatar, 'av-md')}<h2>Salut, ${esc(s.name)}!</h2>
      <label>Parola ta<input name="pass" type="password" required autofocus autocomplete="current-password"></label>
      <button class="btn primary big">Intră</button><button type="button" class="btn ghost" data-a="authMode" data-mode="role">Înapoi</button></form></div>`; }
  if (a.mode === 'parent') return `<div class="auth">${logo}
    <form class="card form" data-f="parentAuth"><h2>Zona părinților 👨‍👩‍👧</h2>
      ${db.parent ? `<p class="muted">Bine ai revenit, ${esc(db.parent.name)}!</p>` : `<p class="muted">Creează contul de părinte. De aici vezi progresul, deblochezi capitole, trimiți misiuni și adaugi materii noi.</p>
      <label>Numele tău<input name="name" required maxlength="24" autocomplete="off"></label>`}
      <label>Parolă<input name="pass" type="password" required minlength="3" autocomplete="${db.parent ? 'current-password' : 'new-password'}"></label>
      <button class="btn primary big">${db.parent ? 'Intră' : 'Creează contul'}</button>
      <button type="button" class="btn ghost" data-a="authMode" data-mode="role">Înapoi</button></form>
      ${db.parent ? '' : `<ul class="feat">${li('📊', '<b>Vezi progresul</b>: stele, note, timp lucrat și lecțiile cu probleme.')}${li('🔓', '<b>Deblochezi capitole</b> ca să fie în pas cu ce face la școală.')}${li('📬', '<b>Trimiți misiuni</b> cu exerciții și recompensă.')}${li('🎁', '<b>Stabilești premii reale</b> pe care le câștigă cu cuburi.')}</ul>`}</div>`;
  if (a.mode === 'pick') return `<div class="auth">${logo}
    <h2 class="who">Cine învață azi?</h2>
    <div class="profiles">${db.students.map(s => `<button class="profile" data-a="pickStudent" data-id="${s.id}">${avatarSVG(s.avatar, 'av-md')}<b>${esc(s.name)}</b><small>Nivel ${G.level(s.xp)} · ${s.pass ? '🔒' : esc(s.clasa)}</small></button>`).join('')}</div>
    <div class="auth-links"><button class="btn ghost" data-a="authMode" data-mode="role">← Înapoi</button></div></div>`;
  // primul ecran: cine ești?
  const kid = db.students[0], syms = ['+', '−', '×', '÷', 'π', '△', '%', '=', '∠', '√'];
  return `<div class="auth role"><div class="floaters" aria-hidden="true">${syms.map((x, i) => `<i style="--i:${i};left:${(i * 37 + 5) % 90}%;top:${(i * 53 + 7) % 88}%;font-size:${1.6 + (i * 7 % 4) * .7}rem">${x}</i>`).join('')}</div>
    <div class="role-hero"><img class="logo-cube" src="icons/icon.svg" alt=""><h1>Min<span>tos</span></h1><p>Școala ca un joc</p></div>
    <h2 class="who">Cine ești?</h2>
    <div class="roles">
      <button class="role-card kid" data-a="roleKid"><div class="role-art">${avatarSVG(kid ? kid.avatar : {}, 'av-md bounce')}</div><div><b>Sunt elev</b><small>${kid && db.students.length === 1 ? `Hai, ${esc(kid.name)}! Lecții, exerciții și teste` : 'Lecții, exerciții, teste și recompense'}</small></div><span class="go">▶</span></button>
      <button class="role-card par" data-a="authMode" data-mode="parent"><div class="role-art"><span>👨‍👩‍👧</span></div><div><b>Sunt părinte</b><small>Progres, deblocări, misiuni și premii</small></div><span class="go">▶</span></button>
    </div>
    <div class="auth-links"><button class="btn ghost" data-a="openIntro" data-i="3">📲 Pune pe ecran</button><button class="btn ghost" data-a="openIntro" data-i="0">Ce face aplicația?</button></div></div>`;
}

/* ───────── Elev: cadru ───────── */
const TABS = [['home', '🏠', 'Acasă'], ['learn', '🎮', 'Exerciții'], ['tests', '📝', 'Teste'], ['progress', '📊', 'Progres']];
function kidView() {
  const st = me(), lv = G.level(st.xp);
  const body = { home: homeTab, learn: learnTab, tests: testsTab, progress: progressTab }[ui.tab](st);
  return `<header class="hdr"><button class="me" data-a="openShop" aria-label="Garderobă">${avatarSVG(st.avatar, 'av-xs')}<span><b>${esc(st.name)}</b><small>Nivel ${lv} · ${G.rank(lv)}</small></span></button>
    <div class="chips"><span class="chip fire ${G.streakNow(st) ? '' : 'off'}">🔥 ${G.streakNow(st)}</span><button class="chip coins" data-a="openShop">${COIN} ${st.coins}</button></div></header>
  <main class="view" data-tab="${ui.tab}">${body}</main>
  <nav class="nav">${TABS.map(([id, e, n]) => `<button class="${ui.tab === id ? 'on' : ''}" data-a="tab" data-tab="${id}"><i>${e}</i><span>${n}</span></button>`).join('')}</nav>`;
}
const bar = (p, col = '') => `<div class="bar"><i style="width:${Math.round(Math.min(1, p) * 100)}%;${col ? 'background:' + col : ''}"></i></div>`;
const starRow = (n, max = 3) => `<span class="stars">${'★'.repeat(n)}<em>${'★'.repeat(max - n)}</em></span>`;

function homeTab(st) {
  const lv = G.level(st.xp), a = G.xpFor(lv), b = G.xpFor(lv + 1), nx = G.nextLesson(st);
  const quests = G.ensureDaily(st), missions = G.missionsFor(st).filter(m => !m.done);
  const hello = new Date().getHours() < 12 ? 'Bună dimineața' : new Date().getHours() < 18 ? 'Salut' : 'Bună seara';
  return `<section class="hero"><div class="hero-txt"><small>${hello},</small><h2>${esc(st.name)}! 👋</h2>
      <div class="lvl"><b>Nivel ${lv}</b><span>${st.xp - a} / ${b - a} XP</span></div>${bar((st.xp - a) / (b - a), '#ffe14d')}
      <small class="rank">${G.rank(lv)} · la nivelul următor: +25 ${COIN}</small></div>
    <button class="hero-av" data-a="openShop">${avatarSVG(st.avatar, 'av-lg bounce')}<span class="platform"></span></button></section>
  ${nx ? `<button class="card continue" style="--c:${nx.s.color}" data-a="openLesson" data-key="${G.lsKey(nx.s, nx.c, nx.l)}"><span class="big-emoji">${nx.c.emoji}</span><span><small>Următoarea lecție · ${esc(nx.s.name)}</small><b>${esc(nx.l.title)}</b><em>${esc(nx.c.name)}</em></span><span class="cta">Începe ▶</span></button>` : `<div class="card center"><b>🎉 Ai deschis tot ce era disponibil!</b><p class="muted">Dă testele ca să deblochezi capitolele următoare sau reia lecțiile pentru 3 stele.</p></div>`}
  ${missions.length ? `<h3 class="sec">📬 Misiuni de la ${esc(db.parent?.name || 'părinte')}</h3>${missions.map(m => `<button class="card mission" data-a="startMission" data-id="${m.id}"><span class="big-emoji">📬</span><span><b>${esc(m.title)}</b><em>${m.count} exerciții · recompensă ${m.reward} ${COIN}</em></span><span class="go">▶</span></button>`).join('')}` : ''}
  <h3 class="sec">🎯 Misiunile zilei</h3>
  <div class="card quests">${quests.map(q => { const d = G.questInfo(q), done = q.p >= d.g; return `<div class="quest ${q.claimed ? 'claimed' : ''}"><span class="q-emoji">${d.emoji}</span><div><b>${d.label}</b>${bar(q.p / d.g, done ? '#22c55e' : '')}<small>${Math.min(q.p, d.g)} / ${d.g}</small></div>
      ${q.claimed ? '<span class="tick">✔</span>' : done ? `<button class="btn small gold" data-a="claimQuest" data-id="${q.id}">+${d.reward} ${COIN}</button>` : `<span class="rew">+${d.reward} ${COIN}</span>`}</div>`; }).join('')}</div>
  <button class="card quick" data-a="quick"><span class="big-emoji">⚡</span><span><b>Antrenament fulger</b><em>5 întrebări amestecate din ce ai învățat</em></span><span class="go">▶</span></button>
  ${db.rewards.length ? `<button class="card quick gift" data-a="tab" data-tab="progress"><span class="big-emoji">🎁</span><span><b>Premii adevărate</b><em>Strânge cuburi și schimbă-le pe premii de la părinți</em></span><span class="go">▶</span></button>` : ''}`;
}

const subjChips = () => `<div class="subj-chips">${G.subjects().map(s => `<button class="${ui.subj === s.id ? 'on' : ''}" style="--c:${s.color}" data-a="subj" data-id="${s.id}"><i>${s.emoji}</i>${esc(s.name)}</button>`).join('')}</div>`;
const curSubject = () => G.subject(ui.subj) || G.subjects()[0];

function learnTab(st) {
  const s = curSubject(), nx = G.nextLesson(st, s.id), nxKey = nx ? G.lsKey(nx.s, nx.c, nx.l) : null;
  if (!s.chapters.length) return subjChips() + `<div class="card center"><p>Materia nu are încă niciun capitol. Roagă un părinte să adauge exerciții! 🙂</p></div>`;
  return subjChips() + `<div class="prog-line" style="--c:${s.color}"><span>Progres la ${esc(s.name)}</span><b>${Math.round(G.subjectProgress(st, s) * 100)}%</b>${bar(G.subjectProgress(st, s), s.color)}</div>` +
    s.chapters.map((c, ci) => {
      const open = G.lessonOpen(st, s, ci, 0), tOpen = G.testOpen(st, s, ci), tk = G.chKey(s, c), best = G.testBest(st, tk);
      const doneN = c.lessons.filter(l => G.stars(st, G.lsKey(s, c, l)) >= 1).length;
      const steps = c.lessons.map((l, li) => {
        const key = G.lsKey(s, c, l), o = G.lessonOpen(st, s, ci, li), sn = G.stars(st, key), cur = key === nxKey;
        const info = !o ? 'Se deschide după lecția dinainte' : sn === 3 ? 'Terminată perfect!' : sn ? 'Terminată · reia pentru 3 stele' : cur ? 'Aici ai rămas' : 'Deschisă';
        return `<button class="step ${o ? (sn ? 'done' : 'open') : 'locked'} ${cur ? 'cur' : ''}" style="--c:${s.color}" data-a="openLesson" data-key="${key}">
          <span class="node">${o ? (sn ? '★' : li + 1) : '🔒'}</span>
          <span class="step-txt"><small>Lecția ${li + 1}</small><b>${esc(l.title)}</b><em>${info}</em></span>
          ${cur ? `<span class="cta">Începe ▶</span><span class="here">${avatarSVG(st.avatar, 'av-sm walk')}</span>` : sn ? starRow(sn) : ''}</button>`;
      }).join('');
      const tInfo = !tOpen ? 'Se deschide după toate lecțiile' : best ? (best >= 5 ? 'Trecut! Poți încerca o notă mai mare' : 'Mai încearcă: ai nevoie de nota 5') : '10 întrebări · nota 5 deschide lumea următoare';
      return `<section class="world ${open ? '' : 'closed'}"><div class="world-h" style="--c:${s.color};--c2:${s.color2}"><span class="big-emoji">${c.emoji}</span><div><small>Lumea ${ci + 1}${c.world && c.world !== c.name ? ' · ' + esc(c.world) : ''}</small><b>${esc(c.name)}</b></div>${open ? `<span class="wcount">${doneN}/${c.lessons.length}<small>lecții</small></span>` : '<span class="lock">🔒</span>'}</div>
        <div class="steps">${steps}<button class="step boss ${tOpen ? (best >= 5 ? 'done' : 'open') : 'locked'}" data-a="startTest" data-key="${tk}"><span class="node">${tOpen ? '🏆' : '🔒'}</span>
          <span class="step-txt"><small>Test de capitol</small><b>Test: ${esc(c.name)}</b><em>${tInfo}</em></span>${best ? `<span class="nota n${best >= 9 ? 'a' : best >= 5 ? 'b' : 'c'}">Nota ${best}</span>` : tOpen ? '<span class="cta gold">Start ▶</span>' : ''}</button></div></section>`;
    }).join('');
}

function testsTab(st) {
  const s = curSubject(), openCh = s.chapters.filter((c, ci) => G.testOpen(st, s, ci));
  const fk = s.id + '/_final', fb = G.testBest(st, fk);
  return subjChips() + `<p class="muted pad">Testele au 10 întrebări, fără indicii. Nota ≥ 5 deschide lumea următoare. 🏆</p>` +
    s.chapters.map((c, ci) => {
      const open = G.testOpen(st, s, ci), k = G.chKey(s, c), T = st.tests[k], best = T?.best || 0;
      return `<div class="card test ${open ? '' : 'locked'}"><span class="big-emoji">${c.emoji}</span><div><b>${esc(c.name)}</b>
        <em>${best ? `Cea mai bună notă: <span class="nota n${best >= 9 ? 'a' : best >= 5 ? 'b' : 'c'}">${best}</span> · ${T.tries.length} încercări` : open ? 'Neîncercat încă' : 'Termină toate lecțiile capitolului'}</em></div>
        ${open ? `<button class="btn small primary" data-a="startTest" data-key="${k}">${best ? 'Din nou' : 'Start'}</button>` : '<span class="lock">🔒</span>'}</div>`;
    }).join('') +
    (s.chapters.length > 1 ? `<div class="card test final ${openCh.length >= 2 ? '' : 'locked'}"><span class="big-emoji">🏁</span><div><b>Testul cel mare</b><em>${fb ? `Cea mai bună notă: <span class="nota nb">${fb}</span>` : '15 întrebări din toate capitolele deschise'}</em></div>${openCh.length >= 2 ? `<button class="btn small gold" data-a="startTest" data-key="${fk}">Start</button>` : '<span class="lock">🔒</span>'}</div>` : '');
}

export function weekChart(st) {
  const days = Array.from({ length: 7 }, (_, i) => addDays(i - 6)), max = Math.max(50, ...days.map(d => st.days[dayStr(d)]?.xp || 0));
  return `<div class="chart">${days.map(d => { const v = st.days[dayStr(d)]?.xp || 0; return `<div class="col"><small>${v || ''}</small><i style="height:${Math.max(4, v / max * 100)}%" class="${v ? '' : 'zero'}"></i><span>${['D', 'L', 'Ma', 'Mi', 'J', 'V', 'S'][d.getDay()]}</span></div>`; }).join('')}</div>`;
}
export const mins = s => (!s ? '0 min' : s < 60 ? '< 1 min' : s < 3600 ? Math.round(s / 60) + ' min' : fmt(s / 3600) + ' h');
function progressTab(st) {
  const acc = st.stats.total ? Math.round(st.stats.correct / st.stats.total * 100) : 0;
  return `<div class="stats"><div class="stat"><b>${st.xp}</b><small>XP total</small></div><div class="stat"><b>${G.totalStars(st)} ★</b><small>stele</small></div><div class="stat"><b>${acc}%</b><small>răspunsuri corecte</small></div><div class="stat"><b>${mins(st.stats.secs || 0)}</b><small>timp de lucru</small></div></div>
  <h3 class="sec">📅 Ultimele 7 zile (XP)</h3><div class="card">${weekChart(st)}</div>
  <h3 class="sec">🗺️ Lumile mele</h3><div class="card">${G.subjects().map(s => `<div class="sp"><span>${s.emoji} <b>${esc(s.name)}</b></span><span>${Math.round(G.subjectProgress(st, s) * 100)}%</span>${bar(G.subjectProgress(st, s), s.color)}</div>`).join('')}</div>
  <h3 class="sec">🏅 Insigne (${st.badges.length}/${G.BADGES.length})</h3>
  <div class="badges">${G.BADGES.map(b => `<div class="badge ${st.badges.includes(b.id) ? 'on' : ''}"><i>${b.emoji}</i><b>${b.name}</b><small>${b.desc}</small></div>`).join('')}</div>
  ${db.rewards.length ? `<h3 class="sec">🎁 Premii de la părinți</h3>${db.rewards.map(r => `<div class="card test"><span class="big-emoji">🎁</span><div><b>${esc(r.title)}</b><em>${r.cost} ${COIN}</em></div><button class="btn small ${st.coins >= r.cost ? 'gold' : 'ghost'}" data-a="redeem" data-id="${r.id}" ${st.coins >= r.cost ? '' : 'disabled'}>${st.coins >= r.cost ? 'Vreau!' : 'Mai strânge'}</button></div>`).join('')}
    ${st.redeemed.length ? `<div class="card">${st.redeemed.slice(-5).reverse().map(r => `<div class="logrow"><span>${esc(r.title)}</span><small>${r.status === 'pending' ? '⏳ așteaptă părintele' : '✔ primit'}</small></div>`).join('')}</div>` : ''}` : ''}
  <h3 class="sec">⚙️ Setări</h3><div class="card btns"><button class="btn ghost" data-a="openShop">👕 Garderobă</button><button class="btn ghost" data-a="sound">${db.settings.sound ? '🔊 Sunet pornit' : '🔇 Sunet oprit'}</button><button class="btn ghost" data-a="logout">🚪 Schimbă utilizatorul</button></div>`;
}

/* ───────── Foaia lecției + teoria ───────── */
function sheetView() {
  const sh = ui.sheet; if (!sh) return '';
  const st = me(), { s, c, l } = G.find(sh.key), sn = G.stars(st, sh.key), L = st.lessons[sh.key];
  return `<div class="overlay dim" data-a="closeSheet"></div><div class="sheet" style="--c:${s.color}"><div class="grab"></div>
    <small>${s.emoji} ${esc(s.name)} · ${esc(c.name)}</small><h2>${esc(l.title)}</h2><div class="sheet-stars">${starRow(sn)}${L ? `<small>${L.plays} runde · ${Math.round(L.correct / L.total * 100)}% corecte</small>` : '<small>Lecție nouă!</small>'}</div>
    ${l.slides.length ? `<button class="btn ghost big" data-a="openTheory" data-key="${sh.key}">📖 Învață (${l.slides.length} cartonașe)</button>` : ''}
    ${l.gens.length ? `<button class="btn primary big" data-a="startLesson" data-key="${sh.key}">🎮 ${sn ? 'Exersează din nou' : 'Start exerciții'}</button>` : '<p class="muted">Încă nu sunt exerciții aici.</p>'}</div>`;
}
function theoryView() {
  const t = ui.theory; if (!t) return '';
  const { s, l } = G.find(t.key), sl = l.slides[t.i], last = t.i === l.slides.length - 1;
  return `<div class="full theory" style="--c:${s.color}"><div class="run-top"><button class="x" data-a="closeTheory" aria-label="Închide">✕</button><div class="dots">${l.slides.map((_, i) => `<i class="${i === t.i ? 'on' : i < t.i ? 'past' : ''}"></i>`).join('')}</div></div>
    <div class="slide" data-k="${t.i}"><h2>${sl.t}</h2>${sl.h}</div>
    <div class="run-bottom two">${t.i ? '<button class="btn ghost big" data-a="theoryNav" data-d="-1">←</button>' : '<span></span>'}
      ${last ? `<button class="btn primary big" data-a="startLesson" data-key="${t.key}">🎮 Hai la exerciții!</button>` : '<button class="btn primary big" data-a="theoryNav" data-d="1">Mai departe →</button>'}</div></div>`;
}

/* ───────── Runda de exerciții ───────── */
function startRun(o) {
  const qs = buildQuestions(o.gens, o.n);
  if (!qs.length) return toast('Încă nu sunt exerciții aici.');
  Object.assign(ui, { sheet: null, theory: null, result: null, run: { ...o, qs, i: 0, sel: null, state: 'ask', correct: 0, combo: 0, maxCombo: 0, answers: [], start: Date.now(), removed: [], quit: false } });
  beep('tap'); render();
}
function runView() {
  const r = ui.run; if (!r) return '';
  const q = r.qs[r.i], test = r.mode === 'test', fb = r.state === 'fb';
  const opts = q.type === 'mc'
    ? `<div class="opts ${q.options.length === 2 ? 'two' : ''}">${q.options.map(o => { const cls = fb ? (o === q.answer ? 'right' : o === r.sel ? 'wrong' : 'dimmed') : r.sel === o ? 'sel' : r.removed.includes(o) ? 'gone' : '';
      return `<button class="opt ${cls}" data-a="opt" data-v="${esc(o)}" ${fb || r.removed.includes(o) ? 'disabled' : ''}>${esc(o)}</button>`; }).join('')}</div>`
    : `<form class="numbox" data-f="check"><input id="num" inputmode="decimal" autocomplete="off" placeholder="?" value="${fb ? esc(r.sel) : ''}" ${fb ? 'data-lock="1"' : ''} enterkeyhint="${fb ? 'next' : 'done'}" class="${fb ? (r.ok ? 'right' : 'wrong') : ''}">${q.unit ? `<span>${q.unit}</span>` : ''}<button class="btn ${fb ? (r.ok ? 'green' : 'red') : 'primary'} ok" aria-label="${fb ? 'Continuă' : 'Verifică'}">${fb ? '→' : '✓'}</button></form>`;
  const fresh = r.shown !== r.i, opened = !r.wasOpen; r.shown = r.i; r.wasOpen = true;
  const st = me();
  return `<div class="full run ${opened ? '' : 'still'}" style="--c:${r.color || '#7c4dff'}"><div class="run-top"><button class="x ${r.quit ? 'sure' : ''}" data-a="quitRun">${r.quit ? 'Ieși?' : '✕'}</button>
      <div class="bar"><i style="width:${(r.i + (fb ? 1 : 0)) / r.qs.length * 100}%"></i></div>
      ${test ? `<span class="chip" id="timer">⏱ 0:00</span>` : `<span class="chip combo ${r.combo >= 2 ? 'hot' : ''}">🔥 ${r.combo}</span>`}</div>
    <div class="qwrap ${fresh ? '' : 'still'}" data-k="${r.i}"><small class="qno">${test ? '📝 Test · ' : ''}Întrebarea ${r.i + 1} din ${r.qs.length}</small>
      <div class="q">${q.q}</div>${q.fig ? `<div class="figbox">${q.fig}</div>` : ''}${opts}</div>
    ${fb ? `<div class="fb ${r.ok ? 'ok' : 'no'}"><div class="fb-h"><b>${r.ok ? pickMsg(true) : pickMsg(false)}</b>${avatarSVG(st.avatar, 'av-fb ' + (r.ok ? 'jump' : 'sad'))}</div>${r.ok ? '' : `<p>Răspuns corect: <u>${esc(answerText(q))}</u></p>`}${q.explain ? `<p>${q.explain}</p>` : ''}
        <button class="btn big ${r.ok ? 'green' : 'red'}" data-a="next">Continuă</button></div>`
    : `<div class="run-bottom ${!test && q.type === 'mc' && q.options.length > 2 ? 'two' : ''}">${!test && q.type === 'mc' && q.options.length > 2 ? `<button class="btn ghost big" data-a="fifty" ${r.removed.length || st.coins < 5 ? 'disabled' : ''}>50/50 · 5 ${COIN}</button>` : ''}
        <button class="btn primary big" data-a="check" ${q.type === 'mc' && r.sel == null ? 'disabled' : ''}>${test ? (r.i === r.qs.length - 1 ? 'Termină testul' : 'Răspunde') : 'Verifică'}</button></div>`}</div>`;
}
const pickMsg = ok => shuffle(ok ? ['Corect! 🎉', 'Bravo! 💪', 'Perfect! ⭐', 'Super tare! 🚀', 'Exact! 🎯'] : ['Aproape! 🤏', 'Nu chiar… 🧐', 'Hai că se poate! 💡'])[0];
function doCheck() {
  const r = ui.run; if (!r || r.state !== 'ask') return;
  const q = r.qs[r.i];
  if (q.type === 'num') { const v = document.getElementById('num')?.value.trim(); if (!v) return toast('Scrie un răspuns mai întâi 🙂'); r.sel = v; }
  if (r.sel == null) return;
  r.ok = checkAnswer(q, r.sel);
  r.answers.push({ q, given: r.sel, ok: r.ok });
  if (r.ok) { r.correct++; r.combo++; r.maxCombo = Math.max(r.maxCombo, r.combo); } else r.combo = 0;
  if (r.mode === 'test') return nextQ();
  beep(r.ok ? 'ok' : 'bad'); r.state = 'fb'; render();
}
function nextQ() {
  const r = ui.run;
  if (r.i < r.qs.length - 1) { r.i++; r.sel = null; r.state = 'ask'; r.removed = []; r.quit = false; return render(); }
  const st = me(), secs = Math.min(3600, Math.round((Date.now() - r.start) / 1000));
  const out = G.recordSession(st, { mode: r.mode, key: r.key, title: r.title, correct: r.correct, total: r.qs.length, maxCombo: r.maxCombo, secs, missionId: r.missionId });
  ui.result = { ...out, run: r, secs }; ui.run = null;
  const good = r.correct / r.qs.length >= 0.6;
  beep(good ? 'win' : 'tap'); render(); if (good) confetti();
}
function resultView() {
  const R = ui.result; if (!R) return '';
  const r = R.run, st = me(), wrong = r.answers.filter(a => !a.ok), ratio = r.correct / r.qs.length;
  const head = r.mode === 'test' ? `<div class="nota-big n${R.nota >= 9 ? 'a' : R.nota >= 5 ? 'b' : 'c'}"><small>Nota</small>${R.nota}</div><h2>${R.nota >= 9 ? 'Excelent! 🏆' : R.nota >= 7 ? 'Foarte bine! 💪' : R.nota >= 5 ? 'Ai trecut! 👍' : 'Mai exersează și revino! 💡'}</h2>`
    : r.mode === 'practice' ? `<div class="stars big-stars">${[1, 2, 3].map(i => `<span class="${i <= R.stars ? 'on' : ''}" style="animation-delay:${i * 0.18}s">★</span>`).join('')}</div><h2>${R.stars === 3 ? 'Perfect! 🌟' : R.stars === 2 ? 'Foarte bine! 💪' : R.stars === 1 ? 'Lecție trecută! 👍' : 'Mai încearcă o dată! 💡'}</h2>`
      : `<h2>${ratio >= 0.6 ? 'Misiune îndeplinită! 🎉' : 'Rundă terminată 👍'}</h2>`;
  return `<div class="full result"><div class="res-av">${avatarSVG(st.avatar, 'av-lg ' + (ratio >= 0.6 ? 'dance' : ''))}</div>${head}
    <p class="muted">${esc(r.title)} · ${r.correct} din ${r.qs.length} corecte · ${Math.floor(R.secs / 60)}:${String(R.secs % 60).padStart(2, '0')}</p>
    <div class="loot"><span class="chip xp">+${R.xp} XP</span><span class="chip coins">+${R.coins} ${COIN}</span>${r.maxCombo >= 3 ? `<span class="chip fire">🔥 combo ${r.maxCombo}</span>` : ''}</div>
    ${R.missionReward ? `<div class="banner">📬 Recompensă misiune: +${R.missionReward} ${COIN}</div>` : ''}
    ${R.levelUp ? `<div class="banner lvlup">🚀 NIVEL ${R.levelUp}! Ești acum „${G.rank(R.levelUp)}” · +25 ${COIN}</div>` : ''}
    ${R.newBadges.map(b => `<div class="banner badge-new">${b.emoji} Insignă nouă: <b>${b.name}</b></div>`).join('')}
    ${wrong.length ? `<h3 class="sec">🔍 Ce a fost greșit</h3>${wrong.map(a => `<details class="card rev"><summary>${a.q.q}</summary>${a.q.fig ? `<div class="figbox">${a.q.fig}</div>` : ''}<p>Răspunsul tău: <s>${esc(a.given)}</s> · Corect: <u>${esc(answerText(a.q))}</u></p>${a.q.explain ? `<p class="tip">${a.q.explain}</p>` : ''}</details>`).join('')}` : ''}
    <div class="run-bottom two static"><button class="btn ghost big" data-a="again">🔁 Încă o dată</button><button class="btn primary big" data-a="closeResult">Gata</button></div></div>`;
}

/* ───────── Garderobă / magazin ───────── */
function shopView() {
  const sh = ui.shop; if (!sh) return '';
  const st = me(), items = ITEMS.filter(i => i.type === sh.type), color = ['skin', 'pants'].includes(sh.type);
  return `<div class="full shop"><div class="run-top"><button class="x" data-a="closeShop">✕</button><h2>Garderobă</h2><span class="chip coins">${COIN} ${st.coins}</span></div>
    <div class="shop-stage">${avatarSVG(st.avatar, 'av-xl bounce')}<span class="platform"></span></div>
    <div class="subj-chips">${TYPES.map(([t, n]) => `<button class="${sh.type === t ? 'on' : ''}" style="--c:#7c4dff" data-a="shopType" data-t="${t}">${n}</button>`).join('')}</div>
    <div class="items">${OPTIONAL.includes(sh.type) ? `<button class="item ${st.avatar[sh.type] ? '' : 'on'}" data-a="equip" data-id=""><span class="none">∅</span><small>Fără</small></button>` : ''}
      ${items.map(it => { const own = G.owns(st, it), on = st.avatar[it.type] === it.id;
        return `<button class="item ${on ? 'on' : ''} ${own ? '' : 'buy'}" data-a="${own ? 'equip' : 'buy'}" data-id="${it.id}">${color ? `<span class="swatch" style="background:${it.v}"></span>` : avatarSVG({ ...st.avatar, [it.type]: it.id }, 'av-item')}<small>${it.name}</small>${own ? '' : `<em class="${st.coins >= it.price ? '' : 'poor'}">${it.price} ${COIN}</em>`}</button>`; }).join('')}</div></div>`;
}

/* ───────── Render ───────── */
export function render() {
  const role = db.session?.role;
  let html;
  if (ui.intro) html = introView();
  else if (role === 'student' && me()) html = kidView() + sheetView() + theoryView() + runView() + resultView() + shopView();
  else if (role === 'parent') html = parentView(ui);
  else html = authView();
  const keep = root.querySelector('.view')?.scrollTop, prevTab = root.querySelector('.view')?.dataset.tab;
  const oq = root.querySelector('.qwrap'), qKeep = oq?.scrollTop, qK = oq?.dataset.k;
  root.className = role === 'parent' ? 'app parent' : 'app';
  root.innerHTML = html;
  const v = root.querySelector('.view');
  if (v && keep && prevTab === v.dataset.tab) v.scrollTop = keep;
  const nq = root.querySelector('.qwrap'); if (nq && qKeep && nq.dataset.k === qK) nq.scrollTop = qKeep;
  const n = document.getElementById('num'); if (n) { n.focus({ preventScroll: true }); if (!n.dataset.lock) n.scrollIntoView({ block: 'nearest' }); }
  root.querySelector('[autofocus]')?.focus();
}
setInterval(() => { const t = document.getElementById('timer'), r = ui.run; if (t && r) { const s = Math.round((Date.now() - r.start) / 1000); t.textContent = `⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; } }, 1000);

/* ───────── Acțiuni ───────── */
const lessonRun = key => { const { s, c, l } = G.find(key); return { mode: 'practice', key, title: l.title, color: s.color, gens: l.gens, n: Math.min(8, l.max || 8) }; };
const A = {
  authMode: d => { ui.auth = { mode: d.mode }; },
  roleKid: () => { const n = db.students.length; if (n === 1) A.pickStudent({ id: db.students[0].id }); else ui.auth = { mode: n ? 'pick' : 'new' }; },
  introNav: d => { ui.intro.i += +d.d; },
  introDone: () => { ui.intro = null; db.settings.seenIntro = true; save(); },
  openIntro: d => { ui.intro = { i: +d.i }; },
  install: () => { const e = installEvt; if (!e) return false; installEvt = null; e.prompt(); e.userChoice.finally(() => render()); return false; },
  pickStudent: d => { const s = G.student(d.id); if (s.pass) ui.auth = { mode: 'pass', id: s.id }; else login(s); },
  logout: () => { db.session = null; save(); Object.assign(ui, { auth: { mode: 'role' }, tab: 'home', run: null, result: null, sheet: null, shop: null, theory: null }); },
  tab: d => { ui.tab = d.tab; root.querySelector('.view')?.scrollTo(0, 0); },
  subj: d => { ui.subj = d.id; },
  sound: () => { db.settings.sound = !db.settings.sound; save(); beep('ok'); },
  openLesson: d => {
    const st = me(), { s, c, l } = G.find(d.key), ci = s.chapters.indexOf(c), li = c.lessons.indexOf(l);
    if (!G.lessonOpen(st, s, ci, li)) { toast(li > 0 ? '🔒 Termină mai întâi lecția dinainte (minim o stea).' : '🔒 Ia cel puțin nota 5 la testul lumii dinainte — sau roagă un părinte să deblocheze.'); return false; }
    ui.sheet = { key: d.key };
  },
  closeSheet: () => { ui.sheet = null; },
  openTheory: d => { ui.sheet = null; ui.theory = { key: d.key, i: 0 }; },
  theoryNav: d => { ui.theory.i += +d.d; },
  closeTheory: () => { const k = ui.theory.key; ui.theory = null; ui.sheet = { key: k }; },
  startLesson: d => { startRun(lessonRun(d.key)); return false; },
  startTest: d => {
    const st = me(), [sid, cid] = d.key.split('/'), s = G.subject(sid);
    if (cid === '_final') { const gens = s.chapters.filter((c, ci) => G.testOpen(st, s, ci)).flatMap(G.chapterGens); startRun({ mode: 'test', key: d.key, title: 'Testul cel mare · ' + s.name, color: '#ff8a00', gens, n: 15 }); return false; }
    const ci = s.chapters.findIndex(c => c.id === cid), c = s.chapters[ci];
    if (!G.testOpen(st, s, ci)) { toast('🔒 Termină toate lecțiile capitolului ca să deschizi testul.'); return false; }
    startRun({ mode: 'test', key: d.key, title: 'Test: ' + c.name, color: '#ff8a00', gens: G.chapterGens(c), n: Math.min(10, c.lessons.reduce((a, l) => a + (l.max || 10), 0)) }); return false;
  },
  startMission: d => {
    const m = db.assignments.find(a => a.id === d.id), s = G.subject(m.subjectId), c = s?.chapters.find(x => x.id === m.chapterId), l = c?.lessons.find(x => x.id === m.lessonId);
    if (!c) { toast('Misiunea nu mai este disponibilă.'); return false; }
    startRun({ mode: 'mission', missionId: m.id, key: 'mission', title: m.title, color: '#ff5c8a', gens: l ? l.gens : G.chapterGens(c), n: m.count }); return false;
  },
  quick: () => {
    const st = me(), gens = [];
    G.subjects().forEach(s => s.chapters.forEach(c => c.lessons.forEach(l => { if (G.stars(st, G.lsKey(s, c, l))) gens.push(...l.gens); })));
    const nx = G.nextLesson(st);
    startRun({ mode: 'quick', key: 'quick', title: 'Antrenament fulger', color: '#ffb703', gens: gens.length ? shuffle(gens).slice(0, 5) : nx ? nx.l.gens : [], n: 5 }); return false;
  },
  opt: d => { const r = ui.run; if (r.state !== 'ask') return false; r.sel = d.v; beep('tap');
    if (r.quit) { r.quit = false; return; }
    root.querySelectorAll('.run .opt').forEach(b => b.classList.toggle('sel', b.dataset.v === d.v));
    const c = root.querySelector('.run [data-a=check]'); if (c) c.disabled = false;
    return false; },
  fifty: () => { const r = ui.run, q = r.qs[r.i], st = me(); if (st.coins < 5 || r.removed.length) return false; st.coins -= 5; save(); r.removed = shuffle(q.options.filter(o => o !== q.answer)).slice(0, q.options.length - 2); if (r.removed.includes(r.sel)) r.sel = null; },
  check: () => { doCheck(); return false; },
  next: () => { nextQ(); return false; },
  quitRun: () => { const r = ui.run; if (r.quit) ui.run = null; else r.quit = true; },
  closeResult: () => { ui.result = null; },
  again: () => { const r = ui.result.run; if (r.mode === 'mission') { ui.result = null; return; } startRun({ mode: r.mode, key: r.key, title: r.title, color: r.color, gens: r.gens, n: r.n }); return false; },
  claimQuest: d => { const n = G.claimQuest(me(), d.id); if (n) { beep('coin'); toast(`+${n} ${COIN} Misiune îndeplinită!`); } },
  openShop: () => { ui.shop = { type: 'hat' }; },
  closeShop: () => { ui.shop = null; },
  shopType: d => { ui.shop.type = d.t; },
  equip: d => { const st = me(); st.avatar[ui.shop.type] = d.id || null; save(); beep('tap'); },
  buy: d => { const st = me(), it = ITEMS.find(i => i.id === d.id); if (G.buy(st, d.id)) { beep('coin'); toast(`🎉 Ai cumpărat „${it.name}”!`); } else toast(`Îți mai trebuie ${it.price - st.coins} ${COIN}. Rezolvă exerciții ca să strângi!`); },
  redeem: d => { const st = me(), r = db.rewards.find(x => x.id === d.id); if (!r || st.coins < r.cost) return false; st.coins -= r.cost; st.redeemed.push({ id: uid(), title: r.title, cost: r.cost, d: dayStr(), status: 'pending' }); save(); beep('win'); confetti(); toast('🎁 Cerere trimisă! Arată-i părintelui.'); },
  ...parentActions({ ui, render, toast }),
};
function login(s) { db.session = { role: 'student', id: s.id }; save(); ui.tab = 'home'; G.ensureDaily(s); }
const F = {
  newStudent: f => { if (!f.name.trim()) return; login(G.newStudent(f)); toast('Bine ai venit! Ai primit 30 ' + COIN + ' de start 🎁'); },
  studentPass: f => { const s = G.student(ui.auth.id); if (G.checkPass(s, f.pass)) login(s); else toast('Parolă greșită 🙈'); },
  check: () => { if (ui.run?.state === 'fb') nextQ(); else doCheck(); return false; },
  ...parentForms({ ui, render, toast }),
};

document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (!el || el.disabled) return;
  const fn = A[el.dataset.a]; if (!fn) return;
  if (fn(el.dataset, el) !== false) render();
});
document.addEventListener('submit', e => {
  const f = e.target.closest('[data-f]'); if (!f) return;
  e.preventDefault();
  const fn = F[f.dataset.f]; if (fn && fn(Object.fromEntries(new FormData(f)), f) !== false) render();
});
document.addEventListener('change', e => { const el = e.target.closest('[data-c]'); if (el && parentChange({ ui, render, toast }, el) !== false) render(); });
// butoanele din rundă nu iau focusul de pe câmpul de răspuns, deci tastatura rămâne deschisă
document.addEventListener('mousedown', e => { if (document.activeElement?.id === 'num' && e.target.closest('.run button')) e.preventDefault(); });
document.addEventListener('beforeinput', e => { if (e.target.dataset?.lock) e.preventDefault(); });
// când apare tastatura, aplicația se micșorează la zona vizibilă: butoanele rămân deasupra tastaturii
if (window.visualViewport) {
  const fit = () => { const vv = window.visualViewport, kb = window.innerHeight - vv.height > 120; document.documentElement.style.setProperty('--kbh', kb ? vv.height + 'px' : ''); document.documentElement.classList.toggle('kb', kb); if (kb) window.scrollTo(0, 0); };
  window.visualViewport.addEventListener('resize', fit); window.visualViewport.addEventListener('scroll', fit);
}
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter' || !ui.run || e.target.id === 'num') return;
  if (ui.run.state === 'fb') nextQ(); else if (ui.run.sel != null) doCheck();
});

// sesiunea de părinte nu se păstrează la redeschidere: copilul nu poate intra din greșeală în zona părinților
if (db.session?.role === 'parent' || (db.session?.role === 'student' && !me())) { db.session = null; save(); }
// profilul lui Aris e pregătit de la prima deschidere (o singură dată)
if (!db.settings.seeded) { if (!db.students.length) G.newStudent({ name: 'Aris', clasa: 'a VI-a' }); db.settings.seeded = true; save(); }
if (!db.settings.seenIntro) ui.intro = { i: 0 };
render();
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
