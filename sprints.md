# Cronograma de sprints

Leticia Saraiva da Silva. Projeto de Bloco, TP3, revisado no TP4.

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
| BL07 | Não | Sim (BL08) | Baixo | S3 |
| BL08 | Não | Não | Baixo | S3 |
| BL10 | Não | Sim (BL14) | Médio | S3 |
| BL11 | Não | Sim (BL13) | Médio | S4 |
| BL12 | Não | Não | Baixo | S4 |
| BL13 | Não | Não | Baixo | S4 |
| BL14 | Não | Não | Baixo | S4 |
| BL15 | Não | Não | Baixo | A definir |
| BL16 | Em parte (setup) | Não | Baixo | A definir |
| BL17 | Não | Não | Alto | Futuro |

## Planejado e realizado (4 sprints de 2 semanas, estimativa)

| Sprint | Planejado | Realizado | Falta |
|---|---|---|---|
| 1 (27/10 a 09/11) | BL05, BL06, BL03 (básico), BL01 | BL05, BL06 e BL03; BL01 em parte | Indicador de turno (BL15) |
| 2 (10/11 a 16/11) | BL03 (regras), BL02, BL04 | BL03; BL02 e BL04 em parte | 3ª pessoa e tempo no BL02; proteção do painel e 30 min seguidos no BL04 |
| 3 (17/11 a 23/11) | BL07, BL08, BL10 | BL08 antecipado; BL07 em parte | Placar no combate e BL10 |
| 4 (24/11 a 29/11) | BL11 a BL14, CI/CD e testes finais | BL14 em parte | Restante |

## Quadro do fluxo

| A fazer, em ordem | Em validação | Feito |
|---|---|---|
| BL15, BL07, BL16, BL14, BL17, BL13, BL10, BL12, BL11 | BL01, BL02, BL04 | BL03, BL05, BL06, BL08 |


## Justificativa da priorização

| Decisão | Justificativa |
|---|---|
| Todos os Must estão nas Sprints 1 e 2 | Eles atacam os dois momentos críticos da jornada (setup e estabilidade) e a regra do modo offline, e o resto do jogo depende deles. |
| BL03 e BL04 começam cedo | São os itens de maior risco técnico e onde a falha custa mais. Descobrir um problema só no final seria muito mais caro. |
| Placar e revanche ficam na Sprint 3 | Dependem do combate estável e reforçam a retenção e o lado social da jornada (etapas 5 e 6), mas o jogo funciona sem eles. |
| Preview, perfis e frame data ficam por último | Atendem perfis específicos (o casual que escolhe pela aparência e o competitivo avançado) e dependem de itens anteriores. |
| Torneio continua fora do escopo | Chaveamento e troca rápida exigem um sistema de torneio inteiro, e o foco do produto é o 1v1 local. O RF09 depende do RF08, como já registrado no TP1. |

## Decisões da transição

| Decisão | Justificativa |
|---|---|
| Tratar o modo offline como regra do projeto inteiro | Todos os itens precisam funcionar sem internet. Conferir isso em cada item evita retrabalho depois. |
| Escrever cada item como história de usuário com critérios de aceitação | O formato "Como..., quero..., para..." deixa claro quem precisa do item e por quê, e os critérios dizem quando ele está pronto. Assim a especificação pode ser usada como instrução para gerar o código com apoio de IA. |
| Usar critérios com números | Valores como 3 segundos, 2 minutos e 30 minutos sem travar permitem testar se o item está pronto. São metas iniciais e podem ser ajustadas com o professor. |
| Construir o jogo em React, com apoio de IA (v0 no protótipo), e manter o motor separado das telas | No TP2 o Motor de Combate (C3) já era uma capacidade separada da navegação. Separar o código do mesmo jeito permite testar a resposta do input e a estabilidade sem depender da interface. |
| Planejar 4 sprints, com o MVP pronto na Sprint 2 | Garante um jogo jogável cedo e deixa as duas últimas sprints para evoluir o produto e montar o pipeline de CI/CD. A quantidade de sprints é uma estimativa inicial. |
| Ajuste de escopo com o combate em tempo real por turnos | É a mecânica do sistema 12A All-Stars e cabe no prazo. Precisa ser validado com pessoas que jogam. |
| TP4: remover o BL09 e adiar o BL11 | Rounds e arena não têm regras; com mouse compartilhado, remapear perde importância. |
