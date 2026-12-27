// Nezávislé čtení kresby cívky (hodiny 1 a 2) a počítání s vektory.
const krat = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], skal = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0), minus = (a, b) => a.map((v, i) => v - b[i]), delka = (a) => Math.hypot(...a), cosinus = (a, b) => skal(a, b) / delka(a) / delka(b);

// Póly cívky vyčtené z kresby: jde se po drátu od levého přívodu, hledá se směr v předních závitech a kde je dlouhá čárka baterie (+).
function zKresby(svg) {
  const cesty = [...svg.matchAll(/<path d="([^"]+)"([^>]*)>/g)].map((m) => ({ d: m[1], a: m[2] })), sire = (n) => cesty.find((c) => c.a.includes(`stroke-width="${n}"`))?.d;
  const useky = [[7, false], [10, true]].flatMap(([n, vpredu]) => [...sire(n).matchAll(/M([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)/g)].map((m) => ({ a: [+m[1], +m[2]], b: [+m[3], +m[4]], vpredu })));
  const konce = [...sire(8).matchAll(/M([\d.]+) ([\d.]+)V/g)].map((m) => [+m[1], +m[2]]).sort((a, b) => a[0] - b[0]); let bod = konce[0]; const rada = [];
  while (useky.length) { const i = useky.findIndex((u) => [u.a, u.b].some((q) => Math.hypot(q[0] - bod[0], q[1] - bod[1]) < 0.5)); if (i < 0) break; const [u] = useky.splice(i, 1), otoc = Math.hypot(u.b[0] - bod[0], u.b[1] - bod[1]) < 0.5, k = otoc ? u.a : u.b; rada.push({ vpredu: u.vpredu, dolu: Math.sign(k[1] - bod[1]) }); bod = k; }
  const souvisle = !useky.length && Math.hypot(bod[0] - konce[1][0], bod[1] - konce[1][1]) < 0.5 && rada.every((u, i) => !i || u.vpredu !== rada[i - 1].vpredu), [dolu] = [...new Set(rada.filter((u) => u.vpredu).map((u) => u.dolu))];
  const plus = sire(6)?.match(/^M([\d.]+)/)?.[1], min = sire(15)?.match(/^M([\d.]+)/)?.[1], proud = plus ? (+plus < +min ? 1 : -1) : 0; // proud +1 teče cívkou zleva doprava
  const sipky = cesty.map((c) => c.a.match(/translate\(([\d.]+) ([\d.]+)\) rotate\((-?[\d.]+)\)" fill="var\(--proud\)"/)).filter(Boolean).map((m) => ({ x: +m[1], y: +m[2], dolu: Math.sign(Math.sin((m[3] * Math.PI) / 180)) }));
  const texty = [...svg.matchAll(/<text x="([\d.]+)"[^>]*>([^<]+)</g)].map((m) => ({ x: +m[1], t: m[2] })), kde = (t) => { const q = texty.find((e) => e.t === t); return q && (q.x > 300 ? 'vpravo' : 'vlevo'); };
  return { souvisle, dolu, proud, vpredu: dolu * proud, sever: dolu * proud > 0 ? 'vpravo' : 'vlevo', N: kde('N'), S: kde('S'), otaznik: texty.some((e) => e.t === '?'), sipky, znaky: !plus || (texty.find((e) => e.t === '+')?.x - texty.find((e) => e.t === '−')?.x) * proud < 0 };
}
const sipkySedi = (k) => k.sipky.length === 9 && k.sipky.every((s) => s.dolu === (s.y < 230 ? k.vpredu : (s.x < 300 ? -1 : 1) * k.proud));
module.exports = { krat, skal, minus, delka, cosinus, zKresby, sipkySedi };
