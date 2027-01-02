# Base do jogo: arte e balanceamento

Medido na Parte 699, em 26/12/2026. Serve de referência para as partes novas. Se uma mudança sair destes limites, diga por quê no commit.

## Arte

- Pixel art com contorno escuro, volume em 2 ou 3 tons e pontos de textura. Nada liso, sem desfoque e sem emoji novo no mapa.
- Casas de 16 px por quadrado. Monstros comuns em 32 px (Parte 518) e chefes maiores.
- Construções de frente, telhado vermelho ou azul, parede clara, janela que acende à noite. O telhado diz a função.
- A cor do mapa muda por estação: verde, verde quente, laranja e branco. A noite é verde-escura com luz amarela.
- Menus: madeira escura `#1d120a` a `#5c3b1f`, moldura com rebites, faixa vermelha no título. Papel claro `#ecdcb4` para falas e avisos. Dourado `#f0b54a` só no botão principal.
- Letra de pixel em títulos e botões, Nunito Sans no texto.

- Desde a Parte 730 não há mais peça lisa: monumentos, estátuas, plantas, bancos, fontes e quintais usam a paleta `TM730` (cinco tons por material, luz da esquerda, contorno escuro). Desenho novo começa por ela: `box730` (pedra), `plank730` (tábua), `cyl730` (coluna), `leaf730` (folhas), `roof730` (telha), `px730` (figura em texto).
- Enfeite novo entra em `DEC730` e fica guardado pronto na memória (`spr730`). Pás e roda d'água giram por `spin730`.

## Praça do Mundo, a cidade modelo (Partes 729 e 731)

- Montada pelo jogo em `build729`, uma vez, por quem hospeda e está sozinho. `S.praca===3` marca a cidade pronta e `S.mv729` guarda a versão do mapa.
- Para refazer o mapa, aumente `K729.ver`: a praça se refaz uma vez, com os mesmos personagens e moradores.
- Quadras de cinco em cinco casas: rua, jardim de duas casas e o prédio com a porta para a rua. O que vai em cada quadra está em `Q729`; os lugares especiais, em `ZON729`.
- Nada alto fica atrás de telhado: enfeite e árvore vão nos vãos.
- Ninguém constrói, nasce, envelhece ou morre lá. Sem monstros, sem ataque, nada quebra. O armazém se enche todo dia.

## Serra (Partes 691, 698 e 732)

- Três jeitos de chegar ao minério do alto: equipamento de escalada (cada jogador, 2 ganchos e 4 cordas), túnel (atravessa) e trilha (a vila abre degraus até o que está preso, de `era` 1, com 8 moradores e um mineiro ou pedreiro; até 6, `K732`).
- A trilha prefere clareira fechada pela serra, porque libera tudo em volta. Nunca passa por caverna nem ninho.
- Quem não escala recebe a explicação ao esbarrar na serra ou clicar num recurso lá em cima.

## Rede

- O que é grande (lista de enfeites, armazém) vai uma vez por mudança, nunca junto de cada pacote de terreno (`packSend`, Parte 731).

## HUD (Parte 727)

- Em cima à esquerda: quem você é, medidores e objetivo. Em cima à direita: chat, menu e minimapa. Embaixo: ações, skills e o botão do lugar.
- Três modos: PC, celular em pé e celular deitado. `test/hud-727.js` confere que nenhuma caixa cobre outra. Caixa nova embaixo entra na pilha `ORD342`.
- Sem desfoque nas caixas (pesa no celular).

## Combate

Tempo para vencer e tempo até cair, parado, sem defender:

| Equipamento | Dano | Defesa | Zumbi | Urso | Troll |
|---|---|---|---|---|---|
| Clava, sem armadura | 2 | 0 | 3,1 s / 11 s | 2,5 s / 10 s | 4,3 s / 5 s |
| Espada de aço, 3 peças | 4 | 4 | 1,8 s / 18 s | 1,8 s / 16 s | 3,7 s / 8 s |
| Mithril, 5 peças | 10 | 18 | 1,2 s / 43 s | 1,2 s / 39 s | 1,2 s / 20 s |

