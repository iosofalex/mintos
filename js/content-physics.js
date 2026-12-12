// Fizică clasa a VI-a — mișcare, distanță, durată, viteză. Explicații cu exemple din viața reală.
import { rnd, pick, shuffle, fmt, mc, tf, num, bank } from './util.js';
import * as F from './figs.js';

const NAMES = ['Ana', 'Matei', 'Ioana', 'David', 'Maria', 'Luca', 'Sofia', 'Andrei'];
const hm = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
const b = s => `<b>${s}</b>`;

/* 1. Mărimi și unități */
const f1 = [
  () => { const v = rnd(0, 3), k = pick([2, 3, 5, 7, 12, 1.5, 2.5, 0.5]);
    return [num(`Transformă: ${b(fmt(k) + ' km')} = ? m`, k * 1000, `1 km = 1000 m, deci ${fmt(k)} km = ${fmt(k)} · 1000 = ${k * 1000} m.`, { unit: 'm' }),
      num(`Transformă: ${b(k * 1000 + ' m')} = ? km`, k, `Împărțim la 1000: ${k * 1000} m = ${fmt(k)} km.`, { unit: 'km' }),
      num(`Transformă: ${b(fmt(k) + ' m')} = ? cm`, k * 100, `1 m = 100 cm, deci ${fmt(k)} m = ${k * 100} cm.`, { unit: 'cm' }),
      num(`Transformă: ${b(k * 10 + ' mm')} = ? cm`, k, `10 mm = 1 cm, deci ${k * 10} mm = ${fmt(k)} cm.`, { unit: 'cm' })][v]; },
  () => { const v = rnd(0, 3), k = pick([2, 3, 4, 5, 10, 1.5, 0.5, 2.5]);
    return [num(`Transformă: ${b(fmt(k) + ' h')} = ? min`, k * 60, `1 h = 60 min, deci ${fmt(k)} h = ${fmt(k)} · 60 = ${k * 60} min.`, { unit: 'min' }),
      num(`Transformă: ${b(fmt(k) + ' min')} = ? s`, k * 60, `1 min = 60 s, deci ${fmt(k)} min = ${k * 60} s.`, { unit: 's' }),
      num(`Transformă: ${b(k * 60 + ' min')} = ? h`, k, `Împărțim la 60: ${k * 60} min = ${fmt(k)} h.`, { unit: 'h' }),
      num(`Câte secunde are ${b('o oră')}?`, 3600, '1 h = 60 min, 1 min = 60 s → 60 · 60 = 3600 s.', { unit: 's' })][v]; },
  bank([
    mc('Cu ce măsori durata unei curse de alergare?', 'cronometrul', ['ruleta', 'termometrul', 'cântarul'], '⏱️ Cronometrul măsoară durate (timp). Ruleta măsoară lungimi.'),
    mc('Cu ce măsori lungimea terenului de fotbal?', 'ruleta', ['cronometrul', 'balanța', 'termometrul'], '📏 Lungimile se măsoară cu rigla, ruleta sau metrul de croitorie.'),
    mc('Care este unitatea de măsură pentru lungime în Sistemul Internațional (SI)?', 'metrul (m)', ['kilometrul (km)', 'centimetrul (cm)', 'secunda (s)'], 'În SI, lungimea se măsoară în metri. Kilometrul și centimetrul sunt multipli/submultipli.'),
    mc('Care este unitatea de măsură pentru timp în SI?', 'secunda (s)', ['ora (h)', 'minutul (min)', 'metrul (m)'], 'În SI, timpul (durata) se măsoară în secunde.'),
    mc('Care dintre următoarele este o mărime fizică?', 'lungimea', ['frumusețea', 'curajul', 'gustul'], 'O mărime fizică poate fi MĂSURATĂ și exprimată printr-un număr și o unitate: 5 m, 10 s, 3 kg.'),
    mc('O măsurătoare corectă se scrie:', 'număr + unitate de măsură (ex.: 12 m)', ['doar numărul (ex.: 12)', 'doar unitatea (ex.: metri)', 'cu aproximație, „cam mult”'], '„Am alergat 12” nu spune nimic. 12 metri? 12 kilometri? Unitatea e obligatorie!'),
    mc('Ce unitate ai folosi pentru distanța București – Cluj?', 'kilometrul', ['milimetrul', 'centimetrul', 'secunda'], 'Pentru distanțe mari folosim kilometrul (1 km = 1000 m).'),
    mc('Ce unitate ai folosi pentru grosimea unui telefon?', 'milimetrul', ['kilometrul', 'metrul', 'ora'], 'Pentru lungimi foarte mici folosim milimetrul (1 cm = 10 mm).'),
  ]),
];

