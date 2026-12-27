#!/bin/bash
# Roda todos os testes, um por vez: bash test/todos.sh [filtro]
# Sobe servidores locais só para os testes que esperam um pronto. Nunca usa o servidor de verdade.
cd "$(dirname "$0")/.." || exit 1; P=()
[ -e /home/claude/vila/vila-viva.html ] || { mkdir -p /home/claude/vila && ln -s "$PWD/public/vila-viva.html" /home/claude/vila/vila-viva.html; }
for p in 3111 3116 3117 3118 3119 3146 3148 3151 3160; do PORT=$p DATA_DIR=/tmp/todos-$$-$p UPSTASH_REDIS_REST_URL= GAME_FILE="$PWD/public/vila-viva.html" node server.js >/dev/null 2>&1 & P+=($!); done
trap 'kill "${P[@]}" 2>/dev/null' EXIT; sleep 2; ok=0; bad=0
for f in $(ls test/*.js test/jsdom/*.js | grep -vE "/_|maratona|robos|bots|10robos|carga|load-test|caos|lua-lenda|revisor" | grep -E "${1:-.}"); do a=""; case $f in test/jsdom/*) a=public/vila-viva.html;; esac
  o=$(timeout 180 node "$f" $a 2>&1); c=$?; b=$(echo "$o" | grep -E "FALH|ERRO" | grep -vE "FALHAS?:? 0|ERROS \[\]| 0 falhas" | head -2 | cut -c1-200)
  if [ $c -ne 0 ] || [ -n "$b" ]; then bad=$((bad+1)); echo "FALHA $f [$c] $b"; else ok=$((ok+1)); fi; done; echo "passaram $ok, falharam $bad"
