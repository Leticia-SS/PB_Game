# TP4 — Primeiro incremento funcional

Leticia Saraiva da Silva · Projeto de Bloco

> Rascunho para revisão da autora. Os campos marcados com **[PENDENTE]** dependem de informação que só ela pode fornecer.

## 1. Incremento entregue

Uma luta completa entre Kurusu e Migueru, para 2 jogadores no mesmo computador: seleção, turnos por velocidade, movimento em tabuleiro hexagonal (25 × 12), golpes com dado, crítico, defesa, condições, Tamashi, vitória por vida ou sanidade, revanche, tratamento de erros e funcionamento offline após a primeira visita.

## 2. Mudança de escopo desde o TP3

O combate deixou de ser em tempo real e passou a ser **tático por turnos**, seguindo as regras e fichas do sistema 12A All-Stars.

Motivos: é a mecânica que o produto pretende ter; não há controle USB disponível para teste; e o prazo do TP4 é curto.

Consequência a declarar: a entrevista simulada do jogador competitivo (TP1) pedia resposta no frame certo, combos e frame data. A mudança deixa essa evidência parcialmente sem atendimento.

| Item | Situação no TP4 | Observação |
|---|---|---|
| BL01 Controles (Must) | Adaptado | Mouse e teclado compartilhados; controle USB fora do escopo |
| BL02 Início rápido (Must) | Implementado | 4 cliques do menu à luta. **[PENDENTE]** teste com 3 pessoas em menos de 2 min |
| BL03 Motor de combate (Must) | Adaptado | Motor por turnos no lugar de 60 FPS |
| BL04 Contenção de erros (Must) | Implementado, com desvio | Registro no `localStorage`, não em arquivo. **[PENDENTE]** sessão de 30 minutos |
| BL05 Offline (Must) | Implementado | Depois da primeira visita à versão de produção |
| BL06 Seleção (Must) | Implementado | 2 personagens, imagem e nome, luta só com os dois escolhidos |
| BL07 Placar e resultado (Should) | Parcial | HUD, rodada, cronômetro, resultado e placar da sessão |
| BL08 Revanche (Should) | Implementado | Revanche, troca e encerrar na própria tela de resultado |
| BL09 Configuração de partida (Should) | Removido | Rounds e arena não existem nas regras atuais; mapa único |
| BL10 Combos (Should) | Adiado | |
| BL11 Remapeamento (agora Could) e BL13 Perfis | Adiados | Perdem importância com mouse compartilhado |
| BL12 Preview animado (Could) | Adiado | Há retrato estático e movimento da peça |
| BL14 Dados dos golpes (Could) | Parcial | Mínimo, tipo, alcance e efeito aparecem na lista |

## 3. Fluxo de construção: valor e custo de atraso

Notas de 1 a 5, atribuídas na proposta de priorização (**[PENDENTE]** revisar). Custo de atraso = valor + urgência + redução de risco. Pontuação = custo de atraso ÷ tamanho.

| Item | Valor | Urgência | Risco | Custo de atraso | Tamanho | Pontuação |
|---|---|---|---|---|---|---|
| BL05 | 3 | 3 | 2 | 8 | 1 | 8,0 |
| BL01 | 4 | 4 | 2 | 10 | 2 | 5,0 |
| BL06 | 4 | 4 | 2 | 10 | 2 | 5,0 |
| BL02 | 4 | 3 | 2 | 9 | 2 | 4,5 |
| BL04 | 4 | 3 | 4 | 11 | 3 | 3,7 |
| BL03 | 5 | 5 | 5 | 15 | 5 | 3,0 |

As dependências prevalecem sobre a pontuação. Ordem executada: limpeza (inclui retirar o serviço externo, parte do BL05) → BL06 e BL03 (dados e motor) → revisão do motor → BL01, BL02, BL07 e BL08 (telas) junto com BL04 e BL05.

O incremento foi construído em uma sessão com assistente de IA em 28/11/2026. Isso não permite medir cycle time.

