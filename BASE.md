# Base do jogo: arte e balanceamento

Medido na Parte 699, em 26/12/2026. Serve de referência para as partes novas. Se uma mudança sair destes limites, diga por quê no commit.

## Arte

- Pixel art com contorno escuro, volume em 2 ou 3 tons e pontos de textura. Nada liso, sem desfoque e sem emoji novo no mapa.
- Casas de 16 px por quadrado. Monstros comuns em 32 px (Parte 518) e chefes maiores.
- Construções de frente, telhado vermelho ou azul, parede clara, janela que acende à noite. O telhado diz a função.
- A cor do mapa muda por estação: verde, verde quente, laranja e branco. A noite é verde-escura com luz amarela.
- Menus: madeira escura `#1d120a` a `#5c3b1f`, moldura com rebites, faixa vermelha no título. Papel claro `#ecdcb4` para falas e avisos. Dourado `#f0b54a` só no botão principal.
- Letra de pixel em títulos e botões, Nunito Sans no texto.
- Ponto fraco conhecido: as árvores redondas e lisas (ipês e árvores de rua) destoam das outras.

## Combate

Tempo para vencer e tempo até cair, parado, sem defender:

| Equipamento | Dano | Defesa | Zumbi | Urso | Troll |
|---|---|---|---|---|---|
| Clava, sem armadura | 2 | 0 | 3,1 s / 11 s | 2,5 s / 10 s | 4,3 s / 5 s |
| Espada de aço, 3 peças | 4 | 4 | 1,8 s / 18 s | 1,8 s / 16 s | 3,7 s / 8 s |
| Mithril, 5 peças | 10 | 18 | 1,2 s / 43 s | 1,2 s / 39 s | 1,2 s / 20 s |

- Vida do jogador: 8 a 10. Dano somado para em 4 vezes o da arma. Defesa tira no máximo 75%.
- Com equipamento forte os bichos comuns já não são desafio. Não dê mais dano bruto em itens novos: prefira efeito, visual ou utilidade.

## Vila sozinha, sem jogador (duas vilas)

- 6 moradores no dia 1, 14 por volta do dia 10 a 16, 18 a 24 entre os dias 25 e 31. Nenhuma morte.
- A comida fica perto de zero, sem fome grave. Alegria em 100 na maior parte do tempo.
- O cofre só acumula (355 moedas no dia 25, 543 no dia 31): faltam bons usos para ele.
- Salário de 2 a 14 moedas por dia. Nenhum morador saiu de Lavrador em 31 dias: não faça nada depender só de Burguês.

## Regras das partes

- Sem PvP, sem saque, sem perda permanente e sem punir quem está fora.
- Tudo o que muda o mundo passa pelo anfitrião, e o convidado precisa ver igual.
- Save antigo tem de abrir.
