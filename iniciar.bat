@echo off
cd /d "%~dp0"
if not exist node_modules ( call npm install )
set ADMIN_KEY=troque-esta-chave
set PORT=3000
echo Vila Viva rodando em http://localhost:3000
node server.js
pause
