# Site do HeyChat

Página de apresentação do HeyChat. É um projeto separado do app (pasta `../app`).

## Rodar no computador

```bash
npm install
npm run dev
```

Abre em http://localhost:3005.

## Onde mexer

- **Número do WhatsApp dos botões:** `src/config.ts` (`WHATSAPP_NUMBER`, só números, com 55 e DDD).
- **Textos da página:** `src/app/page.tsx` (listas no topo do arquivo: promessas, passos, controle, dúvidas; os três recursos estão nos blocos `Feature`).
- **Tela do produto no topo (com a conversa animada):** `src/components/InboxDemo.tsx`.
- **Cores e botões:** `src/app/globals.css`.
- **Logo:** `src/components/Logo.tsx` (vetor redesenhado da imagem original em `../planejamento/logo-heychat.jpg`) e `src/app/icon.svg` (ícone da aba).

## Conferir antes de publicar

```bash
npx tsc --noEmit && npm run lint && npm run build
```
