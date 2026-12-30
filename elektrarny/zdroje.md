# Zdroje k hodině 10: Elektrárny a skladování energie

Ověřeno 27. 12. 2026. Otázky a doplňovačka jsou doslova z metodického listu NEZkreslené vědy „Skladování energie“, autor Mgr. Jan Podpěra, Akademie věd ČR ([metodický list](https://www.otevrenaveda.cz/export/sites/otevrenaveda/.content/files/metodicke-listy/S04E08-Skladovani-energie.pdf), [video](https://www.youtube.com/watch?v=utAwU1ww_7s)). Základem odpovědí je řešení od Vojtěcha Konopy. Kresby a model jsou vlastní.

| Co tvrdíme | Zdroj |
|---|---|
| Výroba elektřiny v Česku za rok 2025 podle druhu elektrárny | Český statistický úřad, [veřejná databáze](https://data.csu.gov.cz/), tabulka ENE01T01 Bilance elektrické energie v ČR (aktualizace 29. 7. 2026), dodal Vojtěch Konopa |
| Ve většině tepelných elektráren roztáčí generátor pára | [ČEPS](https://www.ceps.cz/cs/data), služba CepsData, vlastní součet za rok 2025: parní 29,28 TWh, paroplynové 2,56 TWh |
| Spotřeba, slunce, čerpání a výroba přečerpávacích elektráren 22. 4. a 21. 1. 2026 po hodinách | [ČEPS](https://www.ceps.cz/cs/data), služba CepsData |
| Dlouhé Stráně: 2 × 325 MW, spád 510,7 m, horní nádrž 2,72 mil. m³, od roku 1996, stroje v podzemí | [ČEZ, Dlouhé Stráně](https://www.cez.cz/cs/o-cez/vyrobni-zdroje/obnovitelne-zdroje/voda/vodni-elektrarny/ceska-republika/dlouhe-strane-58155) |
| Na plný výkon z klidu za 90 sekund, provoz asi 6 hodin | [Přečerpávací vodní elektrárna Dlouhé stráně](https://cs.wikipedia.org/wiki/P%C5%99e%C4%8Derp%C3%A1vac%C3%AD_vodn%C3%AD_elektr%C3%A1rna_Dlouh%C3%A9_str%C3%A1n%C4%9B) |
| Dalešice: 480 MW, spád 90 m, od roku 1978, voda i pro Dukovany | [ČEZ, Dalešice](https://www.cez.cz/cs/o-cez/vyrobni-zdroje/obnovitelne-zdroje/voda/vodni-elektrarny/ceska-republika/dalesice-58156), na téže stránce je i údaj 475 MW |
| Štěchovice: 45 MW, od roku 1947, horní nádrž na kopci Homole | [Vodní elektrárna Štěchovice](https://cs.wikipedia.org/wiki/Vodn%C3%AD_elektr%C3%A1rna_%C5%A0t%C4%9Bchovice), [Přečerpávací vodní elektrárna](https://cs.wikipedia.org/wiki/P%C5%99e%C4%8Derp%C3%A1vac%C3%AD_vodn%C3%AD_elektr%C3%A1rna) |
| Dnes u nás přečerpávají tři elektrárny. Pastviny (do roku 1964) a Černé jezero (omezeno roku 1960) vodu dřív čerpaly také, dnes ne | [Přečerpávací vodní elektrárna](https://cs.wikipedia.org/wiki/P%C5%99e%C4%8Derp%C3%A1vac%C3%AD_vodn%C3%AD_elektr%C3%A1rna) |
| Přečerpávací elektrárna vrátí asi 75 % energie | [Přečerpávací vodní elektrárna](https://cs.wikipedia.org/wiki/P%C5%99e%C4%8Derp%C3%A1vac%C3%AD_vodn%C3%AD_elektr%C3%A1rna) |
| Lithium-iontový akumulátor vrátí 80 až 90 % | [Lithium-ion battery](https://en.wikipedia.org/wiki/Lithium-ion_battery) |
| Setrvačník vrátí 85 až 90 %, vakuum, magnetická ložiska, uhlíková vlákna, mnoho cyklů | metodický list (85 %), [Flywheel energy storage](https://en.wikipedia.org/wiki/Flywheel_energy_storage) (až 90 %) |
| Stlačený vzduch: 42 % (Huntorf, 1978) až 71 % (Huai'an, 2026) | [Compressed-air energy storage](https://en.wikipedia.org/wiki/Compressed-air_energy_storage) |
| Setrvačník gyrobusu: 1,5 t, průměr 1,6 m, 3 000 otáček za minutu, 9,15 kWh | [Gyrobus](https://cs.wikipedia.org/wiki/Gyrobus) |
| Gyrobus ujel na jedno roztočení asi 6 km, jezdil v Yverdonu a v Gentu | [Gyrobus](https://en.wikipedia.org/wiki/Gyrobus) |
| Sluneční panely dávají stejnosměrný proud, střídač ho mění na střídavý | [Fotovoltaika](https://cs.wikipedia.org/wiki/Fotovoltaika) |
| Dukovany jsou první jaderná elektrárna v Česku, od roku 1985 | [Jaderná elektrárna Dukovany](https://cs.wikipedia.org/wiki/Jadern%C3%A1_elektr%C3%A1rna_Dukovany) |

## Výpočty

- Podíly 2025: tepelné 36 603 GWh (47,9 %), jaderné 32 067 (42,0 %), sluneční 4 375 (5,7 %), vodní 2 657 (3,5 %), větrné 666 (0,9 %), celkem 76 368 GWh. Tepelné zahrnují i paroplynové a kogenerační jednotky. Po zaokrouhlení vyjde přesně 100 %. Je to výroba, ne spotřeba, 7 432 GWh se vyvezlo.
- Data ČEPS jsou z veřejné služby `https://www.ceps.cz/_layouts/CepsData.asmx` (operace `Load` a `Generation`, verze RT). Ručně jdou zobrazit na stránce [ČEPS, Data](https://www.ceps.cz/cs/data), volby Zatížení a Výroba. Hodinové hodnoty obou dnů byly 28. 12. 2026 staženy znovu a souhlasí.
- Roční součet podle ČEPS (parní 29,28 TWh, paroplynové 2,56 TWh, celkem 73,02 TWh) je vlastní výpočet z měsíčních průměrů, ČEPS ho takhle nezveřejňuje. Proč je celek nižší než u ČSÚ, nevíme. V grafu ho nepoužíváme.
- Voda: *E* = *m* · *g* · *h* s *g* = 10 N/kg. Pro 2,7 mil. m³ a 510 m vyjde 3,83 GWh, při 650 MW na 5,9 hodiny. Nabití mobilu počítáme jako 15 Wh.
- Setrvačník: energie roste s druhou mocninou otáček. Údaj 9,15 kWh leží mezi plným kotoučem (6,6 kWh) a tenkým věncem (13,2 kWh) stejné hmotnosti a průměru.
- Tři přečerpávací elektrárny dohromady: 650 + 480 + 45 = 1 175 MW, v lednové poledne na grafu byla spotřeba 11 700 MW.

## Co je zjednodušené

- Velikosti v modelu a v kresbách nejsou ve správném poměru. Hora, tunel a nádrže jsou jen znázorněné, skutečné přivaděče jsou delší a nádrže se plní hodiny.
- Uložená energie se počítá z výšky mezi nádržemi, bez ztrát a bez toho, že hladiny během provozu klesají a stoupají.
- Elektrárny jsou nakreslené jako řetěz. Chybí chlazení páry, druhý a třetí okruh jaderné elektrárny, převodovka větrné elektrárny a transformátory.
- V českých sítích se dnes čerpá hodně kolem poledne, kdy svítí slunce, a v zimě i v noci. Starší texty mluví jen o noci.

## Ověřeno dvěma zdroji

Roky, prvenství a čísla z obrazovek, druhá kontrola 28. 12. 2026. U hvězdičky jde stránka odsud číst jen ve výpisu vyhledávače, ne celá.

| Údaj | Zdroj | Druhý zdroj |
|---|---|---|
| Výroba 2025: celkem 76 368 GWh, tepelné 36 603, jaderné 32 067 | Český statistický úřad (původce údaje) | [ERÚ podle TN.cz](https://tn.nova.cz/zpravodajstvi/clanek/663493-odkud-se-v-cesku-bere-elektrina-a-co-vlastne-znamenaji-obnovitelne-zdroje)*: celkem 76,4 TWh, jaderné 32,1 |
| Dlouhé Stráně: 2 × 325 MW, spád 510,7 m, největší v Česku, od roku 1996 | [ČEZ](https://www.cez.cz/cs/o-cez/vyrobni-zdroje/obnovitelne-zdroje/voda/vodni-elektrarny/ceska-republika/dlouhe-strane-58155) | [Wikipedie](https://cs.wikipedia.org/wiki/P%C5%99e%C4%8Derp%C3%A1vac%C3%AD_vodn%C3%AD_elektr%C3%A1rna_Dlouh%C3%A9_str%C3%A1n%C4%9B) |
| Na plný výkon za 90 sekund | [Wikipedie](https://cs.wikipedia.org/wiki/P%C5%99e%C4%8Derp%C3%A1vac%C3%AD_vodn%C3%AD_elektr%C3%A1rna_Dlouh%C3%A9_str%C3%A1n%C4%9B) | [Deník](https://www.denik.cz/cesko/dlouhestrane20080904/)*: asi za minutu a půl |
| Plný výkon asi 6 hodin | [Wikipedie](https://cs.wikipedia.org/wiki/P%C5%99e%C4%8Derp%C3%A1vac%C3%AD_vodn%C3%AD_elektr%C3%A1rna_Dlouh%C3%A9_str%C3%A1n%C4%9B): 5,7 hodiny | [ČEZ](https://www.cez.cz/cs/pro-media/tiskove-zpravy/precerpavaci-vodni-elektrarna-dlouhe-strane-slavi-30-let-pilir-ceske-energetiky-a-vyhledavany-technicky-unikat-je-ve-vyborne-kondici-235567): 3 700 MWh, při 650 MW 5,7 hodiny |
| Dalešice: 480 MW, od roku 1978 | [ČEZ](https://www.cez.cz/cs/o-cez/vyrobni-zdroje/obnovitelne-zdroje/voda/vodni-elektrarny/ceska-republika/dalesice-58156) | [Wikipedie](https://cs.wikipedia.org/wiki/P%C5%99e%C4%8Derp%C3%A1vac%C3%AD_vodn%C3%AD_elektr%C3%A1rna_Dale%C5%A1ice) |
| Štěchovice: od roku 1947, nové soustrojí 45 MW od roku 1996 | [ČEZ](https://www.cez.cz/cs/pro-media/tiskove-zpravy/precerpavaci-elektrarna-ve-stechovicich-slavi-30-let.-do-site-dodala-vice-nez-12-miliardy-kwh-elektriny-243197) | [Wikipedie](https://cs.wikipedia.org/wiki/Vodn%C3%AD_elektr%C3%A1rna_%C5%A0t%C4%9Bchovice) (rok 1947) |
| Přečerpávací elektrárna vrátí asi 75 % | [Wikipedie](https://cs.wikipedia.org/wiki/P%C5%99e%C4%8Derp%C3%A1vac%C3%AD_vodn%C3%AD_elektr%C3%A1rna) | [PNNL](https://www.pnnl.gov/news-media/worlds-energy-storage-powerhouse)*: 80 % |
| Akumulátor vrátí 80 až 90 % | [Wikipedie](https://en.wikipedia.org/wiki/Lithium-ion_battery) | [PNNL](https://gridpiq.pnnl.gov/v2-beta/doc/technologies/es/es-efficiency/)*: 83 % |
| Setrvačník vrátí 85 až 90 % | [Wikipedie](https://en.wikipedia.org/wiki/Flywheel_energy_storage): až 90 % | metodický list Akademie věd: 85 %; [PNNL](https://gridpiq.pnnl.gov/v2-beta/doc/technologies/es/es-efficiency/)*: jen 81 % |
| Stlačený vzduch vrátí 42 až 71 % | [Wikipedie](https://en.wikipedia.org/wiki/Compressed-air_energy_storage) | [University of Michigan](https://css.umich.edu/publications/factsheets/energy/us-grid-energy-storage-factsheet)*: dnešní elektrárny 42 až 55 % |
| Setrvačník gyrobusu 1,5 t, 3 000 otáček za minutu, ujede asi 6 km | [Wikipedie](https://cs.wikipedia.org/wiki/Gyrobus) | [Automobil Revue](https://automobilrevue.cz/rubriky/clanky/historie/gyrobus-nikoli-nerealna-alternativa_49390.html)*: téměř 10 kWh, asi 6 km |
| Dukovany od roku 1985 | [ČEZ](https://www.cez.cz/cs/o-cez/vyrobni-zdroje/jaderna-energetika/jaderna-energetika-v-ceske-republice/edu) | [Wikipedie](https://cs.wikipedia.org/wiki/Jadern%C3%A1_elektr%C3%A1rna_Dukovany) |

Když se tepelné elektrárny rozdělí podle paliva, je první jádro (32,1 TWh) a druhé hnědé uhlí (25,2 TWh, obojí ERÚ podle TN.cz). Proto je na obrazovce napsané, co všechno do tepelných patří.

## Video
[Skladování energie](https://www.youtube.com/watch?v=utAwU1ww_7s), NEZkreslená věda, Akademie věd ČR. Jen odkaz, nic se nepřebírá. Existenci a autora ověřeno 30. 12. 2026 dotazem na YouTube; video odsud přehrát nejde, zhlédnout ho musí učitel. Seznam dílů: [Otevřená věda](https://www.otevrenaveda.cz/cs/pro-skoly-a-verejnost/nezkreslena-veda/), otázky podle toho, co díl probírá: [metodický list](https://www.otevrenaveda.cz/export/sites/otevrenaveda/.content/files/metodicke-listy/S04E08-Skladovani-energie.pdf).
