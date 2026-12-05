# Backlog consolidado e especificações

Leticia Saraiva da Silva. Projeto de Bloco, Arena 12A (versão digital do jogo de mesa 12A All-Stars). Situação em 01/12/2026, após o TP4.

## Revisão do TP4

No TP4, o combate passou de tempo real para turnos em tabuleiro hexagonal. Os critérios de BL01 e BL03 foram ajustados, o BL05 passou a valer após a primeira visita, o BL09 foi incorporado ao BL17 e o BL11 passou a Could.

## Ajustes de escopo desde o TP1

| Item | Situação anterior | Decisão |
|---|---|---|
| RF05 (combate e combos) | Não estava na tabela de priorização do TP1 | Entrou no backlog dividido em dois: o combate básico é Must (BL03) e os combos são Should (BL10) |
| RNF05 (funcionar offline) | Não estava na tabela de priorização do TP1 | Must (BL05). Vale para o projeto inteiro, porque o produto não pode depender de internet |
| RF03 (seleção de personagem) | Could | Dividido em três: a seleção básica passou a Must (BL06), porque sem escolher personagem não existe luta; o preview visual continua Could (BL12); a sinalização de poder e complexidade é Could (BL20) |
| RF10 (placar e cronômetro) | Could | Passou a Should (BL07). A lacuna 1 do diagrama mostrou que o placar precisa aparecer durante o combate, e a tela de resultado faz parte do ciclo da revanche |
| RNF03 (onboarding em até 2 min) | Should | Virou critério de aceitação do BL02 (início de partida em poucos passos), junto com o RF01 que é Must |
| F1.3 (mapa e modo de partida) | Criada na arquitetura funcional | Planejada como Should (BL09). O jogo tem um único mapa e as regras não definem outros modos, então foi incorporada ao BL17 |
| F4.2 (perfis salvos) | Criada na arquitetura funcional | Could (BL13) |
| RF04, RF06 e RF07 | Should, Could e Should | Mantidos, viraram BL08, BL11 e BL14 |
| RF08, RF09 e RNF04 | Won't have | Mantidos como Won't. O Dimitri confirma a necessidade de administrar torneios, mas isso exige um sistema próprio; o balanceamento é considerado bom pelos três jogadores |

## Aprendizados de validação

As entrevistas foram feitas com cinco pessoas reais: Miguel e Hugo (iniciantes), Matheus e Robson (experientes) e Dimitri (organizador de torneio).

| Aprendizado | Fonte | Efeito no backlog |
|---|---|---|
| O processo pré-jogo é o que faz desistir, e o jogo ainda leva tempo | Entrevista do Robson | BL02 é Must (do menu à luta são 4 cliques); BL08 evita refazer o pré-jogo |
| Mecânicas, alcance e habilidades são pouco claros; não se sabe quando uma habilidade pode ser usada | Matheus e Hugo | BL14 passa a Should e mostra os golpes dos dois personagens, com mínimo no dado, alcance, efeitos e quando usar; BL15 mostra golpes indisponíveis; BL16 melhora as instruções |
| Regras mais diretas e fáceis de visualizar fariam jogar mais | Entrevista do Hugo | BL03 (regras automáticas), BL14 e BL16 |
| Azar (Hit Kill, marés de azar) frustra | Matheus e Miguel | A sorte é regra do jogo e não muda; o BL03 mostra o dado e o BL14 mostra o mínimo para acertar |
| Flinchs constantes (d20 ou d30 abaixo de 6) frustram | Entrevista do Miguel | Novo item BL19: após 3 flinches, o jogador ganha um reroll grátis |
| Equilíbrio: três acham bom e os mais fortes são sinalizados e só usados com consentimento; o Hugo acha terrível, com personagens "meme" e "apelativos", e pede separação por poder e complexidade | Miguel, Matheus e Robson; Hugo | RNF04 continua Won't (2 personagens, fichas do jogo); o BL06 só inicia a luta com a confirmação dos dois; novo item BL20 (sinalização de poder e complexidade) |
| Partidas grandes e eventos mantêm o interesse | Entrevista do Miguel | BL17 (mais jogadores) |
| Jogo remoto no Canva e no Discord tem problemas de sincronização, travamentos conforme o computador e sprites colados à mão | Entrevista do Dimitri | BL03 posiciona e calcula tudo; BL04 é Must; BL01 usa um só computador, sem sincronizar |
| Quer uma plataforma única para jogar, acompanhar e administrar competições | Entrevista do Dimitri | BL07 (acompanhar); chaveamento continua fora do MVP; novo item BL18 (partida remota) |
| A troca de turno precisa ser mais visível | Revisão da autora jogando | Novo item BL15 |
| A tela de instruções não agradou | Revisão da autora jogando | Novo item BL16 |
| O jogo hoje atende só 2 jogadores e um tipo de partida | Teste com 2 pessoas | BL17 |

