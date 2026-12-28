// Vlastní kresby. Velikosti nejsou ve správném poměru.
const ink = 'var(--inkoust)', sv = '#e6edf5', st = '#aeb8c2', tm = '#59636e', N = 'var(--sever)', S = 'var(--jih)', med = 'var(--proud)', pole = 'var(--pole)';
const obr = (popis, telo) => `<svg viewBox="0 0 320 170" role="img" aria-label="${popis}">${telo}</svg>`;
const hrot = (x, y, u, b, m = 1) => `<path transform="translate(${x} ${y}) rotate(${u}) scale(${m})" d="M-9 -8L9 0L-9 8Z" fill="${b}"/>`;
const vlny = (x, y, s) => [0, 1, 2].map((i) => `<path d="M${x + s * i * 13} ${y - 16 - i * 8} Q${x + s * (i * 13 + 13)} ${y} ${x + s * i * 13} ${y + 16 + i * 8}" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`).join('');
const pismeno = (x, y, t, v = 20) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${v}" font-weight="700" fill="#fff">${t}</text>`;

const generator = obr('Řez generátorem: uvnitř se otáčí magnet, okolo stojí cívky', `
  <circle cx="160" cy="85" r="80" fill="${st}" stroke="${tm}" stroke-width="3"/><circle cx="160" cy="85" r="54" fill="#fff" stroke="${tm}" stroke-width="3"/>
  ${[0, 60, 120, 180, 240, 300].map((u) => `<g transform="rotate(${u} 160 85)"><rect x="143" y="9" width="34" height="20" rx="5" fill="${med}"/></g>`).join('')}
  <g transform="rotate(-28 160 85)"><rect x="116" y="70" width="44" height="30" fill="${S}"/><rect x="160" y="70" width="44" height="30" fill="${N}"/>${pismeno(138, 92, 'S')}${pismeno(182, 92, 'N')}</g>
  <path d="M122 53 A50 50 0 0 1 160 37" fill="none" stroke="${ink}" stroke-width="4"/>${hrot(164, 37, 2, ink)}`);
const dynamo = obr('Dynamo přitisknuté ke kolu a rozsvícené světlo', `
  <path d="M69 -7A150 150 0 0 1 69 183" fill="none" stroke="${ink}" stroke-width="17"/><path d="M50 -7A134 134 0 0 1 50 183" fill="none" stroke="${st}" stroke-width="6"/><path d="M0 88H86M0 71L76 43M0 105L76 133M0 46L50 0M0 130L50 176" stroke="${st}" stroke-width="2.5"/>
  <rect x="86" y="75" width="34" height="26" rx="3" fill="${st}" stroke="${ink}" stroke-width="4"/><path d="M92 82H114M92 88H114M92 94H114" stroke="${ink}" stroke-width="2"/><path d="M120 88H166" stroke="${ink}" stroke-width="7"/>
  <rect x="146" y="38" width="96" height="100" rx="12" fill="${sv}" stroke="${ink}" stroke-width="4"/><path d="M146 88H168" stroke="${ink}" stroke-width="7"/><rect x="166" y="64" width="56" height="24" fill="${N}"/><rect x="166" y="88" width="56" height="24" fill="${S}"/>${pismeno(194, 83, 'N', 20)}${pismeno(194, 107, 'S', 20)}
  ${[51, 125].map((y) => `<path d="M160 ${y}H228" stroke="${med}" stroke-width="9" stroke-dasharray="9 4"/>`).join('')}
  <path d="M242 88H262" stroke="${med}" stroke-width="5"/><circle cx="282" cy="88" r="20" fill="#ffe27a" stroke="${ink}" stroke-width="4"/>${[-50, 0, 50].map((u) => `<path transform="rotate(${u} 282 88)" d="M308 88H318" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`).join('')}`);
const trafo = obr('Transformátor: dvě cívky na společném jádru', `
  <path fill-rule="evenodd" fill="${st}" stroke="${tm}" stroke-width="3" d="M85 12H235V158H85Z M125 48V122H195V48Z"/>
  ${[52, 72, 92, 112].map((y) => `<path d="M76 ${y + 7}L134 ${y - 3}" stroke="${med}" stroke-width="10" stroke-linecap="round"/>`).join('')}${[62, 92].map((y) => `<path d="M244 ${y + 10}L186 ${y}" stroke="${med}" stroke-width="10" stroke-linecap="round"/>`).join('')}
  <path d="M76 119H30M76 59 L70 49H30M244 102H290M244 72L250 62H290" fill="none" stroke="${med}" stroke-width="6"/><path d="M144 30H172" stroke="${pole}" stroke-width="6"/>${hrot(180, 30, 0, pole, 1.2)}<path d="M176 140H148" stroke="${pole}" stroke-width="6"/>${hrot(140, 140, 180, pole, 1.2)}`);
