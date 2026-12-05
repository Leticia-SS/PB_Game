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

## Planejado e realizado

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

## Fluxo do TP4: valor e custo de atraso

Custo de atraso = valor + urgência + redução de risco (notas de 1 a 5). Pontuação = custo de atraso / tamanho (1 a 5).

| Item | Valor | Urgência | Risco | Custo de atraso | Tamanho | Pontuação | Justificativa |
|---|---|---|---|---|---|---|---|
| BL15 | 4 | 4 | 2 | 10 | 1 | 10,0 | Falha vista jogando; ajuste pequeno |
| BL05 | 3 | 3 | 2 | 8 | 1 | 8,0 | Regra do produto, simples de cumprir |
| BL08 | 4 | 2 | 1 | 7 | 1 | 7,0 | Mantém o grupo jogando |
| BL01 | 4 | 4 | 2 | 10 | 2 | 5,0 | Sem controles não há partida |
| BL06 | 4 | 4 | 2 | 10 | 2 | 5,0 | Pré-requisito da luta |
| BL02 | 4 | 3 | 2 | 9 | 2 | 4,5 | Ataca o abandono no setup |
| BL07 | 4 | 2 | 2 | 8 | 2 | 4,0 | A plateia acompanha a sessão |
| BL04 | 4 | 3 | 4 | 11 | 3 | 3,7 | Travamento é o pior cenário |
| BL19 | 3 | 2 | 2 | 7 | 2 | 3,5 | Responde ao flinch do Miguel; regra pequena no motor |
| BL14 | 4 | 2 | 1 | 7 | 2 | 3,5 | Matheus e Hugo não têm clareza dos golpes e de quando usá-los |
| BL03 | 5 | 5 | 5 | 15 | 5 | 3,0 | Núcleo do produto e maior risco |
| BL16 | 3 | 2 | 1 | 6 | 2 | 3,0 | Ajuda quem joga pela primeira vez |
| BL20 | 3 | 1 | 1 | 5 | 2 | 2,5 | Hugo precisa de orientação para escolher; pouco efeito com 2 personagens |
| BL18 | 4 | 1 | 4 | 9 | 5 | 1,8 | Maior dor do organizador, mas exige servidor |
| BL17 | 3 | 1 | 4 | 8 | 5 | 1,6 | Amplia o produto, com mudança grande |
| BL13 | 1 | 1 | 1 | 3 | 2 | 1,5 | Pouco uso com mouse compartilhado |
| BL10 | 3 | 1 | 3 | 7 | 5 | 1,4 | Profundidade, com regra ainda por definir |
| BL12 | 2 | 1 | 1 | 4 | 3 | 1,3 | Melhoria visual |
| BL11 | 1 | 1 | 1 | 3 | 3 | 1,0 | Pouco uso com mouse compartilhado |

As dependências prevalecem sobre a pontuação (BL13 depende do BL11). Nos itens Must, a ordem planejada era BL05, BL06, BL03, BL01, BL02 e BL04.

Realizado: as telas de seis itens saíram em um só lote, e BL07 e BL08 foram antecipados porque usam a mesma tela de luta e de resultado. O código foi gerado em 28/11 e integrado em 30/11 em um único commit de funcionalidade, que não mostra a ordem por item. A partir do BL15, o plano é uma branch por item.

## Plano para o TP5

Ordem sugerida pela pontuação e pelas dependências, uma branch e um commit por item:

| Ordem | Item | O que fecha | Como verificar |
|---|---|---|---|
| 1 | BL15 | Indicador de turno e golpes indisponíveis desabilitados, com o motivo | Navegador e partida com 2 pessoas |
| 2 | BL07 | Placar da sessão visível no combate | Navegador; erro simulado no placar (BL04) |
| 3 | BL04 | Proteção do painel dos jogadores e teste de 30 min seguidos | Erro simulado no painel; sessão cronometrada |
| 4 | BL19 | Regra do flinch (3 seguidos, reroll automático) e mensagem no log | Testes do motor com dados controlados (3 flinchs seguidos, 6 no meio, flinch no reroll, dado de dano); partida com 2 pessoas |
| 5 | BL14 | Golpes dos dois personagens, com mínimo no dado, alcance, efeitos e quando usar | Conferir com a mesma fonte do combate; mostrar a 2 jogadores |
| 6 | BL02 | Tempo até começar a luta com 3 pessoas | Cronometrar 3 pessoas que nunca jogaram |
| 7 | BL16 | Redesenho das instruções | Pedir a alguém que explique como jogar um turno |
| 8 | CI/CD | Pipeline com testes, auditoria e build | Execução no repositório |

Antes disso, conferir as 10 interpretações das regras contra o livro e ajustar o README. BL10 a BL13, BL17, BL18 e BL20 continuam no fim da fila. Combos, atalhos e perfis não apareceram nas entrevistas, então vale validar com mais jogadores antes de investir neles.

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
| Incorporar o BL09 ao BL17 | O jogo tem um único mapa e as regras não definem outros modos. |
