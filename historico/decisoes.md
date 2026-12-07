# Histórico de decisões (TP1 a TP5)

Leticia Saraiva da Silva. Projeto de Bloco, Arena 12A. Este é o registro completo; o relatório traz só um resumo.

| TP | Decisão | Motivo |
|---|---|---|
| TP1 | Definir o problema como dependência de material físico, de conhecer as regras e da conta manual | Foi o que as entrevistas mostraram: setup lento e iniciante em desvantagem |
| TP1 | Entrevistar cinco pessoas reais (iniciantes, experientes e organizador) e derivar RF01 a RF11 e RNF01 a RNF05 | Requisito com origem em quem joga e organiza |
| TP2 | Agrupar os requisitos em seis capacidades (C1 a C6) e desenhar o fluxo de navegação | Ligar função, tela e momento crítico da jornada |
| TP2 | Priorizar com MoSCoW pelos dois momentos críticos (setup e estabilidade) | Foco nos pontos de maior dor |
| TP3 | Montar o protótipo no v0 | Chegar rápido a telas navegáveis para validar o fluxo |
| TP4 | Foco no 1v1 local e offline; partida remota e torneio ficam para depois (BL18) | Setup lento foi a dor mais citada; remoto exige servidor e conflita com o modo offline |
| TP4 | Motor de regras separado das telas, com sorteio recebido como parâmetro | Testar as regras sem navegador e controlar o dado |
| TP4 | Trocar pnpm por npm e remover ignoreBuildErrors, analytics e dependências sem uso | Resolver 97 alertas e esconder menos erros |
| TP4 | Usar as regras e fichas reais do 12A e registrar 10 interpretações | Regra inventada tira a confiança do jogador experiente |
| TP4 | Incluir a regra do flinch (BL19) e subir os dados dos golpes (BL14) para Should | Frustração com flinch (Miguel) e falta de clareza dos golpes (Matheus e Hugo) |
| TP4 | Mover backlog e sprints para arquivos no repositório | Documento menor e itens atualizados junto com o código |
| TP5 | Pipeline no GitHub Actions publicando na Vercel, só a main, sem banco de dados | O estado fica no navegador; o requisito é jogar offline |
| TP5 | Deploy pela CLI (versão fixa) a partir do mesmo commit validado, com o deploy automático da Vercel desligado | Garantir que só o que passou nos testes é publicado, sem depender de uma versão nova da CLI |
| TP5 | Auditoria bloqueia vulnerabilidade alta e crítica | O código do v0 chegou com 97 alertas |
| TP5 | Teste de fumaça no endereço público, com variável PRODUCTION_URL | A URL única do deploy é protegida e retorna 302 |
| TP5 | Aprovação humana no ambiente production, PR com checklist e Dependabot | Governança sobre código gerado por IA |
| TP5 | Uma branch e um PR por item a partir do BL15, com a main protegida | Medir tempo de ciclo por item e rastrear o que foi gerado por IA |
| TP5 | Cancelar só execuções de pull request e verificar o commit publicado antes do teste de fumaça | A execução #8 foi cancelada por um push novo e o teste de fumaça podia passar contra a versão antiga |
