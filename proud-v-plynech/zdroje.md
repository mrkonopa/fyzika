# Zdroje k hodině 12: Proud v plynech

Ověřeno 28. 12. 2026. Otázky jsou doslova z listu 12 od Vojtěcha Konopy, základem odpovědí je jeho řešení. Texty, kresby i 3D model jsou vlastní, obrázky z listu se nepřebírají.

| Co hodina tvrdí | Zdroj |
|---|---|
| Plyn je běžně izolant, vodivým ho dělá ionizace teplem, zářením nebo silným elektrickým polem | [ČEZ, Elektrický proud v plynech](https://www.cez.cz/edee/content/microsites/elektrina/fyz8.htm) |
| Nesamostatný výboj potřebuje pomoc zvenku, samostatný ne; elektrony se v silném poli množí nárazy | [ČEZ](https://www.cez.cz/edee/content/microsites/elektrina/fyz8.htm), [Elektrický výboj](https://cs.wikipedia.org/wiki/Elektrick%C3%BD_v%C3%BDboj), [Townsend discharge](https://en.wikipedia.org/wiki/Townsend_discharge) |
| První volné elektrony ve vzduchu dělá třeba kosmické záření | [Townsend discharge](https://en.wikipedia.org/wiki/Townsend_discharge) |
| Ve zředěném plynu má elektron mezi srážkami delší dráhu, stačí menší napětí | [ČEZ](https://www.cez.cz/edee/content/microsites/elektrina/fyz8.htm) |
| Oblouk začíná dotykem uhlíků, pak se oddálí; svařování, pece, lampy | [ČEZ](https://www.cez.cz/edee/content/microsites/elektrina/fyz8.htm), [Electric arc](https://en.wikipedia.org/wiki/Electric_arc), [Electric arc furnace](https://en.wikipedia.org/wiki/Electric_arc_furnace) |
| Pohled do oblouku poškozuje oči | [Electric arc](https://en.wikipedia.org/wiki/Electric_arc), [Arc welding](https://en.wikipedia.org/wiki/Arc_welding) |
| Promítačky svítily obloukovou lampou | [Arc lamp](https://en.wikipedia.org/wiki/Arc_lamp) |
| Zářivka: výboj ve rtuťových parách, ultrafialové záření, vrstva na skle | [ČEZ](https://www.cez.cz/edee/content/microsites/elektrina/fyz8.htm), [Zářivka](https://cs.wikipedia.org/wiki/Z%C3%A1%C5%99ivka) |
| Neon svítí červeně až oranžově, jiné plyny jinak | [Neon lighting](https://en.wikipedia.org/wiki/Neon_lighting), [LibreTexts, trubice s plyny](https://chem.libretexts.org/Ancillary_Materials/Demos_Techniques_and_Experiments/Lecture_Demonstrations/Additional_Demos/Gas_Discharge_Tubes) |
| Zředěný vzduch svítí růžově až fialově, záleží na tlaku | [Fisher Scientific, trubice se vzduchem](https://www.fishersci.com/shop/products/spectrum-discharge-tubes/S01682K)\*, [Exploratorium](https://annex.exploratorium.edu/xref/exhibits/glow_discharge.html)\* |
| Zapalovací svíčka: jiskra zapálí směs paliva a vzduchu | [ČEZ](https://www.cez.cz/edee/content/microsites/elektrina/2-3.htm), [Spark plug](https://en.wikipedia.org/wiki/Spark_plug) |
| Doutnavka ve zkoušečce svítí, když je na vodiči napětí | [Test light](https://en.wikipedia.org/wiki/Test_light) |
| Náboje v mraku: srážky ledu, nahoře kladné, dole záporné; povrch země se nabije kladně | [Lightning](https://en.wikipedia.org/wiki/Lightning), [americká meteorologická služba](https://www.weather.gov/safety/lightning-science-electrification)\* |
| Vysoké napětí přeskočí i bez dotyku; nelézt na stožáry a vagony; od spadlého drátu malými krůčky | [ČEZ, první pomoc a bezpečnost](https://www.cez.cz/cs/clanky/bezpecnost-a-prvni-pomoc-pri-zasahu-elektrickym-proudem-163506), [ČEZ, varování energetiků](https://www.cez.cz/cs/pro-media/tiskove-zpravy/v-blizkosti-elektrickych-zarizeni-budte-opatrni-varuji-energetici-235970) |
| Bouřka venku: ne pod strom, ne do vody, dřep s nohama u sebe, nelehat si | [ČEZ](https://www.cez.cz/cs/clanky/bezpecnost-a-prvni-pomoc-pri-zasahu-elektrickym-proudem-163506), [rady hasičů na CNN Prima News](https://cnn.iprima.cz/pozor-na-telefonovani-a-osamele-stromy-i-stozary-hasici-radi-jak-se-chovat-pri-bource-440522)\* |

## Výpočty

- **Jiskra mezi deskami** je vlastní výpočet: potřebné napětí = 3 kV na každý milimetr mezery. Hodnota je průrazná pevnost suchého vzduchu za běžného tlaku mezi hladkými deskami. U drátů a hrotů přeskočí výboj při menším napětí, proto z ní nejde odvodit bezpečná vzdálenost.
- **Napětí v trubici** je vlastní výpočet podle [Paschenova zákona](https://en.wikipedia.org/wiki/Paschen%27s_law): U = B·p·d / (ln(A·p·d) − ln(ln(1 + 1/γ))). Pro vzduch A = 112,5 1/(kPa·cm), B = 2737,5 V/(kPa·cm), γ = 0,01, délka trubice 30 cm. Výsledek je zaokrouhlený na dvě platné číslice a jen orientační, u dlouhé trubice záleží i na jejím průměru. Stejné konstanty používá i [Univerzita v Southamptonu](https://eprints.soton.ac.uk/500561/1/ICEPE_paper2_.pdf)\* (A = 15, B = 365 na cm·Torr).

| Tlak | Potřebné napětí |
|---|---|
| 100 kPa | 730 000 V |
| 30 kPa | 250 000 V |
| 10 kPa | 92 000 V |
| 3 kPa | 32 000 V |
| 1 kPa | 12 000 V |
| 0,5 kPa | 7 000 V |
| 0,2 kPa | 3 300 V |

- **Vzdálenost bouřky** je vlastní výpočet: rychlost zvuku 340 m/s krát počet sekund. Za 3 s je to 1,02 km, za 30 s asi 10 km.

## Co je zjednodušené

- V pokusu s deskami je 5 kV a mezera 14 mm. Ručička ampérmetru jen ukazuje, že proud prochází. Ve skutečnosti je proud přes plamen velmi malý, proto je na popisku „citlivý ampérmetr“.
- Lavina ukazuje čtyři srážky a každá elektron vyrazí. Ve skutečnosti elektron narazí mnohokrát a vyrazí jen někdy. Molekuly jsou zvětšené a pohyb je zpomalený.
- Tečky v trubici neodpovídají počtu molekul, jen jich s tlakem ubývá.
- Blesk je zpomalený a kratší, než by odpovídalo mraku. Některé blesky přenášejí ze země do mraku i kladný náboj, hodina ukazuje nejběžnější druh.
- V odpovědi na otázku 3 je objevitel ionizujícího záření Röntgen, jak je ve Vojtově řešení. Radioaktivitu objevil až po něm Becquerel.

## Co na obrazovce schválně není

- Do jaké vzdálenosti od spadlého drátu sahá krokové napětí. Hasiči uvádějí 20 m ([leták](https://hzscr.gov.cz/soubor/ml-n14-pdf.aspx)\*), druhý nezávislý zdroj jsme nenašli.

## Ověřeno dvěma zdroji

Čísla z obrazovek, kontrola 28. 12. 2026. U hvězdičky jde stránka odsud číst jen ve výpisu vyhledávače, ne celá.

| Údaj | Zdroj | Druhý zdroj |
|---|---|---|
| Vzduch mezi deskami potřebuje asi 3 000 V na milimetr | [Dielectric strength](https://en.wikipedia.org/wiki/Dielectric_strength) (3 MV/m) | [OpenStax, University Physics 2](https://theexpertta.com/book-files/OpenStaxUniversityPhysicsVol2/UP2_8.5.%20Molecular%20Model%20of%20a%20Dielectric_pg368-375.pdf)\* (3,0 MV/m) |
| Blesk ohřeje vzduch asi na 30 000 °C | [Lightning](https://en.wikipedia.org/wiki/Lightning) | [americká meteorologická služba](https://weather.gov/safety/lightning-temperature)\* (50 000 °F, tedy asi 28 000 °C) |
| Hlavní výboj blesku má proud kolem 30 000 A | [Lightning](https://en.wikipedia.org/wiki/Lightning) | [americká meteorologická služba](https://www.weather.gov/safety/lightning-power)\* |
| Vůdčí výboj postupuje po úsecích asi 50 m | [Blesk](https://cs.wikipedia.org/wiki/Blesk) | [americká meteorologická služba](https://weather.gov/safety/lightning-science-negative-charged-flash)\* |
| V troleji je až 25 000 V | [Elzel](https://www.elzel.cz/wp-content/uploads/2026/02/EZ-PROFIL.pdf)\* (25 kV střídavých a 3 kV stejnosměrné) | [Česká televize o Drážní inspekci](https://ct24.ceskatelevize.cz/tema/drazni-inspekce-728)\* |
| Oblouk má teplotu několika tisíc °C | [ČEZ](https://www.cez.cz/edee/content/microsites/elektrina/fyz8.htm) (4 000 až 5 000 °C) | [Elektrický výboj](https://cs.wikipedia.org/wiki/Elektrick%C3%BD_v%C3%BDboj) (elektrody se rozžhaví na 5 000 °C) |
| Běžný tlak vzduchu je asi 100 kPa | [Atmosférický tlak](https://cs.wikipedia.org/wiki/Atmosf%C3%A9rick%C3%BD_tlak) (1 013,25 hPa) | [LibreTexts, Gas Pressure](https://chem.libretexts.org/Bookshelves/General_Chemistry/Book:_Chemistry_(OpenSTAX)/09:_Gases/9.1:_Gas_Pressure)\* (101 325 Pa) |
| Zvuk urazí 1 km asi za 3 sekundy, 30 sekund znamená asi 10 km a je čas se schovat | [americká meteorologická služba](https://www.weather.gov/safety/lightning-safety)\* (míle za 5 sekund) | [rady hasičů na CNN Prima News](https://cnn.iprima.cz/pozor-na-telefonovani-a-osamele-stromy-i-stozary-hasici-radi-jak-se-chovat-pri-bource-440522)\* (3 sekundy jsou 1 km, 30 sekund 10 km) |
| Röntgen objevil záření v roce 1895 a v roce 1901 dostal první Nobelovu cenu za fyziku | [Wilhelm Conrad Röntgen](https://cs.wikipedia.org/wiki/Wilhelm_Conrad_R%C3%B6ntgen) | [Nobelova nadace](https://www.nobelprize.org/prizes/physics/1901/summary/)\* |
| Tísňová linka je 112 | [ČEZ](https://www.cez.cz/cs/clanky/bezpecnost-a-prvni-pomoc-pri-zasahu-elektrickym-proudem-163506) | [Tísňové volání](https://cs.wikipedia.org/wiki/T%C3%ADs%C5%88ov%C3%A9_vol%C3%A1n%C3%AD) |

## Video
[Elektrické výboje zpomaleně](https://www.youtube.com/watch?v=HDzVD-cqiWM), Electrical Arcs at 1,750,000FPS, The Slow Mo Guys a ElectroBOOM. Jen odkaz, nic se nepřebírá. Existenci a autora ověřeno 30. 12. 2026 dotazem na YouTube; video odsud přehrát nejde, zhlédnout ho musí učitel. Čím se výboje dělají: [Interesting Engineering](https://interestingengineering.com/videos/electric-shocks-at-1-million-frames-per-second), [Gigazine](https://gigazine.net/gsc_news/en/20221026-electrical-arcs-slow-mo-guys).
