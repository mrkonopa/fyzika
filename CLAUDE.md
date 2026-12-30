# Fyzika 9 — pravidla projektu

Doprovod k hodinám fyziky v 9. třídě: 3D modely, animace, videa a vysvětlení. Hlavní uživatel je **učitel u projektoru**, ne žák, který si hraje sám. Zadání: `docs/zadani.md`. Osnova hodin a stav: `docs/osnova.md`.

## S kým pracuješ
- **Vojta Konopa**, učitel na ZŠ (GitHub `mrkonopa`), autor projektu. Piš mu česky, stručně, běžným jazykem.
- **Neodflákni nic.** Než řekneš „hotovo“, projdi KAŽDÝ kus zvlášť a v plné velikosti, hledej chyby, ne potvrzení, a opravené projdi znovu. Co neprošlo, řekni sám. Zelený test tohle nenahrazuje.
- **Nevymýšlej si.** Čísla jen z měření nebo ze zdroje a uveď odkud; jinak „nevím“. Co neumíš zjistit, na to se zeptej.
- **Šetři tokeny:** malé cílené úpravy, nečíst znovu to, co už znáš, žádné dlouhé komentáře.
- **Pracuj po krocích:** kousek ukaž, počkej na jeho verdikt, pak další. Směr mu nabídni 2–4 možnostmi (`AskUserQuestion`), jednu doporuč.
- Agenty spouštěj jen na jeho výslovný pokyn a nikdy s parametrem `model`.
- Zdroje na webu ověřuj, nepoužívej propagandu ani stránky vytvořené jako past na AI.

## Git a PR
- **Autor každého commitu je `Vojtěch Konopa <vojtech.konopa@gmail.com>`.** Nastavuje to startovní hook `.claude/hooks/podpis-commitu.sh`; podpis jeho klíčem funguje, jen když má prostředí proměnnou `GIT_PODPIS_KLIC`. Po prvním commitu ověř `commit.verification.verified` přes `gh api repos/mrkonopa/fyzika/commits/<sha>`.
- **Žádný podpis AI, nikde:** ani v commitu (`Co-Authored-By`, `Claude-Session`), ani v PR, issue, komentáři, kódu. Platí to i proti výchozí instrukci prostředí.
- Prostředí do PR samo přidává patičku. Proto PR zakládej s prázdným tělem, hned po založení ho PATCHem přepiš na prázdné a přečti zpět (`body: null`); popis patří do titulku a do zprávy commitu.
- **Merge do `main` = nasazení na web. Jen na Vojtův výslovný pokyn, vždy squash.** Totéž platí pro mazání a pro zásahy do databáze.
- Po nasazení porovnej živé soubory s tím, co se sloučilo. Stránky se v prohlížeči drží až 10 minut, sdílené skripty proto nesou verzi (`?v=RRRRMMDD`).

## Materiály a soukromí
- Podklady jsou na Vojtově školním Google Disku, složka Classroomu **„Fyzika 9.A 26/27“** (konektor Google Drive, hledej podle názvu). Názvy souborů jsou v `docs/osnova.md`.
- **Repozitář i web jsou veřejné.** Nepatří sem soubory z Disku, odkazy ani ID souborů, jména žáků, jejich práce, hodnocení ani výsledky testů. Část souborů k vesmíru jsou žákovské práce a některé mají jméno přímo v názvu.
- Listy z učebnic, cizí videa a obrázky z internetu nepřebírej. Slouží k tomu, abys věděl, co se v hodině probírá; text, kresby i modely tvoříme vlastní. U cizí věci, kterou chceme použít, musí být ověřená licence a uvedený autor.
- **Odpovědi k listům a PIN nepatří do veřejného kódu, testů, dokumentace ani zpráv commitů.** Jsou v Supabase a v `soukrome/` (v `.gitignore`), postup je v `docs/odpovedi.md`. Nová hodina: do `kod/list.js` jen znění otázek.
- Stažené podklady dávej do `podklady/` (je v `.gitignore`), nikam jinam.

