// Avatar original din blocuri 3D + catalogul magazinului
export const ITEMS = [
  // piele
  ...['#ffd9b3', '#f1c27d', '#c68642', '#8d5524', '#ffe14d', '#9be564', '#8ecbff'].map((v, i) => ({ id: 'skin' + i, type: 'skin', v, price: i < 4 ? 0 : 40, name: ['Deschis', 'Auriu', 'Bronz', 'Ciocolatiu', 'Galben', 'Verde zombi', 'Albastru gheață'][i] })),
  // păr
  { id: 'hair_short', type: 'hair', v: { s: 'short', c: '#6b4226' }, name: 'Scurt șaten', price: 0 },
  { id: 'hair_spiky', type: 'hair', v: { s: 'spiky', c: '#f2c14e' }, name: 'Țepos blond', price: 0 },
  { id: 'hair_black', type: 'hair', v: { s: 'emo', c: '#23233a' }, name: 'Breton negru', price: 0 },
  { id: 'hair_long', type: 'hair', v: { s: 'long', c: '#ff6fa5' }, name: 'Lung roz', price: 60 },
  { id: 'hair_mohawk', type: 'hair', v: { s: 'mohawk', c: '#19b6ff' }, name: 'Creastă albastră', price: 80 },
  { id: 'hair_fire', type: 'hair', v: { s: 'spiky', c: '#ff5a1f' }, name: 'Flacără', price: 120 },
  // fețe
  { id: 'face_smile', type: 'face', v: 'smile', name: 'Zâmbet', price: 0 },
  { id: 'face_happy', type: 'face', v: 'happy', name: 'Fericit', price: 0 },
  { id: 'face_wink', type: 'face', v: 'wink', name: 'Șmecher', price: 40 },
  { id: 'face_cool', type: 'face', v: 'cool', name: 'Ochelari cool', price: 80 },
  { id: 'face_ninja', type: 'face', v: 'ninja', name: 'Mască ninja', price: 90 },
  { id: 'face_robot', type: 'face', v: 'robot', name: 'Robot', price: 100 },
  { id: 'face_star', type: 'face', v: 'star', name: 'Ochi de stea', price: 120 },
  // pălării
  { id: 'hat_cap', type: 'hat', v: 'cap', name: 'Șapcă', price: 50 },
  { id: 'hat_ears', type: 'hat', v: 'ears', name: 'Urechi de pisică', price: 70 },
  { id: 'hat_phones', type: 'hat', v: 'phones', name: 'Căști gaming', price: 90 },
  { id: 'hat_wizard', type: 'hat', v: 'wizard', name: 'Pălărie de vrăjitor', price: 150 },
  { id: 'hat_crown', type: 'hat', v: 'crown', name: 'Coroană', price: 250 },
  // tricouri și costume
  ...[['#7c4dff', 'Violet', 0], ['#19b6ff', 'Albastru', 0], ['#22c55e', 'Verde', 0], ['#ff5c8a', 'Roz', 0], ['#ff8a00', 'Portocaliu', 30], ['#1f2340', 'Negru', 60], ['#ffd400', 'Auriu', 120]].map(([v, name, price], i) => ({ id: 'shirt' + i, type: 'shirt', v, name, price })),
  { id: 'fit_jersey', type: 'shirt', v: '#e63946', d: 'jersey', name: 'Tricou de fotbalist', price: 90 },
  { id: 'fit_hoodie', type: 'shirt', v: '#3d4a6b', d: 'hoodie', name: 'Hanorac', price: 90 },
  { id: 'fit_astro', type: 'shirt', v: '#eef1f7', d: 'astro', name: 'Costum de astronaut', price: 180 },
  { id: 'fit_armor', type: 'shirt', v: '#9aa3b5', d: 'armor', name: 'Armură de cavaler', price: 220 },
  { id: 'emb_star', type: 'emblem', v: 'star', name: 'Stea', price: 50 },
  { id: 'emb_bolt', type: 'emblem', v: 'bolt', name: 'Fulger', price: 50 },
  { id: 'emb_heart', type: 'emblem', v: 'heart', name: 'Inimă', price: 50 },
  { id: 'emb_pi', type: 'emblem', v: 'pi', name: 'Pi', price: 80 },
  // pantaloni
  ...[['#2b3a67', 'Blugi', 0], ['#3d3d3d', 'Negri', 0], ['#8b5e3c', 'Maro', 20], ['#e63946', 'Roșii', 40], ['#00b894', 'Turcoaz', 40]].map(([v, name, price], i) => ({ id: 'pants' + i, type: 'pants', v, name, price })),
  // în spate
  { id: 'back_pack', type: 'back', v: 'pack', name: 'Ghiozdan', price: 60 },
  { id: 'back_cape', type: 'back', v: 'cape', name: 'Pelerină de erou', price: 110 },
  { id: 'back_sword', type: 'back', v: 'sword', name: 'Sabie', price: 140 },
  { id: 'back_wings', type: 'back', v: 'wings', name: 'Aripi', price: 200 },
  { id: 'back_jet', type: 'back', v: 'jet', name: 'Jetpack', price: 260 },
  // companioni
  { id: 'pet_slime', type: 'pet', v: 'slime', name: 'Slime', price: 100 },
  { id: 'pet_dog', type: 'pet', v: 'dog', name: 'Cățel-cub', price: 140 },
  { id: 'pet_dragon', type: 'pet', v: 'dragon', name: 'Dragonel', price: 300 },
];
export const TYPES = [['hat', 'Pălării'], ['hair', 'Păr'], ['face', 'Față'], ['shirt', 'Ținută'], ['emblem', 'Emblemă'], ['back', 'Spate'], ['pet', 'Companion'], ['pants', 'Pantaloni'], ['skin', 'Piele']];
export const OPTIONAL = ['hat', 'hair', 'pet', 'emblem', 'back'];
export const defaultAvatar = () => ({ skin: 'skin0', hair: 'hair_short', shirt: 'shirt0', pants: 'pants0', face: 'face_smile', hat: null, pet: null, emblem: null, back: null });
const item = id => ITEMS.find(i => i.id === id);
const val = id => item(id)?.v;
const dark = (hex, k = .75) => '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const lite = (hex, k = .35) => '#' + [1, 3, 5].map(i => { const v = parseInt(hex.slice(i, i + 2), 16); return Math.round(v + (255 - v) * k).toString(16).padStart(2, '0'); }).join('');

