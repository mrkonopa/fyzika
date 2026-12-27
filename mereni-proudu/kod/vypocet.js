// Střídavé napětí ze sítě i ze zdroje má tvar sinusovky: u(t) = U_m · sin(2πft). Čas v sekundách, napětí ve voltech, proud v ampérech.
export const ODPOR = 35; // žárovka v modelu; počítá se se stálým odporem
export const MAXIMA = [10, 20, 30], FREKVENCE = [25, 50, 100], NEJVIC = 30;

export const okamzite = (um, f, t) => um * Math.sin(2 * Math.PI * f * t);
export const perioda = (f) => 1 / f;
export const proud = (u) => u / ODPOR;
export const vykon = (u) => (u * u) / ODPOR; // P = U · I = U² : R, okamžitý i stálý

// Průměr druhé mocniny sinusovky je polovina jejího maxima, proto stejný výkon dá stejnosměrné napětí U_m : √2.
export const efektivni = (um) => um / Math.SQRT2;
export const maximalni = (u) => u * Math.SQRT2;
// školní zaokrouhlení 1 : √2 ≐ 0,7
export const SKOLNI = 0.7;

// Jasnost žárovky pro kresbu: 0 až 1, závisí jen na průměrném výkonu.
export const jas = (u) => Math.min(1, vykon(u) / vykon(NEJVIC)) ** 0.6;
export const porovnej = (uss, um) => { const cil = Math.round(efektivni(um)); return uss === cil ? 'stejně' : uss < cil ? 'slaběji' : 'silněji'; };

export const cislo = (n, mist = 1) => n.toLocaleString('cs-CZ', { maximumFractionDigits: mist }).replace('-', '−');
