# Revisão humana: onde se aplica e como revisar

Os papéis e as 10 regras da política estão em o relatório (PDF), seção "TP5: Governança e Política de Revisão Humana". Este arquivo mostra onde cada uma é aplicada e como revisar um pull request.

## Onde cada regra é aplicada
| Regra | Onde |
|---|---|
| Checklist de revisão e origem do código (IA ou não) | `.github/pull_request_template.md` |
| Tipos, testes, auditoria e build obrigatórios | `.github/workflows/ci-cd.yml` |
| Merge só por pull request com checks | Settings, Branches, regra da `main` |
| Aprovação humana do deploy | Settings, Environments, `production`, Required reviewers |
| Atualização de dependências e ações | `.github/dependabot.yml` |

## Como revisar um pull request
1. Abra a aba Files changed e leia o diff inteiro.
2. Se o código veio de IA, procure dado simulado, código morto, requisição externa e erro engolido.
3. Se mexeu em regra do jogo, confira com o livro. Se o livro não decide, registre como "A confirmar" na tabela de interpretações.
4. Confirme que os checks de Qualidade e Build passaram e que existe teste novo ou ajustado.
5. Marque o checklist. Item sem marcação precisa de explicação escrita.
6. Faça o merge. O deploy espera a aprovação no ambiente `production`.
