import { otazky } from '../../spolecne/kod/list.js';

// Otázky z Vojtova listu 13 doslova, základem odpovědí je jeho řešení.
const p = (...r) => r.map((t) => `<p>${t}</p>`).join(''), ul = (...r) => `<ul>${r.map((t) => `<li>${t}</li>`).join('')}</ul>`;
export const OTAZKY = otazky([
  { o: 'Kde najdeme polovodičové součástky?', a: `${p('<b>Téměř ve všech elektronických přístrojích.</b>')}${ul('počítače a mobily: procesory, paměti', 'televizory, nabíječky, LED světla', 'solární panely, auta, pračky', 'dálkové ovladače, hodinky, čidla')}` },
  { o: 'Jaký mají polovodičové součástky hlavní úkol?', a: `${p('<b>Řídí elektrický proud</b> v obvodu:')}${ul('<b>usměrňují</b> ho (dioda)', '<b>zesilují</b> a <b>spínají</b> ho (tranzistor)')}` },
  { o: 'Co můžeme považovat za předchůdce polovodičových součástek?', a: p('<b>Elektronky</b> (vakuové elektronky)') },
  { o: 'Co jsou to polovodiče?', a: p('Látky, jejichž vodivost je <b>mezi vodiči a izolanty</b>.', 'Silně závisí na <b>teplotě</b>, <b>osvětlení</b> a <b>příměsích</b>.') },
  { o: 'Jakou známe vodivost polovodičů?', a: ul('<b>vlastní</b> vodivost: čistý polovodič', '<b>nevlastní (příměsová)</b> vodivost: <b>typu N</b> a <b>typu P</b>') },
  { o: 'Uveďte příklad polovodiče.', a: p('<b>křemík (Si)</b>, germanium (Ge), selen, arsenid gallia') },
  { o: 'Kolik má atom křemíku valenčních elektronů? V čem jsou významné pro vodivost křemíku?', a: p('<b>Čtyři.</b> Tvoří jimi vazby se 4 sousedními atomy.', 'Při zahřátí nebo osvětlení se některé uvolní. Jsou z nich <b>volné elektrony</b>, které vedou proud, a po nich zůstanou <b>díry</b>.') },
  { o: 'Za jakých podmínek je křemík vodivý?', a: `${ul('při <b>vyšší teplotě</b> nebo <b>osvětlení</b>: elektrony se uvolní z vazeb', 'když do něj přidáme <b>příměsi</b>')}<p class="male">Za nízké teploty a ve tmě je to téměř izolant.</p>` },
  { o: 'Co jsou „díry“?', a: p('<b>Prázdná místa po elektronech</b>, které se uvolnily z vazeb.', 'Chovají se jako <b>kladný náboj</b> a také se pohybují.') },
  { o: 'Jak můžeme zlepšit vodivost polovodiče?', a: ul('přidáním <b>příměsí</b> (dotováním), třeba fosforu nebo boru', 'zvýšením <b>teploty</b>', '<b>osvětlením</b>') },
  { o: 'Která příměs má za následek vznik vodivosti typu N? Která typu P?', a: p('<b>Typ N</b>: příměs s 5 valenčními elektrony (fosfor, arsen, antimon). Přebývají volné elektrony.', '<b>Typ P</b>: příměs se 3 valenčními elektrony (bor, hliník, gallium, indium). Přebývají díry.') },
]);
