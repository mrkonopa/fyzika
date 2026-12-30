# Zdroje k hodině 13: Polovodiče

Ověřeno 28. 12. 2026. Otázky jsou doslova z listu 13 od Vojtěcha Konopy, základem odpovědí je jeho řešení. Texty, kresby i 3D modely jsou vlastní, obrázky z listu se nepřebírají.

| Co hodina tvrdí | Zdroj |
|---|---|
| Vodivost polovodičů je mezi vodiči a izolanty, mění se s teplotou, světlem a příměsemi | [ČEZ, Polovodiče](https://www.cez.cz/edee/content/microsites/elektrina/fyz9.htm), [Polovodič](https://cs.wikipedia.org/wiki/Polovodi%C4%8D) |
| Atom křemíku má 4 valenční elektrony a tvoří vazby se 4 sousedy, krystal má diamantovou mřížku | [ČEZ, Polovodiče](https://www.cez.cz/edee/content/microsites/elektrina/fyz9.htm), [Silicon](https://en.wikipedia.org/wiki/Silicon), [Diamond cubic](https://en.wikipedia.org/wiki/Diamond_cubic) |
| Díra je místo po elektronu, chová se jako kladný náboj a posouvá se, když do ní přeskočí soused | [ČEZ, Polovodiče](https://www.cez.cz/edee/content/microsites/elektrina/fyz9.htm), [Electron hole](https://en.wikipedia.org/wiki/Electron_hole) |
| Vlastní vodivost: elektrony a díry vznikají ve dvojicích | [ČEZ, Polovodiče](https://www.cez.cz/edee/content/microsites/elektrina/fyz9.htm), [Polovodič](https://cs.wikipedia.org/wiki/Polovodi%C4%8D) |
| Typ N: pětimocná příměs, typ P: trojmocná příměs | [ČEZ, Polovodiče](https://www.cez.cz/edee/content/microsites/elektrina/fyz9.htm), [Doping](https://en.wikipedia.org/wiki/Doping_(semiconductor)) |
| Termistoru (NTC) odpor s teplotou klesá; hlídá teplotu v ledničce a kávovaru | [Termistor](https://cs.wikipedia.org/wiki/Termistor), [Thermistor](https://en.wikipedia.org/wiki/Thermistor) |
| Fotorezistoru odpor se světlem klesá; spíná pouliční lampy | [Fotorezistor](https://cs.wikipedia.org/wiki/Fotorezistor), [Photoresistor](https://en.wikipedia.org/wiki/Photoresistor) |
| Hradlová vrstva, propustný a závěrný směr diody, anoda je P a katoda N | [ČEZ, Polovodiče](https://www.cez.cz/edee/content/microsites/elektrina/fyz9.htm), [Přechod P-N](https://cs.wikipedia.org/wiki/P%C5%99echod_P-N), [Dioda](https://cs.wikipedia.org/wiki/Dioda) |
| Jedna dioda pustí polovinu vln, čtyři diody v můstku obě, kondenzátor proud vyhladí | [Usměrňovač](https://cs.wikipedia.org/wiki/Usm%C4%9Br%C5%88ova%C4%8D), [Rectifier](https://en.wikipedia.org/wiki/Rectifier) |
| LED: elektron z části N zapadne do díry a přebytečná energie odletí jako světlo | [LED](https://cs.wikipedia.org/wiki/LED) |
| Solární článek je přechod PN: elektrony se hromadí v části N, díry v části P, P je kladný pól | [ČEZ, Fotovoltaický jev](https://www.cez.cz/edee/content/microsites/solarni/f8.htm), [Solar cell](https://en.wikipedia.org/wiki/Solar_cell) |
| Tranzistor má dva přechody PN, zesiluje a spíná | [ČEZ, Polovodiče](https://www.cez.cz/edee/content/microsites/elektrina/fyz9.htm), [Tranzistor](https://cs.wikipedia.org/wiki/Tranzistor) |
| Elektronka je baňka se žhavým vláknem; polovodiče ji nahradily | [Elektronka](https://cs.wikipedia.org/wiki/Elektronka), [Vacuum tube](https://en.wikipedia.org/wiki/Vacuum_tube) |
| Integrovaný obvod je mnoho součástek na jednom kousku polovodiče | [Integrovaný obvod](https://cs.wikipedia.org/wiki/Integrovan%C3%BD_obvod) |

## Výpočty

- **Termistor** je vlastní výpočet pro jednu běžnou součástku: R = 10 kΩ · e^(3 950 · (1/T − 1/298,15)), T je teplota v kelvinech. Hodnoty 10 kΩ při 25 °C a B = 3 950 K jsou z [katalogového listu](https://datasheet.sic-components.com/ATH10K1R3B3950K0.5.pdf)\*.
- **Fotorezistor** je vlastní výpočet pro součástku typu GL5528: R = 10 kΩ · (E/10 lx)^(−0,6). Výrobce uvádí při 10 lx 8 až 20 kΩ, sklon 0,6 a ve tmě aspoň 1 000 kΩ.

| Teplota | Odpor termistoru | Osvětlení | Odpor fotorezistoru |
|---|---|---|---|
| 0 °C | 34 kΩ | tma | víc než 1 000 kΩ |
| 25 °C | 10 kΩ | 1 lx | 40 kΩ |
| 50 °C | 3,6 kΩ | 10 lx | 10 kΩ |
| 80 °C | 1,3 kΩ | 30 lx | 5,2 kΩ |
| 100 °C | 0,7 kΩ | 100 lx | 2,5 kΩ |

- **Usměrňovač** počítá proud jako sinusovku. Jedna dioda nechá jen kladnou část, čtyři diody obrátí i zápornou. Úbytek napětí na diodách (u křemíku asi 0,7 V) je zanedbaný.
- **Tranzistor** je vlastní příklad: proud kolektorem = 100 · proud báze, nejvýš 100 mA, víc obvodem se žárovkou neprojde.
- **Milionkrát víc** je vlastní výpočet: 19 000 000 000 tranzistorů / 18 000 elektronek ≈ 1 060 000.

## Co je zjednodušené

- Koule na modelu je jádro i s vnitřními elektrony. Velikosti atomů, elektronů a délky vazeb nejsou ve správném poměru a elektrony ve skutečnosti nejsou kuličky na jednom místě.
- Krystal je skutečná diamantová mřížka, jen vyříznutá. Rovinná mřížka na dalších obrazovkách je rozložená, aby bylo vidět na elektrony a díry.
- V mřížce s příměsí jsou 2 cizí atomy z 20. Ve skutečnosti by v takovém kousku křemíku nebyl skoro jistě žádný.
- V typu P je nakreslená díra rovnou volná. Ion boru je pak záporný a ion fosforu kladný, krystal jako celek nabitý není. Hodina to dál nerozebírá.
- Skutečná dioda má jen tenký přechod a žárovku by z jedné baterie nerozsvítila tak jasně.
- První tranzistor (1947) byl hrotový a z germania. Schéma na obrazovce ukazuje dnešní bipolární tranzistor NPN. V čipech jsou tranzistory řízené polem, ne proudem do báze.

## Co na obrazovce schválně není

- Rok vynálezu triody, zdroje se liší (1906 i 1907).

## Ověřeno dvěma zdroji

Čísla z obrazovek, kontrola 28. 12. 2026. U hvězdičky jde stránka odsud číst jen ve výpisu vyhledávače, ne celá.

| Údaj | Zdroj | Druhý zdroj |
|---|---|---|
| Atom křemíku má 4 valenční elektrony | [ČEZ, Polovodiče](https://www.cez.cz/edee/content/microsites/elektrina/fyz9.htm) | [Silicon](https://en.wikipedia.org/wiki/Silicon) |
| Křemík je po kyslíku druhý nejčastější prvek v zemské kůře | [Silicon](https://en.wikipedia.org/wiki/Silicon) | [Americká geologická služba](https://www.usgs.gov/publications/mineral-resource-month-silicon)\*, [ČEZ, Fotovoltaický jev](https://www.cez.cz/edee/content/microsites/solarni/f8.htm) |
| Příměs s 5 valenčními elektrony dává typ N, příměs se 3 typ P | [ČEZ, Polovodiče](https://www.cez.cz/edee/content/microsites/elektrina/fyz9.htm) | [Doping](https://en.wikipedia.org/wiki/Doping_(semiconductor)) |
| Stačí asi 1 atom příměsi na 100 000 000 atomů křemíku | [ČEZ, Polovodiče](https://www.cez.cz/edee/content/microsites/elektrina/fyz9.htm) | [Doping](https://en.wikipedia.org/wiki/Doping_(semiconductor)) (slabé dotování) |
| Zesílení tranzistoru bývá v desítkách až stovkách | [ČEZ, Polovodiče](https://www.cez.cz/edee/content/microsites/elektrina/fyz9.htm) | [Bipolar junction transistor](https://en.wikipedia.org/wiki/Bipolar_junction_transistor) |
| ENIAC: rok 1945, asi 18 000 elektronek, asi 27 tun | [ENIAC](https://en.wikipedia.org/wiki/ENIAC) (30 amerických tun = 27 t; česká Wikipedie má 17 648 elektronek) | [Pensylvánská univerzita](https://www.seas.upenn.edu/about/history-heritage/eniac/)\* |
| První tranzistor: prosinec 1947, Bellovy laboratoře v USA | [Tranzistor](https://cs.wikipedia.org/wiki/Tranzistor), [Transistor](https://en.wikipedia.org/wiki/Transistor) | [Computer History Museum](https://www.computerhistory.org/siliconengine/invention-of-the-point-contact-transistor/)\*, [Americká fyzikální společnost](https://www.aps.org/funding-recognition/historic-sites/bell-telephone-laboratories)\* |
| Čip Apple A17 Pro (2023) má 19 miliard tranzistorů | [Apple A17](https://en.wikipedia.org/wiki/Apple_A17) | [Tom's Hardware](https://tomshardware.com/news/apple-a17-pro-3nm-iphone-15-pro)\* |

## Video
[Vodí, nevodí polovodič?](https://www.youtube.com/watch?v=P138KQn-SQ4), NEZkreslená věda, Akademie věd ČR. Jen odkaz, nic se nepřebírá. Existenci a autora ověřeno 30. 12. 2026 dotazem na YouTube; video odsud přehrát nejde, zhlédnout ho musí učitel. Seznam dílů: [Otevřená věda](https://www.otevrenaveda.cz/cs/pro-skoly-a-verejnost/nezkreslena-veda/), otázky podle toho, co díl probírá: [metodický list](https://www.otevrenaveda.cz/export/sites/otevrenaveda/.content/files/metodicke-listy/S02E04-Vodi-nevodi-polovodic.pdf).
