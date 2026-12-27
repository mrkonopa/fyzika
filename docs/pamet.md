# Zápisník

- **27. 12. 2026, návrhy vzhledu.** Automatická kontrola prošla a snímky přesto ukázaly vady, které neměřila: uříznuté minus u −5 000 V v grafu, svorku přes číslo, popisky přes sebe po otočení modelu. → Obsah plátna (`canvas`) test rozložení nevidí. Vždy prohlédnout i krajní hodnoty posuvníků, poměr stran 4 : 3 a otočený model.
- **27. 12. 2026, vinutí modelu.** Dvě cívky na protějších nohách jádra dají napětí ve stejné fázi, jen když je druhá navinutá zrcadlově. → Směr vinutí, šipky pole a graf měnit vždy spolu.
- **27. 12. 2026, sabotáž testů hodiny.** Z devíti schválných vad test napoprvé tři nechytil: dvě sabotáže nic nerozbily a jedna ukázala skutečnou mezeru (nekontrolovala se první věta nápovědy). → U nechycené vady nejdřív zjistit, jestli se opravdu projevila, teprve pak měnit test.
- **27. 12. 2026, krok, který nic neodkryl.** S baterií tlačítko „Ukázat“ odkrývalo kroky schované varianty. → Varianty jedné obrazovky přepínat atributem `hidden`, listování takové kroky přeskakuje.
- **27. 12. 2026, první nasazení.** Po sloučení byl web 404, protože repozitář neměl zapnuté GitHub Pages. → „Sloučeno“ není „nasazeno“: po každém sloučení otevřít živou adresu a porovnat soubory.
- **27. 12. 2026, měření písma.** U otočených písmen v kresbě hlásil test menší písmo, než je. Bral jen vodorovnou složku zvětšení. → Velikost textu v SVG počítat z obou složek (`Math.hypot(a, b)`).
- **27. 12. 2026, snímek v pohybu.** Šipky proudu jsou vidět jen za pohybu, klidový snímek je neukáže. → Děj při focení zpomalit a zastavit v půlce, projít ho v obou směrech a s oběma póly.
- **27. 12. 2026, sabotáž testů hodiny 5.** Ze 16 schválných vad test napoprvé tři nechytil: jedna se kvůli pořadí klepnutí neprojevila, jedna se zkoušela jen na kraji dráhy magnetu, jedna měla moc volný práh. → Zkoušet i z prostředku dráhy a práh nastavit podle vady, která se opravdu stala.
