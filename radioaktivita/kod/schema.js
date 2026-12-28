import { NB, cislo, shluk, protony, PREMENY, NUKLIDY, KDY, PORADI, JADER, KONEC, podil, zbyva, LATKY, projde, STARI_MAX, zbylyUhlik, OTZI, DAVKY, doba } from './vypocet.js';

const f1 = (x) => (+x).toFixed(1), rada = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const INK = '#15233b', KLAD = 'var(--kladny)', ZAP = 'var(--zaporny)', NEU = '#97a3af', GAMA = 'var(--gama)', NEUT = 'var(--neutron)', JAD = 'var(--jadro)', SED = '#5d6873';
const svg = (w, h, popis, obsah, trida = '') => `<svg class="schema ${trida}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${popis}" style="overflow:hidden">${obsah}</svg>`;
const cara = (d, b = INK, w = 6, dal = '') => `<path d="${d}" fill="none" stroke="${b}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${dal}/>`;
const tvar = (d, vypln, obrys = 'none', w = 4) => `<path d="${d}" fill="${vypln}" stroke="${obrys}" stroke-width="${w}" stroke-linejoin="round"/>`;
const kruh = (x, y, r, b, obrys = 'none', w = 3) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${b}" stroke="${obrys}" stroke-width="${w}"/>`;
const text = (x, y, t, b = INK, a = 'middle', dal = '') => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" fill="${b}" ${dal}>${t}</text>`;
const kulka = (x, y, r, b, zn = '') => `<g>${kruh(x, y, r, b, '#fff', Math.max(0.8, r * 0.07))}${kruh(x - r * 0.32, y - r * 0.34, r * 0.3, 'rgb(255 255 255 / .35)')}${zn ? cara(`M${f1(x - r * 0.42)} ${f1(y)}h${f1(r * 0.84)}${zn === '+' ? `M${f1(x)} ${f1(y - r * 0.42)}v${f1(r * 0.84)}` : ''}`, '#fff', r * 0.2) : ''}</g>`;
const vlnka = (x, y, L, a, n, b, w = 5) => { let d = `M${x} ${y}`; for (let i = 0; i < n * 2; i++) d += `q${f1(L / n / 4)} ${i % 2 ? a : -a} ${f1(L / n / 2)} 0`; return cara(d, b, w); };
const hrot = (x, y, u, b, v = 1) => `<path d="M0 0L${-18 * v} ${-10 * v}V${10 * v}Z" fill="${b}" transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(u)})"/>`;
const sipka = (x1, y1, x2, y2, b = INK, w = 5, v = 1) => { const u = Math.atan2(y2 - y1, x2 - x1); return `${cara(`M${f1(x1)} ${f1(y1)}L${f1(x2 - 15 * v * Math.cos(u))} ${f1(y2 - 15 * v * Math.sin(u))}`, b, w)}${hrot(x2, y2, (u * 180) / Math.PI, b, v)}`; };
// jádro z kuliček, dál od nás kreslené dřív
export function jadro2d(x, y, p, n, r, znaky = r > 12) { const b = shluk(p + n), je = protony(p, n); return b.map((q, i) => [q, je[i]]).sort((a, c) => a[0][2] - c[0][2]).map(([q, pr]) => kulka(x + 2 * r * q[0], y - 2 * r * q[1], r, pr ? KLAD : NEU, pr && znaky ? '+' : '')).join(''); }
// trojlístek: střed a tři listy po 60°, jeden míří dolů
const trojlist = (x, y, r, b = INK) => `${kruh(x, y, r, b)}${rada(3, (i) => { const a = ((90 + i * 120 - 30) * Math.PI) / 180, c = ((90 + i * 120 + 30) * Math.PI) / 180, m = 1.5 * r, R = 5 * r, bod = (q, u) => `${f1(x + q * Math.cos(u))} ${f1(y + q * Math.sin(u))}`; return `<path d="M${bod(m, a)}L${bod(R, a)}A${f1(R)} ${f1(R)} 0 0 1 ${bod(R, c)}L${bod(m, c)}A${f1(m)} ${f1(m)} 0 0 0 ${bod(m, a)}Z" fill="${b}"/>`; })}`;
export const znacka = () => svg(300, 270, 'Výstražná značka: černý trojlístek na žlutém trojúhelníku', `<path d="M150 24L280 246H20Z" fill="#ffd21f" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/>${trojlist(150, 172, 10.5)}`);