- Vida do jogador: 8 a 10. Dano somado para em 4 vezes o da arma. Defesa tira no máximo 75%.
- Com equipamento forte os bichos comuns já não são desafio. Não dê mais dano bruto em itens novos: prefira efeito, visual ou utilidade.

## Vila sozinha, sem jogador (Parte 721)

| Dia | Moradores antes | Agora | Prédios antes | Agora | Mortes antes | Agora |
|---|---|---|---|---|---|---|
| 13 | 14 | 11 | | 20 | 0 | 0 |
| 25 | 18 | 27 | 38 | 37 | 0 | 1 |
| 31 | 24 | 31 | 42 | 52 | 0 | 5 |
| 43 | não medido | 50 | não medido | 69 | não medido | 11 |

O começo varia bastante de uma vila para outra: outra rodada tinha 14 moradores e 28 prédios no dia 13.

- Morador faz 1 ano a cada 2 dias até os 40 e 1 por dia depois (o do jogador, sempre a cada 3). Morte por velhice começa aos 60 e fica comum depois dos 70.
- Doença, frio e acidente: no máximo uma morte dessas por dia, nunca em vila com menos de 11. Remédio no armazém e curandeiro protegem.
- Ataque mata no máximo uns 8% dos moradores em 2 dias (2 no mínimo). Sem esse limite, um bando do dia 45 matou 14 de 38 moradores.
- O cofre compra material para obras acima de 80 moedas e ajuda o projeto da estação.
- Salário de 2 a 14 moedas por dia. Antes ninguém saía de Lavrador; desde a Parte 725 surgem artesãos (7 de 59 em 5 dias de teste). Burguês continua raro: não faça nada depender só dele.
- Vila antiga tem 10 dias de adaptação: no máximo 1 morte de velhice por dia. Depois, no máximo 4% da vila por dia.

## Crescimento da vila (Parte 733)

Vila sozinha, uma rodada de cada, simulada em servidor local. Os números variam de uma vila para outra.

| Dia | Moradores | Prédios | Era |
|---|---|---|---|
| 13 | 25 | 43 | Vilarejo |
| 21 | 39 | 72 | Cidade |

- Vila que estava presa no Vilarejo no dia 25 (59 prédios) chegou a Metrópole no dia 45, com 112 prédios e 65 moradores.
- A vila sempre quer pelo menos 3 coisas (`amb733`). Quando fica satisfeita, `S.bn733.a` sobe um degrau e ela quer mais de cada serviço. Tetos: 90 moradores e 260 prédios (`K733`).
- Bairro novo a partir de 22 moradores e era 2, até 5: estrada, poço, torre, casas e um comércio. Cada tipo é tentado uma vez só, para não repetir sem fim.
- Só construção inédita passa por votação; espera de 0,12 dia (0,3 se o prefeito é jogador).
- Caminho na diagonal precisa conferir a própria casa de destino, além das duas ao lado (`oct596`).

## Mundo de Baixo (Parte 743)

- `map743(semente)`: 104 por 76 casas, sete lugares, sempre igual na mesma ilha. Conferido em 40 sementes: tudo dá para alcançar. Minério, baú e bicho mudam a cada dia.
- A vila ergue o Elevador da Pequena cidade (era 4) em diante, com 24 moradores.
- Da vila inteira (`S.mb743`): 12 lampiões, amizade dos Luminos (0 a 100) e o bairro em 5 etapas. De cada um, no aparelho: o que já viu, pedras lidas e trocas do dia.
- Usa o motor das cavernas: grupo, luz e memória do dia já valem. Lugar novo entra em `RG743`, `MN743` e `OR743`.

## Navio de verdade (Parte 742)

