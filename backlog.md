# Backlog consolidado e especificações

Leticia Saraiva da Silva. Projeto de Bloco, TP3, revisado no TP4 (situação em 01/12/2026).

## Revisão do TP4

O combate passou de tempo real para turnos em tabuleiro hexagonal (sistema 12A All-Stars) que é o sistema usado atualmente em combate estilo RPG ao vivo com dados e calculo manual de dano.. Mudaram os critérios de BL01 e BL03, o BL05 passou a valer após a primeira visita, o BL09 foi removido e o BL11 passou a Could.

## Ajustes de escopo desde o TP1

| Item | Situação anterior | Decisão |
|---|---|---|
| RF05 (combos e cancelamentos) | Não estava na tabela de priorização do TP1 | Entrou no backlog dividido em dois: o combate básico é Must (BL03) e os combos e cancelamentos são Should (BL10) |
| RNF05 (funcionar offline) | Não estava na tabela de priorização do TP1 | Must (BL05). Vale para o projeto inteiro, porque o produto não pode depender de internet |
| RF03 (seleção de personagem) | Could | Dividido em dois: a seleção básica passou a Must (BL06), porque sem escolher personagem não existe luta, e o preview visual continua Could (BL12) |
| RF10 (placar e cronômetro) | Could | Passou a Should (BL07). A lacuna 1 do TP2 mostrou que o placar precisa aparecer durante o combate, e a tela de resultado faz parte do ciclo da revanche |
| RNF03 (onboarding em até 2 min) | Should | Virou critério de aceitação do BL02 (início de partida em poucos passos), junto com o RF01 que é Must |
| F1.3 (rounds e arena) | Criada no TP2 | Should (BL09), com valores padrão para não atrapalhar o setup rápido |
| F4.2 (perfis salvos) | Criada no TP2 | Could (BL13) |
| RF04, RF06 e RF07 | Should, Should e Could | Mantidos, viraram BL08, BL11 e BL14 |
| RF08, RF09 e RNF04 | Won't have | Mantidos como Won't, com a mesma justificativa do TP1 |

## Aprendizados de validação

| Aprendizado | Fonte | Efeito no backlog |
|---|---|---|
| O tempo de setup faz o grupo desistir antes de jogar. | Entrevista simulada da Ana (TP1) | BL02 é Must; do menu à luta são 4 cliques. |
| O competitivo quer profundidade e informação sobre os golpes. | Entrevista simulada do Bruno (TP1) | BL03 é Must; BL14 mostra os dados dos golpes. A resposta por frame deixou de valer com o jogo por turnos. |
| Travar no meio de um evento é o pior cenário. | Entrevista simulada da Carla (TP1) | BL04 é Must. |
| Quem espera a vez precisa acompanhar a partida. | Entrevista simulada da Carla e lacuna 1 do TP2 | BL07: placar, rodada e cronômetro no combate. |
| A troca de turno precisa ser mais visível. | Revisão da autora (TP4) | Novo item BL15. |
| A tela de instruções não agradou. | Revisão da autora (TP4) | Novo item BL16. |
| O jogo hoje atende só 2 jogadores e um tipo de partida. | Teste com 2 pessoas (TP4) | Novo item BL17, para o futuro. |
| Funções de torneio exigem um sistema só para isso. | Entrevista simulada da Carla | Continuam fora do MVP. |

## Backlog priorizado

