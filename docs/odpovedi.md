# Odpovědi k pracovním listům za PINem

Od 29. 12. 2026 nejsou odpovědi v kódu ani na webu. Jsou v databázi Supabase „RPG Matematika cloud“ a stránka je dostane až po zadání PINu.

## Jak to funguje

1. Učitel klepne na „Ukázat odpověď“ nebo na „Odemknout odpovědi“ na rozcestníku a zadá šest číslic.
2. Databáze PIN ověří a pošle zařízení náhodný klíč. S ním si stránka stáhne odpovědi všech hodin.
3. Zařízení si klíč a odpovědi uloží (`FYZIKA_ODPOVEDI` v `localStorage`), PIN ne. Dál se nikam nic neposílá a odpovědi fungují i bez internetu.
4. „Zamknout odpovědi“ na rozcestníku všechno ze zařízení smaže.

Bez PINu jsou vidět otázky a zadání, u příkladů z listů nápověda a vzorec, ale ne výsledek. Náhodné příklady a výklad jsou volné.

## Co je kde

| Co | Kde |
|---|---|
| Znění otázek, zadání a počty písmen v doplňovačce | `<hodina>/kod/list.js` |
| Stažení, uložení a zamčení | `spolecne/kod/odpovedi.js` |
| Okno na PIN | `spolecne/kod/zamek.js` |
| Struktura databáze (4 tabulky, 2 funkce) | `databaze/fyzika-odpovedi.sql` |
| Odpovědi, jejich zdrojový kód a co v nich kontroly hledají | `soukrome/`, do veřejného repozitáře nepatří |

Výsledky příkladů se počítají přímo na stránce, zamčené je jen jejich zobrazení. Kdo umí číst kód, spočítá si je i bez PINu. U otázek a doplňovačky to nejde, ty v kódu nejsou.

## Bezpečnost

- Tabulky nejsou přes web čitelné vůbec, ven vedou jen funkce `fyzika_odemkni` a `fyzika_odpovedi_vse`.
- V databázi je jen otisk PINu (bcrypt) a otisky klíčů zařízení.
- Po 10 špatných pokusech za 15 minut se nové odemykání zastaví. Odemčená zařízení jedou dál.
- PIN nepiš do kódu, zprávy commitu, testů ani PR.

## Změna PINu

V databázi nahradit `fyzika_pin.otisk` novým otiskem (`extensions.crypt(PIN, extensions.gen_salt('bf', 10))`) a smazat všechny řádky ve `fyzika_zarizeni`. Potom zvednout `VERZE` v `spolecne/kod/odpovedi.js`, sestavit a nasadit: odemčená zařízení se tím zamknou.

## Změna odpovědi

1. Upravit `soukrome/<hodina>/list.js` a spustit `node soukrome/data.mjs`.
2. Nahrát řádek hodiny do `fyzika_odpovedi`. Velký objem se nahrává dočasnou funkcí s jednorázovým klíčem, která se hned smaže.
3. Zvednout `VERZE` v `spolecne/kod/odpovedi.js`, sestavit a nasadit: odemčená zařízení si odpovědi stáhnou znovu.

## Kontroly

`node tests/pin.cjs` zkouší zámek ve všech hodinách s napodobenou databází. Když je po ruce `soukrome/`, kontrolují se i pravé odpovědi a to, že žádná nezůstala ve veřejném kódu. Bez ní běží testy se zkušebními odpověďmi (vynutit jde `ZKUSEBNI=1`).

Když odpověď odkazuje na písmena v obrázku (A, B, C), patří k otázce v `kod/list.js` ještě `nech: true`, jinak obrázek po ukázání odpovědi zmizí. Hlídá to `node tests/pin.cjs chovani obrazky1366a` (a další tři části).