- Pela Carta náutica, com uma ilha escolhida. O convés usa o motor das cavernas (`DG.nv`), então grupo, combate e bichos divididos já funcionam. Até 4 pessoas.
- Quem lidera o grupo (`grp185`) calcula o mar (`tick742`) e manda o estado a cada 0,35 s; os outros pedem (`nva`). O mar sai da semente (`sea742`).
- Viagem simulada: 1 a 3 minutos. Com alguém cuidando, chega sempre; parado, afundou em 2 de 6. Afundar custa metade do que foi achado na viagem.
- Mensagens pelo canal `dgp`, com `k` começando por `nv`.

## Liga das Vilas (Parte 741)

- Um projeto por semana (`LG_PROJ` no servidor, `LG741` no jogo). A meta cresce com as vilas que jogaram nos últimos 7 dias. Quem não termina na semana ganha mais uma.
- 600 unidades por vila por dia. Presente a 25, 50, 75 e 100% para quem mandou 30 ou mais. Ao terminar, bênção de 7 dias de verdade para quem ajudou.
- Só cooperação: sem colocação e sem castigo. Uma gravação no banco a cada 3 s no máximo, só quando alguém doa.

## Caminhos da vila (Parte 740)

- Na Cidade (era 5), com 28 moradores, a vila vota: Reino, República, Porto Livre ou Povo da Mata (`CM740`). Voto de jogador vale 8. Sem voto de jogador, espera 6 dias e decide.
- Cada caminho: vantagem pequena por dia, duas leis que se ligam e desligam (gastam material; sem ele não valem), cor, roupa, bandeira em um terço das casas, festa a cada 8 dias e uma grande construção em `GW736` com `cm`.
- Mudar custa 400 moedas e só depois de 16 dias. Nada do que já foi construído some.

## Era do Vapor (Parte 739)

- Da Metrópole (era 7) em diante, com 58 moradores: Casa das Caldeiras, Estação do Trem e Fábrica (`VP739`), uma a cada 4 dias. Com as três, 66 moradores e o dia 70 (o esforço da vila adianta), vira Cidade a vapor (era 8).
- 3 de carvão por dia dão vapor. Sem carvão, o trem e a Fábrica param e esperam.
- O lugar do trem sai de `pos739(linha, S.t)`: não gasta rede e é igual para todos. Trilho não aceita construção em cima.
- Linha de produção: material, até 4 máquinas (`MQ739`) e o produto. Nunca deixa menos de 30 do material no armazém.

## Grande Ameaça (Parte 738)

- `GA738`: uma por estação (Maré Negra, Colosso da Serra, Fúria da Mata, Inverno Brutal). Da Vila (era 2) em diante, dia 12, a cada 8 dias, com 3 de aviso. Só começa com alguém jogando, às 17h.
- Preparo de 0 a 100% (`PR738`); a vila sozinha chega a 60%. Três frentes, três ondas e um chefe que troca de frente quando cai.
- Simulado com um jogador de dano 3 na Grande cidade: sem preparo perde, com 60% vence com as frentes entre 25% e 65%, com tudo pronto vence folgado.
- Perder custa até 3 consertos e 6 de alegria por 3 dias. Ninguém morre.

## Moradores com história própria (Parte 737)

- O sonho da Parte 229 vira história em passos: `ST737` tem a fala e as opções `[texto, dica, custo, efeito]`. Todo passo precisa de uma opção sem custo.
- Até 3 ao mesmo tempo, uma nova a cada 2 dias, a partir de 8 moradores. Sem resposta em 3 dias, a pessoa decide sozinha e nunca gasta o armazém.
- Nunca mexe em personagem de jogador. Quem viaja fica 3 dias fora e sempre volta.

## Grandes construções (Parte 736)