## 4. Rastreabilidade

| Item | Código | Verificação |
|---|---|---|
| BL01 | `components/board.tsx`, `components/action-panel.tsx` | Botões e tiles focáveis. **[PENDENTE]** partida só com teclado |
| BL02 | `app/page.tsx`, `screens/character-screen.tsx` | Navegador: Jogar, J1, J2, Lutar |
| BL03 | `lib/game/*`, `data/*` | Testes "BL03" em `tests/engine.test.ts` |
| BL04 | `components/error-boundary.tsx`, `lib/log.ts`, `screens/fight-screen.tsx` | Navegador, com erros simulados |
| BL05 | `public/sw.js`, `components/offline-support.tsx` | Navegador com a rede desligada |
| BL06 | `screens/character-screen.tsx`, `data/characters.json` | Testes "BL06" e navegador |
| BL07, BL08 | `components/hud.tsx`, `screens/result-screen.tsx` | Navegador |

## 5. Testes

- 42 testes automatizados do motor, derivados das regras e do backlog.
- No navegador (Chromium): 4 partidas completas com cliques automáticos, sem erro de página e sem requisição externa; revanche; os dois erros simulados; recarga offline.
- O roteiro de navegador foi executado durante o desenvolvimento e ainda não está no repositório.
- Não medido: tempo de resposta ao clique, teste com pessoas e sessão de 30 minutos.

## 6. Revisão crítica do código gerado por IA

Ferramentas: v0 (protótipo do TP3) e assistente de IA (este incremento). A revisão abaixo foi feita com apoio do assistente.

| Origem | Problema | Como foi percebido | Correção |
|---|---|---|---|
| v0 | Placar "1 — 0" mesmo com vitória do J2 | Teste no navegador | Placar calculado pelo vencedor |
| v0 | A arena escolhida era ignorada | Teste no navegador | Configuração removida; mapa único |
| v0 | Continuava com controle "desconectado"; detecção era texto fixo | Teste no navegador | Tela removida |
| v0 | "Voltar" dos Controles perdia o fluxo | Teste no navegador | Tela removida |
| v0 | Erro de TypeScript escondido por `ignoreBuildErrors` | Checagem de tipos | Opção e código morto removidos |
| v0 | Combate, remapeamento e perfis apenas simulados | Leitura do código | Combate real; o resto foi adiado |
| v0 | Script externo de analytics, contra o requisito offline | Requisições no navegador | Dependência removida |
| v0 | Dependências vulneráveis (97 alertas em produção) | `pnpm audit --prod` | Dependências sem uso removidas e Next atualizado; restaram 5 |
| Assistente de IA | Primeira proposta de regras (tabuleiro 7 × 5 e golpes inventados) não correspondia ao jogo | Comparação da autora com o sistema real | Descartada; fichas reais usadas |
| Assistente de IA | Personagem Vulnerável ainda podia se proteger com o Tamashi | Revisão do motor; teste falhou | Proteção bloqueada |
| Assistente de IA | Tamashi morto no turno do dono voltava um turno antes | Revisão do motor; teste falhou | Espera ajustada |

**[PENDENTE]** Acrescentar os problemas que a autora encontrar jogando.

## 7. Decisões técnicas

| Decisão | Justificativa |
|---|---|
| Três camadas: dados, motor e telas | Regras testáveis sem navegador; novos personagens entram pelos dados |
| Motor com funções que não alteram o estado recebido | Estado previsível e testes simples |
| Sorteio recebido como parâmetro | Testes controlam o dado |
| Tabuleiro em SVG | 300 tiles clicáveis e acessíveis, sem biblioteca de jogo |
| Sem Supabase nem outro servidor | O requisito é jogar offline, sem conta |
| Erro de regra vira aviso; erro inesperado volta à seleção | BL04: a sessão não cai |
| Service worker com rede primeiro | Atualizado quando há rede, disponível sem ela |

