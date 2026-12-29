#!/bin/bash
# Roda os testes que usam navegador (Playwright) numa fatia: navegador.sh <fatia> <total>
# Cada teste roda sozinho, com tempo limite; uma falha não para os outros. O resultado vai para resultados/.
i=$1; n=$2; mkdir -p resultados
# FILTRO (opcional): nomes de testes separados por espaço, para repetir só esses e ver o log inteiro de cada falha
ls test/*.js | xargs grep -l "require('playwright')\|require(\"playwright\")" | sort | awk -v f=" $FILTRO " '{ b=$0; sub(/.*\//,"",b); sub(/\.js$/,"",b); if(f=="  "||index(f," "b" ")) print }' | awk -v i="$i" -v n="$n" '(NR-1)%n==i-1' > resultados/lista-$i.txt
# alguns testes antigos esperam um servidor já ligado na porta 3111 (como no test.yml)
PORT=3111 DATA_DIR=/tmp/vdata-nav node server.js > resultados/servidor-3111.log 2>&1 &
sleep 2
while read -r t; do
  b=$(basename "$t" .js); s=$(date +%s)
  timeout 420 node "$t" "$PWD/public/vila-viva.html" > "resultados/$b.log" 2>&1; c=$?  # caminho completo: com caminho relativo o file:// do Chromium não abre
  echo "$c $(( $(date +%s)-s )) $b" >> "resultados/fatia-$i.txt"
  echo "$b -> $c"
  if [ "$c" != 0 ]; then if [ -n "$FILTRO" ]; then grep -v "^ok \|^OK " "resultados/$b.log" | head -45; else { grep -m12 "FALH" "resultados/$b.log"; grep -v "^ok \|^OK \|FALH" "resultados/$b.log" | tail -5; }; fi | cut -c1-400 | sed "s/^/    | /"; fi
done < resultados/lista-$i.txt
mkdir -p resultados/prints; find /tmp -maxdepth 2 -name '*.png' -newer resultados/lista-$i.txt -exec cp {} resultados/prints/ \; 2>/dev/null
exit 0
