# Como restaurar uma vila a partir do backup

O servidor guarda no Redis um backup por dia de cada sala (últimos 7 dias). Antes de restaurar, ele guarda uma cópia do estado atual, então dá para desfazer.

## Antes de começar

- Use sempre a chave de administrador guardada no Render (variável `ADMIN_KEY`). Nunca cole essa chave em chat, print ou link.
- Todos os jogadores precisam sair da sala. Com alguém dentro, o servidor recusa (erro 409).
- Ensaie primeiro numa sala de teste, nunca direto numa vila real.

## Passo a passo

1. Veja os dias disponíveis:
   `curl -H "x-admin-key: $ADMIN_KEY" https://SEU-SITE/api/admin/backups`
2. Escolha a sala e o dia (formato `AAAAMMDD`, por exemplo `20261214`).
3. Peça para todos saírem da sala.
4. Restaure:
   `curl -X POST -H "x-admin-key: $ADMIN_KEY" -H "content-type: application/json" -d '{"sala":"NOME","dia":"20261214"}' https://SEU-SITE/api/admin/restaurar`
5. Entre na sala e confira: dia, moradores e construções.
6. Se der errado, restaure de novo com o dia mais recente: a cópia feita antes da restauração também fica na lista.

## Ensaio feito (Parte 103)

- No Redis de produção, conferi só para leitura que os backups existem (salas `teste`, `ed` e `hirae`, 3 dias cada) e que o estado salvo começa com dados válidos do mundo (cerca de 92 KB de estado e 67 KB de mapa).
- A restauração foi testada com o código real do servidor e um Redis simulado (`test/backup-test.js`): recusa sem chave, recusa com sala ocupada, restaura e guarda a cópia anterior.
- Não restaurei nenhuma sala real.
