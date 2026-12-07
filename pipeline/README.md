# Pipeline de entrega contínua

O pipeline roda no GitHub Actions e publica o app na Vercel. O workflow fica em `.github/workflows/ci-cd.yml` (o GitHub só lê workflows dessa pasta) e é a única fonte; não há cópia em `pipeline/`. Os scripts de apoio ficam em `pipeline/`: `smoke-test.sh`, `verify-deploy.sh` e `metricas.sh`.

## Quando roda

| Evento | O que acontece |
|---|---|
| Pull request para `main` | Só validação: qualidade e build. Nada é publicado. |
| Push (merge) na `main` | Validação e, se tudo passar e houver aprovação, deploy em produção na Vercel. |
| Execução manual (Run workflow) na `main` | Mesmo fluxo do push: validação, aprovação e deploy. Em outra branch, só valida. |

Só a `main` é publicada. Outras branches nunca chegam à Vercel (o `vercel.json` desliga o deploy automático da Vercel, então só este pipeline publica).

## Fluxo

```
PR  -> Qualidade -> Build                          (nada é publicado)
main -> Qualidade -> Build -> [aprovação] -> Deploy -> Verificação do deploy -> Teste de fumaça
```

## Etapas

Qualidade (tipos, testes, auditoria), build, aprovação, deploy, verificação do deploy e teste de fumaça. O que cada etapa garante e o que acontece se falhar está no relatório, seção "TP5: Pipeline de CI/CD", junto com os problemas encontrados na configuração. O deploy refaz o build de produção com a Vercel CLI (versão fixa no workflow) a partir do mesmo commit que passou nas etapas anteriores. A verificação (`verify-deploy.sh`) confere, pela API da Vercel, que o deploy está pronto, é do commit publicado e que o domínio público aponta para ele. Se qualquer etapa falha, as seguintes não rodam. Um push novo na `main` não cancela um deploy em andamento (só PRs são cancelados por commit novo).

## Configuração (uma vez)

1. **Projeto na Vercel** importado do repositório. A Production Branch é `main`.
2. **Token da Vercel:** Account Settings, Tokens, Create (com validade).
3. **Segredos do GitHub** (repositório, Settings, Secrets and variables, Actions, aba Secrets):
   - `VERCEL_TOKEN`: o token do passo 2.
   - `VERCEL_ORG_ID`: ID da conta ou do time na Vercel.
   - `VERCEL_PROJECT_ID`: ID do projeto (Project Settings, General).
4. **Variável do GitHub** (mesma tela, aba Variables): `PRODUCTION_URL` = `https://pb-game.vercel.app`. Se a variável não existir, o workflow usa esse mesmo endereço como padrão.
5. **Proteger a `main`** (Settings, Branches, Add rule, padrão `main`): marque "Require a pull request before merging" e "Require status checks to pass before merging", escolhendo os checks `Qualidade (tipos, testes, auditoria)` e `Build`. Como há uma única pessoa no projeto, não exija aprovações no PR (ninguém aprova o próprio PR); a revisão é o checklist do template. Marque também "Do not allow bypassing the above settings", para valer para a administradora.
6. **Aprovação do deploy:** Settings, Environments, `production`: "Required reviewers" (você), deixe "Prevent self-review" desmarcado (só há uma pessoa), desmarque "Allow administrators to bypass configured protection rules" e, em "Deployment branches and tags", selecione só `main`.

## Medir o pipeline

`bash pipeline/metricas.sh` mostra primeiro commit, commits por semana, tempo de ciclo dos pull requests e duração e taxa de sucesso das execuções. Precisa de `git` e, para PRs e execuções, do `gh` autenticado (`gh auth login`). Os números alimentam `historico/metricas.md`.

## Pontos de atenção

- A versão da Vercel CLI está fixa em `VERCEL_CLI_VERSION` no workflow. Ao atualizar, mude só essa linha. O token vai pela variável de ambiente `VERCEL_TOKEN`, não pela linha de comando.
- `verify-deploy.sh` usa a API da Vercel (`jq` e `curl` já vêm no runner). Se ele falhar mostrando os campos recebidos, ajuste o nome do campo no script antes de desligar a verificação.
- As ações do GitHub usam tags (`@v4`). O Dependabot (`.github/dependabot.yml`) abre PR quando houver versão nova.
- Sem banco de dados, todo o estado fica no navegador (localStorage). Não há variáveis de ambiente nem segredos no app.