// ---------- 1 co je kolem nás radioaktivní ----------
const hlasic = `<path d="M10 24H290" stroke="#c3ccd6" stroke-width="10"/>${tvar('M88 30H212L200 74Q150 92 100 74Z', '#f4f6f8', '#8b98a6')}${rada(5, (i) => cara(`M${112 + i * 19} 52v14`, '#8b98a6', 5))}${kruh(196, 46, 6, '#e23b2e')}${rada(3, (i) => cara(`M${104 + i * 46} 196q-22 -18 0 -36t0 -36q-10 -9 -4 -18`, '#a3adb8', 9, 'opacity=".75"'))}`;
export const VECI = {
  banan: svg(300, 210, 'Banán', `${tvar('M62 40Q52 150 150 178Q226 196 258 150Q262 138 252 134Q196 150 146 118Q104 90 92 38Q90 26 76 24Q64 26 62 40Z', '#f6cc35', '#a97a0c')}${tvar('M64 34L62 14H86L90 34Z', '#6d4d12')}${tvar('M250 132Q266 134 262 150L252 156Z', '#6d4d12')}${cara('M78 50Q82 126 158 152Q206 166 240 152', '#d9a61d', 5)}`),
  zula: svg(300, 210, 'Kámen ze žuly', `${tvar('M34 172L56 92L118 42L196 36L254 88L272 160L228 190H70Z', '#b9b6b4', '#67625f')}${tvar('M118 42L140 100L56 92Z M140 100L196 36L254 88Z M140 100L160 190H228L254 88Z', '#c9c6c3')}${rada(46, (i) => { const q = (n) => { const s = Math.sin(i * n + 1.7) * 43758.5453; return s - Math.floor(s); }, x = 72 + q(12.9898) * 168, y = 98 + q(78.233) * 78; return `<rect x="${x}" y="${y}" width="${5 + (i % 3) * 3}" height="${5 + ((i * 2) % 3) * 2}" fill="${['#3a3736', '#e3a79a', '#fbfaf8', '#57524f'][i % 4]}" transform="rotate(${(i * 41) % 90} ${x} ${y})"/>`; })}`),
  dum: svg(300, 210, 'Dům, do kterého ze země stoupá radon', `<rect y="150" width="300" height="60" fill="#b28a5c"/>${tvar('M78 76H222V184H78Z', '#f3e6cd', '#7a5a34')}${tvar('M60 80L150 18L240 80Z', '#b8482c', '#7c2b17')}<rect x="84" y="150" width="132" height="30" fill="#ddd0b8"/>${cara('M78 150H222', '#7a5a34', 5)}<rect x="98" y="96" width="34" height="32" fill="#bfe0f2" stroke="#7a5a34" stroke-width="4"/><rect x="164" y="96" width="36" height="54" fill="#8c5a2e"/>${rada(3, (i) => sipka(112 + i * 40, 206, 112 + i * 40, 160, GAMA, 6, 0.8))}${rada(8, (i) => kruh(30 + ((i * 71) % 250), 168 + ((i * 29) % 34), 4, '#8a6538'))}`),
  ty: svg(300, 210, 'Postava školáka', `${tvar('M104 214Q100 118 150 116Q200 118 196 214Z', '#2f6fc0')}${tvar('M138 98H162V122Q150 132 138 122Z', '#e8b48c')}${kruh(150, 70, 38, '#f2c39c')}${tvar('M110 68Q106 24 150 24Q196 24 190 68Q184 44 160 44Q130 50 110 68Z', '#6b4423')}${kruh(136, 74, 4, INK)}${kruh(164, 74, 4, INK)}${cara('M138 90Q150 99 162 90', INK, 4)}${tvar('M116 132Q92 150 96 208H116Z M184 132Q208 150 204 208H184Z', '#2560ab')}`),
  rentgen: svg(300, 210, 'Rentgenový snímek ruky', `<rect x="66" y="8" width="168" height="196" rx="8" fill="#101a2b" stroke="#5b6a80" stroke-width="5"/>${[[112, 108, 84, 62], [134, 100, 124, 34], [157, 99, 159, 30], [180, 106, 192, 46]].map(([x, y, a, b]) => { const t = (k) => `${f1(x + (a - x) * k)} ${f1(y + (b - y) * k)}`; return cara(`M${t(0)}L${t(0.42)}M${t(0.52)}L${t(0.76)}M${t(0.87)}L${t(1)}`, '#dfeaf5', 9); }).join('')}${cara('M116 146L92 128M84 121L74 110', '#dfeaf5', 9)}${cara('M126 146L114 116M140 144L136 109M155 144L157 108M168 146L178 114', '#c5d6e6', 9)}${rada(6, (i) => kruh(130 + (i % 3) * 16, 158 + Math.floor(i / 3) * 12, 7, '#dfeaf5'))}${cara('M134 184V200M160 184V200', '#dfeaf5', 11)}`),
  hlasic: svg(300, 210, 'Hlásič kouře na stropě', hlasic),
};

