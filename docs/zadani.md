# Zadání

## Co Vojta chce (27. 12. 2026)
> Pomocník pro fyziku. Další projekt na stejné úrovni jako RPG matematika. Budou tam 3D modely, animace, videa, vysvětlení. Celé koncipované jako doprovodník pro mě jako učitele, když učím fyziku v deváté třídě.

Materiály, podle kterých učí, jsou na školním Disku (viz `osnova.md`).

## Co je rozhodnuté
- Vlastní veřejný repozitář `fyzika`, adresa `https://mrkonopa.github.io/fyzika/`. Hlavní web má do limitu GitHub Pages jen asi 130 MB.
- Osnova jde podle Vojtových očíslovaných listů 1–19, vedle nich stojí vesmír.
- Pracovní listy obsahují jen otázky. K listům 1–14 má Vojta na Disku i PDF s řešením (viz `osnova.md`).

Vojtovy odpovědi z 27. 12. 2026:
- **Ukázková hodina:** transformátor (listy 8 a 9).
- **Pro koho:** jen pro Vojtu u projektoru.
- **Odpovědi k listům:** smějí být veřejně na webu, v hodině se odkrývají po jedné. Základem jsou jeho PDF s řešením, fakta se ověří ze zdroje a zkrátí pro projektor. Co nesedí, ukázat jemu. Testy a jejich řešení na web nepatří.
- **Videa:** vlastní; cizí jen jako odkaz, který se otevře v novém okně. Od 30. 12. 2026 má každá hodina před zápisem jedno cizí video: přednost má NEZkreslená věda, když díl není, tak pokus nebo něco populárně naučného. `npm run videa` se zeptá, jestli všechna ještě existují.
- **Co je jeho v listech 8 a 9:** texty otázek, schéma v otázce 2 a všech 12 příkladů. 3D kresba a fotky v listu 8 jeho nejsou, na web nesmějí.
- **Video v hodině Transformátor:** žádné, pohyb ukazuje animace.
- **Další hodina:** 5 Elektromagnetická indukce.
- **Rozcestník** (`index.html`): obsah učebnice, hodiny 1–19 podle osnovy, hotové jsou odkazy. Z každé obrazovky hodiny se do něj vrací klepnutím na „Témata“ pod číslem hodiny vlevo nahoře.
- **Vzhled:** světlá učebnice (návrh A). Společné styly jsou ve `spolecne/hodina.css`.

## Stavba jedné hodiny (Vojta schválil 27. 12. 2026 na hodině `transformator/`)
1. **Otázka na začátek** z běžného života, o které se dá mluvit.
2. **3D model:** otáčení, přiblížení, popisky zapnout a vypnout, rozebrat na části.
3. **Jak to funguje:** animace s odkrývaným výkladem a pokusem „co když“ (u transformátoru baterie místo střídavého zdroje).
4. **Posuvníky:** učitel mění veličinu a třída vidí, co to udělá, vedle běží graf a skutečná čísla.
5. **Souvislosti a využití:** obrazovky podle tématu (u transformátoru ztráty a cesta elektřiny).
6. **Zápis do sešitu,** krátký text, který jde opsat.
7. **Pracovní list:** otázky z listu a odpovědi, které učitel odkrývá po jedné.
8. **Příklady** z listu i náhodné, s nápovědou ve třech krocích (co čekáme → vzorec → výpočet), kde se v hodině počítá.

Ovládání jako u prezentace: šipky, dálkový ovladač nebo klepnutí, velké písmo, nic se nespustí samo. Video jen tam, kde pohyb v čase vysvětlí víc než model.

## Na co se ještě zeptat
1. **Které otázky v dalších listech jsou z NEZkreslené vědy.** Vojta 27. 12. 2026: většina textů je jeho, některé jsou z NEZkreslené vědy a jdou prý použít. Web Akademie věd ale píše jen „část obsahu“ pod licencí Creative Commons a neříká která, proto to ověřovat u každého listu zvlášť. V listech 5 a 6 se žádná shoda s jejich metodickými listy k elektřině nenašla. **List 10** je doslova jejich metodický list „Skladování energie“ (S04E08, Mgr. Jan Podpěra). Licence u něj na webu Akademie věd ani v PDF uvedená není; Vojta 27. 12. 2026 rozhodl použít ho doslova jako volně šiřitelný. Autor a odkaz na zdroj jsou u otázek uvedené.

## Postup
1. ✅ Přečíst listy 8 a 9 i s obrázky, položit otázky.
2. 🟡 (stavba schválená, zbývá zkouška na skutečném projektoru a iPadu) Jedna ukázková hodina od začátku do konce, snímky z projektoru i iPadu, Vojtův verdikt.
3. Podle verdiktu ustálit stavbu hodiny a sdílené části (přehrávač modelů, posuvníky, písmo, testy).
4. Další hodiny, vždy se schválením. Vojta 27. 12. 2026: nejdřív postupně dodělat všechny, teprve potom řekne, co kam přidat.
5. Doplňky po dodělání všech hodin, kam a co určí Vojta. Zatím zmínil animované 3D modely, které se rozloží na díly: jaderný reaktor (hodina 18) a transformátor (hodina 8). Modely proto skládat z pojmenovaných dílů, ať jdou rozložit i zpětně. Vojta 29. 12. 2026: začít reaktorem (hodina 18, obrazovka „reaktor na díly“ hotová, čeká na jeho verdikt), transformátor potom podle stejného vzoru.
6. Odpovědi za PINem (Vojta 27. a 29. 12. 2026): nesmí být v kódu stránky, proto leží v Supabase a stránka je stáhne až po zadání PINu. Zadá se jednou a zařízení si odpovědi zapamatuje. Jak to funguje a jak změnit PIN nebo odpověď: `docs/odpovedi.md`. Protože staré odpovědi zůstaly v historii gitu, veřejný repozitář se založí znovu bez historie a dnešní se přepne na soukromý.
7. ✅ Rozcestník hodin. Zbývá odkaz ze stránky projektů na hlavním webu (jiný repozitář, jen na Vojtův pokyn).
8. Po hodině 19 ještě listy 20 Jaderná fúze (tokamak) a 21 Urychlovač částic (LHC). Vojta 28. 12. 2026.
9. ✅ Ikonka na kartě prohlížeče (bílý atom na modré, od 30. 12. 2026 místo žluté na Vojtovo přání). Předloha je `spolecne/ikona.svg`, obě PNG se kreslí z ní a test hlídá, že se shodují. Nová hodina si tři řádky s ikonkou bere z hlavičky předchozí hodiny.