const varic = obr('Indukční vařič: cívka pod deskou a hrnec', `
  <rect x="84" y="22" width="152" height="70" rx="8" fill="${sv}" stroke="${ink}" stroke-width="4"/><path d="M84 40H52M236 40H268" stroke="${ink}" stroke-width="9" stroke-linecap="round"/><rect x="82" y="80" width="156" height="14" rx="3" fill="#e0531f"/>
  <rect x="20" y="98" width="280" height="12" rx="3" fill="${tm}"/>${[88, 108, 128, 192, 212, 232].map((x) => `<circle cx="${x}" cy="130" r="8.5" fill="${med}"/>`).join('')}
  ${[-1, 1].map((s) => `<ellipse cx="${160 + s * 52}" cy="116" rx="46" ry="38" fill="none" stroke="${pole}" stroke-width="4"/>${hrot(160 + s * 98, 118, 90, pole)}${hrot(160 + s * 6, 118, -90, pole)}`).join('')}
  ${[120, 160, 200].map((x) => `<path d="M${x} 66c-8-7 8-13 0-20" fill="none" stroke="#c0441a" stroke-width="4" stroke-linecap="round"/>`).join('')}`);
const nabijeni = obr('Telefon na nabíjecí podložce, v obou je cívka', `
  <rect x="46" y="46" width="228" height="26" rx="10" fill="${ink}"/><rect x="58" y="112" width="204" height="30" rx="12" fill="${sv}" stroke="${ink}" stroke-width="4"/>
  ${[108, 124, 140, 180, 196, 212].map((x) => `<circle cx="${x}" cy="63" r="6" fill="#e39a5c"/><circle cx="${x}" cy="126" r="6.5" fill="${med}"/>`).join('')}
  ${[-1, 1].map((s) => `<path d="M${160 + s * 9} 156 V34 C${160 + s * 9} 14 ${160 + s * 90} 14 ${160 + s * 90} 92 C${160 + s * 90} 176 ${160 + s * 9} 176 ${160 + s * 9} 156" fill="none" stroke="${pole}" stroke-width="4"/>${hrot(160 + s * 9, 92, -90, pole)}`).join('')}
  <path d="M262 127H306" stroke="${ink}" stroke-width="6"/>`);
const mikrofon = obr('Dynamický mikrofon: membrána s cívkou se hýbe u magnetu', `
  ${vlny(40, 85, 1)}<path d="M112 25 Q92 85 112 145" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>
  <path d="M103 62H176M103 108H176" stroke="${ink}" stroke-width="3"/>${[134, 146, 158, 170].map((x) => `<path d="M${x} 56V68M${x} 102V114" stroke="${med}" stroke-width="9"/>`).join('')}
  <rect x="140" y="74" width="60" height="22" fill="${N}"/><rect x="200" y="74" width="60" height="22" fill="${S}"/>${pismeno(180, 92, 'N', 20)}${pismeno(230, 92, 'S', 20)}
  <path d="M136 136H166" stroke="${ink}" stroke-width="4"/>${hrot(170, 136, 0, ink, .9)}${hrot(132, 136, 180, ink, .9)}`);

export const VYUZITI = [
  [generator, 'Generátor v elektrárně', 'Uvnitř se otáčí elektromagnet, v cívkách okolo vzniká střídavé napětí.'],
  [dynamo, 'Dynamo na kole', 'Kolo roztáčí magnet vedle cívky a světlo svítí bez baterie.'],
  [trafo, 'Transformátor', 'Střídavý proud v jedné cívce mění pole i v druhé cívce.'],
  [varic, 'Indukční vařič', 'Měnící se pole vyvolá proud přímo ve dně hrnce a dno se zahřívá.'],
  [nabijeni, 'Bezdrátové nabíjení', 'Cívka v podložce mění pole v cívce telefonu.'],
  [mikrofon, 'Dynamický mikrofon', 'Hlas rozkmitá cívku u magnetu a v cívce vzniká napětí.'],
];