// ---------- 2 objevy ----------
export const OBJEVY = {
  becquerel: svg(300, 290, 'Zčernalá fotografická deska se světlým obrysem kovového křížku', `<rect x="30" y="16" width="240" height="258" rx="6" fill="#e9e2d2" stroke="#8d8063" stroke-width="5"/><defs><radialGradient id="deska"><stop offset="0" stop-color="#26221d"/><stop offset=".6" stop-color="#4a4339"/><stop offset="1" stop-color="#e9e2d2" stop-opacity="0"/></radialGradient></defs><ellipse cx="150" cy="140" rx="118" ry="116" fill="url(#deska)"/>${tvar('M138 74H162V126H206V150H162V206H138V150H94V126H138Z', '#d9d0bb')}`),
  curie: svg(300, 290, 'Kus černé rudy a skleněná miska, ve které svítí radium', `${tvar('M20 262L30 176L84 122L150 128L188 184L182 262Z', '#33373d', '#14171b')}${tvar('M84 122L96 190L30 176Z M96 190L150 128L188 184Z', '#474c54')}${rada(12, (i) => kruh(48 + ((i * 47) % 120), 184 + ((i * 31) % 66), 4, i % 2 ? '#8f8a63' : '#6c717a'))}<defs><radialGradient id="svit"><stop offset="0" stop-color="#9dffb0"/><stop offset=".5" stop-color="#7be89a" stop-opacity=".5"/><stop offset="1" stop-color="#7be89a" stop-opacity="0"/></radialGradient></defs><circle cx="236" cy="216" r="76" fill="url(#svit)"/>${tvar('M196 206H276Q274 252 236 254Q198 252 196 206Z', 'rgb(210 232 240 / .75)', '#7d98a8')}${tvar('M208 226H264Q258 246 236 247Q214 246 208 226Z', '#c9ffd4')}${text(86, 74, 'smolinec')}${cara('M86 84V112', INK, 4)}${text(236, 122, 'radium')}${cara('M236 132V196', INK, 4)}`),
  nobel: svg(300, 290, 'Zlatá medaile a tři jména: Becquerel, Marie Curie, Pierre Curie', `${tvar('M104 0H150L170 70H130Z', '#2f6fc0')}${tvar('M196 0H150L130 70H170Z', '#4b8bd8')}${kruh(150, 142, 82, '#e5b431', '#a57a10', 7)}${kruh(150, 142, 64, 'none', '#a57a10', 4)}${text(150, 158, '1903', '#6b4d06', 'middle', 'style="font-size:44px;font-weight:700"')}${rada(24, (i) => { const u = (i * 15 * Math.PI) / 180; return kruh(150 + 73 * Math.cos(u), 142 + 73 * Math.sin(u), 3, '#a57a10'); })}${text(150, 272, 'fyzika')}`),
};

