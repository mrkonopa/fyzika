// Sestaví balíček každé hodiny: <hodina>/kod/hodina.js → <hodina>/hodina.js, a skript rozcestníku. Spuštění: npm run sestav
const esbuild = require('esbuild'), path = require('path');
const HODINY = ['pole-civky', 'elektromagnet', 'opakovani-elektriny', 'elektromotor', 'transformator', 'indukce', 'stridavy-proud', 'mereni-proudu', 'elektrarny', 'proud-v-kapalinach', 'proud-v-plynech', 'polovodice', 'elektromagneticke-vlny', 'atom', 'radioaktivita', 'jaderna-reakce', 'jaderna-elektrarna', 'dopady-jaderne-energetiky', 'jaderna-fuze', 'urychlovac-castic', 'mars', 'merkur', 'venuse', 'zeme', 'mesic', 'jupiter', 'saturn', 'uran', 'neptun', 'trpaslici', 'slunce', 'komety', 'meteory', 'vznik', 'planety', 'zatmeni', 'zare', 'hvezdy', 'dira', 'mechanika', 'galaxie', 'druzice', 'hvezdarny'];
const VESMIR = ['vznik', 'slunce', 'planety', 'merkur', 'venuse', 'zeme', 'mesic', 'mars', 'jupiter', 'saturn', 'uran', 'neptun', 'komety', 'trpaslici', 'meteory', 'galaxie', 'druzice', 'zatmeni', 'zare', 'hvezdy', 'hvezdarny', 'dira', 'mechanika']; // tyhle hodiny jsou v rozcestníku pod stránkou vesmir/
const soubory = (co) => (co === 'rozcestnik' ? ['spolecne/kod/rozcestnik.js', 'spolecne/rozcestnik.js'] : [`${co}/kod/hodina.js`, `${co}/hodina.js`]).map((f) => path.join(__dirname, f));
const sestav = (co, zapsat = true) => esbuild.build({
  entryPoints: [soubory(co)[0]], outfile: soubory(co)[1],
  bundle: true, minify: true, format: 'iife', target: 'safari15', legalComments: 'eof', write: zapsat, logLevel: 'warning',
});
module.exports = { HODINY, VESMIR, sestav, soubory };
if (require.main === module) Promise.all([...HODINY, 'vesmir', 'rozcestnik'].map((h) => sestav(h))).then(() => console.log(`Sestaveno: ${HODINY.join(', ')}, vesmír a rozcestník`), () => process.exit(1));
