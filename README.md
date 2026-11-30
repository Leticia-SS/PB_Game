# 12A All-Stars — Arena

Luta tática por turnos para dois jogadores no mesmo computador, em tabuleiro hexagonal. Projeto de Bloco (Instituto Infnet), incremento do TP4.

## Como executar

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm test       # testes do motor
pnpm typecheck
pnpm build && pnpm start   # versão de produção (com modo offline)
```

## Estrutura

```text
data/            personagens e regras (JSON)
lib/game/        motor do jogo: TypeScript puro, sem React
components/      tabuleiro, HUD, painel de ações, tratamento de erros
screens/         início, seleção, luta, resultado, instruções
tests/           testes derivados do backlog
docs/TP4.md      rastreabilidade, revisão do código, decisões e desvios
```

## Adicionar um personagem

Inclua o retrato em `public/characters/` e a ficha em `data/characters.json`. A seleção agrupa por `universe`. Golpes com efeitos que o motor ainda não conhece precisam de código novo em `lib/game/engine.ts`.

## Simular erros (demonstração do BL04)

- `/?erro=historico`: o histórico falha e a partida continua.
- `/?erro=combate`: o combate falha no primeiro movimento e o jogo volta à seleção.

Os erros ficam em `localStorage`, na chave `arena.errors`.