// ---------- 4 druhy záření ----------
export const DRUHY = {
  alfa: svg(300, 250, 'Částice alfa: dva protony a dva neutrony', jadro2d(150, 125, 2, 2, 44)),
  beta: svg(300, 250, 'Částice beta: jeden rychlý elektron', `${rada(3, (i) => cara(`M${44 + i * 14} ${98 + i * 27}h${64 - i * 4}`, 'var(--zaporny)', 6, 'opacity=".45"'))}${kulka(176, 125, 40, ZAP, '−')}`),
  gama: svg(300, 250, 'Záření gama: vlna', `${vlnka(30, 125, 210, 62, 4, GAMA, 9)}${hrot(274, 125, 0, GAMA, 1.6)}`),
  neutrony: svg(300, 250, 'Volný neutron', `${rada(3, (i) => cara(`M${44 + i * 14} ${98 + i * 27}h${64 - i * 4}`, NEU, 6, 'opacity=".6"'))}${kulka(176, 125, 44, NEU)}`),
};
// rovnice přeměny
const zn = (z, A, Z) => `<span class="znak"><span class="cis">${A}</span><span>${z}</span><span class="cis">${Z}</span></span>`;
export function rovnice(typ) {
  const { pred: [z, , p, n], po } = PREMENY[typ], cast = { alfa: zn('He', 4, 2), beta: zn('e', 0, '−1'), gama: '<b class="gama">γ</b>', neutrony: `3${NB}${zn('n', 1, 0)}` }[typ];
  return `${zn(z, p + n, p)}<span>→</span>${po.map(([q, , a, b]) => zn(q, a + b, a)).join('<span>+</span>')}<span>+</span>${cast}`;
}

// ---------- pronikavost: čtyři pruhy a čtyři překážky ----------
const PRUH = { alfa: ['α', KLAD, 232], beta: ['β', ZAP, 372], gama: ['γ', GAMA, 540], neutrony: ['n', NEUT, 740] };
export function pronik2d({ pruhu = 4, popisky = true } = {}) {
  const Y = [130, 250, 370, 490], horni = 70, dolni = 550;
  const desky = `<rect x="226" y="${horni}" width="7" height="${dolni - horni}" fill="#efe6cd" stroke="#b9ab84" stroke-width="2"/><rect x="362" y="${horni}" width="20" height="${dolni - horni}" fill="#c6d0d9" stroke="#8b98a6" stroke-width="2"/><rect x="510" y="${horni}" width="62" height="${dolni - horni}" fill="#6b7682" stroke="#46505b" stroke-width="2"/><rect x="664" y="${horni}" width="150" height="${dolni - horni}" fill="#a9d6ee" stroke="#4f97c0" stroke-width="3"/>`;
  const pruhy = Object.entries(PRUH).slice(0, pruhu).map(([k, [z, b, kon]], i) => `<g class="pruh" data-t="${k}" data-konec="${kon}">${kruh(52, Y[i], 38, '#fff', b, 6)}${text(52, Y[i] + 13, z, b, 'middle', 'style="font-size:40px;font-weight:700"')}${cara(`M98 ${Y[i]}H${kon - 8}`, b, k === 'gama' ? 7 : 10)}${k === 'gama' ? cara(`M556 ${Y[i]}H846`, b, 4, 'stroke-dasharray="4 16"') : `${kruh(kon, Y[i], 13, b)}`}</g>`).join('');
  const napisy = popisky ? [['papír', 229], ['hliník', 372], ['olovo', 541], ['voda, beton', 739]].map(([t, x]) => text(x, 48, t)).join('') : '';
  return svg(880, 570, 'Alfa zastaví papír, beta hliník, gama zeslabí olovo a neutrony zastaví voda nebo beton', `${desky}${napisy}${pruhy}`);
}