## 8. Interpretações das regras (**[PENDENTE]** confirmar)

1. O dano do crítico substitui o dano normal.
2. Dash leva o atacante até um tile ao lado do alvo e não gasta o movimento. Short Dash usa metade da velocidade e Long Dash soma 3, ambos divididos por 3 e arredondados para cima.
3. Counter e Guard valem para dano de vida e de sanidade; condições continuam valendo.
4. Um desvio bem-sucedido conta como erro do atacante. Mana só é gasta quando o golpe funciona.
5. Cada Armor Token absorve 1 de dano, só no personagem.
6. Vulnerável dura até o fim do próximo turno de quem foi afetado.
7. Intimidate causa dano de sanidade.
8. O Tamashi usa a velocidade do dono e aparece ao lado dele. "Na frente" é estar adjacente ao dono e mais perto do atacante; proteger não exige rolagem.
9. A ordem é recalculada a cada rodada; persistindo o empate, o J1 começa.
10. Med Spray cura apenas o próprio Kurusu.

## 9. Fora deste incremento

- Golpes: Fan Pull, Fan Blow, Victory Cry, Horse Ride, Steel Fort, Knight's Fury, Knight's Shield e Knight's Rally.
- Efeitos parciais: Riposte (Parry), variações do Energy Blast, combos, empurrões, Superarmor, prioridades, área do Sword Spin e o gasto de armadura do Withstand.
- Passivas Sign of the Omen, Clown's Tricks e Rooted Feet; traits; Spectacle; Finisher; vulnerabilidades por tipo.
- Mapas com obstáculos, outros personagens e animação por sprites.

## 10. Revisão do TP2 e do TP3

### Correções
- O TP2 cita "15 requisitos priorizados", mas a tabela do TP1 tinha 13. Faltavam RF05 (básico: Must; combos: Should) e RNF05 (Must).
- RNF05 passa a formar a capacidade **C6: Operação offline**, função F6.1, presente em todas as telas.
- RF02 continua atendendo dois jogadores no mesmo computador, agora com mouse e teclado compartilhados.

### Insights da pesquisa e decisões

| Insight (entrevistas simuladas) | Decisão |
|---|---|
| Ana: o tempo de preparação faz o grupo desistir | Telas de dispositivos e de configuração removidas; 4 cliques até a luta |
| Ana: escolhe personagem pela aparência | Seleção por grade de retratos |
| Bruno: quer profundidade e informações técnicas | Fichas com defesa, crítico e condições; dados visíveis em cada golpe |
| Carla: travamento é o pior cenário | Contenção de erros como Must |
| Carla: quem assiste precisa acompanhar | HUD, aviso da última rolagem e histórico |

### Fluxo de navegação atualizado (Graphviz)

```dot
digraph fluxo {
  rankdir=LR; node [shape=box, style=rounded];
  inicio [label="Tela Inicial\n(F1.2)"];
  ajuda [label="Instruções"];
  selecao [label="Seleção\n(F2.1)"];
  combate [label="Combate\n(F3.1, F3.3, F5.1)"];
  resultado [label="Resultado e revanche\n(F5.1, F5.2)"];
  inicio -> ajuda; ajuda -> inicio;
  inicio -> selecao [label="Jogar"]; selecao -> inicio [label="Voltar"];
  selecao -> combate [label="Lutar"];
  combate -> selecao [label="Sair ou erro"];
  combate -> resultado [label="Vitória"];
  resultado -> combate [label="Revanche"];
  resultado -> selecao [label="Trocar"];
  resultado -> inicio [label="Encerrar"];
}
```

### Validação com pessoas (**[PENDENTE]**)

Pedir a 2 ou 3 pessoas: (1) começar uma luta sem ajuda, cronometrando; (2) jogar três turnos; (3) dizer o que não entenderam.

| Pessoa | Tempo até a primeira luta | O que travou | Comentário | Ajuste decidido |
|---|---|---|---|---|
| | | | | |
