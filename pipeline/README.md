# Pipeline de entrega contínua

O pipeline roda no GitHub Actions e publica o app na Vercel. O workflow que o GitHub executa fica em `.github/workflows/ci-cd.yml` (o GitHub só lê workflows dessa pasta). A cópia em `pipeline/ci-cd.yml` é a mesma, para facilitar a consulta.

## Quando roda

| Evento | O que acontece |
|---|---|
| Pull request para `main` | Só validação: qualidade e build. Nada é publicado. |
| Push (merge) na `main` | Validação e, se tudo passar, deploy em produção na Vercel. |
| Execução manual | Mesmo fluxo da `main` (botão "Run workflow"). |

Só a `main` é publicada. Outras branches nunca chegam à Vercel.

## Etapas

| Etapa | Comando | O que garante |
|---|---|---|
| Instalar | `npm ci` | Dependências exatamente nas versões do `package-lock.json`. |
| Checar tipos | `npx tsc --noEmit` | Erros de TypeScript não passam (o código gerado por IA já escondeu erros antes). |
| Testes | `npx vitest run` | As regras do motor (BL03 e BL06) continuam corretas. |
| Auditoria | `npm audit --omit=dev --audit-level=high` | Nenhuma vulnerabilidade alta ou crítica nas dependências de produção. |
| Build | `npm run build` | O app compila como vai para produção. |
| Deploy | `vercel pull`, `vercel build --prod`, `vercel deploy --prebuilt --prod` | Publica exatamente o que foi validado. |
| Teste de fumaça | `pipeline/smoke-test.sh <url>` | A página abre e o `sw.js` responde, base do funcionamento offline (BL05). |

Se qualquer etapa falhar, as seguintes não rodam e nada é publicado.

## Configuração (uma vez)

1. **Criar o projeto na Vercel e ligar ao repositório local.** Na pasta do projeto: `npx vercel login` e depois `npx vercel link`. Isso cria `.vercel/project.json` com `orgId` e `projectId`. Não faça commit dessa pasta (`.vercel` já deve estar no `.gitignore`).
2. **Criar um token da Vercel:** Vercel, Account Settings, Tokens, Create.
3. **Cadastrar três segredos no GitHub:** repositório, Settings, Secrets and variables, Actions, New repository secret:
   - `VERCEL_TOKEN`: o token do passo 2.
   - `VERCEL_ORG_ID`: o `orgId` do `.vercel/project.json`.
   - `VERCEL_PROJECT_ID`: o `projectId` do mesmo arquivo.
4. **Branch de produção:** na Vercel, Project Settings, Git, Production Branch = `main`. O `vercel.json` desliga o deploy automático da Vercel, para que só o pipeline publique (e só depois dos testes).
5. **Proteger a `main`:** GitHub, Settings, Branches, Add rule para `main`, marcando "Require status checks to pass" com os checks `Qualidade` e `Build`, e "Require a pull request before merging".
6. **Aprovação humana opcional:** Settings, Environments, `production`, "Required reviewers". O deploy fica esperando uma aprovação sua.

## Pontos de atenção

- Os comandos assumem `npm`, Vitest e TypeScript, como no TP4. Confira os nomes em `package.json`.
- A Vercel CLI é instalada sem versão fixa. Para mais previsibilidade, fixe a versão (`npm install --global vercel@<versão>`).
- Sem banco de dados, todo o estado fica no navegador (localStorage). Não há variáveis de ambiente nem segredos no app.
