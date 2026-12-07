#!/usr/bin/env bash
# Coleta dados reais para as métricas de fluxo (TP5). Rode na raiz do repositório.
# Uso: bash pipeline/metricas.sh [branch]   (padrão: main)
# Precisa de git e, para PRs e execuções, do gh autenticado (gh auth login).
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

  echo; echo "== Execuções do pipeline (duração real da execução, sem a espera pela aprovação) =="
  TMP=$(mktemp)
  gh run list --workflow=ci-cd.yml --limit 100 --json databaseId,event,headBranch,conclusion,createdAt \
    --jq '.[] | [.databaseId, .event, .headBranch, .conclusion, .createdAt] | @tsv' |
  while IFS=$'\t' read -r id ev br conc at; do
    ms=$(gh api "repos/{owner}/{repo}/actions/runs/$id/timing" --jq '.run_duration_ms' 2>/dev/null || echo 0)
    printf '#%s\t%s\t%s\t%s\t%s\t%s s\n' "$id" "$ev" "$br" "${conc:-em andamento}" "$at" "$((ms/1000))" | tee -a "$TMP"
  done
  echo; echo "== Resumo (canceladas e em andamento ficam fora da taxa de sucesso) =="
  awk -F'\t' '{n++; if($4=="success"){ok++; s+=$6+0} else if($4=="failure"){f++} else {o++}}
    END{ if(n){ v=ok+f; printf "execuções: %d, sucesso: %d, falha: %d, canceladas/outras: %d\n", n, ok, f, o;
      if(v) printf "taxa de sucesso (sem canceladas): %.0f%% (%d de %d)\n", 100*ok/v, ok, v;
      if(ok) printf "duração média das que passaram: %.0f s\n", s/ok } }' "$TMP"
  rm -f "$TMP"
else
  echo; echo "(gh não encontrado: veja PRs e execuções pelas abas Pull requests e Actions do GitHub)"
fi