/* 2. Mișcare și repaus */
const f2 = [bank([
  mc('🚌 Stai pe scaun în autobuzul care merge. Față de ȘOFER ești în:', 'repaus', ['mișcare', 'cădere', 'zbor'], 'Distanța dintre tine și șofer nu se schimbă → față de el ești în repaus.'),
  mc('🚌 Stai pe scaun în autobuzul care merge. Față de COPACII de pe marginea drumului ești în:', 'mișcare', ['repaus', 'echilibru', 'nu se poate ști'], 'Poziția ta față de copaci se schimbă tot timpul → ești în mișcare față de ei.'),
  mc('Corpul față de care stabilim dacă altceva se mișcă se numește:', 'reper (corp de referință)', ['traiectorie', 'viteză', 'mobil'], 'Reperul este „martorul”: copacul, casa, stâlpul. Fără reper nu poți spune dacă ceva se mișcă.'),
  mc('Corpul care se mișcă se numește:', 'mobil', ['reper', 'traiectorie', 'durată'], 'Mobil = corpul aflat în mișcare (mașina, mingea, tu când alergi).'),
  mc('Drumul (linia) pe care se deplasează un mobil se numește:', 'traiectorie', ['reper', 'viteză', 'durată'], 'Traiectoria e „urma” lăsată de mobil — ca dâra unui avion pe cer.'),
  mc('🛗 Ce traiectorie are un lift?', 'rectilinie (linie dreaptă)', ['curbilinie', 'circulară', 'în zigzag'], 'Liftul urcă și coboară în linie dreaptă.'),
  mc('🎡 Ce traiectorie are un scaun din roata mare din parcul de distracții?', 'circulară', ['rectilinie', 'în zigzag', 'nu are traiectorie'], 'Scaunul se rotește în cerc → traiectorie circulară (un caz special de curbilinie).'),
  mc('🏀 Ce traiectorie are mingea aruncată la coș?', 'curbilinie', ['rectilinie', 'circulară', 'nu are traiectorie'], 'Mingea urcă și coboară pe o linie curbă (un arc).', { fig: F.scene('ball') }),
  tf('Un corp poate fi în același timp în repaus față de un reper și în mișcare față de alt reper.', true, 'Exact ca pasagerul din tren: în repaus față de vagon, în mișcare față de gară. Mișcarea este RELATIVĂ.'),
  mc('😴 Dormi în pat. Față de Soare, tu ești în:', 'mișcare', ['repaus', 'cădere liberă', 'nu se poate ști'], 'Pământul se rotește în jurul Soarelui cu aproximativ 30 km/s — și tu odată cu el!'),
  mc('🚂 Două trenuri merg alăturat, în același sens, la fel de repede. Un pasager vede celălalt tren:', 'stând pe loc', ['mergând înapoi', 'mergând foarte repede', 'zburând'], 'Distanța dintre trenuri nu se schimbă → unul față de celălalt sunt în repaus.'),
  mc('Un corp este în mișcare dacă:', 'își schimbă poziția față de reper', ['este greu', 'are roți', 'este viu'], 'Mișcare = schimbarea poziției față de un reper, pe măsură ce trece timpul.'),
  mc('🚲 Mergi cu bicicleta. Față de ghidonul bicicletei, mâinile tale sunt în:', 'repaus', ['mișcare', 'rotație', 'cădere'], 'Mâinile rămân în același loc pe ghidon.'),
])];

