// Česky zapsaná čísla a data pro hodiny vesmíru.
export const NB = '\u00a0', DEN = 86400000;
export const cislo = (x, mist = 0) => { const [c, d] = Math.abs(x).toFixed(mist).split('.'); return (x < 0 && +Math.abs(x).toFixed(mist) ? '−' : '') + c.replace(/\B(?=(\d{3})+(?!\d))/g, NB) + (d ? `,${d}` : ''); };
export const datum = (cas) => { const d = new Date(cas); return `${d.getUTCDate()}.${NB}${['ledna', 'února', 'března', 'dubna', 'května', 'června', 'července', 'srpna', 'září', 'října', 'listopadu', 'prosince'][d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
