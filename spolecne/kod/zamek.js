// Okno na PIN: velké klávesy pro prst na tabuli i iPadu, čísla jde psát i na klávesnici. Místo čísel jsou vidět jen tečky.
import { odemkni, DELKA } from './odpovedi.js';

export const ZAMEK = '<svg class="zamek" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 7V5a4 4 0 0 1 8 0v2h.5A1.5 1.5 0 0 1 14 8.5v5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 13.5v-5A1.5 1.5 0 0 1 3.5 7H4Zm1.8 0h4.4V5a2.2 2.2 0 0 0-4.4 0v2Z"/></svg>';
const ZPRAVY = { spatne: 'PIN nesedí. Zkus to znovu.', pockej: 'Moc špatných pokusů. Zkus to za 15 minut.', sit: 'Nejde se připojit. Zkontroluj internet a zkus to znovu.', cekam: 'Ověřuju…' };
let okno, pin = '', ceka = false, potom;

function kresli(zprava = '') {
  okno.querySelectorAll('.tecky i').forEach((t, i) => t.classList.toggle('plna', i < pin.length));
  okno.querySelector('.tecky').setAttribute('aria-label', `Zadáno ${pin.length} z ${DELKA} číslic`);
  okno.querySelector('.zprava').textContent = ZPRAVY[zprava] || '';
  okno.classList.toggle('ceka', ceka);
}
async function pridej(c) {
  if (ceka || pin.length >= DELKA) return;
  pin += c; if (pin.length < DELKA) return kresli();
  ceka = true; kresli('cekam');
  const v = await odemkni(pin); ceka = false; pin = '';
  if (!okno.open) return;
  if (v !== 'ok') return kresli(v);
  const f = potom; okno.close(); f();
}
const uber = () => { if (!ceka) { pin = pin.slice(0, -1); kresli(); } };

function postav() {
  okno = document.createElement('dialog'); okno.className = 'pin'; okno.tabIndex = -1; okno.setAttribute('aria-labelledby', 'pin-nadpis');
  okno.innerHTML = `<h2 id="pin-nadpis">Zadej PIN</h2><p>Odpovědi odemyká učitel. Tohle zařízení si je pak pamatuje.</p><div class="tecky" role="img">${'<i></i>'.repeat(DELKA)}</div><p class="zprava" role="status"></p><div class="klavesy">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((c) => `<button type="button" data-c="${c}">${c}</button>`).join('')}<button type="button" class="uber">Smazat</button><button type="button" data-c="0">0</button><button type="button" class="zavri">Zavřít</button></div>`;
  okno.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.c) pridej(b.dataset.c); else if (b.className === 'uber') uber(); else okno.close(); });
  okno.addEventListener('close', () => { pin = ''; potom = () => {}; });
  // dokud je okno otevřené, klávesy patří jemu a hodina pod ním nelistuje
  window.addEventListener('keydown', (e) => {
    if (!okno.open || e.ctrlKey || e.metaKey || e.altKey) return;
    e.stopPropagation();
    if (/^\d$/.test(e.key)) { if (!e.repeat) pridej(e.key); } else if (e.key === 'Backspace') uber(); else if (['Escape', 'Tab', 'Enter', ' '].includes(e.key)) return;
    e.preventDefault();
  }, true);
  document.body.append(okno);
}
// otevře okno a po správném PINu zavolá f
export function zadejPin(f = () => {}) {
  if (!okno) postav();
  if (okno.open) return;
  pin = ''; potom = f; kresli(); okno.showModal(); okno.focus();
}
