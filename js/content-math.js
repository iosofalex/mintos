// Matematică clasa a VI-a — conținut original, structurat după programa școlară
import { rnd, pick, shuffle, gcd, lcm, fmt, set, frac, mc, tf, yn, num, bank } from './util.js';
import * as F from './figs.js';

const sample = (n, lo, hi) => shuffle(Array.from({ length: hi - lo + 1 }, (_, i) => lo + i)).slice(0, n);
const asc = a => [...a].sort((x, y) => x - y);
const NAMES = ['Ana', 'Matei', 'Ioana', 'David', 'Maria', 'Luca', 'Sofia', 'Andrei', 'Elena', 'Tudor'];
const sup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');
const b = s => `<b>${s}</b>`;

/* ───────── 1. MULȚIMI ───────── */
const m1 = [
  () => { const A = asc(sample(5, 1, 20)), inA = rnd(0, 1), x = inA ? pick(A) : pick(sample(20, 1, 20).filter(v => !A.includes(v)));
    return tf(`Fie A = ${set(A)}. Este adevărat că ${b(x + ' ∈ A')}?`, !!inA, `${x} ${inA ? 'se află' : 'nu se află'} printre elementele lui A, deci ${x} ${inA ? '∈' : '∉'} A.`); },
  () => { const a = rnd(2, 9), c = a + rnd(3, 9), v = rnd(0, 2);
    const txt = [`${a} ≤ x ≤ ${c}`, `${a} < x < ${c}`, `${a} ≤ x < ${c}`][v], ans = [c - a + 1, c - a - 1, c - a][v];
    return num(`Câte elemente are mulțimea A = {x ∈ ℕ | ${txt}}?`, ans, `Scriem elementele: de la ${v === 1 ? a + 1 : a} până la ${v === 0 ? c : c - 1}. Sunt ${ans} elemente. Atenție la „<” (fără capăt) și „≤” (cu capăt)!`); },
  () => { const w = pick(['MATEMATICA', 'BANANA', 'ROBOT', 'PARALELA', 'COCOS', 'ABRACADABRA', 'FIZICA', 'TRIUNGHI']), n = new Set(w).size;
    return num(`Câte elemente are mulțimea literelor cuvântului „${w}”?`, n, `Într-o mulțime fiecare element apare o singură dată. Literele distincte sunt: ${[...new Set(w)].join(', ')} → ${n} elemente.`); },
  () => { const n = pick([6, 8, 10, 12, 15, 18, 20]), D = []; for (let i = 1; i <= n; i++) if (n % i === 0) D.push(i);
    return mc(`Care este mulțimea divizorilor lui ${n}?`, set(D), [set(D.slice(1)), set(D.slice(0, -1)), set([...D.slice(0, -1), n + 1]), set(D.filter(d => d !== 2 && d !== 3))], `Divizorii lui ${n} sunt numerele la care ${n} se împarte exact: ${D.join(', ')}. Nu uita de 1 și de ${n}!`); },
];
const m2 = [
  () => { const B = asc(sample(6, 1, 15)), ok = rnd(0, 1); let A = asc(shuffle(B).slice(0, 3));
    if (!ok) A = asc([...A.slice(0, 2), pick(sample(15, 1, 15).filter(v => !B.includes(v)))]);
    return tf(`A = ${set(A)} și B = ${set(B)}. Este adevărat că ${b('A ⊂ B')}?`, !!ok, ok ? 'Toate elementele lui A se găsesc și în B, deci A este submulțime a lui B.' : `Elementul ${A.find(v => !B.includes(v))} este în A, dar nu este în B. Deci A nu este inclusă în B.`); },
  () => { const B = asc(sample(6, 1, 12)), out = sample(12, 1, 12).filter(v => !B.includes(v));
    const good = set(asc(shuffle(B).slice(0, 3)));
    const bad = () => set(asc([...shuffle(B).slice(0, 2), pick(out)]));
    return mc(`Care mulțime este submulțime a lui B = ${set(B)}?`, good, [bad(), bad(), bad(), bad()], 'O submulțime are TOATE elementele luate din B. Celelalte variante conțin câte un „intrus”.'); },
  () => { const A = sample(4, 1, 9), same = rnd(0, 1), B2 = shuffle(A); if (!same) B2[0] = A[0] + 10;
    return mc(`A = ${set(A)} și B = ${set(B2)}. Mulțimile sunt:`, same ? 'egale' : 'diferite', ['egale', 'diferite'], same ? 'Au exact aceleași elemente. Ordinea în care le scriem NU contează!' : 'Nu au aceleași elemente, deci nu sunt egale.', { keepOrder: ['egale', 'diferite'] }); },
  bank([
    mc('Mulțimea care nu are niciun element se numește:', 'mulțimea vidă', ['mulțimea zero', 'mulțimea infinită', 'submulțime'], 'Mulțimea vidă se notează ∅ și are 0 elemente.'),
    mc('Care mulțime este infinită?', 'mulțimea numerelor naturale pare', ['mulțimea elevilor din clasa ta', 'mulțimea cifrelor', 'mulțimea zilelor săptămânii'], 'Numerele pare nu se termină niciodată: 0, 2, 4, 6, …'),
    tf('Mulțimea vidă este submulțime a oricărei mulțimi.', true, 'Da! ∅ ⊂ A pentru orice mulțime A.'),
    num('Câte elemente are mulțimea cifrelor (în baza 10)?', 10, 'Cifrele sunt 0, 1, 2, …, 9 → 10 elemente.'),
  ]),
];
const parts = () => { const s = sample(7, 1, 14); return { c: asc(s.slice(0, 2)), a: asc(s.slice(2, 4)), o: asc(s.slice(4, 6)) }; };
const opSet = kind => () => { const { c, a, o } = parts(), A = asc([...a, ...c]), B = asc([...o, ...c]);
  const r = { '∩': set(c), '∪': set(asc([...a, ...c, ...o])), '∖': set(a) }, w = { ...r, 'B∖A': set(o) };
  const ex = { '∩': 'Intersecția = elementele COMUNE (sunt și în A, și în B).', '∪': 'Reuniunea = toate elementele, puse la un loc, scrise o singură dată.', '∖': 'Diferența A ∖ B = elementele din A care NU sunt în B.' }[kind];
  return mc(`A = ${set(A)}, B = ${set(B)}. Calculează ${b('A ' + kind + ' B')}.`, r[kind], Object.values(w), ex); };
const m3 = [opSet('∩'), opSet('∪'), opSet('∖'),
  () => { const both = rnd(2, 6), x = both + rnd(4, 10), y = both + rnd(3, 9), n = pick(NAMES);
    return num(`În clasa lui ${n}, ${x} copii joacă fotbal, ${y} joacă baschet, iar ${both} le joacă pe amândouă. Câți copii practică cel puțin un sport?`, x + y - both,
      `Dacă adunăm ${x} + ${y}, pe cei ${both} îi numărăm de două ori. Deci: ${x} + ${y} − ${both} = ${x + y - both}.`, { fig: F.venn(x - both, both, y - both, 'Fotbal', 'Baschet') }); },
  () => { const a = rnd(3, 8), c = rnd(1, 4), o = rnd(2, 7);
    return num(`Privește diagrama. Câte elemente are ${b('A ∪ B')}?`, a + c + o, `Adunăm toate zonele: ${a} + ${c} + ${o} = ${a + c + o}.`, { fig: F.venn(a, c, o) }); },
];

