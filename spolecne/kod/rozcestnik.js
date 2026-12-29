// Rozcestník: tlačítko, kterým učitel odpovědi odemkne ještě před hodinou, nebo je na cizím zařízení zase zamkne.
import { odemceno, zamkni, sleduj } from './odpovedi.js';
import { zadejPin, ZAMEK } from './zamek.js';

const b = document.getElementById('odpovedi'), stav = document.getElementById('stav-odpovedi');
function kresli() {
  b.innerHTML = `${ZAMEK}${odemceno() ? 'Zamknout' : 'Odemknout'} odpovědi`;
  stav.textContent = odemceno() ? 'Odpovědi jsou na tomhle zařízení odemčené.' : 'Vesmír přibude později.';
}
b.addEventListener('click', () => (odemceno() ? zamkni() : zadejPin()));
sleduj(kresli); kresli(); b.hidden = false;
