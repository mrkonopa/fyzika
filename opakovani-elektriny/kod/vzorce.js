// Trojúhelníky na vzorce: nahoře součin, dole dva činitelé. Zakryješ, co hledáš, a zbytek je vzorec.
export const TROJUHELNIKY = [['U', 'R', 'I'], ['P', 'U', 'I'], ['W', 'P', 't']];
const KDE = [[150, 124], [98, 222], [202, 222]];
export const trojuhelnik = (pismena, hledam = -1) => `<svg class="schema troj" viewBox="0 0 300 270" role="img" aria-label="Trojúhelník na vzorec: nahoře ${pismena[0]}, dole ${pismena[1]} krát ${pismena[2]}"><path d="M150 14L290 256H10Z" fill="#fff" stroke="var(--inkoust)" stroke-width="7" stroke-linejoin="round"/><path d="M81 146H219" stroke="var(--inkoust)" stroke-width="6"/><circle cx="150" cy="202" r="6" fill="var(--inkoust)"/>
  ${pismena.map((p, j) => `${j === hledam ? `<circle class="kryt" cx="${KDE[j][0]}" cy="${KDE[j][1] - 20}" r="35" fill="var(--zluta)" stroke="var(--inkoust)" stroke-width="5"/>` : ''}<text x="${KDE[j][0] - (j === hledam ? 0 : 5)}" y="${KDE[j][1]}" text-anchor="middle" fill="var(--inkoust)" class="tp${j === hledam ? ' stoj' : p === '…' ? ' stoj prazdno' : j ? '' : ' nahore'}">${j === hledam ? '?' : p}</text>`).join('')}</svg>`;
const v = (p) => `<span class="v">${p}</span>`;
// vzorec pro j-tou veličinu trojúhelníku
export const vzorec = ([a, b, c], j) => (j === 0 ? `${v(a)} = ${v(b)} · ${v(c)}` : `${v(j === 1 ? b : c)} = ${v(a)} : ${v(j === 1 ? c : b)}`);