/* ───────── 2. DIVIZIBILITATE ───────── */
const until = (f, ok) => { let v; do v = f(); while (!ok(v)); return v; };
const digitSum = n => String(n).split('').reduce((s, d) => s + +d, 0);
const RULE = { 2: 'ultima cifră este pară', 3: 'suma cifrelor se împarte la 3', 5: 'ultima cifră este 0 sau 5', 9: 'suma cifrelor se împarte la 9', 10: 'ultima cifră este 0', 4: 'numărul format din ultimele două cifre se împarte la 4' };
const d1 = [
  () => { const k = pick([2, 3, 5, 9, 10, 4, 3, 9]), good = until(() => rnd(100, 999), v => v % k === 0);
    const bads = [1, 2, 3, 4].map(() => until(() => rnd(100, 999), v => v % k !== 0));
    return mc(`Care număr este divizibil cu ${k}?`, good, bads, `Criteriu: un număr se împarte exact la ${k} dacă ${RULE[k]}.${k === 3 || k === 9 ? ` La ${good}: ${String(good).split('').join(' + ')} = ${digitSum(good)}.` : ''}`); },
  () => { const n = pick([8, 10, 12, 15, 16, 18, 20, 24, 28, 30, 36, 40, 45, 48]), D = []; for (let i = 1; i <= n; i++) if (n % i === 0) D.push(i);
    return num(`Câți divizori are numărul ${n}?`, D.length, `Divizorii lui ${n}: ${D.join(', ')}. Îi găsești în perechi: ${D.slice(0, Math.ceil(D.length / 2)).map(d => d + '·' + n / d).join(', ')}.`); },
  () => { const k = pick([3, 9]), a = rnd(1, 9), c = rnd(0, 9), valid = [], inv = [];
    for (let x = 0; x <= 9; x++) ((a + x + c) % k === 0 ? valid : inv).push(x);
    if (!valid.length) return null; const x = pick(valid);
    return mc(`Ce cifră poate fi x pentru ca numărul ${b(`${a}x${c}`)} să fie divizibil cu ${k}?`, x, inv, `Suma cifrelor trebuie să se împartă la ${k}: ${a} + ${x} + ${c} = ${a + x + c} ✔`); },
  () => { const k = rnd(3, 9), n = rnd(4, 9), ok = rnd(0, 1), v = k * n + (ok ? 0 : rnd(1, k - 1));
    return tf(`${v} este multiplu al lui ${k}.`, !!ok, ok ? `${v} = ${k} · ${n}, deci este multiplu al lui ${k}.` : `${v} : ${k} dă restul ${v % k}, deci NU este multiplu.`); },
];
const PR = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
const COMP = [21, 27, 33, 35, 39, 49, 51, 55, 57, 63, 65, 77, 81, 85, 87, 91, 93, 95];
const fact = n => { const f = {}; for (let p = 2; n > 1; p++) while (n % p === 0) { f[p] = (f[p] || 0) + 1; n /= p; } return f; };
const fstr = f => Object.entries(f).filter(e => e[1] > 0).map(([p, e]) => p + (e > 1 ? sup(e) : '')).join(' · ');
const d2 = [
  () => { const p = pick(PR.slice(4)), w = shuffle(COMP).slice(0, 3), t = w[0], q = [3, 5, 7, 11, 13].find(d => t % d === 0);
    return mc('Care dintre numere este prim?', p, w, `${p} are doar doi divizori: 1 și ${p}. De exemplu, ${t} nu e prim: ${t} = ${q} · ${t / q}.`); },
  () => { const n = until(() => 2 ** rnd(0, 3) * 3 ** rnd(0, 2) * 5 ** rnd(0, 1) * 7 ** rnd(0, 1), v => v >= 12 && v <= 600 && Object.keys(fact(v)).length >= 2);
    const f = fact(n), ks = Object.keys(f), wr = [];
    ks.forEach(k => { wr.push(fstr({ ...f, [k]: f[k] + 1 })); if (f[k] > 1) wr.push(fstr({ ...f, [k]: f[k] - 1 })); });
    wr.push(fstr({ ...f, [ks[0]]: f[ks[0]] + 2 }));
    return mc(`Descompune în factori primi: ${b(n)}`, fstr(f), wr, `Împărțim pe rând la numere prime (2, 3, 5, 7…) până ajungem la 1: ${n} = ${fstr(f)}.`); },
  () => { const n = rnd(10, 88), p = PR.find(x => x > n);
    return num(`Care este cel mai mic număr prim mai mare decât ${n}?`, p, `Verificăm pe rând numerele de după ${n}. Primul care are doar divizorii 1 și el însuși este ${p}.`); },
  bank([
    tf('Numărul 1 este număr prim.', false, '1 are un singur divizor. Un număr prim are EXACT doi divizori: 1 și el însuși.'),
    tf('2 este singurul număr prim par.', true, 'Orice alt număr par se împarte și la 2, deci are cel puțin 3 divizori.'),
    num('Câte numere prime sunt mai mici decât 20?', 8, 'Sunt: 2, 3, 5, 7, 11, 13, 17, 19 → 8 numere.'),
    mc('Un număr care are mai mult de doi divizori se numește:', 'număr compus', ['număr prim', 'număr par', 'număr perfect'], 'Exemplu: 6 are divizorii 1, 2, 3, 6 → este compus.'),
  ]),
];
const cop = () => { let m, n; do { m = rnd(2, 9); n = rnd(2, 9); } while (m === n || gcd(m, n) !== 1); return [m, n]; };
const d3 = [
  () => { const g = rnd(2, 12), [m, n] = cop(), a = g * m, c = g * n;
    return num(`Calculează c.m.m.d.c. al numerelor ${a} și ${c}.`, g, `${a} = ${fstr(fact(a))}, ${c} = ${fstr(fact(c))}. Luăm factorii COMUNI, la puterea cea mai MICĂ → (${a}, ${c}) = ${g}.`); },
  () => { const g = rnd(1, 6), [m, n] = cop(), a = g * m, c = g * n, l = lcm(a, c);
    return num(`Calculează c.m.m.m.c. al numerelor ${a} și ${c}.`, l, `${a} = ${fstr(fact(a)) || a}, ${c} = ${fstr(fact(c)) || c}. Luăm TOȚI factorii, la puterea cea mai MARE → [${a}, ${c}] = ${l}.`); },
  () => { const g = rnd(3, 9), [m, n] = cop(), a = g * m, c = g * n, k = pick(NAMES);
    return num(`${k} are ${a} bomboane și ${c} ciocolățele. Vrea să facă pachete identice, folosindu-le pe toate. Care este numărul maxim de pachete?`, g, `Numărul de pachete trebuie să împartă exact și pe ${a}, și pe ${c}. Cel mai mare astfel de număr este c.m.m.d.c.(${a}, ${c}) = ${g}. Fiecare pachet: ${m} bomboane și ${n} ciocolățele.`); },
  () => { const [a, c] = pick([[6, 8], [10, 15], [12, 18], [8, 12], [9, 12], [15, 20], [4, 6], [6, 10]]), l = lcm(a, c);
    return num(`Două autobuze pleacă din stație în același moment. Primul revine la fiecare ${a} minute, al doilea la fiecare ${c} minute. După câte minute pleacă din nou împreună?`, l, `Căutăm primul număr care este multiplu și pentru ${a}, și pentru ${c}: c.m.m.m.c.(${a}, ${c}) = ${l} minute.`); },
  () => { const [m, n] = cop(), ok = rnd(0, 1), a = ok ? m : m * 2, c = ok ? n : n * 2;
    return tf(`Numerele ${a} și ${c} sunt prime între ele.`, !!ok, ok ? `Singurul divizor comun este 1, deci (${a}, ${c}) = 1.` : `Amândouă se împart la 2, deci NU sunt prime între ele.`); },
];