- `GW736`: Catedral, Grande Aqueduto, Teatro e Observatório. Da Grande cidade (era 6) em diante, com 40 moradores, uma por vez, 5 dias de intervalo.
- Cinco etapas; cada uma paga material e 250 moedas e só libera 40 pontos de obra (`hold736`). Etapa sem material espera. Não quebram.
- São o destino principal do dinheiro da Metrópole: numa vila simulada o cofre foi de 2.000 para menos de 1.000.
- Com 90 moradores (`K733.pop`) a vila não abre mais vaga; só repõe quem parte.

## Bairros com jeito, começo e ruas (Parte 735)

- `TM735`: pescadores (beira da água), mineiros (pé da serra), lavradores, comércio e jardins. Cada um tem prédios, enfeites, nomes e uma produção pequena por dia. Jeito novo entra nessa tabela.
- Começo: duas obras por vez com 5 moradores, e a vila de até 11 pessoas já quer casa, poço, plantação, serraria e torre. Simulado: 13 moradores e 17 prédios no dia 5.
- Pisar não vira caminho quando fecharia um quadrado de pedra (`fat735`), fora do centro. Pátio que já existe perde até 24 casas de pedra por dia e volta a ser grama (`grass735`).

## Alegria, vontades e cofre (Parte 734)

- Alegria: `curve734`. Cada coisa boa soma um pouco menos, e a era sobe a exigência. Fica entre 55 e 80 numa vila bem cuidada; passar de 85 pede vontade atendida ou festa. Bônus novo entra em `S.joyF` antes dessa conta.
- Vontade da vila a cada 3 dias (festa, abono, roupa, bebida, coisa fina, remédio ou prédio): +12 por 3 dias se atendida, -8 por 3 dias se não. Nunca tira nada de ninguém.
- Cofre guarda 120 + 5 por morador. O que passa disso paga mão de obra (6 moedas por ponto de obra), compras da aldeia vizinha e abono a cada 4 dias.
- Casa só é reformada com gente para morar, ou se a próxima era pedir (`eraHouse733`, a mais adiantada primeiro). O material da próxima era fica separado (`spare734`).

## Mundo de Baixo ampliado (Partes 745, 746, 747 e 762)

- 745: nove materiais, veios e quinze itens. Arma nova não passa do dano que já existia; o ganho é luz, efeito ou utilidade.
- 746: bicho novo entra em `DW746` (desenho), `SP746` (golpe) e nas listas `MN743` da região.
- 747: o mapa tem 144×104 e doze regiões. `stamp747` ergue as casas antes da conferência de caminhos: tudo precisa ser alcançável em qualquer semente. O estágio de cada vila esquecida fica em `S.mb743.v` (0 covil, 1 a 3 obra, 4 viva) e é da vila inteira. O que se vasculhou, páginas e trocas são de cada pessoa.
- 762: chefe novo entra em `BO762`, `AT762`, `SIG762` e `DW762`. O dia de cada um fica em `CAD.mb743.bk`, porque `bossDay` guarda um só por lugar. O altar gasta quatro selos.
- Aviso de golpe: use `k:'salto'` para um círculo de raio 1,5, `'investida'` para linha e `'casa'` para qualquer outra forma. O desenho de `'area'` tem raio fixo e engana quando a forma é outra.
- Quem está em grupo tem a própria cópia dos bichos, com os mesmos números. Bicho que nasce no meio da visita precisa ser avisado com `dgEmit177`.

## Lições da rodada de robôs (Parte 744)

- Campo de personagem que o próprio jogador muda precisa estar em `PFIELDS` e em `OWN` (e em `SV372` se for prêmio). Só em `PFIELDS`, quem hospeda desfaz a mudança do convidado, e um prêmio pode se repetir.
- Relógio de luta é o de verdade, não o do jogo: com o aparelho lento, a luta continua terminando.
- Duas máquinas lentas ao mesmo tempo dão falhas falsas nos testes de tempo. Confira sozinho antes de mexer.

## Regras confirmadas na revisão das Partes 763 a 785 (Parte 791)