// ---------- stínění záření gama: ze sta paprsků projde část ----------
export function stineni2d(latka, cm) {
  const L = LATKY[latka], MER = 33, w = cm * MER, x0 = 250, y0 = 60, H = 560, N = 20, prosla = projde(latka, cm);
  // každý z 20 paprsků končí v hloubce podle svého pořadí, takže za deskou zůstane správný podíl
  const paprsky = rada(N, (i) => { const k = (i * 7) % N, y = y0 + 22 + i * ((H - 44) / (N - 1)), kde = -Math.log2((k + 0.5) / N) * L.pul, projde_ = kde > cm; return `<path class="${projde_ ? 'prosel' : 'zustal'}" d="M20 ${f1(y)}H${f1(projde_ ? 850 : x0 + kde * MER)}" stroke="${GAMA}" stroke-width="5" stroke-linecap="round"/>${projde_ ? '' : kruh(x0 + kde * MER, y, 6, GAMA)}`; });
  return svg(880, 730, `${L.jmeno} o tloušťce ${cislo(cm)} cm propustí ${cislo(prosla, 0)} ze sta paprsků`, `<rect class="deska" x="${x0}" y="${y0}" width="${f1(w)}" height="${H}" fill="${L.barva}" opacity=".92"/>${paprsky}${cm ? `${cara(`M${x0} ${y0 + H + 22}h${f1(w)}M${x0} ${y0 + H + 10}v24M${f1(x0 + w)} ${y0 + H + 10}v24`, INK, 4)}${text(x0 + w / 2, y0 + H + 72, `${cislo(cm)}${NB}cm`, INK, 'middle', 'style="font-size:32px"')}` : text(x0, y0 + H + 72, `bez${NB}desky`, INK, 'middle', 'style="font-size:32px"')}${text(20, 36, 'záření gama', GAMA, 'start')}`);
}

