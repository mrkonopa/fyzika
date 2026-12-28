import { otazky } from '../../spolecne/kod/list.js';
import { obvod2d } from './schema.js';

// Otázky z Vojtova listu 11 doslova, základem odpovědí je jeho řešení.
const p = (...r) => r.map((t) => `<p>${t}</p>`).join(''), ul = (...r) => `<ul>${r.map((t) => `<li>${t}</li>`).join('')}</ul>`;
const NA = 'Na<sup>+</sup>', CL = 'Cl<sup>−</sup>';
export const OTAZKY = otazky([
  { o: 'Napiš příklad kapaliny, která nevede elektrický proud:', a: ul('<b>destilovaná voda</b>', 'olej', 'benzín, petrolej', 'líh') },
  { o: 'Napiš příklad kapaliny, která vede elektrický proud:', a: ul('<b>slaná voda</b> (roztok soli)', 'kyselina v autobaterii', 'voda z vodovodu', 'ocet') },
  { o: 'Za jakých podmínek vedou kapaliny elektrický proud?', a: p('Když obsahují <b>volné ionty</b> (nabité částice).', 'To jsou roztoky solí, kyselin a zásad a také taveniny solí.') },
  { o: 'Jak nazýváme sloučeniny, které obsahují volné ionty?', a: p('<b>elektrolyty</b>') },
  { o: 'Jaké známe elektrody?', a: `<dl class="znacky"><dt class="kladny">+</dt><dd><b>anoda</b> je kladná elektroda</dd><dt class="zaporny">−</dt><dd><b>katoda</b> je záporná elektroda</dd></dl><p class="male">Platí to při elektrolýze, když je kapalina připojená ke zdroji napětí.</p>` },
  { o: 'Popiš na obrázku elektrody, vyznač směr elektrického proudu v obvodu a směr iontů v elektrolytu. Napiš, o jaký elektrolyt se jedná.', vzdy: `<div class="obr-listu">${obvod2d({ ionty: 4, jas: 0.9 })}</div>`, a: `<div class="obr-listu">${obvod2d({ ionty: 4, jas: 0.9, proud: true, smery: true, popisy: true, popis: 'Řešení: vlevo anoda plus, vpravo katoda minus, proud jde od kladného pólu baterie k anodě, kapalinou ke katodě a přes žárovku a ampérmetr zpátky; ionty sodíku jdou ke katodě, ionty chloru k anodě' })}</div><p class="pod-obr">Elektrolyt je <b>roztok kuchyňské soli</b> (NaCl).</p>` },
  { o: 'Jaký je rozdíl mezi vedením elektřiny v kovech a elektrolytech?', a: p('V <b>kovech</b> vedou proud volné <b>elektrony</b> a látka se přitom nemění.', 'V <b>elektrolytech</b> vedou proud kladné a záporné <b>ionty</b>, které jdou k elektrodám. Na elektrodách se vylučují látky a roztok se mění. Říká se tomu <b>elektrolýza</b>.') },
  { o: 'K čemu můžeme vedení elektrického proudu v kapalině využít?', a: ul('<b>elektrolýza</b>: výroba hliníku, chloru a vodíku, čištění mědi', '<b>pokovování</b>: zinkování, niklování, chromování, zlacení', '<b>galvanoplastika</b>: kovové otisky a formy', '<b>galvanické články a akumulátory</b>, tedy baterie') },
  { o: 'Na co si musíme kvůli tomuto jevu dávat pozor?', a: `${p('Voda s rozpuštěnými látkami vede proud: voda z vodovodu, pot i mokrá kůže. Hrozí <b>úraz elektrickým proudem</b>.')}${ul('nesahat na elektrické přístroje mokrýma rukama', 'nepoužívat spotřebiče u vody (vana, bazén)', 'nehasit elektrická zařízení vodou')}` },
]);