const f3 = [
  () => { const xi = rnd(2, 60), d = rnd(5, 90), xf = xi + d;
    return num(`O mașină trece pe lângă borna kilometrică ${b(xi)} și ajunge la borna ${b(xf)}. Ce distanță a parcurs?`, d, `Distanța = unde a ajuns − de unde a plecat = ${xf} − ${xi} = ${d} km. (Fizicienii scriu: Δd = d<sub>final</sub> − d<sub>inițial</sub>.)`, { fig: F.road(xi, xf), unit: 'km' }); },
  () => { const s = rnd(8 * 60, 19 * 60), d = rnd(25, 170), ev = pick([['Filmul', 'începe', 'se termină'], ['Antrenamentul', 'începe', 'se termină'], ['Excursia cu bicicleta', 'începe', 'se termină'], ['Meciul', 'începe', 'se termină']]);
    return num(`${ev[0]} ${ev[1]} la ora ${b(hm(s))} și ${ev[2]} la ${b(hm(s + d))}. Cât durează, în minute?`, d, `Durata = ora de sfârșit − ora de început = ${hm(s + d)} − ${hm(s)} = ${Math.floor(d / 60) ? Math.floor(d / 60) + ' h ' : ''}${d % 60} min = ${d} min. (Δt = t<sub>final</sub> − t<sub>inițial</sub>)`, { unit: 'min' }); },
  () => { const d = rnd(2, 9) * 100, n = pick(NAMES);
    return num(`${n} merge ${d} m până la magazin și apoi se întoarce acasă pe același drum. Ce distanță a parcurs în total?`, 2 * d, `Dus: ${d} m. Întors: ${d} m. Total: ${2 * d} m. Distanța parcursă se adună, chiar dacă ai ajuns de unde ai plecat!`, { unit: 'm' }); },
  () => { const t0 = rnd(5, 40), dt = rnd(8, 50);
    return num(`Pornești cronometrul când acesta arată ${t0} s și îl oprești la ${t0 + dt} s. Cât a durat mișcarea?`, dt, `Δt = ${t0 + dt} s − ${t0} s = ${dt} s.`, { unit: 's' }); },
  () => { const a = rnd(3, 9) * 100, c = rnd(2, 8) * 100, n = pick(NAMES);
    return num(`${n} merge ${a} m de acasă până la școală, apoi încă ${c} m până la parc. Câți metri a parcurs în total?`, a + c, `Adunăm bucățile de drum: ${a} m + ${c} m = ${a + c} m.`, { unit: 'm' }); },
  bank([
    mc('Ce înseamnă simbolul Δ (delta) din Δt?', '„cât s-a schimbat” — diferența dintre final și început', ['„foarte mare”', '„triunghi”', '„timp total din zi”'], 'Δ = diferență. Δt = t final − t inițial = cât timp a trecut. Δd = cât drum s-a parcurs.'),
    mc('Durata unei mișcări se calculează:', 'momentul final − momentul inițial', ['momentul final + momentul inițial', 'momentul inițial − momentul final', 'momentul final · 2'], 'La fel ca la un film: ora la care s-a terminat minus ora la care a început.'),
    mc('Pleci la 7:30 și ajungi la școală la 7:50. Momentul inițial este:', '7:30', ['7:50', '20 de minute', '0:20'], '7:30 este momentul inițial, 7:50 momentul final, iar durata este de 20 min.'),
  ]),
];

