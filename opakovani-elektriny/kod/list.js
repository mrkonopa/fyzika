import { otazky } from '../../spolecne/kod/list.js';
import { trojuhelnik } from './vzorce.js';

// Otázky z Vojtova listu 3. Odpovědi tu nejsou, stránka je dostane z databáze po zadání PINu (docs/odpovedi.md).
export const OTAZKY = otazky([
  { o: 'Jakou má elektrické napětí značku a jednotku?' },
  { o: 'Jakou má elektrický proud značku a jednotku?' },
  { o: 'Jakou má elektrický odpor značku a jednotku?' },
  { o: 'Čím větší odpor má vodič, tím … proud jím teče.' },
  { o: 'Čím měříme proud a čím napětí? V jakém zapojení?' },
  { o: 'Jaké napětí je v zásuvce, v tužkové baterii a v akumulátoru auta?' },
  { o: 'Nakresli základní obvod. Co v něm musí být a jaké podmínky musí splnit?' },
  { o: 'Jakou má elektrická práce značku a jednotku?' },
  { o: 'Jakou má výkon značku a jednotku?' },
  { o: 'Doplň trojúhelník pro výpočet práce a výkonu.', vzdy: `<div class="dvojice">${trojuhelnik(['…', '…', '…'])}${trojuhelnik(['…', '…', '…'])}</div>` },
  { o: 'Urči příkon a odpor 12 V automobilové žárovky, kterou prochází proud 3 A.' },
  { o: 'Spotřebičem na 28 V teče 60 s proud 200 mA. Jakou práci vykonají síly elektrického pole?' },
]);
