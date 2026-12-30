// Odpovědi k pracovním listům. V kódu nejsou: stránka je dostane z databáze až po zadání PINu a zařízení si je pak pamatuje.
// Bez PINu se nikam nic neposílá. Popis celé cesty je v docs/odpovedi.md.
const API = 'https://ovajoalbyofenjbbyhcy.supabase.co/rest/v1/rpc/', VEREJNY = 'sb_publishable_XWQ96Yv5YfvUtJ001hiXsw_HZpxJcAp', ULOZENO = 'FYZIKA_ODPOVEDI';
export const VERZE = '20261230a'; // po změně odpovědí nebo PINu zvedni, odemčená zařízení si je stáhnou znovu
export const DELKA = 6;

let stav, sleduje; // stav: { klic, verze, data } nebo null; undefined = ještě se nečetlo
const posluchaci = [];
const cti = () => { try { return JSON.parse(localStorage.getItem(ULOZENO)); } catch { return null; } };
const ted = () => (stav === undefined ? (stav = cti()) : stav);
function nastav(novy, uloz = true) {
  stav = novy;
  if (uloz) try { if (novy) localStorage.setItem(ULOZENO, JSON.stringify(novy)); else localStorage.removeItem(ULOZENO); } catch { /* bez úložiště platí odemčení jen pro tuhle stránku */ }
  posluchaci.forEach((f) => f());
}
async function volej(funkce, telo) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 10000);
  try {
    const r = await fetch(API + funkce, { method: 'POST', headers: { apikey: VEREJNY, 'Content-Type': 'application/json' }, body: JSON.stringify(telo), signal: c.signal });
    if (!r.ok) throw new Error(`databáze odpověděla ${r.status}`);
    return await r.json();
  } finally { clearTimeout(t); }
}

export const odemceno = () => !!ted()?.data;
// odpovědi jedné obrazovky téhle hodiny (podle id obrazovky)
export const odpovedi = (id) => ted()?.data?.[location.pathname.split('/').slice(-2)[0]]?.[id];
export const zamkni = () => nastav(null);
// vrátí 'ok', 'spatne', 'pockej' nebo 'sit'
export async function odemkni(pin) {
  try {
    const r = await volej('fyzika_odemkni', { p_pin: pin }); if (r?.stav !== 'ok') return ['spatne', 'pockej'].includes(r?.stav) ? r.stav : 'sit'; // třeba stránka školního filtru
    const data = await volej('fyzika_odpovedi_vse', { p_klic: r.klic }); if (!data) return 'sit';
    nastav({ klic: r.klic, verze: VERZE, data }); return 'ok';
  } catch { return 'sit'; }
}
// Odemčené zařízení se starou verzí si odpovědi stáhne znovu; když už jeho klíč neplatí, zamkne se. Bez internetu zůstanou ty staré.
async function dorovnej() {
  const s = ted(); if (!s || s.verze === VERZE) return;
  try { const data = await volej('fyzika_odpovedi_vse', { p_klic: s.klic }); nastav(data ? { ...s, verze: VERZE, data } : null); } catch { /* zkusí se to příště */ }
}
// f se zavolá při každém zamčení a odemčení, i když se stane v jiné kartě nebo se stránka vrátí tlačítkem Zpět
export function sleduj(f) {
  posluchaci.push(f); if (sleduje) return; sleduje = true;
  const znovu = () => { const s = cti(); if (!!s?.data !== odemceno()) nastav(s, false); };
  window.addEventListener('storage', (e) => { if (e.key === ULOZENO || e.key === null) znovu(); });
  window.addEventListener('pageshow', (e) => { if (e.persisted) znovu(); });
  dorovnej();
}
