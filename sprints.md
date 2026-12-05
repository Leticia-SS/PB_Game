# Cronograma de sprints

Leticia Saraiva da Silva. Projeto de Bloco, Arena 12A. Situação em 01/12/2026, após o TP4.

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
| BL15 | Não | Não | Baixo | TP5 |
| BL16 | Em parte (setup) | Não | Baixo | TP5 |
| BL17 | Não | Não | Alto | Futuro |
| BL18 | Não | Não | Alto | Futuro |
| BL20 | Não | Não | Baixo | Futuro |
| BL19 | Não | Não | Baixo | TP5 |

## Planejado e realizado (4 sprints de 2 semanas, estimativa)

Foram planejadas 4 sprints a partir do primeiro commit (27/10/2026), ajustadas para terminar em 29/11/2026: S1 de 27/10 a 09/11, S2 de 10/11 a 16/11, S3 de 17/11 a 23/11 e S4 de 24/11 a 29/11. São datas do plano. O código foi gerado em 28/11 e integrado em 30/11, então o realizado ficou atrás do plano. Situação em 01/12/2026.

| Sprint | Planejado | Realizado | Falta |
|---|---|---|---|
| 1 (27/10 a 09/11) | BL05, BL06, BL03 (básico), BL01 | BL05, BL06 e BL03; BL01 em parte | Indicador de turno (BL15) |
| 2 (10/11 a 16/11) | BL03 (regras), BL02, BL04 | BL03; BL02 e BL04 em parte | 3ª pessoa e tempo no BL02; proteção do painel e 30 min seguidos no BL04 |
| 3 (17/11 a 23/11) | BL07, BL08, BL10 | BL08 antecipado; BL07 em parte | Placar no combate e BL10 |
| 4 (24/11 a 29/11) | BL11 a BL14, CI/CD e testes finais | BL14 em parte | Restante |

## Quadro do fluxo

| A fazer, em ordem | Em validação | Feito |
|---|---|---|
| BL15, BL07, BL19, BL14, BL16, BL20, BL18, BL17, BL13, BL10, BL12, BL11 | BL01, BL02, BL04 | BL03, BL05, BL06, BL08 |

## Justificativa da priorização

| Decisão | Justificativa |
|---|---|
| Todos os Must estão nas Sprints 1 e 2 | Eles atacam os dois momentos críticos da jornada (setup e estabilidade) e a regra do modo offline, e o resto do jogo depende deles. As entrevistas do Robson (o pré-jogo faz desistir) e do Dimitri (travamentos e atrasos) mostram que setup e estabilidade são os principais pontos de dor. |
| BL03 e BL04 começam cedo | São os itens de maior risco técnico e onde a falha custa mais. Descobrir um problema só no final seria muito mais caro. |
| Escolha de mapa e modo foi incorporada ao BL17 | O jogo tem um único mapa e as regras não definem outros modos. O caminho principal continua sem opções de personalização, para o setup ficar rápido (BL02). |
| Placar e revanche ficam na Sprint 3 | Dependem do combate estável e reforçam o lado social da jornada. O Dimitri quer acompanhar as partidas e o Robson se cansa do pré-jogo, que a revanche evita refazer. Mas o jogo funciona sem eles. |
| Dados dos golpes (BL14) são Should; preview e perfis ficam por último | O Matheus e o Hugo pedem clareza sobre alcance, habilidades e quando usá-las, por isso o BL14 sobe para Should. Preview, perfis e atalhos não apareceram nas entrevistas e atendem perfis específicos. |
| Regra do flinch (BL19) entra como Should; sinalização de poder (BL20) fica para depois | O Miguel se incomoda com flinchs constantes, e a regra é pequena e fica no motor. O Hugo pede orientação por poder e complexidade, mas com só 2 personagens o ganho é pequeno, e o equilíbrio é contestado (três jogadores o acham bom). |
| Torneio e partida remota continuam fora do escopo | O Dimitri quer jogar à distância e administrar competições, mas chaveamento, troca rápida e sincronização entre computadores exigem um sistema próprio, e o foco desta entrega é o 1v1 local, que ataca o setup lento. O RF09 depende do RF08. A partida remota fica como BL18. |

## Decisões da transição

| Decisão | Justificativa |
|---|---|
| Tratar o modo offline como regra do projeto inteiro | Todos os itens precisam funcionar sem internet. Conferir isso em cada item evita retrabalho depois. |
| Escrever cada item como história de usuário com critérios de aceitação | O formato "Como..., quero..., para..." deixa claro quem precisa do item e por quê, e os critérios dizem quando ele está pronto. Assim a especificação pode ser usada como instrução para gerar o código com apoio de IA. |
| Usar critérios com números | Valores como 4 confirmações, 2 minutos e 30 minutos sem travar permitem testar se o item está pronto. São metas iniciais e podem ser ajustadas com o professor. |
| Construir o jogo em React, com apoio de IA (v0 no protótipo), e manter o motor separado das telas | Na arquitetura funcional o Motor de Combate (C3) já é uma capacidade separada da navegação. Separar o código do mesmo jeito permite testar as regras e a estabilidade sem depender da interface. A geração foi conduzida em conversa com o assistente, e não com um prompt por sprint. |
| Planejar 4 sprints, com o MVP pronto na Sprint 2 | Garante um jogo jogável cedo e deixa as duas últimas sprints para evoluir o produto e montar o pipeline de CI/CD. A quantidade de sprints é uma estimativa inicial. |
| Usar as regras e fichas reais do 12A All-Stars | O valor do produto está em reproduzir o jogo físico. Regras inventadas deixariam o experiente sem confiança e o iniciante aprendendo regra errada. |
| TP4: adaptar o combate para turnos, incorporar o BL09 ao BL17 e adiar o BL11 | A mecânica de turnos corresponde ao sistema 12A All-Stars. O jogo tem um único mapa, sem regras para rounds e arena, e o mouse compartilhado reduz a prioridade do remapeamento. |