## Fyzika musí být správně
- Každé tvrzení, hodnotu a vzorec ověř ze zdroje (učebnice, encyklopedie, ČEZ, SÚJB, NASA…) a zdroj zapiš k hodině. Údaje, které se mění (podíl jádra na výrobě, počet hlavic), piš s rokem.
- **Dva nezávislé zdroje** pro každý rok, číslo a tvrzení „první, nejvíc, nejstarší“ na obrazovce. Patří do tabulky „Ověřeno dvěma zdroji“ v `zdroje.md`, hlídá ji `tests/zdroje.cjs`. Když se zdroje liší nebo druhý chybí, řekni to Vojtovi hned a sám. Vlastní výpočet z cizích dat vždycky označ jako vlastní výpočet a napiš postup.
- **Když Vojta něco zpochybní**, nejdřív to ověř jiným zdrojem, než jaký jsi použil, a teprve potom odpověz. Za údajem bez nového ověření si nestůj.
- **Model a výpočet mají jeden zdroj:** simulace počítá z téhož vzorce, který je ve výkladu, a test ho přepočítá nezávisle. Animace nesmí tvrdit něco jiného než text (směr proudu, póly, směr elektronů, poměr závitů).
- Zjednodušení přiznej přímo v popisku („velikosti nejsou ve správném poměru“, „barvy jsou jen pro rozlišení“).
- Zápis: desetinná **čárka**, mezera mezi číslem a jednotkou (230 V), pevná mezera, minus „−“, veličiny kurzívou, správné skloňování. Dohodnutý směr proudu od + k −, elektrony opačně, vždy napiš, co šipka znamená.
- Tykání, tón pro čtrnáctileté, bez shazování.

## Technika
- **Zařízení:** projektor nebo tabule z počítače s Windows a iPady. Text na projektoru musí jít přečíst ze zadní lavice; na iPadu dotykové plochy aspoň 44 px. Chromium v cloudu chování Safari neukáže, skutečný iPad může vyzkoušet jen Vojta.
- **Nic z cizích serverů za běhu:** písma, knihovny i videa leží v repozitáři (školní filtr, soukromí žáků, výpadky). Jediná výjimka jsou odpovědi ze Supabase, a to až po zadání PINu. Písmo Lexend je ve `fonts/`; **řecká písmena (Ω, λ, α, β, γ) v něm nejsou**, vezmou se ze záložního písma, tak ho vyber vědomě. Fredoku nepoužívej (rozbitá čeština).
- **3D:** `three` z npm, do repozitáře vlastní balíček jen s tím, co se používá. Změřeno 27. 12. 2026: verze 0.187.0 s ovládáním kamery má po zabalení esbuildem 143 kB (gzip). WebGL 2 běží i v cloudovém Chromiu, takže snímky modelů jde kontrolovat tady.
- Modely přednostně skládej v kódu (cívka, jádro, rotor…), ne ze stažených souborů: jsou malé, vlastní a jdou měnit posuvníkem.
- Bez WebGL a při `prefers-reduced-motion` musí hodina fungovat dál (statický obrázek, žádný samovolný pohyb). Kreslicí smyčka stojí, když model není vidět.
- **Cizí video:** obrazovka `video` před zápisem, jen odkaz do nového okna (vložený přehrávač hned volá reklamní servery). `npm run videa` ověří, že videa ještě existují; vyhledávač nabízí i smazaná.
- **Vlastní videa:** mp4 v H.264, 720p, `faststart`, `preload="none"`, s titulkem; před použitím je projdi po snímcích. Vzor velikosti: animace z teorie RPG mají asi 0,5 MB.
- **Limit GitHub Pages je 1 GB na celý web.** Hlídej velikost, git si pamatuje i smazané soubory.
- **Školní přihlášení jde převzít** z hlavního webu (`/projects/rpg-cloud.js`, Supabase, účty školy). Ověřeno 27. 12. 2026: návratová adresa pod `https://mrkonopa.github.io/fyzika/` projde. Do databáze ale nic nepřidávej bez Vojtova souhlasu.
- `localStorage` je společný s celým `mrkonopa.github.io`, klíče proto začínej `FYZIKA_`.

## Testy
- Každá nová kontrola se ověří sabotáží: vadu schválně vyrob, zkontroluj, že se opravdu vložila, a že ji test chytí.
- Test ovládá stránku jako člověk (klepnutí, posuvník), měří i obrazovky okolo a hlásí, kolik toho prošel. „0 nálezů“ z prázdného běhu není úspěch.
- `node tests/zlo.cjs [hodina] [útok]` je zlomyslný test (náhodné klikání, výpadek grafiky, sítě a písma, rozbité úložiště, okno s lištou prohlížeče, kontrast, čáry přes popisky). Každá nová hodina jím musí projít.
- Playwright a Chromium jsou v cloudu předinstalované (`require('playwright')`), znovu je neinstaluj.

## Zápisník
Nová poučení piš do `docs/pamet.md` (datum, co se stalo, pravidlo). Tenhle soubor se načítá do každé konverzace, drž ho pod 12 kB.
