// Proud kapalinou, vyloučená měď a proud tělem. Všechna čísla na obrazovkách se počítají tady, zdroje jsou v zdroje.md.
export const NB = '\u00a0';
export const cislo = (x, mist = 1) => { const [c, d] = Math.abs(x).toFixed(mist).split('.'), z = (d || '').replace(/0+$/, ''); return `${x < 0 && +Math.abs(x).toFixed(mist) ? '−' : ''}${c.replace(/\B(?=(\d{3})+(?!\d))/g, NB)}${z ? `,${z}` : ''}`; };

// ---------- pokus: baterie, dvě uhlíkové elektrody v půl litru kapaliny, žárovka ----------
export const POKUS = { u: 9, rozklad: 2.2, zarovka: 60, objem: 0.5, plocha: 20e-4, mezera: 0.06, sul: 10 }; // V, V, Ω, l, m², m, g
export const VODIVOST = { destilovana: 1e-4, cukr: 1e-4, vodovod: 0.04 }; // S/m při 20 °C
// vodivost roztoku soli (S/m), m gramů v půl litru: Kohlrauschův tvar a·m − b·m^1,5
export const solanka = (m) => VODIVOST.destilovana + 0.3768 * m - 0.0238 * m ** 1.5;
export const odporKapaliny = (vodivost) => POKUS.mezera / (vodivost * POKUS.plocha);
// než začne na elektrodách něco vznikat, spotřebuje se část napětí (rozkladné napětí), zbytek žene proud
export const proudKapalinou = (vodivost) => (POKUS.u - POKUS.rozklad) / (odporKapaliny(vodivost) + POKUS.zarovka); // A
export const vodivostKapaliny = (co, g = POKUS.sul) => (co === 'sul' ? solanka(g) : VODIVOST[co]);
export const MAX = proudKapalinou(solanka(POKUS.sul));
// jas podle výkonu; pod 20 mA vlákno skoro nehřeje a žárovka je tmavá
export const jas = (i) => (i < 0.02 ? 0 : Math.min(1, (i / MAX) ** 2));

// ---------- pokovování: m = A · I · t ----------
export const MED = { molarni: 63.546, naboj: 2 }, FARADAY = 96485; // g/mol, C/mol
export const vyloucenaMed = (i, minut) => (MED.molarni / (MED.naboj * FARADAY)) * i * minut * 60; // g

// ---------- tělo a proud ----------
export const TELO = { sucha: 100000, mokra: 1000, zasuvka: 230 }; // Ω, Ω, V