- `adm736(p)` só vale na tela de quem pede: no anfitrião ele aceita qualquer um. Em `reqApply`, confira `permOf89(gid)>=2||S.mayor===gid`.
- A mochila é de cada pessoa (`OWN`). O anfitrião não pode pagar o convidado mexendo em `p.bag`: some na sincronia seguinte. Mande o placar e deixe cada aparelho se pagar (`pay791`).
- Para escolher moradores, exclua `player721(e)`: `remoteCtrl` só conhece quem está na sala agora.
- Progresso não pode depender de um item que dá para doar: guarde o que foi feito, não o objeto.

## Lições da rodada com 16 e 20 jogadores (Parte 794)

- `entRec` tira da mochila tudo o que está zerado. Quem monta ou repõe um personagem a partir dele precisa chamar `fixBag`: sem isso, o primeiro item novo vira NaN e se perde.
- Conta de ofício é só de morador: use `plays794(e)` para deixar de fora quem está jogando.
- Obra simples não pode gastar o material que falta para a próxima era (`ready794`).
- Para medir a vila com vários jogadores no relógio acelerado, compare com a mesma semente e sem correção. Tempo por era sem trava: dias 3, 6, 9, 14, 20, 27 e 34.
- O teste com 16 abas usa quase toda a memória da máquina: só duas desenham.

## Regras das partes

- Sem PvP, sem saque, sem perda permanente e sem punir quem está fora.
- Tudo o que muda o mundo passa pelo anfitrião, e o convidado precisa ver igual.
- Save antigo tem de abrir.

## Tempo, força dos jogadores e fim de jogo (Partes 795, 802 e 804)
- **Tempo (795)**: `stepFrame` só anda 50 ms por chamada; com menos de 20 quadros por segundo a Parte 795 faz passos extras antes de desenhar, até 1/4 do quadro. Em aparelho muito fraco ainda sobra atraso: não prometa que resolve.
- **Força dos jogadores (802)**: `S.mt802`. Mede a experiência de ofício ganha por personagem com jogador (`plays794`). Ativos de ontem aceleram obras e juntam dias em `f`, que levam a espera da era até um terço. Os mutirões (`MT802`) só andam com trabalho de jogador.
- **Cidade das luzes e séculos (804)**: era 9 (`LZ804`, uma obra por vez). Na última era correm os séculos (`S.sc804`, `GL804`): sorteio sempre com três metas possíveis sem jogador, sem prazo, dificuldade até o triplo; passados 20 dias bastam duas. Era nova depois desta: `LAST804` já segue o fim de `ERAS`.
- Prédio novo em `BD` entra também na cidade modelo (`Q729`, some 1 em `K729.ver`).

## Desempenho, cópias e fim de jogo saudável (Partes 805 a 833)
- **Desenho (805)**: nada fora da tela é desenhado. Camada nova que desenha no mundo deve usar `see805(c,x,y,w,h)` (em casas). Árvores saem de folhas (`TS47` guarda `{c,x,y}`), não de um canvas cada.
- **Cópias (806, servidor)**: ver RESTAURAR.md.
- **Grupos pequenos (830)**: `pace802` e `push802` crescem rápido nos primeiros jogadores.
- **Mata e lenha (831)**: a ilha grande quase não tem grama livre no fim. `day831` replanta e, sem espaço, os lenhadores trazem toras. `heat831` usa carvão e cofre antes de a vila passar frio. `pairs831` junta casais; `grow831` alonga a infância.
- **Entrada (832)**: botão da vila modelo e volta. **Passagem (833)**: `shut833`, `way833`, `open833`.
- **Testes**: `_ia586` e `_gn` sorteiam com semente fixa por arquivo. Outra semente: `SEMENTE=7 node test/x.js`.