/* ───────── 3. RAPOARTE ȘI PROPORȚII ───────── */
const r1 = [
  () => { const k = rnd(2, 6), [m, n] = cop();
    return mc(`Într-o clasă sunt ${k * m} fete și ${k * n} băieți. Care este raportul dintre numărul fetelor și cel al băieților (simplificat)?`, `${m}/${n}`, [`${n}/${m}`, `${m}/${m + n}`, `${n}/${m + n}`, `${m + 1}/${n}`], `Raportul = ${k * m}/${k * n}. Simplificăm cu ${k}: ${m}/${n}. Ordinea contează: fete LA băieți!`); },
  () => { const d = pick([2, 4, 5, 10]), a = until(() => rnd(1, 3 * d), v => v % d !== 0);
    return num(`Care este valoarea raportului ${frac(a, d)}? (scrie rezultatul ca număr zecimal)`, a / d, `Valoarea raportului = ${a} : ${d} = ${fmt(a / d)}.`); },
  () => { const N = pick([100000, 200000, 500000, 1000000]), d = rnd(2, 9);
    return num(`Pe o hartă cu scara 1 : ${N.toLocaleString('ro-RO')}, distanța dintre două orașe este de ${d} cm. Care este distanța reală, în km?`, d * N / 100000, `1 cm pe hartă = ${N.toLocaleString('ro-RO')} cm în realitate = ${N / 100000} km. Deci ${d} cm → ${d} · ${N / 100000} = ${d * N / 100000} km.`, { unit: 'km' }); },
  () => { const k = rnd(2, 5), [m, n] = cop(), t = k * (m + n);
    return num(`Într-un coș sunt ${t} fructe: mere și pere. Raportul mere/pere este ${frac(m, n)}. Câte mere sunt?`, k * m, `Împărțim în ${m} + ${n} = ${m + n} părți egale. O parte = ${t} : ${m + n} = ${k}. Mere: ${m} · ${k} = ${k * m}.`); },
];
const r2 = [
  () => { const k = rnd(2, 7), a = rnd(1, 9), c = rnd(2, 9);
    return num(`Află x din proporția: ${frac(a, c)} = ${frac('x', c * k)}`, a * k, `Numitorul s-a înmulțit cu ${k} (${c} · ${k} = ${c * k}), deci și numărătorul: x = ${a} · ${k} = ${a * k}. Verificare: ${a} · ${c * k} = ${c} · ${a * k} ✔`); },
  () => { const x = rnd(2, 12), k = rnd(2, 6), c = rnd(1, 7);
    return num(`Află x din proporția: ${frac(c * k, 'x')} = ${frac(c, x)}`, x * k, `Produsul mezilor = produsul extremilor: x · ${c} = ${c * k} · ${x}, deci x = ${c * k * x} : ${c} = ${x * k}.`); },
  () => { const a = rnd(2, 6), c = rnd(2, 7), k = rnd(2, 5), ok = rnd(0, 1), e = a * k, f = c * k + (ok ? 0 : 1);
    return yn(`Formează rapoartele ${frac(a, c)} și ${frac(e, f)} o proporție?`, !!ok, `Verificăm produsele în cruce: ${a} · ${f} = ${a * f} și ${c} · ${e} = ${c * e}. ${ok ? 'Sunt egale → DA, este proporție.' : 'Nu sunt egale → NU este proporție.'}`); },
  bank([
    mc(`În proporția ${frac('a', 'b')} = ${frac('c', 'd')}, extremii sunt:`, 'a și d', ['b și c', 'a și c', 'b și d'], 'Extremii sunt „la capete”: a și d. Mezii sunt „la mijloc”: b și c.'),
    mc('Proprietatea fundamentală a proporțiilor spune că:', 'produsul extremilor = produsul mezilor', ['suma extremilor = suma mezilor', 'extremii sunt egali', 'mezii sunt mai mari'], `Dacă ${frac('a', 'b')} = ${frac('c', 'd')}, atunci a · d = b · c.`),
  ]),
];
const r3 = [
  () => { const p = pick([5, 10, 20, 25, 30, 40, 50, 75]), n = 20 * rnd(1, 20);
    return num(`Cât este ${b(p + '%')} din ${n}?`, p * n / 100, `${p}% din ${n} = ${frac(p, 100)} · ${n} = ${p * n / 100}.${p === 50 ? ' (50% înseamnă jumătate!)' : p === 25 ? ' (25% înseamnă un sfert!)' : p === 10 ? ' (10% = împarți la 10!)' : ''}`); },
  () => { const p = pick([10, 20, 25, 30, 50]), n = 20 * rnd(2, 15), it = pick(['Un joc video', 'O pereche de adidași', 'Un rucsac', 'O pereche de căști']);
    return num(`${it} costă ${n} lei și are reducere de ${p}%. Cât costă după reducere?`, n - p * n / 100, `Reducerea: ${p}% din ${n} = ${p * n / 100} lei. Preț nou: ${n} − ${p * n / 100} = ${n - p * n / 100} lei.`, { unit: 'lei' }); },
  () => { const p = pick([10, 20, 25, 30, 40, 50, 60, 75, 80]), t = pick([20, 40, 60, 80, 200]), a = p * t / 100;
    return num(`La un test, ${pick(NAMES)} a rezolvat corect ${a} din ${t} întrebări. Ce procent a rezolvat corect?`, p, `${frac(a, t)} = ${fmt(a / t)} = ${p}%. (împarți și înmulțești cu 100)`, { unit: '%' }); },
  () => { const p = pick([10, 20, 25, 50]), n = 20 * rnd(2, 10);
    return num(`Un bilet costa ${n} lei și s-a scumpit cu ${p}%. Cât costă acum?`, n + p * n / 100, `Scumpirea: ${p}% din ${n} = ${p * n / 100} lei. Preț nou: ${n} + ${p * n / 100} = ${n + p * n / 100} lei.`, { unit: 'lei' }); },
];
const r4 = [
  () => { const u = rnd(2, 9), k = rnd(2, 5), m = until(() => rnd(3, 12), v => v !== k), it = pick(['caiete', 'pixuri', 'înghețate', 'bilete']);
    return num(`${k} ${it} costă ${k * u} lei. Cât costă ${m} ${it}?`, m * u, `Mărimi DIRECT proporționale (mai multe → mai scump). Unul costă ${k * u} : ${k} = ${u} lei, deci ${m} costă ${m} · ${u} = ${m * u} lei.`, { unit: 'lei' }); },
  () => { const T = pick([24, 36, 48, 60, 72]), ds = [2, 3, 4, 6, 8, 12].filter(d => T % d === 0), [w, w2] = shuffle(ds);
    return num(`${w} muncitori termină o lucrare în ${T / w} zile. În câte zile ar termina aceeași lucrare ${w2} muncitori?`, T / w2, `Mărimi INVERS proporționale (mai mulți muncitori → mai puține zile). Produsul rămâne același: ${w} · ${T / w} = ${T}. Deci ${T} : ${w2} = ${T / w2} zile.`, { unit: 'zile' }); },
  () => { const a = 50 * rnd(2, 6), p = pick([4, 2]), q = pick([6, 10, 8, 12]);
    return num(`Pentru ${p} porții de clătite folosești ${a} g de făină. Câtă făină îți trebuie pentru ${q} porții?`, a / p * q, `Regula de trei simplă: ${p} porții … ${a} g; ${q} porții … x g. x = ${a} · ${q} : ${p} = ${a / p * q} g.`, { unit: 'g' }); },
  bank([
    mc('Viteza și timpul în care parcurgi ACEEAȘI distanță sunt mărimi:', 'invers proporționale', ['direct proporționale', 'egale', 'fără legătură'], 'Dacă mergi de 2 ori mai repede, ajungi în de 2 ori mai puțin timp.'),
    mc('Numărul de pâini cumpărate și prețul plătit sunt mărimi:', 'direct proporționale', ['invers proporționale', 'egale', 'fără legătură'], 'De 3 ori mai multe pâini → de 3 ori mai mulți bani.'),
    mc('Numărul de robinete și timpul în care umplu un bazin sunt mărimi:', 'invers proporționale', ['direct proporționale', 'egale', 'fără legătură'], 'Mai multe robinete → bazinul se umple mai repede.'),
    mc('Distanța parcursă cu viteză constantă și timpul de mers sunt mărimi:', 'direct proporționale', ['invers proporționale', 'egale', 'fără legătură'], 'Mergi de 2 ori mai mult timp → parcurgi de 2 ori mai mult.'),
  ]),
];