/* 3. Viteza */
const MOV = [['Un biciclist', '🚴', 8, 25], ['O mașină', '🚗', 40, 100], ['Un tren', '🚆', 50, 140], ['Un autobuz', '🚌', 30, 70], ['Un alergător', '🏃', 6, 14]];
const v1 = [
  () => { const [w, e, lo, hi] = pick(MOV), v = rnd(lo, hi), t = rnd(2, 5);
    return num(`${e} ${w} parcurge ${b(v * t + ' km')} în ${b(t + ' ore')}. Care este viteza medie?`, v, `Viteza = distanța : timp = ${v * t} km : ${t} h = ${v} km/h. Adică în fiecare oră parcurge, în medie, ${v} km.`, { unit: 'km/h' }); },
  () => { const v = rnd(2, 12), t = rnd(4, 20), who = pick(['Un câine', 'O trotinetă electrică', 'Un sprinter', 'O dronă']);
    return num(`${who} parcurge ${b(v * t + ' m')} în ${b(t + ' s')}. Care este viteza medie, în m/s?`, v, `v = d : t = ${v * t} m : ${t} s = ${v} m/s. În fiecare secundă înaintează ${v} metri.`, { unit: 'm/s' }); },
  () => { const [n1, n2] = shuffle(NAMES), t1 = rnd(10, 20), d = pick([60, 100, 120]), t2 = t1 + pick([-3, -2, 2, 3]);
    return mc(`${n1} aleargă ${d} m în ${t1} s. ${n2} aleargă ${d} m în ${t2} s. Cine este mai rapid?`, t1 < t2 ? n1 : n2, [n1, n2], `Aceeași distanță, dar ${t1 < t2 ? n1 : n2} are nevoie de mai PUȚIN timp → viteză mai mare.`, { keepOrder: [n1, n2] }); },
  () => { const [n1, n2] = shuffle(NAMES), t = pick([10, 20, 30]), d1 = rnd(5, 12) * 10, d2 = d1 + pick([-20, -10, 10, 20]);
    return mc(`În ${t} secunde, ${n1} parcurge ${d1} m cu rolele, iar ${n2} parcurge ${d2} m. Cine are viteza mai mare?`, d1 > d2 ? n1 : n2, [n1, n2], `Același timp, dar ${d1 > d2 ? n1 : n2} parcurge o distanță mai MARE → viteză mai mare.`, { keepOrder: [n1, n2] }); },
  () => { const v = pick([50, 60, 70, 80]), t = rnd(2, 4), s = rnd(8, 11);
    return num(`O familie pleacă la mare la ora ${s}:00 și ajunge la ${s + t}:00, după ${v * t} km. Pe drum au făcut și o pauză de 30 de minute. Care a fost viteza medie pe tot drumul?`, v, `Viteza medie = distanța TOTALĂ : timpul TOTAL (cu tot cu pauze!) = ${v * t} km : ${t} h = ${v} km/h.`, { unit: 'km/h' }); },
  bank([
    mc('Viteza ne arată:', 'ce distanță parcurge un corp în fiecare unitate de timp', ['cât de greu este un corp', 'cât de departe este un corp', 'cât de mare este un corp'], '60 km/h înseamnă: în fiecare oră, 60 de kilometri.'),
    mc('Cum calculăm viteza medie?', 'distanța împărțită la timp', ['distanța înmulțită cu timpul', 'timpul împărțit la distanță', 'distanța plus timpul'], 'v = d : t. Unitatea rezultă la fel: km : h = km/h, m : s = m/s.'),
    mc('Vitezometrul mașinii arată 50 km/h. Asta înseamnă că:', 'dacă merge tot așa, într-o oră parcurge 50 km', ['a parcurs deja 50 km', 'mai are 50 km de mers', 'merge de 50 de ore'], 'Viteza spune cât de repede se schimbă poziția.'),
    mc('Care este mai rapid?', 'un avion ✈️ (900 km/h)', ['un ghepard 🐆 (110 km/h)', 'un tren 🚆 (160 km/h)', 'un biciclist 🚴 (25 km/h)'], 'Compari numerele doar când au ACEEAȘI unitate (aici, toate sunt în km/h).'),
    mc('De ce vorbim despre viteza „medie”?', 'pentru că pe drum viteza se tot schimbă (frâne, semafoare, pauze)', ['pentru că e o viteză mică', 'pentru că e jumătate din viteza reală', 'pentru că e măsurată la mijlocul drumului'], 'Viteza medie „netezește” tot drumul: e viteza constantă cu care ai fi ajuns în același timp.'),
  ]),
];
const v2 = [
  () => { const [w, e, lo, hi] = pick(MOV), v = rnd(lo, hi), t = rnd(2, 5);
    return num(`${e} ${w} merge cu viteza de ${b(v + ' km/h')} timp de ${b(t + ' ore')}. Ce distanță parcurge?`, v * t, `d = v · t = ${v} km/h · ${t} h = ${v * t} km. (În fiecare oră câte ${v} km, de ${t} ori.)`, { unit: 'km' }); },
  () => { const [w, e, lo, hi] = pick(MOV), v = rnd(lo / 2 | 0, hi / 2 | 0) * 2 || 10, t = rnd(2, 6);
    return num(`${e} ${w} are de parcurs ${b(v * t + ' km')} și merge cu ${b(v + ' km/h')}. În câte ore ajunge?`, t, `t = d : v = ${v * t} km : ${v} km/h = ${t} h.`, { unit: 'h' }); },
  () => { const v = pick([12, 20, 40, 60, 80, 90]), m = pick([30, 15, 30]), d = v * m / 60;
    return num(`Mergi cu ${b(v + ' km/h')} timp de ${b(m + ' de minute')}. Câți km parcurgi?`, d, `${m} min = ${m === 30 ? 'jumătate' : 'un sfert'} de oră (${fmt(m / 60)} h). d = ${v} · ${fmt(m / 60)} = ${fmt(d)} km.`, { unit: 'km' }); },
  () => { const v = rnd(2, 9), t = rnd(10, 60);
    return num(`🐢 Un robot de jucărie merge cu ${b(v + ' m/s')}. Ce distanță parcurge în ${b(t + ' secunde')}?`, v * t, `d = v · t = ${v} m/s · ${t} s = ${v * t} m.`, { unit: 'm' }); },
  () => { const v = rnd(3, 8), t = rnd(5, 30);
    return num(`🎢 ${pick(NAMES)} coboară pe un tobogan cu apă lung de ${b(v * t + ' m')}, cu viteza medie de ${b(v + ' m/s')}. Câte secunde durează coborârea?`, t, `t = d : v = ${v * t} m : ${v} m/s = ${t} s.`, { unit: 's' }); },
  bank([
    mc('Știi viteza și timpul. Cum afli distanța?', 'd = v · t', ['d = v : t', 'd = t : v', 'd = v + t'], 'Acoperă „d” în triunghiul magic: rămân v și t, unul lângă altul → se înmulțesc.', { fig: F.magic('d') }),
    mc('Știi distanța și viteza. Cum afli timpul?', 't = d : v', ['t = d · v', 't = v : d', 't = d − v'], 'Acoperă „t” în triunghiul magic: d rămâne sus, v jos → împărțire.', { fig: F.magic('t') }),
    mc('Știi distanța și timpul. Cum afli viteza?', 'v = d : t', ['v = d · t', 'v = t : d', 'v = d + t'], 'Acoperă „v” în triunghiul magic: d rămâne sus, t jos → împărțire.', { fig: F.magic('v') }),
  ]),
];
const KM = [18, 36, 54, 72, 90, 108, 144];
const v3 = [
  () => { const k = pick(KM); return num(`Transformă ${b(k + ' km/h')} în m/s.`, k / 3.6, `Împărțim la 3,6: ${k} : 3,6 = ${fmt(k / 3.6)} m/s. (De ce? ${k} km = ${k * 1000} m, 1 h = 3600 s → ${k * 1000} : 3600 = ${fmt(k / 3.6)}.)`, { unit: 'm/s' }); },
  () => { const m = pick([5, 10, 15, 20, 25, 30, 2, 4]); return num(`Transformă ${b(m + ' m/s')} în km/h.`, m * 3.6, `Înmulțim cu 3,6: ${m} · 3,6 = ${fmt(m * 3.6)} km/h.`, { unit: 'km/h' }); },
  () => { const m = pick([10, 20, 30]), k = m * 3.6 + pick([-22, -10, 12, 28]), a = `🐆 animalul (${m} m/s)`, c = `🚗 mașina (${k} km/h)`;
    return mc(`Un animal aleargă cu ${m} m/s, iar o mașină merge cu ${k} km/h. Cine este mai rapid?`, m * 3.6 > k ? a : c, [a, c], `Aducem la aceeași unitate: ${m} m/s = ${m} · 3,6 = ${fmt(m * 3.6)} km/h. Comparăm ${fmt(m * 3.6)} km/h cu ${k} km/h.`, { keepOrder: [a, c] }); },
  bank([
    mc('Cum transformi din km/h în m/s?', 'împarți la 3,6', ['înmulțești cu 3,6', 'împarți la 60', 'înmulțești cu 1000'], 'km/h → m/s: ÷ 3,6. Invers, m/s → km/h: × 3,6.'),
    mc('Care viteză este cea mai mare?', '20 m/s', ['36 km/h', '54 km/h', '10 m/s'], '20 m/s = 72 km/h. 10 m/s = 36 km/h. Deci 20 m/s câștigă!'),
    num('Un om merge pe jos cu aproximativ 1 m/s… mai exact 1,5 m/s. Câți km/h înseamnă 1,5 m/s?', 5.4, '1,5 · 3,6 = 5,4 km/h — viteza normală de mers pe jos.', { unit: 'km/h' }),
    mc('Care este unitatea de măsură a vitezei în SI?', 'm/s', ['km/h', 'm', 's/m'], 'În SI: metri pe secundă. În viața de zi cu zi folosim des km/h.'),
  ]),
];
const v4 = [
  () => { const v = pick([50, 100, 150, 200]), T = 5, t = rnd(1, 5);
    return num(`Graficul arată drumul lui ${pick(NAMES)} cu bicicleta. Ce distanță a parcurs după ${b(t + ' min')}?`, v * t, `Urci de la t = ${t} min până la linie, apoi citești în stânga: ${v * t} m.`, { fig: F.graph([[0, 0], [T, v * T]], T, v * T, 'min', 'm', 1, v), unit: 'm' }); },
  () => { const v = pick([2, 3, 4, 5, 6]), T = 10;
    return num('Care este viteza mobilului din grafic, în m/s?', v, `Alegem un punct ușor de citit: la t = 10 s, d = ${v * 10} m. v = ${v * 10} : 10 = ${v} m/s.`, { fig: F.graph([[0, 0], [T, v * T]], T, v * T, 's', 'm', 2, v * 2), unit: 'm/s' }); },
  () => { const a = rnd(2, 3), p = rnd(1, 3), c = 8 - a - p, d1 = 200, D = 400;
    return num('Graficul arată drumul unui copil spre școală. Câte minute a stat pe loc (la semafor)?', p, `Porțiunea ORIZONTALĂ înseamnă că distanța nu se schimbă → stă pe loc. Ține de la minutul ${a} la minutul ${a + p}: ${p} min.`, { fig: F.graph([[0, 0], [a, d1], [a + p, d1], [8, D]], 8, D, 'min', 'm', 1, 100), unit: 'min' }); },
  () => { const a = rnd(2, 4), p = 2, d1 = pick([100, 200, 300]), D = 400;
    return num('Privește graficul. Ce distanță a parcurs în total copilul, în cele 8 minute?', D, `La final (t = 8 min) graficul ajunge la ${D} m.`, { fig: F.graph([[0, 0], [a, d1], [a + p, d1], [8, D]], 8, D, 'min', 'm', 1, 100), unit: 'm' }); },
  bank([
    mc('Pe graficul distanță–timp, o porțiune orizontală înseamnă că mobilul:', 'stă pe loc', ['merge foarte repede', 'merge înapoi', 'accelerează'], 'Timpul trece, dar distanța rămâne aceeași → repaus.', { fig: F.graph([[0, 0], [2, 200], [5, 200], [8, 400]], 8, 400, 'min', 'm', 1, 100) }),
    mc('Pe graficul distanță–timp, o linie mai ÎNCLINATĂ (mai abruptă) înseamnă:', 'viteză mai mare', ['viteză mai mică', 'drum în pantă', 'mai mult timp'], 'Linie abruptă = multă distanță în puțin timp = viteză mare.'),
    mc('Mișcarea rectilinie uniformă înseamnă:', 'mers în linie dreaptă, cu viteză constantă', ['mers în cerc', 'mers din ce în ce mai repede', 'stat pe loc'], 'Rectilinie = linie dreaptă. Uniformă = aceeași viteză tot timpul. Graficul ei este o linie dreaptă.'),
    mc('La mișcarea uniformă, în intervale de timp egale mobilul parcurge:', 'distanțe egale', ['distanțe din ce în ce mai mari', 'distanțe din ce în ce mai mici', 'nicio distanță'], 'Ex.: 5 m în fiecare secundă — ca o bandă rulantă de la aeroport.'),
  ]),
];

