#!/usr/bin/env bash
# Coleta dados reais para as métricas de fluxo (TP5). Rode na raiz do repositório.
# Uso: bash pipeline/metricas.sh [branch]   (padrão: main)
set -u
BR="${1:-main}"

echo "== Primeiro commit =="
git log --reverse --format='%h %ad %s' --date=short | head -1

echo; echo "== Commits por semana (todas as branches) =="
git log --all --format='%ad' --date=format:'%G-S%V' | sort | uniq -c

echo; echo "== Commits na $BR =="
git log "$BR" --format='%h %ad %s' --date=short

if command -v gh >/dev/null 2>&1; then
  echo; echo "== Pull requests mesclados: tempo de ciclo (abertura até merge, em horas) =="
  gh pr list --state merged --limit 100 --json number,title,createdAt,mergedAt \
    --jq '.[] | [("#"+(.number|tostring)), .title, (((.mergedAt|fromdate)-(.createdAt|fromdate))/3600*10|round/10)] | @tsv'

  echo; echo "== Execuções do pipeline (duração inclui a espera pela aprovação) =="
  gh run list --workflow=ci-cd.yml --limit 100 --json databaseId,event,headBranch,conclusion,createdAt,updatedAt \
    --jq '.[] | [.databaseId, .event, .headBranch, .conclusion, .createdAt, ((.updatedAt|fromdate)-(.createdAt|fromdate))] | @tsv' \
  | tee /tmp/runs.tsv
  echo; echo "== Resumo das execuções =="
  awk -F'\t' '{n++; if($4=="success")ok++; if($4=="failure")f++; s+=$6} END{if(n){printf "execuções: %d, sucesso: %d, falha: %d, taxa de sucesso: %.0f%%, duração média: %.0f s\n", n, ok, f, 100*ok/n, s/n}}' /tmp/runs.tsv
else
  echo; echo "(gh não encontrado: veja PRs e execuções pela aba Pull requests e Actions do GitHub)"
fi