/* ───────── 4. UNGHIURI ───────── */
const kind = a => (a < 90 ? 'ascuțit' : a === 90 ? 'drept' : a < 180 ? 'obtuz' : 'alungit');
const KINDS = ['ascuțit', 'drept', 'obtuz', 'alungit'];
const u1 = [
  () => { const a = pick([rnd(15, 80), rnd(100, 165), 90, rnd(20, 75), rnd(105, 160)]);
    return mc('Ce fel de unghi este cel din desen?', kind(a), KINDS, `Unghiul are ${a}°. Ascuțit: sub 90°. Drept: exact 90°. Obtuz: între 90° și 180°.`, { fig: F.angle(a), keepOrder: KINDS }); },
  () => { const a = pick([rnd(1, 89), rnd(91, 179), 90, 180]);
    return mc(`Un unghi cu măsura de ${a}° este:`, kind(a), KINDS, `Ascuțit < 90°, drept = 90°, obtuz între 90° și 180°, alungit = 180°.`, { keepOrder: KINDS }); },
  () => { const a = rnd(2, 8) * 10 + pick([0, 5]);
    return num('Unghiul drept din desen a fost împărțit în două. Cât este x?', 90 - a, `Împreună fac un unghi drept: x = 90° − ${a}° = ${90 - a}°.`, { fig: F.complement(a, a + '°', 'x'), unit: '°' }); },
  bank([
    num('Câte grade are un unghi drept?', 90, 'Unghiul drept are 90° — ca și colțul unei foi de hârtie.', { unit: '°' }),
    num('Câte grade are un unghi alungit?', 180, 'Unghiul alungit are 180° — laturile lui formează o dreaptă.', { unit: '°' }),
    num('Câte minute (′) are un grad?', 60, '1° = 60′ (la fel ca o oră, care are 60 de minute).'),
    mc('Cu ce instrument măsurăm unghiurile?', 'raportorul', ['rigla', 'compasul', 'echerul de 30 cm'], 'Raportorul este „semicercul” gradat de la 0° la 180°.'),
    mc('Limbile ceasului la ora 3:00 formează un unghi:', 'drept', ['ascuțit', 'obtuz', 'alungit'], 'La ora 3 limbile sunt perpendiculare: 90°.'),
    mc('Limbile ceasului la ora 6:00 formează un unghi:', 'alungit', ['ascuțit', 'obtuz', 'drept'], 'La ora 6 limbile sunt în prelungire: 180°.'),
  ]),
];
const u2 = [
  () => { const a = rnd(5, 85); return num(`Care este complementul unui unghi de ${a}°?`, 90 - a, `Complementare = împreună fac 90°. Deci 90° − ${a}° = ${90 - a}°.`, { unit: '°' }); },
  () => { const a = rnd(25, 155); return num('Află măsura unghiului x din desen.', 180 - a, `Cele două unghiuri sunt suplementare (formează o dreaptă): x = 180° − ${a}° = ${180 - a}°.`, { fig: F.linear(a, a + '°', 'x'), unit: '°' }); },
  () => { const a = rnd(10, 170); return num(`Care este suplementul unui unghi de ${a}°?`, 180 - a, `Suplementare = împreună fac 180°. Deci 180° − ${a}° = ${180 - a}°.`, { unit: '°' }); },
  () => { const k = pick([2, 3, 4, 5, 8]); return num(`Două unghiuri sunt suplementare, iar unul este de ${k} ori mai mare decât celălalt. Cât măsoară unghiul mai mic?`, 180 / (k + 1), `Notăm unghiul mic cu x. Atunci x + ${k}x = 180°, adică ${k + 1}x = 180°, x = ${180 / (k + 1)}°.`, { unit: '°' }); },
  () => { const k = pick([2, 4, 5, 8]); return num(`Două unghiuri sunt complementare, iar unul este de ${k} ori mai mare decât celălalt. Cât măsoară unghiul mai mare?`, 90 / (k + 1) * k, `x + ${k}x = 90° → x = ${90 / (k + 1)}°. Unghiul mare: ${k} · ${90 / (k + 1)}° = ${90 / (k + 1) * k}°.`, { unit: '°' }); },
  bank([
    mc('Două unghiuri adiacente au în comun:', 'vârful și o latură', ['doar vârful', 'doar o latură', 'nimic'], 'Adiacente = „vecine”: același vârf, o latură comună și interioarele separate.'),
    tf('Două unghiuri de 35° și 55° sunt complementare.', true, '35° + 55° = 90° ✔'),
    tf('Două unghiuri de 80° și 110° sunt suplementare.', false, '80° + 110° = 190°, nu 180°.'),
  ]),
];
const u3 = [
  () => { const a = rnd(25, 155); return num('Două drepte se intersectează. Află x.', a, `Unghiurile opuse la vârf sunt CONGRUENTE (egale): x = ${a}°.`, { fig: F.cross(a, [a + '°', '', 'x', '']), unit: '°' }); },
  () => { const a = rnd(25, 155); return num('Două drepte se intersectează. Află x.', 180 - a, `x și ${a}° sunt „vecine” pe o dreaptă, deci suplementare: x = 180° − ${a}° = ${180 - a}°.`, { fig: F.cross(a, [a + '°', 'x', '', '']), unit: '°' }); },
  () => { const a = rnd(8, 15) * 10, c = rnd(7, 13) * 10, x = 360 - a - c; return num('Află măsura unghiului x.', x, `Unghiurile în jurul unui punct au suma 360°: x = 360° − ${a}° − ${c}° = ${x}°.`, { fig: F.around([a, c, x], [a + '°', c + '°', 'x']), unit: '°' }); },
  () => { const h = rnd(10, 80), v = rnd(0, 1); return v ? num(`Bisectoarea unui unghi de ${2 * h}° îl împarte în două unghiuri. Cât măsoară fiecare?`, h, `Bisectoarea împarte unghiul în două părți EGALE: ${2 * h}° : 2 = ${h}°.`, { unit: '°' })
    : num(`Bisectoarea unui unghi formează cu fiecare latură câte un unghi de ${h}°. Cât măsoară unghiul întreg?`, 2 * h, `Unghiul întreg este dublul: 2 · ${h}° = ${2 * h}°.`, { unit: '°' }); },
  () => { const n = pick([3, 4, 5, 6, 8, 9, 10, 12]); return num(`În jurul unui punct sunt ${n} unghiuri congruente. Cât măsoară fiecare?`, 360 / n, `360° : ${n} = ${360 / n}°. (Ca feliile egale de pizza!)`, { unit: '°' }); },
];

