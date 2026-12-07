# Avaliação de riscos: aceitos e próximos passos

A tabela com os 10 riscos do código gerado por IA (R01 a R10), as mitigações e a situação de cada um está em o relatório (PDF), seção "TP5: Avaliação de Riscos de Segurança e Qualidade do Código Gerado por IA". Este arquivo guarda só o que não está lá.

## Riscos aceitos
- Dados em localStorage (placar e log da sessão): não há login nem dado pessoal, então o risco é baixo.
- Cache do service worker servindo versão antiga: a estratégia é rede primeiro e o teste de fumaça confere o `sw.js` a cada deploy.

## Próximos passos
1. Concluir o BL04 (proteção do painel) e testar 30 minutos seguidos (R06).
2. Fixar a versão da Vercel CLI (R08): feito no workflow (`VERCEL_CLI_VERSION`).
3. Confirmar as 4 interpretações de regra pendentes com o livro (R04).
4. Avaliar uma política de segurança de conteúdo (CSP) sem quebrar o app (R03).

## Reavaliação
Revisar a tabela de riscos a cada entrega: atualizar a coluna Situação e acrescentar riscos novos que a revisão de PR encontrar.
