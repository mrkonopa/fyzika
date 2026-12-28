// Sestaví balíček každé hodiny: <hodina>/kod/hodina.js → <hodina>/hodina.js. Spuštění: npm run sestav
const esbuild = require('esbuild'), path = require('path');
const HODINY = ['pole-civky', 'elektromagnet', 'opakovani-elektriny', 'elektromotor', 'transformator', 'indukce', 'stridavy-proud', 'mereni-proudu', 'elektrarny', 'proud-v-kapalinach', 'proud-v-plynech', 'polovodice', 'elektromagneticke-vlny', 'atom', 'radioaktivita', 'jaderna-reakce', 'jaderna-elektrarna', 'dopady-jaderne-energetiky', 'jaderna-fuze', 'urychlovac-castic'];
const sestav = (hodina, zapsat = true) => esbuild.build({
  entryPoints: [path.join(__dirname, hodina, 'kod/hodina.js')], outfile: path.join(__dirname, hodina, 'hodina.js'),
  bundle: true, minify: true, format: 'iife', target: 'safari15', legalComments: 'eof', write: zapsat, logLevel: 'warning',
});
module.exports = { HODINY, sestav };
if (require.main === module) Promise.all(HODINY.map((h) => sestav(h))).then(() => console.log(`Sestaveno: ${HODINY.join(', ')}`), () => process.exit(1));
