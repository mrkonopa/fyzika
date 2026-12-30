# Zdroje k hodině 11: Proud v kapalinách

Ověřeno 28. 12. 2026. Otázky jsou doslova z listu 11 od Vojtěcha Konopy, základem odpovědí je jeho řešení. Texty, kresby i 3D model jsou vlastní, obrázky z listu se nepřebírají.

| Co hodina tvrdí | Zdroj |
|---|---|
| Elektrolyt je roztok nebo tavenina s volnými ionty; proud v něm nesou ionty, ne elektrony | [Elektrolyt](https://cs.wikipedia.org/wiki/Elektrolyt) |
| Kladné ionty jdou k záporné elektrodě, záporné ke kladné; ze slané vody vzniká u katody vodík, u anody chlor | [Elektrolýza](https://cs.wikipedia.org/wiki/Elektrol%C3%BDza), [Chloralkali process](https://en.wikipedia.org/wiki/Chloralkali_process) |
| Cukr se rozpustí na molekuly bez náboje, proud proto nevede | [Boston University, pokus s vodivostí](https://people.bu.edu/straub/courses/demomaster/electrolytes.html) |
| Pokovovaný předmět je katoda, z anody se rozpouští tolik kovu, kolik se ho usadí | [Galvanické pokovování](https://cs.wikipedia.org/wiki/Galvanick%C3%A9_pokovov%C3%A1n%C3%AD) |
| Hliník se vyrábí elektrolýzou taveniny oxidu hlinitého v kryolitu, tekutý se sbírá na dně | [Hall–Héroult process](https://en.wikipedia.org/wiki/Hall%E2%80%93H%C3%A9roult_process) |
| Surová měď je anoda, elektrolyt síran měďnatý, čistá se usazuje na katodě | [Měď](https://cs.wikipedia.org/wiki/M%C4%9B%C4%8F) |
| Hořící elektrické zařízení se nehasí vodou ani pěnou | [Hasičský záchranný sbor ČR](https://hzscr.gov.cz/soubor/8-php-hydranty-haseni-pdf.aspx) |

## Výpočty

Proudy v pokusu jsou **vlastní výpočet**, nikdo je takhle neměřil.

- Zapojení: baterie 9 V, elektrody 6 cm od sebe, ponořená plocha každé 20 cm², půl litru vody při 20 °C, žárovka s odporem 60 Ω (jako 6 V a 0,1 A).
- *I* = (*U* − 2,2 V) : (*R* kapaliny + 60 Ω), *R* kapaliny = vzdálenost : (vodivost · plocha). 2,2 V je rozkladné napětí slané vody: 1,36 V na anodě a 0,83 V na katodě, dohromady 2,19 V. Bez něj by elektrolýza neběžela. Pro ostatní kapaliny je to zjednodušení.
- Vodivost roztoku soli je spočítaná volně dostupným programem pyEQL (20 °C): 1 g v půl litru 0,353 S/m, 2 g 0,682, 3 g 0,998, 5 g 1,605, 10 g 3,015. Hodina používá vzorec 0,3768 · *m* − 0,0238 · *m*^1,5 (*m* v gramech na půl litru), který se od těch hodnot liší nejvýš o 3 %. Pro mořskou vodu dává 4,9 S/m, v literatuře je asi 5 S/m.
- Výsledky: destilovaná voda a cukr 0,02 mA, voda z vodovodu (0,04 S/m) 8 mA, slaná voda s 10 g soli 97 mA.
- Žárovka: jas podle druhé mocniny proudu, pod 20 mA ji ukazujeme zhasnutou. Odpor vlákna je ve skutečnosti u slabého proudu menší.
- Měď: *m* = 63,546 g/mol : (2 · 96 485 C/mol) · *I* · *t* = 0,3293 mg na coulomb. Proudem 1 A se za hodinu usadí 1,19 g.
- Tělo: 230 V : 1 000 Ω = 0,23 A. Je to hrubý odhad, odpor těla závisí na cestě proudu, ploše dotyku i době.

## Co je zjednodušené

- Ionty jsou zvětšené, zrychlené a je jich málo: jedna dvojice v modelu znamená 1 g soli, tedy asi 10²² dvojic. Ve skutečnosti se ionty posouvají asi o tisícinu milimetru za sekundu (vlastní výpočet: pohyblivost sodíku 5,19 · 10⁻⁸ m²/(V·s) podle [Wikipedie](https://en.wikipedia.org/wiki/Electrical_mobility), v kapalině asi 1 V na 6 cm). Ion, který dojde k elektrodě, začne v modelu znovu od začátku.
- Molekuly vody mezi ionty nejsou nakreslené. Voda se u katody rozloží na vodík a ionty OH⁻, v roztoku tak vzniká hydroxid sodný. O OH⁻ hodina nemluví.
- Kladný ion v modelu u katody zmizí a objeví se znovu u anody. Neznamená to, že se z něj stal sodík.
- Ve slabém roztoku vzniká u anody vedle chloru i kyslík.
- Anoda je kladná jen při elektrolýze. U baterie, která sama dodává proud, je kladným pólem katoda. Odpověď na otázku 5 to připomíná.
- Kladné ionty v kovu ve skutečnosti kmitají na místě, elektrony se pohybují neuspořádaně a jen pomalu se posouvají k pólu +.
- Akumulátor má v každém článku víc desek, kresba ukazuje dvě. Jeden článek má přesněji 2,1 V, nabitá autobaterie asi 12,6 V.

## Ověřeno dvěma zdroji

Čísla z obrazovek, kontrola 28. 12. 2026. U hvězdičky jde stránka odsud číst jen ve výpisu vyhledávače, ne celá.

| Údaj | Zdroj | Druhý zdroj |
|---|---|---|
| Voda z vodovodu má vodivost 0,02 až 0,08 S/m, počítáme s 0,04 | [Wikipedie](https://en.wikipedia.org/wiki/Conductivity_(electrolytic)) | [Státní zdravotní ústav](https://archiv.szu.cz/modules/makepdf/make.php?id=863)*: v Česku průměrně 0,02 až 0,06 S/m |
| Destilovaná voda proud skoro nevede (do 0,0001 S/m) | [Wikipedie](https://en.wikipedia.org/wiki/Conductivity_(electrolytic)) | [University of Oregon](https://cider.uoregon.edu/node/379)*: měřič ukáže nulu |
| Mořská voda má asi 5 S/m (kontrola vzorce pro slanou vodu) | [Wikipedie](https://en.wikipedia.org/wiki/Conductivity_(electrolytic)) | výpočet programem [pyEQL](https://pypi.org/project/pyEQL/) |
| Rozkladné napětí slané vody 2,19 V | [OpenStax, učebnice chemie](https://chem.libretexts.org/Bookshelves/General_Chemistry/Chemistry_1e_(OpenSTAX)/17%3A_Electrochemistry/17.7%3A_Electrolysis) | [Wikipedie, tabulka potenciálů](https://en.wikipedia.org/wiki/Standard_electrode_potential_(data_page)) |
| U katody vzniká vodík z vody (−0,83 V), ne sodík (−2,71 V), ten zůstává v roztoku; u anody chlor | [OpenStax, učebnice chemie](https://chem.libretexts.org/Bookshelves/General_Chemistry/Chemistry_1e_(OpenSTAX)/17%3A_Electrochemistry/17.7%3A_Electrolysis) | [Wikipedie](https://cs.wikipedia.org/wiki/Elektrol%C3%BDza), [Masarykova univerzita](https://is.muni.cz/el/sci/jaro2012/C8720/um/elektrochemie_pokra.pdf)* |
| Tavenina při výrobě hliníku má skoro 1 000 °C | [Wikipedie](https://en.wikipedia.org/wiki/Hall%E2%80%93H%C3%A9roult_process): 940 až 980 °C | [oEnergetice.cz](https://oenergetice.cz/elektrina/zpracovani-hliniku-od-mineralu-az-po-kabel)*: asi 960 °C |
| Měď po čištění má čistotu přes 99,9 % | [LibreTexts](https://chem.libretexts.org/Bookshelves/General_Chemistry/ChemPRIME_(Moore_et_al.)/17%3A_Electrochemical_Cells/17.05%3A_Refining_of_Copper): na vodiče 99,95 % | [Wikipedie](https://en.wikipedia.org/wiki/Copper_extraction) a [Hindalco, výrobce mědi](https://www.hindalco.com/businesses/copper/cathodes)*: 99,99 % |
| Autobaterie: šest článků po 2 V, dohromady 12 V, zředěná kyselina sírová | [Wikipedie](https://en.wikipedia.org/wiki/Automotive_battery) | [návod k nabíječce, Madal Bal](https://static.madalbal.cz/documents/8897300.pdf)*, [Conrad](https://conrad.cz/cs/clanky/napajeci-zdroje-a-nabijecky/baterie-agm.html)* |
| Odpor těla: suchá kůže až 100 000 Ω, mokrá asi 1 000 Ω | [NIOSH 98-131](https://webarchive.library.unt.edu/eot2008/20090116090514/http:/www.cdc.gov/niosh/docs/98-131/overview.html)* | [Masarykova univerzita](https://is.muni.cz/el/med/jaro2021/BOZF0221/um/skoleni_bezpecnosti_prace/ucinky_proudu.pdf?kod=SZ6067)*: suchá 100 až 600 kΩ, mokrá 1 kΩ |
| Srdce může zastavit i proud menší než 230 mA (zdroje se liší v hranici, obrazovka ji proto neuvádí) | [Wikipedie](https://en.wikipedia.org/wiki/Electrical_injury): střídavý proud už od 30 mA | [Fish a Geddes, přehled](https://pmc.ncbi.nlm.nih.gov/articles/PMC2763825)*, [Masarykova univerzita](https://is.muni.cz/el/med/jaro2021/BOZF0221/um/skoleni_bezpecnosti_prace/ucinky_proudu.pdf?kod=SZ6067)*: 100 až 200 mA |
| Při 230 V klesne odpor i u suché kůže | [Wikipedie](https://en.wikipedia.org/wiki/Electrical_injury): při 220 V většinou 1 000 až 2 125 Ω | [NIOSH 98-131](https://webarchive.library.unt.edu/eot2008/20090116090514/http:/www.cdc.gov/niosh/docs/98-131/overview.html)*: vysoké napětí kůži rychle prorazí, zbude asi 500 Ω |
| V zásuvce je 230 V | [Wikipedie](https://cs.wikipedia.org/wiki/Elektrick%C3%A1_z%C3%A1suvka) | [VUT v Brně](https://dspace.vut.cz/server/api/core/bitstreams/231d04a6-e202-4b4c-b186-0bc24f761dcc/content)*, pracovní list s řešením od Vojtěcha Konopy |
| Atomová hmotnost mědi 63,546, Faradayova konstanta 96 485 C/mol | [Wikipedie](https://cs.wikipedia.org/wiki/M%C4%9B%C4%8F) | [NIST](https://physics.nist.gov/cgi-bin/cuu/Value?f)* (konstanta) |

## Video
[O bateriích](https://www.youtube.com/watch?v=g6mH4Cpg7Rw), NEZkreslená věda, Akademie věd ČR. Jen odkaz, nic se nepřebírá. Existenci a autora ověřeno 30. 12. 2026 dotazem na YouTube; video odsud přehrát nejde, zhlédnout ho musí učitel. Seznam dílů: [Otevřená věda](https://www.otevrenaveda.cz/cs/pro-skoly-a-verejnost/nezkreslena-veda/), otázky podle toho, co díl probírá: [metodický list](https://www.otevrenaveda.cz/export/sites/otevrenaveda/.content/files/metodicke-listy/S03E03-O-bateriich.pdf).
