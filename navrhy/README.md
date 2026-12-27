# Návrhy vzhledu
Dva vzhledy téže obrazovky (list 8, transformátor): `svetly.html` a `tmavy.html`. Model, výpočet i graf mají společné. Po výběru se vybraný přesune do hodiny a tahle složka se smaže.

Sestavení (balíček se do gitu neukládá):

```bash
npm install --no-save three@0.187.0 esbuild && npx esbuild navrhy/transformator/stranka.js --bundle --minify --format=iife --target=safari15 --outfile=navrhy/transformator/stranka.balik.js
```
