# Zdroje k hodině 1: Magnetické pole cívky s proudem

Ověřeno 27. 12. 2026. Základem otázek a odpovědí je pracovní list 1 a jeho řešení od Vojtěcha Konopy.

| Co tvrdíme | Zdroj |
|---|---|
| Střelku kompasu vychýlí blízký elektrický proud, objev zveřejnil roku 1820 dánský fyzik Hans Christian Ørsted | [Hans Christian Ørsted](https://en.wikipedia.org/wiki/Hans_Christian_%C3%98rsted) |
| Proud nad kompasem tekoucí k severu odkloní severní pól střelky na západ | [Ampérovo pravidlo pravé ruky](https://cs.wikipedia.org/wiki/Amp%C3%A9rovo_pravidlo_prav%C3%A9_ruky) a vlastní výpočet směru pole |
| Pravidlo pravé ruky pro rovný vodič (palec proud, prsty indukční čáry) a pro cívku (prsty proud v závitech, palec severní pól) | [Ampérovo pravidlo pravé ruky](https://cs.wikipedia.org/wiki/Amp%C3%A9rovo_pravidlo_prav%C3%A9_ruky) |
| Indukční čáry jsou uzavřené, neprotínají se, hustší znamenají silnější pole, magnetka se ustálí podél nich | [Magnetické pole](https://cs.wikipedia.org/wiki/Magnetick%C3%A9_pole), [Magnetic field](https://en.wikipedia.org/wiki/Magnetic_field) |
| Cívka je vodič navinutý na izolační kostru, pole zesílí jádro z magneticky měkké oceli | [Cívka](https://cs.wikipedia.org/wiki/C%C3%ADvka), [Elektromagnet](https://cs.wikipedia.org/wiki/Elektromagnet) |
| Pole konečné cívky | [Solenoid](https://en.wikipedia.org/wiki/Solenoid), kontrola součtem podle Biotova–Savartova zákona v `tests/pole-civky.cjs` |
| Vodorovná složka zemského pole asi 20 µT (střed Česka 20,1 µT) | spočteno balíčkem `ppigrf` 2.2.0 z modelu IGRF-14 k 1. 12. 2026 |

## Co je v modelu zjednodušené

- Cívka má délku 8 cm a poloměr 2,5 cm, střed kompasu leží 9 cm od jejího středu. Počítá se jako tenká souvislá vrstva proudu.
- Jádro v modelu zesílí pole pětkrát. Je to odhad pro krátké ocelové jádro (délka asi 10 cm, průměr asi 4 cm) z jeho tvaru, ne naměřená hodnota. Na obrazovce je to napsané.
- U drátu zanedbáváme zemské pole, jako by proud byl velmi velký. Na obrazovce je to napsané.
- V mapě čar je počet čar úměrný proudu (při 2 A dvakrát víc než při 1 A). Čáry, které vedou z obrázku, se uzavírají mimo něj.
- Uvnitř tyčového magnetu čáry nekreslíme, vně mají stejný tvar jako u cívky.

## Ověřeno dvěma zdroji

Roky, prvenství a čísla z obrazovek, druhá kontrola 28. 12. 2026. U hvězdičky jde stránka odsud číst jen ve výpisu vyhledávače, ne celá.

| Údaj | Zdroj | Druhý zdroj |
|---|---|---|
| Ørsted, Dán, objev zveřejnil roku 1820 | [Wikipedie](https://cs.wikipedia.org/wiki/Hans_Christian_%C3%98rsted) | [APS](https://aps.org/apsnews/2008/07/1820-oersted-electromagnetism)*, [Linda Hall Library](https://www.lindahall.org/about/news/scientist-of-the-day/hans-christian-oersted/)* |

## Video
[Nejjednodušší elektrický vláček](https://www.youtube.com/watch?v=J9b0J29OzAU), World’s Simplest Electric Train, AmazingScience. Jen odkaz, nic se nepřebírá. Existenci a autora ověřeno 30. 12. 2026 dotazem na YouTube; video odsud přehrát nejde, zhlédnout ho musí učitel. Jak vláček funguje: [Physics Girl, PBS](https://www.pbs.org/video/physics-girl-electric-train), [Skulls in the Stars](https://skullsinthestars.com/2014/12/12/the-mystery-of-the-magnetic-train/).
