# Fyzika 9

Physics for 9th grade in my school.

Doprovod k hodinám fyziky v 9. třídě: 3D modely, animace, videa a vysvětlení.

Autor: Vojtěch Konopa · další projekty: [mrkonopa.github.io](https://mrkonopa.github.io/projects/)

## Hodiny
- `transformator/`: Transformátor (listy 8 a 9)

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
`sestav` složí skripty hodiny z `transformator/kod/` do `transformator/hodina.js`, který stránka načítá. Po každé změně v `kod/` nebo `spolecne/ovladani.js` ho spusť a ulož i výsledek.

Knihovna three.js má licenci MIT (`licence/three.txt`), písmo Lexend OFL (`fonts/licence/`).