const S = (t, h) => ({ t, h });
export const PHYS = {
  id: 'fizica', name: 'Fizică', emoji: '🚀', color: '#19b6ff', color2: '#7ad8ff',
  chapters: [
    { id: 'marimi', name: 'Măsurăm lumea', emoji: '📏', world: 'Laboratorul', lessons: [
      { id: 'l1', title: 'Mărimi fizice și unități', gens: f1, slides: [
        S('Ce este o mărime fizică?', `<p>O <b>mărime fizică</b> este ceva ce poți <b>măsura</b>: lungimea, timpul, masa, temperatura.</p><p>📱 Telefonul tău: lungime 15 cm, masă 180 g, baterie care ține 10 ore. Toate sunt mărimi fizice!</p><div class="ex">măsurătoare = <b>număr</b> + <b>unitate</b><br>12 m ✅ &nbsp;&nbsp; „12” ❌</div><p class="tip">💡 „Am alergat 5” nu spune nimic. 5 metri? 5 kilometri? Unitatea face diferența!</p>`),
        S('Lungimea 📏', `<p>Unitatea în Sistemul Internațional: <b>metrul (m)</b>.</p><div class="ex">1 km = 1000 m<br>1 m = 100 cm<br>1 cm = 10 mm</div><p>🚪 O ușă are cam 2 m înălțime.<br>🏟️ Un teren de fotbal are cam 100 m lungime.<br>🚶 1 km îl mergi pe jos în aproximativ 12 minute.</p>`),
        S('Timpul (durata) ⏱️', `<p>Unitatea în SI: <b>secunda (s)</b>.</p><div class="ex">1 min = 60 s<br>1 h = 60 min = 3600 s</div><p>👁️ O clipire durează cam 0,3 s.<br>🎵 O melodie durează cam 3 minute.<br>🏫 O oră de curs: 50 de minute.</p><p class="tip">💡 Instrumente: lungimea → riglă, ruletă. Timpul → ceas, cronometru.</p>`),
      ] },
    ] },
    { id: 'miscare', name: 'Mișcare și repaus', emoji: '🚌', world: 'Autostrada', lessons: [
      { id: 'l1', title: 'Mișcare, repaus, traiectorie', gens: f2, slides: [
        S('Se mișcă sau nu?', `${F.scene('car')}<p>Mașina se <b>mișcă</b> pentru că își schimbă poziția față de copac. Copacul este <b>reperul</b> (corpul de referință).</p><p>Casa NU își schimbă poziția față de copac → este în <b>repaus</b>.</p><div class="ex"><b>Mișcare</b> = poziția față de reper se schimbă<br><b>Repaus</b> = poziția față de reper rămâne aceeași</div>`),
        S('Totul e relativ!', `${F.scene('bus')}<p>Ești în autobuz, pe scaun. Te miști?</p><p>👉 Față de <b>scaun și șofer</b>: ești în <b>repaus</b> (stai la aceeași distanță de ei).<br>👉 Față de <b>școală și copaci</b>: ești în <b>mișcare</b>.</p><p class="tip">💡 De aceea întrebarea corectă este mereu: „se mișcă <b>față de ce</b>?” Chiar și când dormi, te miști cu Pământul în jurul Soarelui cu 30 km pe secundă!</p>`),
        S('Traiectoria', `${F.scene('ball')}<p><b>Traiectoria</b> este linia pe care se deplasează un corp — ca dâra albă lăsată de avion pe cer ✈️.</p><div class="ex"><b>rectilinie</b> (dreaptă): liftul, o bilă care cade<br><b>curbilinie</b> (curbă): mingea aruncată la coș<br><b>circulară</b>: scaunul din roata mare 🎡</div><p>Corpul care se mișcă se numește <b>mobil</b>.</p>`),
      ] },
      { id: 'l2', title: 'Distanța și durata (ce e Δ?)', gens: f3, slides: [
        S('Distanța parcursă', `${F.road(20, 65)}<p>Pe marginea șoselei sunt <b>borne kilometrice</b>. Mașina trece pe lângă borna 20 și ajunge la borna 65.</p><div class="ex">distanța = unde a ajuns − de unde a plecat<br>= 65 km − 20 km = <b>45 km</b></div>`),
        S('Durata', `<p>🎬 Filmul începe la 17:00 și se termină la 18:45. Cât a durat?</p><div class="ex">durata = ora de sfârșit − ora de început<br>= 18:45 − 17:00 = <b>1 h 45 min</b></div><p>E exact aceeași idee ca la distanță: <b>final minus început</b>.</p>`),
        S('Misteriosul Δ (delta)', `<p>Fizicienii sunt leneși 😄 și scriu „cât s-a schimbat” cu un singur semn: <b>Δ</b> (litera grecească delta).</p><div class="ex"><b>Δd</b> = d<sub>final</sub> − d<sub>inițial</sub> → distanța parcursă<br><b>Δt</b> = t<sub>final</sub> − t<sub>inițial</sub> → durata</div><p class="tip">💡 Când vezi Δ, citește „diferența”. Δt = 20 s înseamnă pur și simplu „au trecut 20 de secunde”. Nimic înfricoșător!</p><p>În unele caiete vei vedea x în loc de d (x<sub>i</sub>, x<sub>f</sub>): x este <b>poziția</b>, adică numărul de pe bornă.</p>`),
      ] },
    ] },
    { id: 'viteza', name: 'Viteza', emoji: '⚡', world: 'Circuitul de Curse', lessons: [
      { id: 'l1', title: 'Viteza medie', gens: v1, slides: [
        S('Cine e mai rapid?', `${F.scene('race')}<p>Ghepardul, biciclistul și țestoasa pornesc deodată. După 10 secunde, ghepardul e cel mai departe → este cel mai <b>rapid</b>.</p><p><b>Viteza</b> ne spune <b>ce distanță parcurgi în fiecare unitate de timp</b> (într-o secundă sau într-o oră).</p>`),
        S('Cum o calculăm', `<div class="ex big">viteza = distanța : timp<br>v = ${'<span class="frac"><span>d</span><span>t</span></span>'}</div><p>🚗 Mașina parcurge 120 km în 2 ore:<br>v = 120 km : 2 h = <b>60 km/h</b><br>„60 de kilometri <b>pe</b> oră” = în fiecare oră, câte 60 km.</p><p>🏃 Alergi 100 m în 20 s: v = 100 : 20 = <b>5 m/s</b>.</p>`),
        S('De ce „medie”?', `<p>Pe drumul spre mare, mașina nu merge tot timpul la fel: stă la semafor, depășește, oprești la benzinărie ⛽.</p><p><b>Viteza medie</b> ia în calcul <b>tot drumul și tot timpul</b>, inclusiv pauzele:</p><div class="ex">v<sub>medie</sub> = distanța totală : timpul total</div><p class="tip">💡 Câteva viteze: melc 🐌 0,001 m/s · om pe jos 🚶 5 km/h · bicicletă 🚴 20 km/h · ghepard 🐆 110 km/h · avion ✈️ 900 km/h.</p>`),
      ] },
      { id: 'l2', title: 'Aflăm distanța și timpul', gens: v2, slides: [
        S('Triunghiul magic', `${F.magic()}<p>Acoperă cu degetul ce vrei să afli:</p><div class="ex">acoperi <b>d</b> → rămâne v · t → <b>d = v · t</b><br>acoperi <b>v</b> → rămâne d peste t → <b>v = d : t</b><br>acoperi <b>t</b> → rămâne d peste v → <b>t = d : v</b></div>`),
        S('Exemple din viața reală', `<p>🚆 Trenul merge cu 80 km/h timp de 3 ore. Cât parcurge?<br><b>d = 80 · 3 = 240 km</b></p><p>🚴 Ai 30 km până la bunici și pedalezi cu 15 km/h. Cât durează?<br><b>t = 30 : 15 = 2 h</b></p><p class="tip">💡 Atenție la unități! Dacă viteza e în km/h, timpul trebuie să fie în ore. 30 de minute = 0,5 h.</p>`),
      ] },
      { id: 'l3', title: 'km/h ↔ m/s', gens: v3, slides: [
        S('Două unități pentru viteză', `<p>Vitezometrul mașinii arată <b>km/h</b>. La ora de sport, alergarea se măsoară în <b>m/s</b>. Cum le comparăm?</p><div class="ex big">km/h → m/s : <b>împarți la 3,6</b><br>m/s → km/h : <b>înmulțești cu 3,6</b></div>`),
        S('De unde vine 3,6?', `<p>36 km/h înseamnă 36 km într-o oră.</p><div class="ex">36 km = 36 000 m<br>1 h = 3600 s<br>36 000 m : 3600 s = <b>10 m/s</b></div><p>Deci 36 km/h = 10 m/s → am împărțit la 3,6.</p><p class="tip">💡 De reținut: 36 km/h = 10 m/s · 72 km/h = 20 m/s · 18 km/h = 5 m/s.</p>`),
      ] },
      { id: 'l4', title: 'Graficul mișcării', gens: v4, slides: [
        S('Mișcarea rectilinie uniformă', `<p>Pe banda rulantă de la aeroport 🛄 înaintezi în linie dreaptă, mereu la fel de repede. Asta este <b>mișcarea rectilinie uniformă</b>: viteză <b>constantă</b>.</p><div class="ex">în fiecare secundă → aceeași distanță<br>1 s → 2 m · 2 s → 4 m · 3 s → 6 m</div>`),
        S('Povestea din grafic', `${F.graph([[0, 0], [3, 200], [5, 200], [8, 400]], 8, 400, 'min', 'm', 1, 100)}<p>Pe orizontală: <b>timpul</b>. Pe verticală: <b>distanța</b>.</p><p>📈 Linia urcă → copilul merge.<br>➖ Linia e orizontală (min 3–5) → stă pe loc la semafor 🚦.<br>⛰️ Cu cât linia e mai abruptă, cu atât viteza e mai mare.</p>`),
      ] },
    ] },
  ],
};
