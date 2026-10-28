# Cronograma de sprints

Leticia Saraiva da Silva. Projeto de Bloco, TP3.

## Critérios de priorização

| # | Critério | Como foi aplicado |
|---|---|---|
| 1 | Ataca um momento crítico | Itens ligados ao setup inicial ou à estabilidade vêm primeiro, porque são os dois pontos de maior risco da jornada. |
| 2 | Bloqueia outros itens | O que é pré-requisito de outros itens entra antes de quem depende dele. |
| 3 | Risco técnico | Itens mais difíceis entram cedo, para sobrar tempo de corrigir problemas. |
| 4 | Valor para o usuário | Entre itens parecidos, vem primeiro o que mais ajuda a manter os jogadores jogando. |
| 5 | Esforço | Serve de desempate: o item mais simples vem antes. |

## Aplicação aos itens

| Item | Momento crítico | Bloqueia outros | Risco técnico | Sprint |
|---|---|---|---|---|
| BL05 | Não | Sim (base de tudo) | Baixo | S1 |
| BL01 | Sim (setup) | Sim | Médio | S1 |
| BL06 | Não | Sim | Baixo | S1 |
| BL03 | Sim (estabilidade) | Sim | Alto | S1 e S2 |
| BL04 | Sim (estabilidade) | Sim | Alto | S2 |
| BL02 | Sim (setup) | Não | Baixo | S2 |
| BL09 | Em parte (setup) | Não | Baixo | S2 |
| BL07 | Não | Sim (BL08) | Baixo | S3 |
| BL08 | Não | Não | Baixo | S3 |
| BL10 | Não | Sim (BL14) | Médio | S3 |
| BL11 | Não | Sim (BL13) | Médio | S3 |
| BL12 | Não | Não | Baixo | S4 |
| BL13 | Não | Não | Baixo | S4 |
| BL14 | Não | Não | Baixo | S4 |

## Cronograma (4 sprints de 2 semanas, estimativa inicial)

| Sprint | Itens | Entrega ao final |
|---|---|---|
| Sprint 1 | BL05, BL01, BL06 e BL03 (movimento e ataque básico) | Projeto criado, dois jogadores se movendo e atacando, sem internet, com os dispositivos reconhecidos. |
| Sprint 2 | BL03 (dano, rounds e resposta do input), BL04, BL09 e BL02 | Núcleo de combate estável e com setup rápido. Aqui o MVP fica pronto, com todos os Must. |
| Sprint 3 | BL07, BL08, BL10 e BL11 | Partida completa, com resultado e revanche, e os itens de retenção do jogador competitivo. |
| Sprint 4 | BL12, BL13, BL14, pipeline de CI/CD e testes finais | Refinamentos (Could) e pipeline de integração e entrega contínua documentado. |

**Sprint 1.** Monta a base do jogo: a regra de funcionar sem internet, o reconhecimento dos dispositivos e a seleção de personagem. Também começa o combate, só com movimento e ataque, porque é a parte de maior risco técnico e quanto antes aparecerem problemas, mais tempo existe para corrigir.

**Sprint 2.** Completa o combate (dano, rounds e a medição da resposta do input) e cuida dos dois momentos críticos: a contenção de erros garante a estabilidade, e o início de partida em poucos passos, junto com a configuração com valores padrão, deixa o setup rápido. No final dela o MVP está pronto.

**Sprint 3.** Com o núcleo estável, fecha o ciclo da partida com placar, tela de resultado e revanche, que ajudam a manter o grupo jogando. Também entram os combos e o remapeamento, que seguram o jogador competitivo.

**Sprint 4.** Fica com o que é desejável, mas não essencial: preview de personagens, perfis salvos e frame data. Também reserva espaço para o pipeline de integração e entrega contínua e para os testes finais.

## Justificativa da priorização

| Decisão | Justificativa |
|---|---|
| Todos os Must estão nas Sprints 1 e 2 | Eles atacam os dois momentos críticos da jornada (setup e estabilidade) e a regra do modo offline, e o resto do jogo depende deles. As entrevistas da Ana e da Carla mostram que setup e travamento são os principais motivos de abandono. |
| BL03 e BL04 começam cedo | São os itens de maior risco técnico e onde a falha custa mais. Descobrir um problema só no final seria muito mais caro. |
| BL09 tem valores padrão e aparece só uma vez | A Ana disse que se perde com muita customização antes de jogar, e a lacuna 2 do TP2 mostrou que repetir essa tela nas revanches recriaria a dor dos menus repetidos. |
| Placar e revanche ficam na Sprint 3 | Dependem do combate estável e reforçam a retenção e o lado social da jornada (etapas 5 e 6), mas o jogo funciona sem eles. |
| Preview, perfis e frame data ficam por último | Atendem perfis específicos (o casual que escolhe pela aparência e o competitivo avançado) e dependem de itens anteriores. |
| Torneio continua fora do escopo | Chaveamento e troca rápida exigem um sistema de torneio inteiro, e o foco do produto é o 1v1 local. O RF09 depende do RF08, como já registrado no TP1. |

## Decisões da transição

| Decisão | Justificativa |
|---|---|
| Tratar o modo offline como regra do projeto inteiro | Todos os itens precisam funcionar sem internet. Conferir isso em cada item evita retrabalho depois. |
| Escrever cada item como história de usuário com critérios de aceitação | O formato "Como..., quero..., para..." deixa claro quem precisa do item e por quê, e os critérios dizem quando ele está pronto. Assim a especificação pode ser usada como instrução para gerar o código com apoio de IA. |
| Usar critérios com números | Valores como 3 segundos, 2 minutos e 30 minutos sem travar permitem testar se o item está pronto. São metas iniciais e podem ser ajustadas com o professor. |
| Construir o jogo em React, com apoio do v0, e manter o motor separado das telas | No TP2 o Motor de Combate (C3) já era uma capacidade separada da navegação. Separar o código do mesmo jeito permite testar a resposta do input e a estabilidade sem depender da interface. Cada sprint terá um prompt montado a partir das especificações. |
| Planejar 4 sprints, com o MVP pronto na Sprint 2 | Garante um jogo jogável cedo e deixa as duas últimas sprints para evoluir o produto e montar o pipeline de CI/CD. A quantidade de sprints é uma estimativa inicial. |
