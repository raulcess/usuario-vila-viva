#!/bin/sh
cd "$(dirname "$0")"
[ -d node_modules ] || npm install
ADMIN_KEY=${ADMIN_KEY:-troque-esta-chave} PORT=${PORT:-3000} node server.js
