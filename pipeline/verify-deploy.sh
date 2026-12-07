#!/usr/bin/env bash
# Confirma, pela API da Vercel, que o deploy novo está pronto, é do commit que o
# pipeline publicou e que o domínio público aponta para ele. Evita que o teste de
# fumaça passe contra a versão antiga.
# Uso: bash pipeline/verify-deploy.sh <url-do-deploy>
# Variáveis: VERCEL_TOKEN, GITHUB_SHA, PRODUCTION_URL, VERCEL_ORG_ID (opcional)
set -euo pipefail
DEPLOY_URL="${1:?uso: verify-deploy.sh <url-do-deploy>}"
: "${VERCEL_TOKEN:?}" "${GITHUB_SHA:?}" "${PRODUCTION_URL:?}"
strip() { echo "$1" | sed -E 's#^https?://##; s#/.*$##'; }
DEPLOY_HOST=$(strip "$DEPLOY_URL")
PUBLIC_HOST=$(strip "$PRODUCTION_URL")
QUERY=""
case "${VERCEL_ORG_ID:-}" in team_*) QUERY="?teamId=${VERCEL_ORG_ID}" ;; esac

for i in 1 2 3 4 5 6; do
  json=$(curl -sS -H "Authorization: Bearer ${VERCEL_TOKEN}" \
    "https://api.vercel.com/v13/deployments/${DEPLOY_HOST}${QUERY}" || true)
  state=$(echo "$json" | jq -r '.readyState // .status // "?"' 2>/dev/null || echo "?")
  sha=$(echo "$json" | jq -r '.meta.githubCommitSha // ""' 2>/dev/null || echo "")
  hit=$(echo "$json" | jq -r --arg h "$PUBLIC_HOST" '[.alias[]? | select(. == $h)] | length' 2>/dev/null || echo 0)
  echo "tentativa $i: estado=$state commit=${sha:0:7} (esperado ${GITHUB_SHA:0:7}) domínio público aponta=$hit"
  if [ "$state" = "READY" ] && [ "$sha" = "$GITHUB_SHA" ] && [ "${hit:-0}" -ge 1 ]; then
    echo "OK: o domínio público serve o deploy deste commit."
    exit 0
  fi
  sleep 5
done
echo "FALHA: o deploy não ficou pronto, não é deste commit ou o domínio público não aponta para ele."
echo "Campos recebidos da API:"; echo "$json" | jq -r 'keys | join(", ")' 2>/dev/null || echo "$json" | head -c 300
exit 1