/* ───────── 5. PARALELE ȘI PERPENDICULARE ───────── */
const REL = { 'tLL|bUR': 'alterne interne', 'tLR|bUL': 'alterne interne', 'tUR|bUR': 'corespondente', 'tUL|bUL': 'corespondente', 'tLL|bLL': 'corespondente', 'tLR|bLR': 'corespondente', 'tLR|bUR': 'interne de aceeași parte a secantei', 'tLL|bUL': 'interne de aceeași parte a secantei', 'tUL|bLR': 'alterne externe', 'tUR|bLL': 'alterne externe' };
const secA = () => pick([rnd(40, 75), rnd(105, 140)]);
const p1 = [
  () => { const a = secA(), [k, rel] = pick(Object.entries(REL)), [p, q] = k.split('|'), v = F.PAR_VAL(a, p), x = F.PAR_VAL(a, q);
    return num('Dreptele a și b sunt paralele. Află x.', x, `Unghiurile marcate sunt ${rel}, deci sunt ${x === v ? 'congruente: x = ' + v + '°' : `suplementare: x = 180° − ${v}° = ${x}°`}.`, { fig: F.parallel(a, { [p]: v + '°', [q]: 'x' }), unit: '°' }); },
  () => { const a = secA(), [k, rel] = pick(Object.entries(REL).filter(e => !e[1].includes('parte'))), [p, q] = k.split('|');
    return mc('a ∥ b. Unghiurile 1 și 2 din desen sunt:', rel, ['alterne interne', 'corespondente', 'alterne externe', 'opuse la vârf'], `Alterne interne: între paralele, de o parte și de alta a secantei. Corespondente: în „aceeași poziție” la fiecare paralelă. Alterne externe: în afara paralelelor, de o parte și de alta.`, { fig: F.parallel(a, { [p]: '1', [q]: '2' }) }); },
  () => { const a = rnd(40, 140), ok = rnd(0, 1), c = ok ? a : a + pick([-5, 5, 10]);
    return yn(`O secantă formează cu dreptele a și b două unghiuri alterne interne de ${a}° și ${c}°. Sunt dreptele a și b paralele?`, !!ok, ok ? 'Da! Dacă unghiurile alterne interne sunt congruente, dreptele sunt paralele.' : 'Nu. Unghiurile alterne interne nu sunt egale, deci dreptele NU sunt paralele (se întâlnesc undeva).'); },
  () => { const a = secA(), p = pick(['tUR', 'tUL', 'tLL', 'tLR']), v = F.PAR_VAL(a, p), opp = { UR: 'LL', UL: 'LR', LL: 'UR', LR: 'UL' }[p.slice(1)];
    return num('a ∥ b. Află x (atenție, sunt la aceeași intersecție!).', v, `Unghiurile sunt opuse la vârf, deci egale: x = ${v}°.`, { fig: F.parallel(a, { [p]: v + '°', ['t' + opp]: 'x' }), unit: '°' }); },
  () => { const a = rnd(40, 140);
    return num(`Două drepte paralele sunt tăiate de o secantă. Două unghiuri interne de aceeași parte a secantei au măsurile ${a}° și x. Cât este x?`, 180 - a, `Unghiurile interne de aceeași parte a secantei sunt SUPLEMENTARE: x = 180° − ${a}° = ${180 - a}°.`, { unit: '°' }); },
];
const p2 = [
  () => { const k = rnd(3, 15); return num(`Mediatoarea segmentului AB îl intersectează în M. Dacă AB = ${2 * k} cm, cât este AM?`, k, `Mediatoarea trece prin MIJLOCUL segmentului: AM = MB = ${2 * k} : 2 = ${k} cm.`, { fig: F.mediator(), unit: 'cm' }); },
  () => { const k = rnd(4, 15); return num(`Punctul P se află pe mediatoarea segmentului AB și PA = ${k} cm. Cât este PB?`, k, `Orice punct de pe mediatoare este la DISTANȚE EGALE față de capetele segmentului: PB = PA = ${k} cm.`, { fig: F.mediator(), unit: 'cm' }); },
  bank([
    num('Ce măsură au unghiurile formate de două drepte perpendiculare?', 90, 'Dreptele perpendiculare formează 4 unghiuri drepte (90°).', { unit: '°' }),
    mc('Distanța de la un punct la o dreaptă este lungimea:', 'perpendicularei duse din punct pe dreaptă', ['oricărui segment dus din punct la dreaptă', 'celui mai lung segment', 'unei paralele la dreaptă'], 'Perpendiculara este cel mai SCURT drum de la punct la dreaptă.', { fig: F.distPoint() }),
    mc('Dacă a ⟂ c și b ⟂ c (în același plan), atunci:', 'a ∥ b', ['a ⟂ b', 'a și b coincid mereu', 'a și b se intersectează'], 'Două drepte perpendiculare pe aceeași dreaptă sunt paralele între ele (ca șinele de tren față de traverse).'),
    mc('Dacă a ∥ b și c ⟂ a, atunci:', 'c ⟂ b', ['c ∥ b', 'c nu intersectează b', 'nu putem ști'], 'O dreaptă perpendiculară pe una dintre două paralele este perpendiculară și pe cealaltă.'),
    mc('Mediatoarea unui segment este dreapta care:', 'trece prin mijlocul segmentului și este perpendiculară pe el', ['trece doar prin mijlocul segmentului', 'este paralelă cu segmentul', 'trece prin capetele segmentului'], 'Două condiții: prin mijloc ȘI perpendiculară.'),
    mc('Simbolul „⟂” înseamnă:', 'perpendicular', ['paralel', 'congruent', 'aparține'], 'a ⟂ b: dreptele formează unghiuri drepte. a ∥ b: sunt paralele.'),
    mc('Câte perpendiculare pe o dreaptă d se pot duce printr-un punct dat?', 'una singură', ['două', 'niciuna', 'oricâte'], 'Printr-un punct trece o singură perpendiculară pe o dreaptă dată.'),
  ]),
  () => { const a = rnd(3, 9), c = a + rnd(2, 6); return num(`Din punctul P ducem pe dreapta d perpendiculara PM = ${a} cm și oblica PN = ${c} cm. Care este distanța de la P la dreapta d?`, a, `Distanța de la punct la dreaptă este lungimea PERPENDICULAREI: ${a} cm (oblica e mereu mai lungă).`, { fig: F.distPoint(), unit: 'cm' }); },
];

/* ───────── 6. TRIUNGHIUL ───────── */
const tri = () => { let a, c, d; do { a = rnd(3, 12); c = rnd(3, 12); d = rnd(3, 12); } while (a + c <= d || a + d <= c || c + d <= a); return [a, c, d]; };
const angs = () => { const A = rnd(6, 14) * 5, B = until(() => rnd(6, 14) * 5, v => 180 - A - v >= 30); return [A, B, 180 - A - B]; };
const t1 = [
  () => { const [a, c, d] = tri(); return num(`Un triunghi are laturile de ${a} cm, ${c} cm și ${d} cm. Care este perimetrul lui?`, a + c + d, `Perimetrul = suma laturilor: ${a} + ${c} + ${d} = ${a + c + d} cm.`, { unit: 'cm' }); },
  () => { const v = rnd(0, 2), a = rnd(4, 9), s = v === 0 ? [a, a, a] : v === 1 ? shuffle([a, a, a + pick([-2, -1, 1, 2])]) : [a, a + 1, a + 2];
    const O = ['echilateral', 'isoscel', 'scalen (oarecare)'];
    return mc(`Triunghiul cu laturile de ${s.join(' cm, ')} cm este:`, O[v], O, 'Echilateral: toate 3 laturile egale. Isoscel: 2 laturi egale. Scalen: toate laturile diferite.', { keepOrder: O }); },
  () => { const v = rnd(0, 2), a = v === 0 ? [rnd(50, 70), rnd(40, 60)] : v === 1 ? [90, rnd(25, 65)] : [rnd(95, 130), rnd(20, 35)], t = [...a, 180 - a[0] - a[1]];
    const O = ['ascuțitunghic', 'dreptunghic', 'obtuzunghic'];
    return mc(`Triunghiul cu unghiurile de ${shuffle(t).join('°, ')}° este:`, O[v], O, 'Ascuțitunghic: toate unghiurile < 90°. Dreptunghic: are un unghi de 90°. Obtuzunghic: are un unghi > 90°.', { keepOrder: O }); },
  () => { const ok = rnd(0, 1); let a, c, d; if (ok) [a, c, d] = tri(); else { a = rnd(2, 6); c = rnd(2, 6); d = a + c + rnd(0, 3); }
    return yn(`Pot fi ${a} cm, ${c} cm și ${d} cm lungimile laturilor unui triunghi?`, !!ok, ok ? 'Da: fiecare latură este mai mică decât suma celorlalte două.' : `Nu: ${a} + ${c} = ${a + c}, care nu este mai mare decât ${d}. Cele două laturi scurte „nu ajung” să se întâlnească!`); },
  bank([
    num('Câte vârfuri are un triunghi?', 3, 'Triunghiul are 3 vârfuri, 3 laturi și 3 unghiuri.'),
    mc('În triunghiul ABC, latura opusă vârfului A este:', 'BC', ['AB', 'AC', 'BA'], 'Latura opusă unui vârf este cea care NU conține acel vârf.'),
    mc('Triunghiul dreptunghic are laturile care formează unghiul drept numite:', 'catete', ['ipotenuze', 'baze', 'mediane'], 'Catetele formează unghiul drept; latura opusă unghiului drept este ipotenuza.'),
  ]),
];
const t2 = [
  () => { const [A, B, Cc] = angs(); return num('Află măsura unghiului x.', Cc, `Suma unghiurilor unui triunghi este 180°: x = 180° − ${A}° − ${B}° = ${Cc}°.`, { fig: F.triangle(A, B, { labels: [A + '°', B + '°', 'x'] }), unit: '°' }); },
  () => { const a = rnd(28, 62); return num(`Un triunghi dreptunghic are un unghi ascuțit de ${a}°. Cât măsoară celălalt unghi ascuțit?`, 90 - a, `Unghiul drept are 90°, deci celelalte două fac împreună 90°: 90° − ${a}° = ${90 - a}°.`, { fig: F.triangle(90, a, { labels: ['90°', a + '°', 'x'] }), unit: '°' }); },
  () => { const [A, B, Cc] = angs(); return num('Află măsura unghiului exterior x.', A + Cc, `Unghiul exterior este egal cu suma celor două unghiuri interioare NEALĂTURATE lui: x = ${A}° + ${Cc}° = ${A + Cc}°.`, { fig: F.triangle(A, B, { labels: [A + '°', '', Cc + '°'], ext: 'x' }), unit: '°' }); },
  () => { const r = pick([[1, 2, 3], [1, 1, 2], [2, 3, 4], [1, 2, 6], [1, 3, 5], [2, 3, 5], [1, 4, 4]]), s = r[0] + r[1] + r[2];
    return num(`Unghiurile unui triunghi au măsurile ${r.map(k => (k > 1 ? k : '') + 'x').join(', ')}. Cât măsoară cel mai mare unghi?`, 180 / s * r[2], `${r.map(k => (k > 1 ? k : '') + 'x').join(' + ')} = 180° → ${s}x = 180° → x = ${180 / s}°. Cel mai mare: ${r[2]} · ${180 / s}° = ${180 / s * r[2]}°.`, { unit: '°' }); },
  bank([
    tf('Un triunghi poate avea două unghiuri drepte.', false, '90° + 90° = 180° și n-ar mai rămâne nimic pentru al treilea unghi!'),
    tf('Un triunghi poate avea două unghiuri obtuze.', false, 'Două unghiuri obtuze ar depăși deja 180°.'),
    num('Cât este suma măsurilor unghiurilor unui triunghi?', 180, 'În ORICE triunghi, suma unghiurilor este 180°.', { unit: '°' }),
  ]),
];
const t3 = [
  () => { const v = rnd(15, 60) * 2, bs = (180 - v) / 2; return num('Triunghiul este isoscel (CA = CB). Află x.', bs, `Unghiurile de la bază sunt egale: x = (180° − ${v}°) : 2 = ${bs}°.`, { fig: F.triangle(bs, bs, { labels: ['x', 'x', v + '°'] }), unit: '°' }); },
  () => { const bs = rnd(30, 75), v = 180 - 2 * bs; return num(`Într-un triunghi isoscel, un unghi de la bază are ${bs}°. Cât măsoară unghiul de la vârf?`, v, `Cele două unghiuri de la bază sunt egale: 180° − 2 · ${bs}° = ${v}°.`, { fig: F.triangle(bs, bs, { labels: [bs + '°', '', 'x'] }), unit: '°' }); },
  () => { const l = rnd(3, 15), v = rnd(0, 1); return v ? num(`Un triunghi echilateral are latura de ${l} cm. Care este perimetrul?`, 3 * l, `Toate laturile sunt egale: 3 · ${l} = ${3 * l} cm.`, { unit: 'cm' })
    : num(`Un triunghi echilateral are perimetrul de ${3 * l} cm. Cât este latura?`, l, `${3 * l} : 3 = ${l} cm.`, { unit: 'cm' }); },
  () => { const l = rnd(6, 14), bz = rnd(3, 10); return num(`Un triunghi isoscel are baza de ${bz} cm și laturile egale de câte ${l} cm. Care este perimetrul?`, 2 * l + bz, `P = ${l} + ${l} + ${bz} = ${2 * l + bz} cm.`, { fig: F.triangle(65, 65, { sides: [bz + ' cm', l + ' cm', l + ' cm'] }), unit: 'cm' }); },
  bank([
    num('Cât măsoară fiecare unghi al unui triunghi echilateral?', 60, '3 unghiuri egale: 180° : 3 = 60°.', { fig: F.triangle(60, 60, { labels: ['x', 'x', 'x'] }), unit: '°' }),
    num('Un triunghi dreptunghic isoscel are unghiurile ascuțite de câte … grade?', 45, '(180° − 90°) : 2 = 45°.', { fig: F.triangle(90, 45, { labels: ['90°', 'x', 'x'] }), unit: '°' }),
    tf('Orice triunghi echilateral este și isoscel.', true, 'Are (cel puțin) două laturi egale — chiar pe toate trei!'),
  ]),
];

