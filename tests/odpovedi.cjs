// Odpovědi pro kontroly. Pravé jsou jen ve složce soukrome/, která ve veřejném repozitáři není; bez ní se zkouší se zkušebními.
const fs = require('fs'), path = require('path'), S = path.join(__dirname, '..', 'soukrome');
const PRAVE = !process.env.ZKUSEBNI && fs.existsSync(path.join(S, 'data.json')) && fs.existsSync(path.join(S, 'testy.cjs'));
// kolik odpovědí mají obrazovky #list a #list2
const POCTY = { 'pole-civky': [9], elektromagnet: [6], 'opakovani-elektriny': [12], elektromotor: [9], indukce: [8], 'stridavy-proud': [9], 'mereni-proudu': [5, 8], transformator: [7], elektrarny: [7, 7], 'proud-v-kapalinach': [5, 4], 'proud-v-plynech': [5, 5], polovodice: [6, 5], 'elektromagneticke-vlny': [5, 4], atom: [6, 5], radioaktivita: [6], 'jaderna-reakce': [7], 'jaderna-elektrarna': [9], 'dopady-jaderne-energetiky': [7], 'jaderna-fuze': [10], 'urychlovac-castic': [11], mars: [6], merkur: [5], venuse: [5], zeme: [5], mesic: [5] };
const zkusebni = (h) => { const [a, b = 0] = POCTY[h], vse = Array.from({ length: a + b }, (_, i) => `<p>Zkušební odpověď č. ${i + 1}</p>`); return { list: vse.slice(0, a), ...(b && { list2: vse.slice(a) }), ...(h === 'elektrarny' && { krizovka: { slova: ['ABCDEFGHI', 'JKLM', 'NOPQRSTUVW', 'XYZABCDEFG', 'HIJKLMN', 'OPQRSTUV', 'WXYZABCD'], reseni: '<p>Zkušební řešení</p>' } }) }; };
const DATA = PRAVE ? JSON.parse(fs.readFileSync(path.join(S, 'data.json'), 'utf8')) : Object.fromEntries(Object.keys(POCTY).map((h) => [h, zkusebni(h)]));
// data = co hodina dostane z databáze, A = odpovědi v pořadí otázek, ODPOVEDI = co v nich musí být, X = další očekávání (bez pravých odpovědí prázdné)
module.exports = (h) => { const data = DATA[h], A = [...data.list, ...(data.list2 || [])]; return { PRAVE, data, A, ODPOVEDI: A.map((_, i) => [`Zkušební odpověď č. ${i + 1}`]), X: {}, ...(PRAVE ? require(path.join(S, 'testy.cjs'))[h] : {}) }; };
Object.assign(module.exports, { PRAVE, DATA, POCTY, VYKLAD: PRAVE ? require(path.join(S, 'testy.cjs')).VYKLAD : [] });