// ---------- poločas: graf a kresba bez 3D ----------
export function graf2d(x) {
  const X = (k) => 62 + (k * 480) / KONEC, Y = (d) => 24 + 206 * (1 - d), krivka = Array.from({ length: 121 }, (_, i) => `${f1(X((i * KONEC) / 120))} ${f1(Y(podil((i * KONEC) / 120)))}`).join('L');
  return svg(560, 300, `Graf: po ${cislo(x)} poločasu zbývá ${zbyva(x)} jader`, `${[1, 0.5, 0.25].map((d) => `${cara(`M62 ${Y(d)}H542`, '#cfe0f1', 2.5)}${text(52, Y(d) + 9, String(JADER * d), INK, 'end')}`).join('')}${rada(KONEC + 1, (k) => `${cara(`M${X(k)} 24V230`, '#cfe0f1', 2.5)}${text(X(k), 260, String(k))}`)}${cara('M62 24V230H542', INK, 4)}${tvar(`M${X(0)} ${Y(0)}L${Array.from({ length: 61 }, (_, i) => `${f1(X((i * x) / 60))} ${f1(Y(podil((i * x) / 60)))}`).join('L')}L${f1(X(x))} ${Y(0)}Z`, 'rgb(217 130 0 / .22)')}${cara(`M${krivka}`, JAD, 6)}${cara(`M${f1(X(x))} ${f1(Y(podil(x)))}V230`, INK, 3, 'stroke-dasharray="7 7"')}${kruh(X(x), Y(podil(x)), 11, JAD, '#fff', 3)}${text(302, 292, 'počet poločasů')}`, 'grafik');
}
export function jadra2d({ polocasu }) { return svg(720, 380, `${zbyva(polocasu)} jader z ${JADER} se ještě nepřeměnilo`, rada(JADER, (i) => { const zije = polocasu < KDY[PORADI[i]]; return `<circle class="${zije ? 'zive' : 'mrtve'}" cx="${22 + (i % 32) * 21.8}" cy="${22 + Math.floor(i / 32) * 22.4}" r="${zije ? 9 : 5}" fill="${zije ? JAD : '#a9b6c4'}"/>`; })); }
export function premena2d({ typ, hraje }) {
  const { pred: [, jm, p, n], po } = PREMENY[typ], r = p > 50 ? 8.5 : 21, x = 150;
  const vedle = { alfa: `${jadro2d(590, 150, 2, 2, 15)}${text(590, 226, 'částice alfa', KLAD)}`, beta: `${kulka(590, 150, 17, ZAP, '−')}${text(590, 226, 'elektron', ZAP)}`, gama: `${vlnka(520, 150, 130, 30, 4, GAMA, 6)}${text(590, 226, 'záření gama', GAMA)}`, neutrony: `${rada(3, (i) => kulka(590, 100 + i * 50, 13, NEU))}${text(590, 262, '3 neutrony', NEUT)}` }[typ];
  const nove = hraje ? `${sipka(280, 150, 340, 150)}${po.map(([, j, a, b], i) => `${jadro2d(po.length > 1 ? 440 : 440, po.length > 1 ? 82 + i * 150 : 150, a, b, po.length > 1 ? 6 : r)}${po.length > 1 ? '' : text(440, 290, j)}`).join('')}${vedle}${po.length > 1 ? text(440, 320, po.map((q) => q[1]).join(' a ')) : ''}` : '';
  return svg(680, 340, `Přeměna: ${jm}`, `${jadro2d(x, 150, p, n, r)}${text(x, 290, jm)}${nove}`);
}

// ---------- stáří podle uhlíku 14 ----------
export function stari2d(let_, krok = 9) {
  const X = (t) => 96 + (t * 726) / STARI_MAX, Y = (d) => 330 + 320 * (1 - d / 100), zbylo = zbylyUhlik(let_), TEC = 40, zije = Math.round((TEC * zbylo) / 100);
  const kost = 'M150 118Q112 78 82 104Q54 132 92 158Q50 180 78 214Q112 238 152 200H728Q768 238 802 214Q830 180 788 158Q826 132 798 104Q768 78 730 118Z';
  const body = rada(TEC, (i) => { const k = (i * 23) % TEC, x = 176 + (i % 20) * 28, y = i < 20 ? 143 : 175; return `<circle class="${k < zije ? 'zbyl' : 'zmizel'}" cx="${x}" cy="${y}" r="9" fill="${k < zije ? JAD : 'none'}" stroke="${k < zije ? JAD : '#b9ad94'}" stroke-width="3"/>`; });
  const kr = Array.from({ length: 101 }, (_, i) => `${f1(X(i * 300))} ${f1(Y(zbylyUhlik(i * 300)))}`).join('L');
  return svg(880, 730, `Po ${cislo(let_, 0)} letech zbývá ${cislo(zbylo, 0)} % uhlíku 14`, `${tvar(kost, '#fbf4e2', '#a4936c', 5)}${body}${text(440, 268, `uhlík${NB}14 v${NB}kosti`)}${[100, 50, 25].map((d) => `${cara(`M96 ${Y(d)}H822`, '#cfe0f1', 2.5)}${text(86, Y(d) + 9, `${d}${NB}%`, INK, 'end')}`).join('')}${[0, 5000, 10000, 15000, 20000, 25000, 30000].map((t) => text(X(t), 682, cislo(t, 0))).join('')}${cara('M96 330V650H822', INK, 4)}${cara(`M${kr}`, JAD, 7)}${krok > 3 ? `${cara(`M${X(OTZI)} ${f1(Y(zbylyUhlik(OTZI)))}V650`, SED, 4, 'stroke-dasharray="5 9"')}${text(X(OTZI) + 14, 632, 'Ötzi', SED, 'start')}` : ''}${kruh(X(let_), Y(zbylo), 13, JAD, '#fff', 4)}${text(459, 720, 'před kolika lety')}`);
}