| ID | Item | Origem | Prioridade | Sprint | Situação | Observação |
|---|---|---|---|---|---|---|
| BL01 | Controles compartilhados | RF02, F1.1 | Must | 1 | Parcial | Jogado só com teclado em 2 sessões de 15 min; falta indicador de turno (BL15) |
| BL02 | Início de partida em poucos passos | RF01, RNF03, F1.2 | Must | 2 | Parcial | Testado com 2 pessoas, sem tempo registrado; faltam 3 pessoas |
| BL03 | Motor de combate por turnos | RNF01, RF05 (básico), F3.1 | Must | 1 e 2 | Feito | Adaptado de tempo real; testado com 2 pessoas (invocação, turnos, Focused, Pinch, vida) |
| BL04 | Contenção de erros | RNF02, F3.3 | Must | 2 | Parcial | Painel dos jogadores sem proteção; 2 sessões de 15 min, não 30 seguidos |
| BL05 | Funcionamento offline | RNF05, F6.1 | Must | 1 | Feito | Após a primeira visita |
| BL06 | Seleção de personagem básica | RF03 (básico), F2.1 | Must | 1 | Feito | |
| BL07 | Placar, cronômetro e resultado | RF10, F5.1 | Should | 3 | Parcial | Placar da sessão só no resultado |
| BL08 | Revanche rápida | RF04, F5.2 | Should | 3 | Feito | |
| BL09 | Configuração de partida | F1.3 | - | - | Removido | Sem regras de rounds e arena |
| BL10 | Combos | RF05, F3.2 | Should | 3 | Pendente | Redefinido para turnos |
| BL11 | Remapeamento de controles | RF06, F4.1 | Could | 4 | Pendente | |
| BL12 | Preview visual de personagens | RF03, F2.1 | Could | 4 | Pendente | |
| BL13 | Perfis de controle salvos | F4.2 | Could | 4 | Pendente | |
| BL14 | Dados dos golpes | RF07, F2.2 | Could | 4 | Parcial | Frame data deixou de existir |
| BL15 | Indicador de troca de turno | Revisão da autora | Must | A definir | Pendente | Completa o BL01 |
| BL16 | Redesenho das instruções | Revisão da autora | Should | A definir | Pendente | |
| BL17 | Mais jogadores e tipos de jogo | Teste com 2 pessoas | Could | Futuro | Pendente | Amplia o escopo 1 contra 1 |

## Especificações

### BL01: Controles compartilhados

- **Prioridade:** Must | **Sprint:** 1
- **Origem:** RF02 e F1.1. Entrevista da Ana. Momento crítico: setup inicial.
- **História:** Como jogador casual, quero jogar sem configurar dispositivos, para começar logo.
- **Critérios de aceitação:**
  - Os dois jogadores jogam com o mesmo mouse e teclado, sem tela de configuração.
  - Botões e tiles podem ser focados e acionados pelo teclado.
  - A tela indica de quem é a vez.
- **Dependências:** BL03 e BL06
- **Situação:** parcial. Jogado só com teclado em 2 sessões de 15 minutos; o terceiro critério depende do BL15.
- **Antes (TP3):** detecção automática de teclado e controle USB em até 3 segundos, com escolha manual em caso de falha. Mudou porque não há controle para teste.

### BL02: Início de partida em poucos passos

- **Prioridade:** Must | **Sprint:** 2
- **Origem:** RF01, RNF03 e F1.2. Entrevista da Ana. Momento crítico: setup inicial.
- **História:** Como jogador casual, quero chegar do menu inicial até a luta em poucas ações, para jogar logo.
- **Critérios de aceitação:**
  - Com os dispositivos já configurados, do menu inicial até o começo da luta são no máximo 4 confirmações.
  - Uma pessoa que nunca jogou consegue começar a primeira partida em menos de 2 minutos, sem ajuda (teste com 3 pessoas).
  - O caminho principal não pede nenhuma opção de personalização.
- **Dependências:** BL01 e BL06

### BL03: Motor de combate por turnos

- **Prioridade:** Must | **Sprint:** 1 e 2
- **Origem:** RNF01, RF05 (parte básica) e F3.1. Entrevista do Bruno.
- **História:** Como jogador competitivo, quero que cada ação siga regras claras e responda na hora, para decidir com estratégia.
- **Critérios de aceitação:**
  - A velocidade define a ordem e o número de tiles andados (velocidade / 3, arredondado para cima).
  - No turno, o jogador age e se move na ordem que quiser.
  - O golpe acerta se o dado atingir o mínimo; crítico a partir de 15 no d20 e 25 no d30.
  - O alvo pode desviar (rolagem maior que a do atacante) ou usar um golpe de defesa.
  - A luta termina quando a vida ou a sanidade chega a zero.