/* Bloc 3D: față + capac + lateral, cu lumină de sus */
const DX = 9, DY = -7;
let gid = 0;
function box(x, y, w, h, c, rx = 3) {
  const id = 'g' + (gid++), ln = dark(c, .55);
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lite(c, .22)}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${dark(c, .86)}"/></linearGradient></defs>
  <path d="M${x + 1} ${y} l${DX} ${DY} h${w - 1} l${-DX} ${-DY}z" fill="${lite(c, .45)}" stroke="${ln}" stroke-width=".9" stroke-linejoin="round"/>
  <path d="M${x + w} ${y + 1} l${DX} ${DY} v${h - 2} l${-DX} ${-DY}z" fill="${dark(c, .66)}" stroke="${ln}" stroke-width=".9" stroke-linejoin="round"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#${id})" stroke="${ln}" stroke-width=".9"/>
  <rect x="${x + 2.5}" y="${y + 2.5}" width="${w - 5}" height="${Math.min(5, h / 4)}" rx="2" fill="#fff" opacity=".16"/>`;
}
const INK = '#23254a';
const eyes = `<rect x="45" y="22" width="9" height="12" rx="4" fill="${INK}"/><rect x="66" y="22" width="9" height="12" rx="4" fill="${INK}"/><circle cx="51.500" cy="25.500" r="1.800" fill="#fff"/><circle cx="72.500" cy="25.500" r="1.800" fill="#fff"/>`;
const starP = (cx, cy, r) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; d += (i ? 'L' : 'M') + (cx + q * Math.cos(a)).toFixed(1) + ' ' + (cy + q * Math.sin(a)).toFixed(1); } return d + 'z'; };
const FACES = {
  smile: `${eyes}<path d="M48 40 q12 9 24 0" stroke="${INK}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`,
  happy: `<path d="M44 30 q5 -7 10 0 M66 30 q5 -7 10 0" stroke="${INK}" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M48 38 h24 a12 9 0 0 1 -24 0z" fill="${INK}"/><path d="M54 44 q6 -4 12 0" fill="#ff6b81"/>`,
  wink: `<rect x="45" y="22" width="9" height="12" rx="4" fill="${INK}"/><circle cx="51.500" cy="25.500" r="1.800" fill="#fff"/><path d="M65 29 h11" stroke="${INK}" stroke-width="3.500" stroke-linecap="round"/><path d="M50 40 q12 8 22 -2" stroke="${INK}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`,
  cool: `<path d="M38 22 h44 v6 a9 9 0 0 1 -18 2 l-2 -3 h-4 l-2 3 a9 9 0 0 1 -18 -2z" fill="#16172e"/><path d="M43 24 l7 6 M67 24 l7 6" stroke="#fff" stroke-width="2" opacity=".45"/><path d="M50 43 q10 6 20 0" stroke="${INK}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`,
  ninja: `<rect x="33.500" y="17" width="53" height="18" fill="#1b1c33"/><path d="M43 24 l12 3 l-1 5 l-11 -3z M77 24 l-12 3 l1 5 l11 -3z" fill="#fff"/><circle cx="50" cy="28" r="2" fill="${INK}"/><circle cx="70" cy="28" r="2" fill="${INK}"/><path d="M87 20 l9 -7 v14 l-9 7z" fill="#111225"/><path d="M52 43 h16" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
  robot: `<rect x="42" y="20" width="14" height="13" rx="2" fill="#16172e"/><rect x="64" y="20" width="14" height="13" rx="2" fill="#16172e"/><rect x="45" y="23" width="8" height="7" fill="#3df2ff"/><rect x="67" y="23" width="8" height="7" fill="#3df2ff"/><rect x="46" y="39" width="28" height="8" rx="2" fill="#16172e"/><path d="M53 39v8M60 39v8M67 39v8" stroke="#3df2ff" stroke-width="1.500"/>`,
  star: `<path d="${starP(49.5, 28, 8)}" fill="#ffc531" stroke="#c98a00" stroke-width="1"/><path d="${starP(70.5, 28, 8)}" fill="#ffc531" stroke="#c98a00" stroke-width="1"/><path d="M50 40 h20 a10 8 0 0 1 -20 0z" fill="${INK}"/>`,
};

/* Păr: capac + breton + lateral, ca să aibă volum */
function hair(h) {
  if (!h) return '';
  const c = h.c, d = dark(c, .68), l = lite(c, .3), ln = dark(c, .5);
  const top = `<path d="M32 9 l10 -9 h55 l-9 9z" fill="${l}" stroke="${ln}" stroke-width=".9" stroke-linejoin="round"/>`;
  const side = len => `<path d="M87 9 l10 -9 v${len} l-10 8z" fill="${d}" stroke="${ln}" stroke-width=".9" stroke-linejoin="round"/>`;
  const fringe = { short: 'M32 8 h56 v8 l-8 -3 l-7 5 l-7 -5 l-7 5 l-7 -5 l-7 5 l-6 -5 l-7 3z', spiky: 'M32 8 h56 v9 l-9 -5 l-5 8 l-7 -8 l-7 8 l-7 -8 l-7 8 l-5 -8 l-9 5z', emo: 'M32 8 h56 v8 l-12 3 l-12 8 l-14 4 l-18 -1z', long: 'M32 8 h56 v10 q-28 -9 -56 0z', mohawk: '' }[h.s];
  let extra = '';
  if (h.s === 'spiky') extra = `<path d="M40 2 l4 -13 l7 11 l6 -15 l7 14 l7 -14 l6 14 l8 -11 l2 14z" fill="${c}" stroke="${ln}" stroke-width=".9" stroke-linejoin="round"/><path d="M50 0 l7 -15 l3 8z M71 -1 l6 -12 l2 7z" fill="${l}"/>`;
  if (h.s === 'long') extra = `<path d="M29 9 h8 v42 q-4 4 -8 0z" fill="${c}" stroke="${ln}" stroke-width=".9"/><path d="M87 9 l10 -9 v46 q-5 8 -10 6z" fill="${d}" stroke="${ln}" stroke-width=".9"/>`;
  if (h.s === 'mohawk') return `<path d="M52 8 l9 -7 h14 l-9 7z" fill="${l}"/><path d="M53 8 q-2 -22 10 -26 q14 2 11 19 l-8 7z" fill="${c}" stroke="${ln}" stroke-width=".9" stroke-linejoin="round"/><path d="M66 8 l8 -7 q3 -15 -11 -19 q9 8 3 26z" fill="${d}"/>`;
  return top + side(h.s === 'emo' ? 20 : 14) + extra + `<path d="${fringe}" fill="${c}" stroke="${ln}" stroke-width=".9" stroke-linejoin="round"/><path d="M38 10.500 h30" stroke="#fff" stroke-width="2" opacity=".22" stroke-linecap="round"/>`;
}

const HATS = {
  cap: `<path d="M41 4 a26 21 0 0 1 56 -3 l-9 8z" fill="#9c1522"/><path d="M32 12 a28 23 0 0 1 56 0 v3 h-56z" fill="#e63946" stroke="#8f121f" stroke-width=".9"/><path d="M38 6 q10 -12 26 -10" stroke="#fff" stroke-width="2.500" opacity=".3" fill="none" stroke-linecap="round"/><path d="M56 12 h42 q8 1 8 5 q0 4 -8 4 h-42z" fill="#b81f2d" stroke="#8f121f" stroke-width=".9"/><circle cx="60" cy="-10" r="3.200" fill="#b81f2d"/>`,
  ears: `<path d="M35 10 l3 -19 l16 12z M87 9 l1 -19 l-17 12z" fill="#3a3a52" stroke="#1d1d30" stroke-width=".9" stroke-linejoin="round"/><path d="M39 6 l2 -10 l8 6z M84 5 l1 -10 l-9 6z" fill="#ff9eb5"/>`,
  phones: `<path d="M31 30 a29 31 0 0 1 58 0" stroke="#16172e" stroke-width="7" fill="none"/><path d="M33 24 a27 27 0 0 1 20 -19" stroke="#fff" stroke-width="2" opacity=".3" fill="none"/>${''}<g>${box(22, 22, 12, 22, '#00d695', 4)}</g><g>${box(85, 22, 12, 22, '#00d695', 4)}</g><path d="M27 44 q0 11 15 11" stroke="#16172e" stroke-width="3" fill="none"/><circle cx="44" cy="55" r="3.500" fill="#16172e"/>`,
  wizard: `<ellipse cx="65" cy="10" rx="40" ry="8" fill="#3a1a99" stroke="#27106e" stroke-width=".9"/><path d="M62 -34 l24 42 q-22 7 -46 0z" fill="#5b2be0" stroke="#27106e" stroke-width=".9" stroke-linejoin="round"/><path d="M62 -34 l24 42 q-8 2.500 -16 3z" fill="#4520b0"/><path d="M41 6 q22 7 44 0 l2 4 q-24 8 -48 0z" fill="#ffd400"/><path d="${starP(58, -8, 7)}" fill="#ffd400"/>`,
  crown: `<path d="M44 7 v-18 l12 9 l12 -14 l12 14 l12 -9 v18z" fill="#c98a00"/><path d="M35 14 v-19 l13 9 l12 -15 l12 15 l13 -9 v19z" fill="#ffd400" stroke="#b37d00" stroke-width="1.200" stroke-linejoin="round"/><path d="M35 14 h50 v-5 h-50z" fill="#f2b600"/><path d="M39 2 l7 5" stroke="#fff" stroke-width="2" opacity=".5" stroke-linecap="round"/><circle cx="60" cy="4" r="3.800" fill="#ff5c8a" stroke="#b02a58" stroke-width=".8"/><circle cx="44" cy="6" r="2.600" fill="#19b6ff"/><circle cx="76" cy="6" r="2.600" fill="#19b6ff"/>`,
};
const EMB = {
  star: `<path d="${starP(60, 80, 12)}" fill="#fff" opacity=".92"/>`,
  bolt: `<path d="M64 66 l-13 17 h8 l-3 13 l13 -17 h-8z" fill="#ffe14d" stroke="#c98a00" stroke-width=".8"/>`,
  heart: `<path d="M60 94 c-18 -12 -14 -26 -5 -26 c3 0 5 2 5 4 c0 -2 2 -4 5 -4 c9 0 13 14 -5 26z" fill="#fff" opacity=".92"/>`,
  pi: `<text x="60" y="92" font-size="28" font-weight="900" fill="#fff" text-anchor="middle" font-family="Georgia,serif">π</text>`,
};
/* Detalii de costum, desenate peste tors */
const FITS = {
  jersey: `<path d="M40 57 v47 M50 57 v47 M70 57 v47 M80 57 v47" stroke="#fff" stroke-width="4" opacity=".85"/><rect x="50" y="66" width="20" height="24" rx="3" fill="#e63946"/><text x="60" y="86" font-size="19" font-weight="900" fill="#fff" text-anchor="middle" font-family="Arial Black,Arial,sans-serif">10</text>`,
  hoodie: `<path d="M44 56 q16 16 32 0" fill="none" stroke="#252e47" stroke-width="5"/><path d="M54 62 v14 M66 62 v14" stroke="#fff" stroke-width="2" stroke-linecap="round"/><circle cx="54" cy="77" r="1.800" fill="#fff"/><circle cx="66" cy="77" r="1.800" fill="#fff"/><path d="M42 84 h36 l4 12 h-44z" fill="#2c3653" stroke="#1d2439" stroke-width=".9" stroke-linejoin="round"/>`,
  astro: `<rect x="41" y="64" width="38" height="24" rx="4" fill="#cfd6e6" stroke="#8792ab" stroke-width="1"/><rect x="45" y="68" width="14" height="9" rx="2" fill="#19b6ff"/><circle cx="66" cy="72" r="3" fill="#ff4d5e"/><circle cx="74" cy="72" r="3" fill="#22c55e"/><path d="M45 82 h30" stroke="#8792ab" stroke-width="2.500" stroke-linecap="round"/><path d="M30.500 94 h59" stroke="#ff8a00" stroke-width="3"/>`,
  armor: `<path d="M36 60 h48 l-4 22 q-20 12 -40 0z" fill="#c3cad8" stroke="#5f6878" stroke-width="1.200" stroke-linejoin="round"/><path d="M60 60 v29" stroke="#5f6878" stroke-width="1.200"/><path d="M40 64 q9 6 18 2" stroke="#fff" stroke-width="2" opacity=".6" fill="none" stroke-linecap="round"/><circle cx="42" cy="64" r="1.600" fill="#5f6878"/><circle cx="78" cy="64" r="1.600" fill="#5f6878"/><rect x="30.500" y="93" width="59" height="6" fill="#7a5a1e"/><rect x="55" y="91.500" width="10" height="9" rx="2" fill="#ffd400" stroke="#b37d00" stroke-width=".8"/>`,
};
/* Obiecte purtate în spate: { b: în spatele corpului, f: peste tors } */
const BACKS = {
  pack: { b: `<g transform="translate(9 -7)">${box(26, 50, 70, 54, '#ff8a00', 8)}<rect x="48" y="44" width="26" height="8" rx="4" fill="none" stroke="#c96a00" stroke-width="3"/></g>`, f: `<rect x="37" y="56.500" width="7" height="40" rx="3" fill="#c96a00"/><rect x="76" y="56.500" width="7" height="40" rx="3" fill="#c96a00"/>` },
  cape: { b: `<path d="M34 56 h62 l14 74 q-44 14 -90 0z" fill="#e01e37" stroke="#8f121f" stroke-width="1" stroke-linejoin="round"/><path d="M90 58 l14 72 q-8 3 -14 4z" fill="#b3142a"/>`, f: `<path d="M34 56 h52 l-3 6 h-46z" fill="#e01e37" stroke="#8f121f" stroke-width=".9"/><circle cx="60" cy="59" r="3.200" fill="#ffd400"/>` },
  sword: { b: `<g transform="rotate(35 100 60)"><path d="M96.500 0 l3.500 -9 l3.500 9 v40 h-7z" fill="#dfe5f0" stroke="#7c8799" stroke-width="1" stroke-linejoin="round"/><path d="M100 -4 v44" stroke="#fff" stroke-width="1.500" opacity=".8"/><rect x="88" y="38" width="24" height="6" rx="2" fill="#ffd400" stroke="#b37d00" stroke-width=".9"/><rect x="97" y="44" width="6" height="14" rx="2" fill="#7a4a21"/></g>`, f: `<path d="M34 96 l52 -38" stroke="#7a4a21" stroke-width="5" stroke-linecap="round"/>` },
  wings: { b: `<g class="wing-l"><path d="M34 66 q-34 -36 -44 -8 q8 0 10 8 q8 -2 10 8 q10 -2 12 8 q8 -4 12 -2z" fill="#fff" stroke="#8f9cc9" stroke-width="1.600" stroke-linejoin="round"/></g><g class="wing-r"><path d="M96 62 q34 -38 46 -10 q-8 0 -10 8 q-8 -2 -10 8 q-10 -2 -12 8 q-8 -4 -14 -2z" fill="#e6ebff" stroke="#8f9cc9" stroke-width="1.600" stroke-linejoin="round"/></g>`, f: '' },
  jet: { b: `<g class="flame"><path d="M22 100 q8 24 0 36 q-10 -12 -3 -36z M100 96 q8 24 0 36 q-10 -12 -3 -36z" fill="#ff8a00"/><path d="M22 100 q4 13 0 22 q-5 -9 -1 -22z M100 96 q4 13 0 22 q-5 -9 -1 -22z" fill="#ffe14d"/></g>${box(12, 36, 20, 66, '#aab3c5', 9)}${box(90, 32, 20, 66, '#aab3c5', 9)}<rect x="12" y="36" width="20" height="9" rx="4" fill="#ff4d5e"/><rect x="90" y="32" width="20" height="9" rx="4" fill="#ff4d5e"/>`, f: `<rect x="37" y="56.500" width="6" height="40" rx="3" fill="#5f6878"/><rect x="77" y="56.500" width="6" height="40" rx="3" fill="#5f6878"/><rect x="37" y="74" width="46" height="5" rx="2" fill="#5f6878"/>` },
};
const PETS = {
  slime: () => `<g class="pet">${box(104, 122, 22, 18, '#5fd65f', 7)}<circle cx="111" cy="130" r="2.400" fill="#16172e"/><circle cx="119" cy="130" r="2.400" fill="#16172e"/><circle cx="111.800" cy="129.200" r=".800" fill="#fff"/><circle cx="119.800" cy="129.200" r=".800" fill="#fff"/><path d="M112 135 q3 2.500 6 0" stroke="#16172e" stroke-width="1.500" fill="none" stroke-linecap="round"/></g>`,
  dog: () => `<g class="pet">${box(104, 136, 6, 6, '#8b5a2b', 1)}${box(117, 136, 6, 6, '#8b5a2b', 1)}${box(103, 124, 21, 13, '#c98b4e', 3)}${box(105, 109, 18, 16, '#dba66a', 4)}<rect x="103" y="107" width="5" height="9" rx="2" fill="#7a4a21"/><rect x="120" y="107" width="5" height="9" rx="2" fill="#7a4a21"/><circle cx="110.500" cy="116" r="1.800" fill="#16172e"/><circle cx="117.500" cy="116" r="1.800" fill="#16172e"/><rect x="112" y="119" width="4" height="3" rx="1.200" fill="#16172e"/><path d="M114 122 v2" stroke="#ff6b81" stroke-width="2.500" stroke-linecap="round"/></g>`,
  dragon: () => `<g class="pet"><path d="M103 124 l-11 -11 l13 3z M126 122 l13 -9 l-12 1z" fill="#ff8a00" stroke="#b35600" stroke-width=".9" stroke-linejoin="round"/>${box(103, 116, 23, 25, '#f04444', 6)}<path d="M107 116 l3 -8 l4 8z M116 116 l3 -8 l4 8z" fill="#ffd400" stroke="#b37d00" stroke-width=".8"/><circle cx="110" cy="126" r="2.600" fill="#fff"/><circle cx="119" cy="126" r="2.600" fill="#fff"/><circle cx="110.500" cy="126.500" r="1.300" fill="#16172e"/><circle cx="119.500" cy="126.500" r="1.300" fill="#16172e"/><path d="M110 134 q4.500 3 9 0" stroke="#16172e" stroke-width="1.600" fill="none" stroke-linecap="round"/><rect x="108" y="136" width="13" height="4" rx="2" fill="#ffd9a0"/></g>`,
};
const arm = (x, skin, shirt) => box(x, 82, 18, 22, skin) + box(x, 58, 18, 25, shirt);
const leg = (x, pants) => box(x, 130, 26, 10, dark(pants, .5)) + box(x, 104, 26, 27, pants);

export function avatarSVG(cfg = {}, cls = '') {
  const a = { ...defaultAvatar(), ...cfg };
  const skin = val(a.skin) || '#ffd9b3', shirt = val(a.shirt) || '#7c4dff', pants = val(a.pants) || '#2b3a67';
  const back = BACKS[val(a.back)], pet = PETS[val(a.pet)], fit = FITS[item(a.shirt)?.d];
  return `<svg class="avatar ${cls}" viewBox="-14 -38 160 186" xmlns="http://www.w3.org/2000/svg">
  <ellipse class="av-shadow" cx="66" cy="141" rx="46" ry="6" fill="#000" opacity=".16"/>
  <g class="av-body">
    ${back?.b || ''}
    <g class="av-leg-l">${leg(32, pants)}</g><g class="av-leg-r">${leg(62, pants)}</g>
    <g class="av-arm-l">${arm(10, skin, shirt)}</g>
    ${box(30, 56, 60, 49, shirt, 4)}
    <rect x="30.500" y="96" width="59" height="8.500" rx="3" fill="${dark(shirt, .72)}" opacity=".85"/>
    <path d="M48 56 q12 9 24 0z" fill="${skin}" stroke="${dark(shirt, .55)}" stroke-width=".9"/>
    ${fit || ''}${EMB[val(a.emblem)] || ''}${back?.f || ''}
    <g class="av-arm-r">${arm(92, skin, shirt)}</g>
    <g class="av-head">${box(33, 8, 54, 46, skin, 6)}
    <ellipse cx="42" cy="38" rx="4.500" ry="2.800" fill="#ff7b8a" opacity=".28"/><ellipse cx="78" cy="38" rx="4.500" ry="2.800" fill="#ff7b8a" opacity=".28"/>
    ${FACES[val(a.face)] || FACES.smile}${hair(val(a.hair))}<g transform="translate(4 -3)">${HATS[val(a.hat)] || ''}</g></g>
  </g>${pet ? pet() : ''}</svg>`;
}
