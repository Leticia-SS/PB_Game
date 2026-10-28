# Arena

Protótipo de uma tela de seleção e fluxo de partida para um jogo de luta local, inspirado em jogos clássicos de arcade.

O projeto está sendo mantido intencionalmente simples para que a UX/UI, os sprites e a identidade visual possam ser substituídos posteriormente.

## Estado atual

- Tela inicial com as opções:
  - Jogar
  - Controles
  - Instruções
- Fluxo de configuração dos dispositivos dos jogadores.
- Seleção de personagens para os dois jogadores.
- Configuração inicial da partida.
- Tela de luta simulada.
- Resultado da luta.
- Opções de revanche ou troca de personagens.
- Tela de controles com perfis simulados.
- Tela de instruções preparada para receber o manual do jogo.
- Modo claro e escuro usando tokens de tema reutilizáveis.
- Paleta roxa centralizada em variáveis CSS.

## Tecnologias

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Lucide React
- shadcn/ui

## Estrutura principal

```text
app/
├── globals.css       # Tokens de tema, paleta e estilos globais
├── layout.tsx        # Layout e metadados da aplicação
└── page.tsx          # Estado e navegação entre as telas

screens/
├── all-screens.tsx         # Telas compartilhadas e componentes auxiliares
├── home-screen.tsx         # Menu inicial
├── device-screen.tsx       # Configuração dos dispositivos
├── character-screen.tsx    # Seleção de personagens
├── match-setup-screen.tsx  # Configuração da partida
├── fight-screen.tsx        # Combate simulado
├── result-screen.tsx       # Resultado do combate
├── rematch-screen.tsx      # Opções após a luta
└── controls-screen.tsx     # Configuração dos controles
```

## Como executar

Instale as dependências:

```bash
pnpm install
```

Inicie o ambiente de desenvolvimento:

```bash
pnpm dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## Scripts

```bash
pnpm dev      # Inicia o servidor de desenvolvimento
pnpm build    # Gera a build de produção
pnpm start    # Inicia a aplicação em produção
```

## Direção visual

A interface atual funciona como uma base estrutural, com uma apresentação simples e inspirada em menus de jogos antigos. Os elementos visuais de personagens ainda são representações temporárias com letras e cores.

A intenção é substituir futuramente:

- Avatares temporários por sprites próprios.
- Textos e regras simuladas pelo manual definitivo do jogo.
- Componentes visuais pela UX/UI final.
- Dados estáticos por lógica real de jogo e dispositivos.

## Paleta e temas

As cores principais estão definidas em `app/globals.css` através de variáveis CSS semânticas. A paleta pode ser reutilizada nos componentes, no Tailwind e em estilos próprios sem precisar alterar cada tela individualmente.

O tema claro e escuro é controlado pelos tokens de tema, mantendo a mesma identidade roxa nos dois modos.

## Observações

Este projeto é um protótipo de interface. As interações de dispositivos, combate, controles e perfis são simuladas localmente e ainda não representam a lógica final do jogo.