- **Dependências:** BL05 e BL06
- **Antes (TP3):** andar, pular, atacar e defender a 60 FPS, com resposta em até um frame.

### BL04: Contenção de erros sem derrubar a sessão

- **Prioridade:** Must | **Sprint:** 2
- **Origem:** RNF02 e F3.3. Entrevista da Carla. Momento crítico: estabilidade.
- **História:** Como organizador de evento, quero que um erro interno não encerre a partida, para o evento não parar.
- **Critérios de aceitação:**
  - Se acontecer um erro em uma parte secundária, como o placar ou o histórico, a partida continua e o erro é registrado no armazenamento local do navegador (no TP3: arquivo de log).
  - Se acontecer um erro no combate, o jogo volta para a Seleção de Personagem com uma mensagem, sem fechar.
  - Em um teste de 30 minutos com várias partidas seguidas, o jogo não trava.
- **Dependências:** BL03

### BL05: Funcionamento totalmente offline

- **Prioridade:** Must | **Sprint:** 1
- **Origem:** RNF05. Domínio do produto (TP1).
- **História:** Como anfitrião da sessão, quero jogar sem internet, para usar o jogo em qualquer lugar.
- **Critérios de aceitação:**
  - Após a primeira visita, o jogo abre e roda sem conexão, com imagens e dados guardados localmente.
  - Com a rede desligada, todos os itens do backlog continuam funcionando.
  - Nenhuma tela pede login, conta ou pagamento.
- **Dependências:** Nenhuma (vale para todos os itens)

### BL06: Seleção de personagem básica

- **Prioridade:** Must | **Sprint:** 1
- **Origem:** RF03 (parte básica) e F2.1. Entrevista da Ana.
- **História:** Como jogador, quero escolher meu personagem antes da luta, para jogar com o que mais me agrada.
- **Critérios de aceitação:**
  - Cada jogador escolhe entre pelo menos 2 personagens, navegando com o próprio dispositivo.
  - Os personagens se diferenciam na tela por imagem e nome.
  - A luta só começa quando os dois jogadores confirmam.
- **Dependências:** Nenhuma

### BL07: Placar, cronômetro e tela de resultado

- **Prioridade:** Should | **Sprint:** 3
- **Origem:** RF10 e F5.1. Entrevista da Carla e lacuna 1 do TP2 (placar durante o combate).
- **História:** Como espectador, quero ver o placar e o tempo durante a partida, para acompanhar mesmo sem estar jogando.
- **Critérios de aceitação:**
  - Durante o combate, o placar da sessão, a rodada e o cronômetro aparecem em letra grande, legível de longe.
  - Ao fim da partida, a tela de resultado mostra o vencedor e o placar final.
  - Se o placar tiver um erro, a partida não é interrompida (BL04).
- **Dependências:** BL03 e BL04

### BL08: Revanche rápida

- **Prioridade:** Should | **Sprint:** 3
- **Origem:** RF04 e F5.2. Entrevista da Ana. Momento de valor: pós-partida.
- **História:** Como jogador casual, quero jogar de novo logo depois da partida, para manter o ritmo da sessão.
- **Critérios de aceitação:**
  - Na tela de resultado, uma ação repete a luta com os mesmos personagens e volta ao combate em até 3 segundos.
  - Outra ação leva à Seleção de Personagem para trocar.
  - Existe uma opção para encerrar a sessão.
- **Dependências:** BL07

### BL09: Configuração de partida (removido no TP4)

Rounds e arena não têm regras na mecânica atual. O jogo usa batalha única em mapa único.

### BL10: Combos