## Chefes em grupo, painéis curtos e obras de luxo (Partes 866 a 868)
- **Chefe em grupo (866)**: a vida máxima segue `party177(true)` em todas as telas (`b866` é a vida base, `scale866` guarda a fração). O golpe leva `mx` e quem recebe converte. Não mude `m.max` de chefe por fora.
- **Painéis (867)**: `lists867` organiza oficinas e prefeitura depois de `renderSheet`, só escondendo elementos. Título novo na prefeitura: confira `subj867`, o que não conhece cai em "Cidade". Avisos grandes passam por `hold867`.
- **Obras de luxo (868)**: `S.lx868`, da era 8 em diante, uma a cada 3 dias, só com sobra. Ameaça com mais de 4 jogadores: `max738`, `gap738`, `hit738`.
- **Golpes em grupo (870)**: o aviso `k:'h'` leva `dl` (parte da vida tirada) e cada tela soma; `hp` sozinho só vale como mínimo. Quem chega recebe os feridos (`tick869`). `craftHTML` sempre com o prédio (`b`), senão a oficina vira nível 1.

## A vila não para (Partes 871 a 876)
- **Casas (871)**: com sobra de material, uma casa por dia sobe de nível (`day871`), até Solar (5, era 8) e Palacete (6, era 9), sem camas a mais. `keep871(campo, limpa)` guarda um campo da vila no save.
- **Ofícios por era (872)**: `W872`; os pesos de `PROF_WEIGHT` só mudam dentro de `with872`. Ofício novo é só de morador e não entra em `SKILLS`.
- **Pedidos dos bairros (873)**: `S.bp873`, um por vez; melhorias em `PJ873`, pedidos sem fim em `PQ873`. O bonde é só desenho, pela hora da vila. Enfeite nunca fecha porta (`shut833`).
- **Objetivo do dia (874)**: `CAD.ob874`, por aparelho. Guardião e missões aceitas vêm antes.
- **Moradores (875)**: `S.mo875` guarda aposentados, ofício de família, disputa e bustos.
- **Vila filha (876)**: `S.vf662.x876`; os moradores a mais são só um número. Prédios de lá não são `blds()`.
- **Materiais (877)**: a tempestade dura um quarto de dia, então use `S.st877` (dia da última) e não `S.weather` na virada. A feira da vila filha vende o que só uma aldeia vizinha teria. `crisisTick` só roda em quem hospeda: prêmio de festa para convidado sai de `souv877`.
- **Teste de sala**: robô que clica à toa pode voltar ao lobby; aí `NET` fica vazio e a vila dele parece diferente. Não é defeito de rede.
- **Grupo na masmorra (878)**: chegada de cada andar é refúgio (`safe878`), escada pede segundo toque com gente embaixo, `gr878` oferece "Voltar ao grupo" e "Descer com". Navio, expedição, região, ilha e Abismo difícil ficam de fora (`okDg878`).
- **Grupo entre os andares do fundo (879)**: em `baixo`, `abismo` e `prof780`, `see879` lembra quem estava junto e `off879` oferece "Voltar ao grupo" dentro da masmorra; `hop879` leva `loot` e `safe774`. A escada desses andares tem outro nome no alvo (`up879`).
- **Grande Ameaça (medida em 31/12)**: 80 batalhas simuladas de 1 a 14 jogadores; com preparo e ritmo normal, 48 de 48 vitórias. Não precisa de ajuste.
- **Filtro de canvas (902)**: nunca ligue `c.filter` e chame um desenho feito de muitos `fillRect`: cada pedaço refaz a tela (a luta do Titã caía para 0,2 quadro por segundo). Use `pf902(c,filtro,X,Y,(q,x,y)=>...)`. As durações de chefe medidas em navegador antes da 902 estavam infladas: sem levar dano, o Titã cai em 7 a 14 s.
- **Simulação acelerada não vê obra de relógio real**: sino, muralha, calçadas e nomes de bairro andam por `setInterval`; zero no `joga.js` não é defeito. Medir em sala em tempo real.
