#!/bin/sh
# Rebuild the CSS files in css/ after you change classes in any page.
# Needs Node.js. Run from the repository folder:  sh tools/build-css.sh
set -e
cd "$(dirname "$0")/.."
printf '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n' > tools/.input.css
build () { # page theme
  if [ "$2" = none ]; then
    echo "module.exports={content:['./$1.html'],theme:{extend:{}}};" > tools/.cfg.cjs
  else
    echo "const t=require('./$2'); module.exports={...t, content:['./$1.html']};" > tools/.cfg.cjs
  fi
  npx --yes tailwindcss@3.4.19 -c tools/.cfg.cjs -i tools/.input.css -o "css/$1.css" --minify
}
build index theme-home.js
for p in admin property-coxsbazar property-dhaka property-krishibari property-sylhet; do build "$p" theme-estate.js; done
build report none
rm -f tools/.cfg.cjs tools/.input.css
echo "CSS rebuilt."