// ---------- odkud máme záření ----------
const DAVKA_BARVY = ['#d98200', '#8a6538', '#4b6fb8', '#bf3f0b', '#2f8a5a', '#7b8794'];
export const davka2d = (hotovo) => svg(1300, 560, 'Podíly zdrojů záření: radon v domech 49 %, záření ze země 17 %, kosmické 14 %, lékařství 11 %, látky v těle 9 %, ostatní méně než 1 %', DAVKY.map(([jm, d], i) => { const y = 24 + i * 92; return `${text(410, y + 42, jm, INK, 'end', 'style="font-size:34px"')}<rect class="sloupec" x="434" y="${y}" width="${hotovo ? f1(d * 14.6) : 0}" height="62" fill="${DAVKA_BARVY[i]}"/>${hotovo ? text(434 + d * 14.6 + 18, y + 43, d < 1 ? `méně než${NB}1${NB}%` : `${d}${NB}%`, INK, 'start', 'style="font-size:36px;font-weight:700"') : text(452, y + 43, '?', '#4a5a73', 'start', 'style="font-size:36px;font-weight:700"')}`; }).join('') + cara('M434 10V560', INK, 4));

// ---------- využití ----------
export const VYUZITI = {
  lekarstvi: svg(300, 190, 'Pacient leží, na nádor míří paprsky z několika stran', `<rect x="26" y="146" width="248" height="14" rx="5" fill="#8b98a6"/>${cara('M60 160V186M240 160V186', '#8b98a6', 9)}${kruh(66, 118, 24, '#f2c39c')}${tvar('M92 102Q180 88 262 116V146H92Z', '#9cc7e8')}${kruh(152, 122, 11, '#bf3f0b')}${[[152, 10], [72, 26], [232, 26]].map(([x, y]) => sipka(x, y, 152 + (x - 152) * 0.14, 122 + (y - 122) * 0.14, GAMA, 6, 0.9)).join('')}`),
  energetika: svg(300, 190, 'Chladicí věž a reaktorová budova', `<path d="M0 182H300" stroke="#7da36b" stroke-width="12"/>${tvar('M40 178Q66 110 54 62H146Q134 110 160 178Z', '#dfe4e9', '#8b98a6')}${kruh(84, 44, 20, '#eef2f6')}${kruh(112, 30, 24, '#eef2f6')}${kruh(142, 40, 17, '#eef2f6')}${tvar('M190 178V108Q190 74 226 74Q262 74 262 108V178Z', '#c9d2db', '#7b8794')}${trojlist(226, 126, 5.5)}`),
  prumysl: svg(300, 190, 'Zářič prosvěcuje svar na potrubí, za ním je film', `<rect x="10" y="76" width="280" height="64" fill="#9aa6b2" stroke="#5d6873" stroke-width="4"/>${tvar('M140 72Q150 66 160 72V144Q150 150 140 144Z', '#d98a2b', '#8a5312')}<rect x="96" y="156" width="108" height="13" rx="3" fill="${INK}"/><rect x="132" y="6" width="36" height="26" rx="5" fill="#3a4755"/>${[-34, 0, 34].map((d) => cara(`M150 36L${150 + d} 150`, GAMA, 5, 'stroke-dasharray="11 8"')).join('')}`),
  veda: svg(300, 190, 'Stará kost', `${tvar('M66 96Q44 70 28 86Q12 104 34 118Q8 130 24 150Q44 164 68 142H232Q256 164 276 150Q292 130 266 118Q288 104 272 86Q256 70 234 96Z', '#f7eed8', '#a4936c')}${text(150, 128, '<tspan dy="-9" style="font-size:20px">14</tspan><tspan dy="9">C</tspan>', INK, 'middle', 'style="font-size:32px"')}${cara('M96 40Q150 14 204 40', '#a4936c', 5)}${hrot(94, 42, 154, '#a4936c')}`),
  potraviny: svg(300, 190, 'Kořenka se sypaným kořením', `${tvar('M110 66H190L202 176Q150 188 98 176Z', '#e9f1f7', '#7d98a8')}${tvar('M103 118H197L201 173Q150 184 99 173Z', '#b5562a')}${tvar('M112 32H188V66H112Z', '#5d6873')}${rada(5, (i) => kruh(124 + i * 13, 42 + (i % 2) * 10, 3.4, '#fff'))}${[[34, 96], [34, 140]].map(([x, y]) => `${vlnka(x - 24, y, 62, 14, 3, GAMA, 5)}${hrot(x + 54, y, 0, GAMA, 0.8)}`).join('')}`),
  domacnost: svg(300, 190, 'Hlásič kouře na stropě', hlasic),
};