Combos, atalhos, perfis e preview de personagens não apareceram em nenhuma entrevista. Seguem com prioridade baixa e dependem de validação com mais jogadores. Os aprendizados de jogar e testar vêm da autora e de mais uma pessoa.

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
| BL09 | Mapa e modo de partida | F1.3 | - | - | Incorporado | Passou para o BL17 |
| BL10 | Combos | RF05, F3.2 | Should | 3 | Pendente | Resolvidos no mesmo turno |
| BL11 | Atalhos de teclado | RF06, F4.1 | Could | 4 | Pendente | |
| BL12 | Preview visual de personagens | RF03, F2.1 | Could | 4 | Pendente | |
| BL13 | Perfis de controle salvos | F4.2 | Could | 4 | Pendente | |
| BL14 | Dados dos golpes | RF07, F2.2 | Should | 4 | Parcial | Mínimo, tipo, alcance e efeito aparecem na lista |
| BL15 | Indicador de troca de turno | Revisão da autora | Must | TP5 | Pendente | Completa o BL01 |
| BL16 | Redesenho das instruções | Revisão da autora, F1.4 | Should | TP5 | Pendente | |
| BL17 | Mais jogadores, mapas e tipos de jogo | Miguel, teste com 2 pessoas, F1.3 | Could | Futuro | Pendente | Amplia o escopo 1 contra 1 |
| BL18 | Partida remota entre computadores | Dimitri | Could | Futuro | Pendente | Exige servidor e muda a regra offline (RNF05) |
| BL19 | Regra do flinch | Miguel, RF11, F3.4 | Should | TP5 | Pendente | Regra proposta pela autora; depende do BL03 |
| BL20 | Sinalização de poder e complexidade | Hugo, RF03, F2.3 | Could | Futuro | Pendente | Precisa definir quem classifica os personagens |

## Especificações

### BL01: Controles compartilhados

- **Prioridade:** Must | **Sprint:** 1
- **Origem:** RF02 e F1.1. Entrevista do Dimitri (sincronização e travamentos no jogo remoto). Momento crítico: setup inicial.
- **História:** Como jogador, quero jogar sem configurar dispositivos nem sincronizar participantes, para começar logo.
- **Critérios de aceitação:**
  - Os dois jogadores jogam com o mesmo mouse e teclado, sem tela de configuração.
  - Botões e tiles podem ser focados e acionados pelo teclado.
  - A tela indica de quem é a vez.
- **Dependências:** BL03 e BL06
- **Situação:** parcial. Jogado só com teclado em 2 sessões de 15 minutos; o terceiro critério depende do BL15.
- **Antes (TP3):** detecção automática de teclado e controle USB em até 3 segundos, com escolha manual em caso de falha. Mudou porque não há controle para teste.

### BL02: Início de partida em poucos passos

- **Prioridade:** Must | **Sprint:** 2
- **Origem:** RF01, RNF03 e F1.2. Entrevista do Robson (processo pré-jogo). Momento crítico: setup inicial.
- **História:** Como jogador, quero chegar do menu inicial até a luta em poucas ações, sem ler o livro, para jogar logo.
- **Critérios de aceitação:**
  - Do menu inicial até o começo da luta são no máximo 4 confirmações.
  - Uma pessoa que nunca jogou o 12A consegue começar a primeira partida em menos de 2 minutos, sem ajuda (teste com 3 pessoas).
  - O caminho principal não pede nenhuma opção de personalização.
- **Dependências:** BL01 e BL06
- **Situação:** parcial. Testado com 2 pessoas, sem cronometrar.

### BL03: Motor de combate por turnos

