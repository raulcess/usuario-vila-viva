# Vila Viva · servidor MMO

Um servidor pequeno (Node) que serve o jogo e liga todo mundo na **mesma vila**, por um link comum, sem conta no Claude.

## Como funciona
- O jogo continua com um jogador **anfitrião** (o mais antigo conectado) que roda a simulação. Se ele sai, o próximo assume.
- O servidor só **retransmite** mensagens e presença e **guarda o mundo no disco** (pasta `data/`). Se todos saírem, a vila continua lá e é carregada por quem entrar depois.
- Cada sala é um mundo: `https://seu-site/?sala=amigos`. Sem `?sala=` usa a sala `vila`. Até 20 salas e 40 jogadores por sala (configurável).

## Contas, login e lobby
- Ao abrir o site aparece o **login**: apelido (3 a 16 letras/números) e senha (mínimo 6). Quem não quiser conta entra como **visitante** (o personagem não fica guardado).
- Depois vem o **lobby**: lista de vilas (salas) com nome da vila, dia, era, moradores, felicidade e **quem está online**; dá para entrar numa vila ou criar uma sala nova.
- Cada conta fica ligada ao seu personagem em cada sala. Ao voltar (outro aparelho, outro dia), aparece **"Continuar como ..."**. O progresso do personagem fica salvo no mundo da vila.
- Senhas ficam só como código embaralhado (scrypt) e a sessão dura 30 dias. Há limite de tentativas contra adivinhação de senha. Uma conta só fica aberta num lugar por vez.
- Contas e salas são guardadas no mesmo lugar do mundo (disco, ou Upstash se configurado). Para exigir login de todos, defina `ALLOW_GUESTS=0`. `SESSION_SECRET` é opcional: se não existir, o servidor cria e guarda um.
- Link de convite: `https://seu-site/?sala=nome`. Quem já tem sessão entra direto; os outros passam pelo login e a sala já vem marcada.

## Rodar no seu PC (o mais simples)
1. Instale o Node 18 ou mais novo (nodejs.org).
2. Windows: dê dois cliques em `iniciar.bat`. Mac/Linux: `./iniciar.sh`.
3. Abra `http://localhost:3000`.
4. Para amigos de fora entrarem, exponha a porta com um túnel gratuito, por exemplo `cloudflared tunnel --url http://localhost:3000` (ou ngrok). Mande o link gerado.
   O mundo fica salvo na pasta `data/` do seu PC. Se o PC desligar, a vila "dorme" até você ligar de novo.

## Guardar a vila de graça: Upstash Redis
Hospedagens gratuitas (Render) apagam o disco a cada reinício. Para a vila sobreviver:
1. Crie uma conta em upstash.com e um banco **Redis** (plano gratuito).
2. Na página do banco, copie **UPSTASH_REDIS_REST_URL** e **UPSTASH_REDIS_REST_TOKEN**.
3. Coloque as duas como variáveis de ambiente no servidor (no Render: Environment).
O servidor espelha o mundo lá a cada ~45 s (só quando mudou) e ao desligar, e carrega de lá ao subir. Sem essas variáveis ele usa só o disco. Se o Upstash cair, o jogo continua e o servidor tenta de novo.

## Hospedar na nuvem
- **Fly.io** (recomendado para ficar sempre ligado e guardar o mundo): arquivo `fly.toml` pronto. Passos no topo dele. Precisa de cartão, custa poucos dólares por mês.
- **Render**: `render.yaml` pronto (plano gratuito). Ele dorme sem ninguém e acorda na próxima visita (leva ~30 s); com o Upstash configurado a vila não se perde.
- Qualquer lugar com Docker: `Dockerfile` pronto, monte um volume em `/data`.

## Variáveis de ambiente
| Nome | Para quê | Padrão |
|---|---|---|
| `PORT` | porta | 3000 |
| `DATA_DIR` | onde guardar o mundo | `./data` |
| `ADMIN_KEY` | chave de quem pode trocar/reiniciar o mundo | vazio (ninguém) |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | guardar o mundo fora do disco | vazio (só disco) |
| `REMOTE_SAVE_MS` | intervalo do espelho remoto | 45000 |
| `ALLOW_GUESTS` | `0` obriga login | permitido |
| `SESSION_SECRET` | assinatura das sessões | gerado e guardado |
| `MAX_PEERS` | jogadores por sala | 40 |
| `MAX_ROOMS` | salas | 20 |

**Administrador:** abra uma vez `https://seu-site/?admin=SUA_CHAVE`; o navegador lembra. Só quem é admin pode reiniciar o mundo ou importar save.

## Atualizar o jogo
Troque `public/vila-viva.html` pelo arquivo novo e reinicie (ou só salve: o servidor relê o arquivo sozinho). O mundo salvo continua.

## Testes
Com o servidor rodando em `localhost:3111`: `node test/mmo-test.js` (vários navegadores: entrada, movimento, chat, troca de anfitrião), `node test/persist-test.js` (reinício do servidor), `node test/load-test.js` (carga) e `node test/remote-test.js` (armazenamento remoto simulado).
