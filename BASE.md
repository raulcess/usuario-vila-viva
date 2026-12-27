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

## Vila sozinha, sem jogador (Parte 721)

| Dia | Moradores antes | Agora | Prédios antes | Agora |
|---|---|---|---|---|
| 13 | 14 | 14 a 17 | | 28 |
| 25 | 18 | 24 a 26 | 38 | 45 a 47 |
| 43 (vila antiga B) | | 38 | | 58 |

- Antes ninguém morria em 31 dias. Agora são 3 a 5 mortes até o dia 30, entre velhice, doença e ataque.
- Morador faz 1 ano a cada 2 dias (o do jogador, a cada 3). Morte por velhice começa aos 60 e fica comum depois dos 70.
- Doença, frio e acidente: no máximo uma morte dessas por vez, nunca em vila com menos de 12. Remédio no armazém e curandeiro protegem.
- Ataque mata no máximo uns 8% dos moradores em 2 dias (2 no mínimo). Sem esse limite, um bando do dia 45 matou 14 de 38 moradores.
- O cofre compra material para obras acima de 80 moedas e ajuda o projeto da estação.
- Salário de 2 a 14 moedas por dia. Nenhum morador saiu de Lavrador em 58 dias: não faça nada depender só de Burguês.

## Regras das partes

- Sem PvP, sem saque, sem perda permanente e sem punir quem está fora.
- Tudo o que muda o mundo passa pelo anfitrião, e o convidado precisa ver igual.
- Save antigo tem de abrir.