- **Prioridade:** Must | **Sprint:** 1 e 2
- **Origem:** RNF01, RF05 (parte básica) e F3.1. Entrevistas do Matheus (mecânicas), do Hugo (regras mais diretas) e do Dimitri (mecânicas e sprites manuais).
- **História:** Como jogador, quero que o jogo aplique as regras sozinho e responda na hora, para decidir com estratégia sem fazer conta nem conhecer o livro de cor.
- **Critérios de aceitação:**
  - A velocidade define a ordem e o número de tiles andados (velocidade / 3, arredondado para cima).
  - No turno, o jogador age e se move na ordem que quiser.
  - O golpe acerta se o dado atingir o mínimo; crítico a partir de 15 no d20 e 25 no d30.
  - O alvo pode desviar (rolagem maior que a do atacante) ou usar um golpe de defesa.
  - Condições como Focused, Vulnerable e Pinch são aplicadas e controladas automaticamente.
  - A luta termina quando a vida ou a sanidade chega a zero.
- **Dependências:** BL05 e BL06
- **Situação:** feito. Partidas de até 5 minutos com 2 pessoas confirmaram invocação do Tamashi, turnos, Focused, Pinch e redução de vida.

### BL04: Contenção de erros sem derrubar a sessão

- **Prioridade:** Must | **Sprint:** 2
- **Origem:** RNF02 e F3.3. Entrevista do Dimitri (travamentos). Momento crítico: estabilidade.
- **História:** Como organizador de evento, quero que um erro interno não encerre a partida, para o evento não parar.
- **Critérios de aceitação:**
  - Se acontecer um erro em uma parte secundária, como o placar ou o histórico, a partida continua e o erro é registrado no armazenamento local do navegador.
  - Se acontecer um erro no combate, o jogo volta para a Seleção de Personagem com uma mensagem, sem fechar.
  - Em um teste de 30 minutos com várias partidas seguidas, o jogo não trava.
- **Dependências:** BL03
- **Situação:** parcial. O painel dos jogadores não está protegido e o teste foi feito em duas sessões de 15 minutos.

### BL05: Funcionamento totalmente offline

- **Prioridade:** Must | **Sprint:** 1
- **Origem:** RNF05. Domínio do produto.
- **História:** Como anfitrião da sessão, quero jogar sem internet, para usar o jogo em qualquer lugar.
- **Critérios de aceitação:**
  - Após a primeira visita, o jogo abre e roda sem conexão, com imagens e dados guardados localmente.
  - Com a rede desligada, todos os itens do backlog continuam funcionando.
  - Nenhuma tela pede login, conta ou pagamento.
- **Dependências:** Nenhuma (vale para todos os itens)
- **Situação:** feito, após a primeira visita.

### BL06: Seleção de personagem básica

- **Prioridade:** Must | **Sprint:** 1
- **Origem:** RF03 (parte básica) e F2.1. Entrevistas do Miguel (personagens mais fortes só com o consentimento de todos) e do Hugo (sem orientação, é difícil escolher).
- **História:** Como jogador, quero escolher meu personagem antes da luta, para jogar com o que mais me agrada.
- **Critérios de aceitação:**
  - Cada jogador escolhe entre pelo menos 2 personagens, navegando com o mouse e o teclado compartilhados.
  - Os personagens se diferenciam na tela por imagem e nome.
  - A luta só começa quando os dois jogadores confirmam.
- **Dependências:** Nenhuma
- **Situação:** feito.

### BL07: Placar, cronômetro e tela de resultado

- **Prioridade:** Should | **Sprint:** 3
- **Origem:** RF10 e F5.1. Entrevista do Dimitri (acompanhar partidas) e lacuna 1 do diagrama (placar durante o combate).
- **História:** Como espectador, quero ver o placar e o tempo durante a partida, para acompanhar mesmo sem estar jogando.
- **Critérios de aceitação:**
  - Durante o combate, o placar da sessão, a rodada e o cronômetro aparecem em letra grande, legível de longe.
  - Ao fim da partida, a tela de resultado mostra o vencedor e o placar final.
  - Se o placar tiver um erro, a partida não é interrompida (BL04).
- **Dependências:** BL03 e BL04
- **Situação:** parcial. O placar da sessão só aparece no resultado.

### BL08: Revanche rápida

- **Prioridade:** Should | **Sprint:** 3
- **Origem:** RF04 e F5.2. Entrevista do Robson (pré-jogo cansativo). Momento de valor: pós-partida.
- **História:** Como jogador, quero jogar de novo logo depois da partida, sem refazer o pré-jogo, para manter o ritmo da sessão.
- **Critérios de aceitação:**
  - Na tela de resultado, uma ação repete a luta com os mesmos personagens e volta ao combate em até 3 segundos.
  - Outra ação leva à Seleção de Personagem para trocar.
  - Existe uma opção para encerrar a sessão.
- **Dependências:** BL07
- **Situação:** feito.

### BL09: Mapa e modo de partida (incorporado ao BL17)

