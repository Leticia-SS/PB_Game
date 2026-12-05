# 12A All-Stars - Arena

Luta tática por turnos para dois jogadores no mesmo computador, em tabuleiro hexagonal. Projeto de Bloco (Instituto Infnet), incremento do TP4.

## Como executar

```bash
npm install
npm dev        # http://localhost:3000
npm test       # testes do motor
npm typecheck
npm build && npm start   # versão de produção (com modo offline)
```

## Estrutura

```text
src/app/          rotas e layout do Next.js
src/components/   tabuleiro, HUD, painel de ações, tratamento de erros
src/data/         personagens e regras (JSON)
src/lib/game/     motor do jogo: TypeScript puro, sem React
src/screens/      início, seleção, luta, resultado, instruções
tests/            testes derivados do backlog
public/           imagens e arquivos públicos, incluindo suporte offline
docs/TP4.md      rastreabilidade, revisão do código, decisões e desvios
```

## Adicionar um personagem

Inclua o retrato em `public/characters/` e a ficha em `src/data/characters.json`. A seleção agrupa por `universe`. Golpes com efeitos que o motor ainda não conhece precisam de código novo em `src/lib/game/engine.ts`.

## Simular erros (demonstração do BL04)

- `/?erro=historico`: o histórico falha e a partida continua.
- `/?erro=combate`: o combate falha no primeiro movimento e o jogo volta à seleção.

Os erros ficam em `localStorage`, na chave `arena.errors`.
