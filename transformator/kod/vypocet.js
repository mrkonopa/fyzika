// Jediné místo, kde se počítá. Model, graf i text berou čísla odsud.
// Transformátor bez ztrát: p = U2 : U1 = N2 : N1
export const vypocet = ({ N1, N2, U1 }) => {
  const p = N2 / N1;
  return { p, U2: U1 * p, U1max: U1 * Math.SQRT2, U2max: U1 * p * Math.SQRT2 };
};

// Zaokrouhlení: od 10 na 1 místo, od 1 na 2 místa, pod 1 na 3 místa.
export const cislo = (x) => {
  const mist = x >= 10 ? 1 : x >= 1 ? 2 : 3;
  const z = Number(x.toFixed(mist));
  return { text: z.toLocaleString('cs-CZ', { maximumFractionDigits: 3 }), presne: Math.abs(z - x) < 1e-9 };
};
export const rovno = (c) => (c.presne ? '=' : '≐');

export const veta = (N1, N2) => {
  if (N1 === N2) return 'Obě cívky mají stejně závitů, napětí se nezmění.';
  const c = cislo(N2 > N1 ? N2 / N1 : N1 / N2);
  const k = `${c.presne ? '' : 'asi '}${c.text}krát`;
  return N2 > N1
    ? `Sekundární cívka má ${k} víc závitů, a\u00a0proto i\u00a0${k} větší napětí.`
    : `Sekundární cívka má ${k} méně závitů, a\u00a0proto i\u00a0${k} menší napětí.`;
};

// Z trojice známých hodnot dopočítá čtvrtou. Stejný vztah, jen vyjádřený pro jinou veličinu.
export const dopocitej = (co, { N1, N2, U1, U2 }) => ({
  U2: () => vypocet({ N1, N2, U1 }).U2,
  U1: () => (U2 * N1) / N2,
  N2: () => (N1 * U2) / U1,
  N1: () => (N2 * U1) / U2,
  p: () => U2 / U1,
}[co]());
