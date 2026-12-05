# Pipeline de entrega contínua

O pipeline roda no GitHub Actions e publica o app na Vercel. O workflow que o GitHub executa fica em `.github/workflows/ci-cd.yml` (o GitHub só lê workflows dessa pasta). A cópia em `pipeline/ci-cd.yml` é a mesma, para facilitar a consulta.

## Quando roda

| Evento | O que acontece |
|---|---|
| Pull request para `main` | Só validação: qualidade e build. Nada é publicado. |
| Push (merge) na `main` | Validação e, se tudo passar e houver aprovação, deploy em produção na Vercel. |
| Execução manual | Mesmo fluxo da `main` (botão "Run workflow"). |

Só a `main` é publicada. Outras branches nunca chegam à Vercel (o `vercel.json` desliga o deploy automático da Vercel, então só este pipeline publica).

## Fluxo

```
PR  -> Qualidade -> Build                          (nada é publicado)
main -> Qualidade -> Build -> [aprovação] -> Deploy -> Teste de fumaça
```

## Etapas

Qualidade (tipos, testes, auditoria), build, aprovação, deploy e teste de fumaça. O que cada etapa garante e o que acontece se falhar está no relatório, seção "TP5: Pipeline de CI/CD", junto com os problemas encontrados na configuração. Se qualquer etapa falha, as seguintes não rodam e nada é publicado.

## Configuração (uma vez)

1. **Projeto na Vercel** importado do repositório. A Production Branch é `main`.
2. **Token da Vercel:** Account Settings, Tokens, Create (com validade).
3. **Segredos do GitHub** (repositório, Settings, Secrets and variables, Actions, aba Secrets):
   - `VERCEL_TOKEN`: o token do passo 2.
   - `VERCEL_ORG_ID`: ID da conta ou do time na Vercel.
   - `VERCEL_PROJECT_ID`: ID do projeto (Project Settings, General).
4. **Variável do GitHub** (mesma tela, aba Variables): `PRODUCTION_URL` = `https://pb-game.vercel.app`. O teste de fumaça usa esse endereço público. O workflow tem esse valor como padrão caso a variável não exista.
5. **Proteger a `main`:** Settings, Branches, Add rule para `main`: "Require a pull request before merging" e "Require status checks to pass" com os checks de Qualidade e Build.
6. **Aprovação humana:** Settings, Environments, `production`, "Required reviewers". O deploy espera a aprovação.

## Medir o pipeline

`bash pipeline/metricas.sh` mostra primeiro commit, commits por semana, tempo de ciclo dos pull requests e duração e taxa de sucesso das execuções. Precisa de `git` e, para PRs e execuções, do `gh` autenticado (`gh auth login`). Os números alimentam `historico/metricas.md`.

## Pontos de atenção

- A Vercel CLI é instalada sem versão fixa. Para mais previsibilidade, fixe a versão no workflow (`npm install --global vercel@<versão>`).
- As ações do GitHub usam tags (`@v4`). O Dependabot (`.github/dependabot.yml`) abre PR quando houver versão nova.
- Sem banco de dados, todo o estado fica no navegador (localStorage). Não há variáveis de ambiente nem segredos no app.