const S = (t, h) => ({ t, h });
const ALL = {
  id: 'mate', name: 'Matematică', emoji: '🧮', color: '#7c4dff', color2: '#b388ff',
  chapters: [
    { id: 'multimi', name: 'Mulțimi', emoji: '🫧', world: 'Insula Bulelor', lessons: [
      { id: 'l1', title: 'Mulțimi și elemente', gens: m1, slides: [
        S('Ce este o mulțime?', `<p>O <b>mulțime</b> este o colecție de obiecte diferite, numite <b>elemente</b>. Gândește-te la inventarul tău dintr-un joc: fiecare obiect apare o singură dată.</p><div class="ex">A = {1, 2, 3, 4}<br>🎒 Ghiozdan = {penar, caiet, sandviș}</div><p>Scriem elementele între <b>acolade</b>, despărțite prin virgulă.</p>`),
        S('Aparține sau nu?', `<p><b>∈</b> înseamnă „aparține” (este în mulțime).<br><b>∉</b> înseamnă „nu aparține”.</p><div class="ex">A = {2, 4, 6, 8}<br>4 ∈ A ✅ &nbsp;&nbsp; 5 ∉ A ❌</div><p class="tip">💡 Fiecare element se scrie <b>o singură dată</b>. Mulțimea literelor din „BANANA” este {B, A, N} — doar 3 elemente!</p>`),
        S('Cum descriem o mulțime', `<p>Putem enumera elementele sau putem da o <b>regulă</b>:</p><div class="ex">A = {x ∈ ℕ | 2 ≤ x &lt; 6} = {2, 3, 4, 5}</div><p>Se citește: „numerele naturale x, cu x de la 2 (inclusiv) până la 6 (fără 6)”.</p><p class="tip">💡 <b>≤</b> = capătul e inclus. <b>&lt;</b> = capătul NU e inclus.</p><p>Numărul de elemente se numește <b>cardinal</b>: card A = 4.</p>`),
      ] },
      { id: 'l2', title: 'Submulțimi. Mulțimi egale', gens: m2, slides: [
        S('Submulțimea', `<p>Dacă <b>toate</b> elementele lui A sunt și în B, spunem că A este <b>submulțime</b> a lui B: <b>A ⊂ B</b>.</p><div class="ex">A = {1, 3} &nbsp; B = {1, 2, 3, 4}<br>A ⊂ B ✅</div><p>🎮 Exemplu: mulțimea prietenilor tăi online ⊂ mulțimea tuturor jucătorilor de pe server.</p>`),
        S('Mulțimi egale și mulțimea vidă', `<p>Două mulțimi sunt <b>egale</b> dacă au exact aceleași elemente. Ordinea nu contează!</p><div class="ex">{1, 2, 3} = {3, 1, 2} ✅</div><p>Mulțimea fără niciun element se numește <b>mulțimea vidă</b>: <b>∅</b>.</p><p class="tip">💡 Mulțimi <b>finite</b>: le poți număra elementele (cifrele). Mulțimi <b>infinite</b>: nu se termină (numerele naturale ℕ).</p>`),
      ] },
      { id: 'l3', title: 'Operații cu mulțimi', gens: m3, slides: [
        S('Reuniunea ∪ și intersecția ∩', `${F.venn('1, 2', '3, 4', '5, 6')}<p><b>A ∪ B</b> (reuniune) = toate elementele, la un loc: {1, 2, 3, 4, 5, 6}</p><p><b>A ∩ B</b> (intersecție) = doar elementele <b>comune</b>: {3, 4}</p>`),
        S('Diferența ∖', `<p><b>A ∖ B</b> = elementele din A care <b>nu</b> sunt în B.</p><div class="ex">A = {1, 2, 3, 4}, B = {3, 4, 5, 6}<br>A ∖ B = {1, 2}<br>B ∖ A = {5, 6}</div><p class="tip">💡 Atenție: A ∖ B nu e același lucru cu B ∖ A!</p>`),
        S('Probleme cu „și… și”', `<p>12 copii au bicicletă, 9 au trotinetă, iar 4 le au pe amândouă. Câți copii au măcar una?</p>${F.venn(8, 4, 5, 'Bicicletă', 'Trotinetă')}<p>12 + 9 = 21, dar pe cei 4 i-am numărat de două ori → <b>21 − 4 = 17</b>.</p>`),
      ] },
    ] },
    { id: 'diviz', name: 'Divizibilitate', emoji: '💎', world: 'Mina de Cristale', lessons: [
      { id: 'l1', title: 'Divizori, multipli, criterii', gens: d1, slides: [
        S('Divizor și multiplu', `<p>Dacă 12 : 3 = 4 (împărțire exactă), atunci:</p><div class="ex">3 este <b>divizor</b> al lui 12 &nbsp;(3 | 12)<br>12 este <b>multiplu</b> al lui 3 &nbsp;(12 ⋮ 3)</div><p>🍫 O ciocolată cu 12 pătrățele se poate împărți egal la 1, 2, 3, 4, 6 sau 12 copii — aceștia sunt divizorii lui 12.</p>`),
        S('Criterii de divizibilitate', `<p>Cum îți dai seama rapid, fără să împarți?</p><div class="ex">cu <b>2</b>: ultima cifră pară (0, 2, 4, 6, 8)<br>cu <b>5</b>: ultima cifră 0 sau 5<br>cu <b>10</b>: ultima cifră 0<br>cu <b>3</b>: suma cifrelor se împarte la 3<br>cu <b>9</b>: suma cifrelor se împarte la 9<br>cu <b>4</b>: ultimele două cifre formează un număr care se împarte la 4</div><p class="tip">💡 471 → 4 + 7 + 1 = 12 → se împarte la 3 ✅, dar nu la 9 ❌</p>`),
      ] },
      { id: 'l2', title: 'Numere prime. Factori primi', gens: d2, slides: [
        S('Numere prime', `<p>Un <b>număr prim</b> are exact <b>doi</b> divizori: 1 și el însuși.</p><div class="ex">2, 3, 5, 7, 11, 13, 17, 19, 23, 29…</div><p>Numerele cu mai mulți divizori sunt <b>compuse</b> (ex.: 6 = 2 · 3).</p><p class="tip">💡 1 nu este nici prim, nici compus. 2 este singurul număr prim par!</p>`),
        S('Descompunerea în factori primi', `<p>Orice număr compus se „sparge” în cărămizi prime, ca un obiect din blocuri:</p><div class="ex">60 | 2<br>30 | 2<br>15 | 3<br>&nbsp;5 | 5<br>&nbsp;1 |<br><b>60 = 2² · 3 · 5</b></div><p>Împarți mereu la cel mai mic număr prim posibil, până ajungi la 1.</p>`),
      ] },
      { id: 'l3', title: 'c.m.m.d.c. și c.m.m.m.c.', gens: d3, slides: [
        S('Cel mai mare divizor comun', `<p><b>c.m.m.d.c.</b> = cel mai mare număr la care se împart exact ambele numere.</p><div class="ex">12 = 2² · 3<br>18 = 2 · 3²<br>(12, 18) = 2 · 3 = <b>6</b></div><p>Regula: factorii <b>comuni</b>, la puterea cea mai <b>mică</b>.</p><p>🎁 Folosit la: „câte pachete identice pot face?”</p>`),
        S('Cel mai mic multiplu comun', `<p><b>c.m.m.m.c.</b> = cel mai mic număr care se împarte la ambele.</p><div class="ex">12 = 2² · 3<br>18 = 2 · 3²<br>[12, 18] = 2² · 3² = <b>36</b></div><p>Regula: <b>toți</b> factorii, la puterea cea mai <b>mare</b>.</p><p>🚌 Folosit la: „când se întâlnesc din nou?”</p><p class="tip">💡 Dacă (a, b) = 1, numerele sunt <b>prime între ele</b> (ex.: 8 și 9).</p>`),
      ] },
    ] },
    { id: 'rapoarte', name: 'Rapoarte și proporții', emoji: '⚖️', world: 'Orașul Balanțelor', lessons: [
      { id: 'l1', title: 'Rapoarte', gens: r1, slides: [
        S('Ce este un raport?', `<p>Raportul compară două mărimi prin împărțire: ${frac('a', 'b')}, cu b ≠ 0.</p><p>⚽ Echipa ta a dat 6 goluri și a primit 4. Raportul goluri date / primite = ${frac(6, 4)} = ${frac(3, 2)} = 1,5.</p><p class="tip">💡 Ordinea contează! „fete la băieți” nu e același lucru cu „băieți la fete”.</p>`),
        S('Scara unei hărți', `<p>Scara este raportul dintre distanța de pe hartă și cea reală.</p><div class="ex">Scara 1 : 100 000<br>1 cm pe hartă = 100 000 cm = <b>1 km</b> în realitate</div><p>🗺️ Dacă două orașe sunt la 5 cm pe hartă, în realitate sunt la 5 km.</p>`),
      ] },
      { id: 'l2', title: 'Proporții', gens: r2, slides: [
        S('Proporția', `<p>O <b>proporție</b> este egalitatea a două rapoarte:</p><div class="ex">${frac(2, 3)} = ${frac(8, 12)}</div><p>2 și 12 sunt <b>extremii</b>, 3 și 8 sunt <b>mezii</b>.</p><p><b>Proprietatea fundamentală:</b> produsul extremilor = produsul mezilor.<br>2 · 12 = 3 · 8 = 24 ✅</p>`),
        S('Aflăm termenul necunoscut', `<div class="ex">${frac('x', 5)} = ${frac(6, 10)}<br>x · 10 = 5 · 6<br>x = 30 : 10 = <b>3</b></div><p class="tip">💡 Înmulțești „în cruce”, apoi împarți la numărul rămas lângă x.</p>`),
      ] },
      { id: 'l3', title: 'Procente', gens: r3, slides: [
        S('Ce înseamnă %?', `<p><b>Procent</b> = „din 100”. 25% = ${frac(25, 100)} = un sfert.</p><div class="ex">50% = jumătate<br>25% = un sfert<br>10% = a zecea parte<br>100% = totul</div><p>🔋 Bateria la 50% = jumătate plină.</p>`),
        S('p% dintr-un număr', `<div class="ex">20% din 150 = ${frac(20, 100)} · 150 = <b>30</b></div><p>🛒 <b>Reducere:</b> un joc de 200 lei, redus cu 25% → reducerea e 50 lei → plătești 150 lei.</p><p>📈 <b>Scumpire:</b> aduni în loc să scazi.</p><p class="tip">💡 Ce procent reprezintă 12 din 48? ${frac(12, 48)} = 0,25 = 25%.</p>`),
      ] },
      { id: 'l4', title: 'Proporționalitate. Regula de trei simplă', gens: r4, slides: [
        S('Direct proporționale', `<p>Când o mărime crește de un număr de ori, cealaltă crește <b>de același număr de ori</b>.</p><div class="ex">1 înghețată … 8 lei<br>3 înghețate … 24 lei</div><p>Raportul rămâne constant: ${frac(8, 1)} = ${frac(24, 3)}.</p>`),
        S('Invers proporționale', `<p>Când o mărime crește, cealaltă <b>scade</b> de același număr de ori.</p><div class="ex">2 robinete umplu piscina în 6 ore<br>4 robinete o umplu în 3 ore</div><p>Produsul rămâne constant: 2 · 6 = 4 · 3 = 12.</p>`),
        S('Regula de trei simplă', `<div class="ex">4 porții ……… 200 g făină<br>10 porții ……… x g<br><br>x = 200 · 10 : 4 = <b>500 g</b></div><p class="tip">💡 Întâi întreabă-te: dacă una crește, cealaltă crește (direct) sau scade (invers)?</p>`),
      ] },
    ] },
    { id: 'unghiuri', name: 'Unghiuri', emoji: '📐', world: 'Valea Unghiurilor', lessons: [
      { id: 'l1', title: 'Tipuri de unghiuri', gens: u1, slides: [
        S('Unghiul', `<p>Un <b>unghi</b> este format din două semidrepte cu aceeași origine (vârful). Îl măsurăm în <b>grade</b> (°) cu raportorul.</p>${F.angle(50, '50°')}`),
        S('Clasificare', `<div class="ex">📐 <b>ascuțit</b>: mai mic de 90°<br>⬜ <b>drept</b>: exact 90° (colțul caietului)<br>🪭 <b>obtuz</b>: între 90° și 180°<br>➖ <b>alungit</b>: exact 180° (o dreaptă)</div>${F.angle(125, 'obtuz')}<p class="tip">💡 1° = 60′ (minute).</p>`),
      ] },
      { id: 'l2', title: 'Complementare, suplementare, adiacente', gens: u2, slides: [
        S('Unghiuri complementare', `<p>Două unghiuri sunt <b>complementare</b> dacă suma lor este <b>90°</b>.</p>${F.complement(35, '35°', '55°')}<p>Complementul lui 35° este 90° − 35° = 55°.</p>`),
        S('Unghiuri suplementare', `<p>Două unghiuri sunt <b>suplementare</b> dacă suma lor este <b>180°</b>.</p>${F.linear(60, '60°', '120°')}<p class="tip">💡 Truc: <b>C</b>omplementare = <b>C</b>olț (90°). <b>S</b>uplementare = <b>S</b>traight, dreaptă (180°).</p><p><b>Adiacente</b> = unghiuri „vecine”: același vârf și o latură comună.</p>`),
      ] },
      { id: 'l3', title: 'Opuse la vârf. În jurul unui punct', gens: u3, slides: [
        S('Unghiuri opuse la vârf', `<p>Când două drepte se intersectează, unghiurile „față în față” sunt <b>opuse la vârf</b> și sunt <b>congruente</b> (egale).</p>${F.cross(55, ['55°', '125°', '55°', '125°'])}<p>✂️ Ca la o foarfecă: cât deschizi mânerele, atât se deschid lamele.</p>`),
        S('Unghiuri în jurul unui punct', `<p>Unghiurile formate în jurul unui punct au suma <b>360°</b> (o rotire completă).</p>${F.around([120, 100, 140], ['120°', '100°', '140°'])}<p>🍕 O pizza tăiată în 8 felii egale: fiecare felie are 360° : 8 = 45°.</p>`),
        S('Bisectoarea', `<p><b>Bisectoarea</b> este semidreapta care împarte unghiul în <b>două unghiuri congruente</b>.</p>${F.complement(45, '45°', '45°')}<p>Bisectoarea unui unghi de 90° formează două unghiuri de 45°.</p>`),
      ] },
    ] },
    { id: 'paralele', name: 'Paralele și perpendiculare', emoji: '🛤️', world: 'Gara Paralelelor', lessons: [
      { id: 'l1', title: 'Paralele tăiate de o secantă', gens: p1, slides: [
        S('Drepte paralele și secanta', `<p><b>Dreptele paralele</b> nu se întâlnesc niciodată (ca șinele de tren): a ∥ b.</p><p>O dreaptă care le taie pe amândouă se numește <b>secantă</b>. Se formează 8 unghiuri.</p>${F.parallel(60, { tUR: '1', tUL: '2', tLL: '3', tLR: '4', bUR: '5', bUL: '6', bLL: '7', bLR: '8' })}`),
        S('Perechi de unghiuri', `${F.parallel(60, { tLL: '3', bUR: '5', tUR: '1' })}<p><b>Alterne interne</b> (3 și 5): între paralele, de o parte și de alta a secantei → <b>egale</b>. Formează litera <b>Z</b>.</p><p><b>Corespondente</b> (1 și 5): în aceeași poziție → <b>egale</b>. Formează litera <b>F</b>.</p>`),
        S('Interne de aceeași parte', `${F.parallel(60, { tLR: '120°', bUR: '60°' })}<p><b>Interne de aceeași parte a secantei</b>: sunt <b>suplementare</b> (suma 180°). Formează litera <b>U</b>.</p><p class="tip">💡 Și invers: dacă alternele interne sunt egale, atunci dreptele SUNT paralele!</p>`),
      ] },
      { id: 'l2', title: 'Perpendiculare. Mediatoarea', gens: p2, slides: [
        S('Drepte perpendiculare', `<p>Două drepte sunt <b>perpendiculare</b> (a ⟂ b) dacă formează unghiuri de <b>90°</b>.</p><p>🏢 Peretele este perpendicular pe podea. Liniile din caietul de matematică sunt perpendiculare.</p>${F.distPoint()}<p><b>Distanța de la un punct la o dreaptă</b> = lungimea perpendicularei. E cel mai scurt drum!</p>`),
        S('Mediatoarea unui segment', `${F.mediator()}<p><b>Mediatoarea</b> = dreapta perpendiculară pe segment, dusă prin <b>mijlocul</b> lui.</p><p class="tip">💡 Superputere: orice punct P de pe mediatoare este la <b>distanțe egale</b> de capete: PA = PB.</p>`),
      ] },
    ] },
    { id: 'triunghi', name: 'Triunghiul', emoji: '🔺', world: 'Piramidele Triunghiului', lessons: [
      { id: 'l1', title: 'Elemente, clasificare, perimetru', gens: t1, slides: [
        S('Triunghiul și elementele lui', `${F.triangle(55, 65, {})}<p>Triunghiul ABC are <b>3 vârfuri</b> (A, B, C), <b>3 laturi</b> (AB, BC, CA) și <b>3 unghiuri</b>.</p><p><b>Perimetrul</b> = suma lungimilor laturilor.</p>`),
        S('Clasificare', `<p><b>După laturi:</b></p><div class="ex">scalen — toate laturile diferite<br>isoscel — două laturi egale<br>echilateral — toate laturile egale</div><p><b>După unghiuri:</b></p><div class="ex">ascuțitunghic — toate unghiurile &lt; 90°<br>dreptunghic — un unghi de 90°<br>obtuzunghic — un unghi &gt; 90°</div>`),
        S('Se poate construi?', `<p>Trei bețe formează un triunghi doar dacă <b>fiecare este mai scurt decât suma celorlalte două</b>.</p><div class="ex">3, 4, 5 → 3 + 4 &gt; 5 ✅<br>2, 3, 7 → 2 + 3 &lt; 7 ❌ (bețele scurte nu se ating)</div>`),
      ] },
      { id: 'l2', title: 'Suma unghiurilor', gens: t2, slides: [
        S('180° — numărul magic', `<p>În <b>orice</b> triunghi, suma unghiurilor este <b>180°</b>.</p>${F.triangle(50, 60, { labels: ['50°', '60°', '70°'] })}<p>50° + 60° + 70° = 180° ✅</p><p class="tip">✂️ Încearcă: decupează un triunghi din hârtie, rupe colțurile și lipește-le unul lângă altul — formează o linie dreaptă!</p>`),
        S('Unghiul exterior', `${F.triangle(50, 60, { labels: ['50°', '', '70°'], ext: '120°' })}<p><b>Unghiul exterior</b> = suma celor două unghiuri interioare nealăturate lui: 50° + 70° = 120°.</p><p>În triunghiul <b>dreptunghic</b>, unghiurile ascuțite sunt complementare (fac 90° împreună).</p>`),
      ] },
      { id: 'l3', title: 'Isoscel și echilateral', gens: t3, slides: [
        S('Triunghiul isoscel', `${F.triangle(70, 70, { labels: ['70°', '70°', '40°'] })}<p>Are <b>două laturi egale</b>. Unghiurile de la bază sunt <b>egale</b>.</p><div class="ex">unghi la bază = (180° − unghiul de la vârf) : 2</div>`),
        S('Triunghiul echilateral', `${F.triangle(60, 60, { labels: ['60°', '60°', '60°'] })}<p>Are <b>toate laturile egale</b> și toate unghiurile de <b>60°</b>.</p><p>Perimetrul = 3 · latura.</p><p class="tip">⚠️ Semnul de „Cedează trecerea” este un triunghi echilateral!</p>`),
      ] },
    ] },
  ],
};

// Matematica e împărțită în două materii, ca la școală: Algebră și Geometrie
const GEO_IDS = ['unghiuri', 'paralele', 'triunghi'];
export const MATH = { id: 'mate', name: 'Algebră', emoji: '🧮', color: '#7c4dff', color2: '#b388ff', chapters: ALL.chapters.filter(c => !GEO_IDS.includes(c.id)) };
export const GEOM = { id: 'geo', name: 'Geometrie', emoji: '📐', color: '#00b894', color2: '#55efc4', chapters: ALL.chapters.filter(c => GEO_IDS.includes(c.id)) };
