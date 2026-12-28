# Fyzika 9

Physics for 9th grade in my school.

Doprovod k hodinám fyziky v 9. třídě: 3D modely, animace, videa a vysvětlení.

Autor: Vojtěch Konopa · další projekty: [mrkonopa.github.io](https://mrkonopa.github.io/projects/)

Web: [mrkonopa.github.io/fyzika](https://mrkonopa.github.io/fyzika/)

## Hodiny
`index.html` je rozcestník se všemi hodinami, hotové jsou odkazy.
- `pole-civky/`: Magnetické pole cívky s proudem (list 1)
- `elektromagnet/`: Elektromagnet (list 2)
- `opakovani-elektriny/`: Opakování elektřiny (list 3)
- `elektromotor/`: Elektromotor (list 4)
- `indukce/`: Elektromagnetická indukce (list 5)
- `stridavy-proud/`: Střídavý proud (list 6)
- `mereni-proudu/`: Měření střídavého proudu (list 7)
- `transformator/`: Transformátor (listy 8 a 9)
- `elektrarny/`: Elektrárny a skladování energie (list 10)
- `proud-v-kapalinach/`: Proud v kapalinách (list 11)
- `proud-v-plynech/`: Proud v plynech (list 12)
- `polovodice/`: Polovodiče (list 13)
- `elektromagneticke-vlny/`: Elektromagnetické vlny a záření (list 14)
- `atom/`: Atom (list 15)

## Práce s projektem
```bash
npm install
```
```bash
npm run sestav
```
```bash
npm test
```
`sestav` složí skripty každé hodiny z její složky `kod/` a ze `spolecne/` do souboru `hodina.js`, který stránka načítá. Po každé změně ho spusť a ulož i výsledek, test to hlídá. Novou hodinu připiš do seznamu v `sestav.cjs` a v `index.html` z ní udělej odkaz.

Knihovna three.js má licenci MIT (`licence/three.txt`), písmo Lexend OFL (`fonts/licence/`).
