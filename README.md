# NatalApp Web

Versão web do NatalApp (amigo secreto de Natal), em React + Vite + TypeScript.
Usa o **mesmo backend Supabase** do app Swift: tabelas `profiles`, `groups`,
`group_members`, `wishlist_items` e as funções RPC `create_group`, `join_group`,
`get_my_groups`, `perform_draw` e `get_my_draw_result`.

## Rodando

```bash
cp .env.example .env     # preencha VITE_SUPABASE_URL e VITE_SUPABASE_KEY
npm install
npm run dev              # http://localhost:5173
npm run build            # gera dist/
```

## Configuração no Supabase

1. **Authentication → URL Configuration**: adicione a URL do site (e `http://localhost:5173`)
   em _Site URL_ / _Redirect URLs_. O link do e-mail de confirmação volta para ela.
2. Mantenha o **RLS ativo**. O navegador acessa o banco direto, então as políticas e as RPCs
   são a única proteção dos dados (principalmente de `get_my_draw_result`).
3. Use só a chave pública (publishable/anon). Nunca a `service_role`.

## Deploy

Site estático em `dist/`. Defina as duas variáveis `VITE_*` no painel do provedor.
Já incluídos: `public/_redirects` (Netlify/Cloudflare Pages) e `vercel.json` (Vercel),
necessários para as rotas `/:id` funcionarem ao recarregar a página.
No GitHub Pages use um fallback `404.html` igual ao `index.html`.

## Estrutura

```
src/
  lib/supabase.ts, utils.ts   cliente Supabase e helpers
  services.ts                 chamadas ao banco (equivale aos *Service.swift)
  auth.tsx, hooks.ts          sessão/perfil e hook de carregamento
  pages/                      Auth, Setup, Home, Group, Wishlist, Result
```

## Qualidade de código

```bash
npm run format        # formata tudo com Prettier
npm run lint          # checa com ESLint (npm run lint:fix corrige o que for possível)
npm run typecheck     # checa os tipos do TypeScript
```

- Prettier: `.prettierrc` (aspas duplas, 100 colunas). Ele também formata o CSS dentro dos `styled-components`.
- ESLint 9 (flat config em `eslint.config.js`): regras recomendadas do JS/TypeScript + `react-hooks` + `react-refresh`; o `eslint-config-prettier` evita conflito com o Prettier.
- No VS Code, as extensões recomendadas (`.vscode/extensions.json`) formatam ao salvar.