Planejado como Should, para escolher mapa e modo antes de lutar (F1.3). Como o jogo tem um único mapa e as regras não definem outros modos, o item foi incorporado ao BL17.

### BL10: Combos

- **Prioridade:** Should | **Sprint:** 3
- **Origem:** RF05 e F3.2. Não citado nas entrevistas; vem da profundidade do combate.
- **História:** Como jogador experiente, quero encadear golpes, para que a boa decisão seja recompensada.
- **Critérios de aceitação:**
  - Cada personagem tem pelo menos um combo de 2 golpes, definido nos dados.
  - O combo é resolvido no mesmo turno.
- **Dependências:** BL03
- **Situação:** pendente.

### BL11: Atalhos de teclado alteráveis

- **Prioridade:** Could | **Sprint:** 4
- **Origem:** RF06 e F4.1. Não citado nas entrevistas; revisão da autora.
- **História:** Como jogador experiente, quero usar meu próprio layout de atalhos, para jogar do jeito que já domino.
- **Critérios de aceitação:**
  - O jogador consegue trocar as teclas de atalho.
  - Se duas ações ficarem com a mesma tecla, o jogo avisa e não deixa salvar.
  - A tela é aberta pela Tela Inicial, como definido no fluxo do TP2.
  - O mapeamento continua salvo depois de fechar e abrir o jogo.
- **Dependências:** BL01
- **Situação:** pendente.

### BL12: Preview visual de personagens

- **Prioridade:** Could | **Sprint:** 4
- **Origem:** RF03 e F2.1. Não citado nas entrevistas; revisão da autora.
- **História:** Como jogador iniciante, quero ver o personagem antes de escolher, para escolher pela aparência.
- **Critérios de aceitação:**
  - Ao passar por um personagem, aparecem uma prévia animada e o nome.
  - A prévia carrega em até 1 segundo.
- **Dependências:** BL06
- **Situação:** pendente.

### BL13: Perfis de controle salvos

- **Prioridade:** Could | **Sprint:** 4
- **Origem:** F4.2 (lacuna 2 do diagrama). Não citado nas entrevistas.
- **História:** Como jogador frequente, quero salvar meu layout com um nome, para usá-lo de novo em outra sessão.
- **Critérios de aceitação:**
  - O jogador salva e carrega perfis pelo nome, guardados no armazenamento local.
  - Carregar um perfil aplica o mapeamento em uma única ação.
- **Dependências:** BL11
- **Situação:** pendente.

### BL14: Dados dos golpes

- **Prioridade:** Should | **Sprint:** 4
- **Origem:** RF07 e F2.2. Entrevistas do Matheus (alcance e mecânicas) e do Hugo (não sabe quais são as habilidades nem quando usá-las); frustração com azar (Matheus e Miguel).
- **História:** Como jogador, quero consultar os dados dos golpes do meu personagem e do oponente, para saber o que cada um faz e quando posso usá-lo, sem abrir o livro.
- **Critérios de aceitação:**
  - Um menu opcional, aberto por botão na Seleção e no Combate, mostra mínimo no dado, alcance, efeitos e quando o golpe pode ser usado.
  - O menu mostra os golpes dos dois personagens.
  - O alcance do golpe também aparece no tabuleiro ao selecionar o golpe.
  - Os dados vêm da mesma fonte usada pelo combate, sem valores repetidos.
  - O menu não é obrigatório no caminho principal.
- **Dependências:** BL03
- **Situação:** parcial. Mínimo, tipo, alcance e efeito aparecem na lista de golpes.

### BL15: Indicador de troca de turno

- **Prioridade:** Must | **Sprint:** TP5 (primeiro da fila)
- **Origem:** revisão da autora jogando o incremento e entrevista do Hugo (não sabe quando pode usar uma habilidade).
- **História:** Como jogador, quero perceber na hora que o turno mudou e saber o que posso usar, para saber quando é a minha vez.
- **Critérios de aceitação:**
  - A cada troca, a tela mostra com destaque de quem é a vez, por aviso ou por painéis de golpes lado a lado com o inativo oculto.
  - Os golpes de quem não está na vez não podem ser usados, exceto na defesa.
  - Os golpes indisponíveis aparecem desabilitados, com o motivo (por exemplo, fora do turno).
- **Dependências:** BL03
- **Situação:** pendente.

### BL16: Redesenho das instruções

