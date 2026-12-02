#!/usr/bin/env bash
# Teste de fumaça pós-deploy: confirma que o app publicado responde e que os
# arquivos necessários para funcionar offline (BL05) estão disponíveis.
# Uso: bash pipeline/smoke-test.sh https://url-do-deploy
set -euo pipefail

URL="${1:?Informe a URL publicada}"
URL="${URL%/}"

check() {
  local path="$1" tentativas=5
  for i in $(seq 1 "$tentativas"); do
    # Sem seguir redirecionamentos: um 302 para a tela de login não pode contar como sucesso.
    code=$(curl -s -o /dev/null -w "%{http_code}" "$URL$path" || echo 000)
    if [ "$code" = "200" ]; then
      echo "OK   $path (200)"
      return 0
    fi
    echo "...  $path respondeu $code (tentativa $i/$tentativas)"
    sleep 5
  done
  echo "FALHA $path não respondeu 200. Cabeçalhos da última resposta:"
  curl -s -I "$URL$path" | head -n 10 || true
  return 1
}

check "/"        # app abre
check "/sw.js"   # service worker disponível (funcionamento offline, BL05)
echo "Teste de fumaça concluído."