// ---------- ochrana ----------
export const OCHRANA = {
  cas: svg(220, 170, 'Stopky', `${kruh(110, 96, 60, '#fff', INK, 9)}${cara('M110 96V56M110 96L136 110', INK, 8)}<rect x="96" y="10" width="28" height="18" rx="4" fill="${INK}"/>`),
  vzdalenost: svg(220, 170, 'Dvě postavy: ta dál od zdroje dostane méně', `${kruh(24, 100, 15, GAMA)}${[34, 56, 78].map((r, i) => cara(`M${f1(24 + r * 0.72)} ${f1(100 - r * 0.7)}A${r} ${r} 0 0 1 ${f1(24 + r * 0.72)} ${f1(100 + r * 0.7)}`, GAMA, 6 - i * 1.6)).join('')}${kruh(184, 62, 14, INK)}${tvar('M164 146Q164 82 184 82Q204 82 204 146Z', INK)}${sipka(116, 160, 212, 160, INK, 5, 0.8)}`),
  stineni: svg(220, 170, 'Zeď mezi zdrojem a postavou', `${kruh(24, 100, 15, GAMA)}${[70, 100, 130].map((y) => cara(`M48 ${y}H88`, GAMA, 6)).join('')}<rect x="96" y="26" width="36" height="128" fill="${SED}"/>${kruh(182, 62, 14, INK)}${tvar('M162 146Q162 82 182 82Q202 82 202 146Z', INK)}`),
};
// příklad: řada políček, co zbylo po každém poločasu
export const rada2d = ({ nuklid, od, polocasu, jednotka }) => { const { T, cas } = NUKLIDY[nuklid], w = 190, m = 62; return svg(4 * w + 3 * m, 150, 'Po každém poločasu zbyde polovina', rada(polocasu + 1, (i) => { const x = i * (w + m), hod = od ? `${cislo(od * podil(i), 0)}${NB}${jednotka}` : ['celé', 'polovina', 'čtvrtina', 'osmina'][i]; return `<rect x="${x + 3}" y="58" width="${w - 6}" height="84" rx="8" fill="#fff" stroke="${INK}" stroke-width="4"/><rect x="${x + 5}" y="${f1(60 + 80 * (1 - podil(i)))}" width="${w - 10}" height="${f1(80 * podil(i))}" fill="var(--jadro)" opacity=".38"/>${text(x + w / 2, 112, hod, INK, 'middle', 'style="font-size:32px;font-weight:700"')}${i ? `${sipka(x - m + 4, 100, x - 4, 100, INK, 5, 0.9)}${text(x - m / 2, 36, doba(T, cas), INK, 'middle', 'style="font-size:28px"')}` : ''}`; })); };