- **Prioridade:** Should | **Sprint:** 3
- **Origem:** RF05 e F3.2. Entrevista do Bruno.
- **História:** Como jogador competitivo, quero encadear golpes, para que a boa decisão seja recompensada.
- **Critérios de aceitação:**
  - Cada personagem tem pelo menos um combo de 2 golpes, definido nos dados.
  - O combo é resolvido no mesmo turno.
- **Dependências:** BL03

### BL11: Remapeamento de controles

- **Prioridade:** Could | **Sprint:** 4
- **Origem:** RF06 e F4.1. Entrevista do Bruno.
- **História:** Como jogador competitivo, quero usar meu próprio layout de botões, para jogar do jeito que já domino.
- **Critérios de aceitação:**
  - O jogador consegue trocar as teclas de atalho.
  - Se duas ações ficarem com a mesma tecla, o jogo avisa e não deixa salvar.
  - A tela é aberta pela Tela Inicial, como definido no fluxo do TP2.
  - O mapeamento continua salvo depois de fechar e abrir o jogo.
- **Dependências:** BL01

### BL12: Preview visual de personagens

- **Prioridade:** Could | **Sprint:** 4
- **Origem:** RF03 e F2.1. Entrevista da Ana, que escolhe personagem pela aparência.
- **História:** Como jogador casual, quero ver o personagem antes de escolher, para escolher pela aparência.
- **Critérios de aceitação:**
  - Ao passar por um personagem, aparecem uma prévia animada e o nome.
  - A prévia carrega em até 1 segundo.
- **Dependências:** BL06

### BL13: Perfis de controle salvos

- **Prioridade:** Could | **Sprint:** 4
- **Origem:** F4.2 (TP2, lacuna 3).
- **História:** Como jogador frequente, quero salvar meu layout com um nome, para usá-lo de novo em outra sessão.
- **Critérios de aceitação:**
  - O jogador salva e carrega perfis pelo nome, guardados no armazenamento local.
  - Carregar um perfil aplica o mapeamento em uma única ação.
- **Dependências:** BL11

### BL14: Dados dos golpes

- **Prioridade:** Could | **Sprint:** 4
- **Origem:** RF07 e F2.2. Entrevista do Bruno.
- **História:** Como jogador competitivo, quero consultar os dados dos golpes, para estudar meu personagem.
- **Critérios de aceitação:**
  - Um menu opcional mostra mínimo no dado, alcance e efeitos de cada golpe.
  - Os dados vêm da mesma fonte usada pelo combate, sem valores repetidos.
  - O menu não aparece no caminho principal.
- **Dependências:** BL03

### BL15: Indicador de troca de turno

- **Prioridade:** Must | **Sprint:** a definir
- **Origem:** revisão da autora no TP4.
- **História:** Como jogador, quero perceber na hora que o turno mudou, para saber quando é a minha vez.
- **Critérios de aceitação:**
  - A cada troca, a tela mostra com destaque de quem é a vez, por aviso ou por painéis de golpes lado a lado com o inativo oculto.
  - Os golpes de quem não está na vez não podem ser usados, exceto na defesa.
- **Dependências:** BL03

### BL16: Redesenho das instruções

- **Prioridade:** Should | **Sprint:** a definir
- **Origem:** revisão da autora no TP4.
- **História:** Como jogador novo, quero instruções claras e agradáveis, para entender como jogar.
- **Critérios de aceitação:**
  - Quem lê a tela consegue explicar como jogar um turno.
  - O layout é aprovado pela autora.
- **Dependências:** Nenhuma

### BL17: Mais jogadores e tipos de jogo

- **Prioridade:** Could | **Sprint:** futuro
- **Origem:** teste com 2 pessoas no TP4.
- **História:** Como anfitrião, quero partidas com mais pessoas e outros tipos de jogo, para incluir o grupo todo.
- **Critérios de aceitação:**
  - Há partida com mais de 2 jogadores.
  - Há pelo menos 2 tipos de jogo.
  - O 1 contra 1 continua funcionando.
- **Dependências:** BL03 e BL06