- **Prioridade:** Should | **Sprint:** TP5
- **Origem:** revisão da autora jogando o incremento, F1.4 e entrevistas do Matheus, do Hugo e do Dimitri (regras mais diretas e entendimento do jogo mais claro e intuitivo).
- **História:** Como jogador novo, quero instruções claras e agradáveis, para entender como jogar sem o livro.
- **Critérios de aceitação:**
  - Quem lê a tela consegue explicar como jogar um turno.
  - O layout é aprovado pela autora.
- **Dependências:** Nenhuma
- **Situação:** pendente.

### BL17: Mais jogadores, mapas e tipos de jogo

- **Prioridade:** Could | **Sprint:** Futuro
- **Origem:** entrevista do Miguel (partidas grandes e eventos), teste com 2 pessoas e F1.3 (antigo BL09).
- **História:** Como anfitrião, quero partidas com mais pessoas e outros tipos de jogo e mapas, para incluir o grupo todo.
- **Critérios de aceitação:**
  - Há partida com mais de 2 jogadores.
  - Há pelo menos 2 tipos de jogo.
  - O 1 contra 1 continua funcionando.
- **Dependências:** BL03 e BL06
- **Situação:** pendente.

### BL18: Partida remota entre computadores

- **Prioridade:** Could | **Sprint:** Futuro
- **Origem:** entrevista do Dimitri (torneios à distância, com sincronização e transmissão de tela).
- **História:** Como organizador de torneio, quero que os jogadores joguem de computadores diferentes, para realizar torneios à distância sem depender do Canva e do Discord.
- **Critérios de aceitação:**
  - Dois jogadores em computadores diferentes veem o mesmo tabuleiro e o mesmo estado da partida.
  - Uma ação de um jogador aparece para o outro em poucos segundos.
  - O modo local e offline continua funcionando.
- **Dependências:** BL03, BL04 e um servidor de sincronização. Muda a regra de funcionar offline (BL05) para esse modo.
- **Situação:** pendente. Fora do escopo desta versão, que roda em um único computador.

### BL19: Regra do flinch

- **Prioridade:** Should | **Sprint:** TP5
- **Origem:** RF11 e F3.4. Entrevista do Miguel (flinchs constantes). A regra foi proposta pela autora.
- **História:** Como jogador, quero ganhar uma nova chance depois de vários flinchs seguidos, para não ficar travado por azar.
- **Critérios de aceitação:**
  - Flinch é uma rolagem de d20 ou d30 abaixo de 6 (o 6 não conta). Vale para as rolagens de ataque, desvio e defesa do jogador. Dados menores, como os de dano (d10, d4 e outros), não entram na conta.
  - A contagem é individual por jogador e conta só flinchs seguidos. Uma rolagem de 6 ou mais interrompe a sequência e zera a contagem.
  - No terceiro flinch seguido, o jogo faz um reroll grátis automático, sem o jogador precisar pedir, e vale o resultado do reroll.
  - O log da partida mostra "regra do flinch ativada" quando o reroll é concedido.
  - Depois do reroll grátis, a contagem reinicia de qualquer forma. Se o reroll também for um flinch, ele não conta e não gera outro reroll.
- **Testes previstos (dados controlados):** 3 flinchs seguidos geram reroll; rolagem de dano abaixo de 6 não conta; 2 flinchs seguidos e um 6 zeram a contagem; flinch no reroll não gera novo reroll e zera; a contagem de um jogador não afeta a do outro.
- **Dependências:** BL03
- **Situação:** pendente. Acrescenta uma regra ao jogo físico, então precisa aparecer nas instruções (BL16).

### BL20: Sinalização de poder e complexidade dos personagens

- **Prioridade:** Could | **Sprint:** Futuro
- **Origem:** RF03 e F2.3. Entrevistas do Hugo (sem orientação, é impossível escolher) e do Miguel (personagens mais fortes são sinalizados).
- **História:** Como jogador iniciante, quero ver o nível de poder e de complexidade de cada personagem, para escolher sem ajuda de alguém que conheça o jogo.
- **Critérios de aceitação:**
  - Na Seleção de Personagem, cada personagem mostra uma indicação de poder e de complexidade.
  - A classificação vem dos mesmos dados dos personagens, sem valores repetidos.
  - A indicação não impede a escolha: a luta continua começando quando os dois confirmam.
- **Dependências:** BL06. Precisa definir quem classifica os personagens, porque o equilíbrio é contestado (o Hugo discorda dos outros três).
- **Situação:** pendente. Com 2 personagens, o ganho é pequeno; passa a valer quando houver mais personagens (BL17).
