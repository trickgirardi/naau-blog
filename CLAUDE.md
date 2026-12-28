# Athanor Blog (Payload + Next.js)

Blog do projeto Athanor e, ao mesmo tempo, base replicável para vender blogs a empresas leigas
(combo do blog + pack semanal de posts gerados por IA, revisados pelo cliente no painel).
Contexto e decisões: doc `decisoes-tecnicas-blog.md` no Project "Reboot". Medições e pendências: `SPIKE.md`.

## Stack

- Payload 3.94.2 + Next.js 16 no MESMO app (admin em `/admin`, Local API, sem HTTP entre front e CMS).
- Postgres 16. Node 24 e pnpm. Admin em português (`i18n` em `src/payload.config.ts`).
- Deploy alvo: VPS Contabo + Dokploy (imagem buildada em CI), Cloudflare só como DNS/CDN.

## Comandos

- `docker compose up -d` (Postgres) · `pnpm install` · `pnpm payload run src/scripts/spike-seed.ts` (só dev: usuários de teste)
- `pnpm seed:content` (posts de `src/scripts/content/posts.ts`; páginas Sobre/Contato/Privacidade, formulário de contato e menu/rodapé de `pages.ts`; idempotente; roda no CI antes do build e, em produção, o app também roda sozinho ao iniciar via `onInit`, `src/bootstrap/`)
- `ADMIN_EMAIL=... ADMIN_PASSWORD=... pnpm create-admin` (cria/promove o admin à mão; em produção o app já cria o admin sozinho com `ADMIN_EMAIL`/`ADMIN_PASSWORD` no ambiente, só se o e-mail não existir; não há mais "primeiro usuário vira admin")
- `pnpm migrate:create <nome>` (após mudar coleções/campos; commitar `src/migrations/`) · `pnpm migrate` (produção, antes do `seed:content` e do build)
- `pnpm dev` · `pnpm build && pnpm start` · `pnpm generate:types` (rodar após mudar coleções)
- `bash scripts/test-ai-flow.sh` (16 verificações do fluxo de IA e do MCP; precisa de `pnpm start` no ar)

## MCP (agentes de IA criam rascunhos)

Servidor em `POST /api/mcp` (`src/mcp/`), com uma única ferramenta, `criarRascunho`. Autentica com a API key
de um usuário com papel `agent` (no painel: Usuários → criar "Agente de IA" → ativar API Key). Exemplo:

```bash
claude mcp add --transport http naau https://SEU-DOMINIO/api/mcp --header "Authorization: users API-Key SUA_CHAVE"
```

Local: `http://localhost:3000/api/mcp`. Não habilitar coleções no plugin (daria ao agente campos livres).

## Regras que NÃO podem ser quebradas

1. Conteúdo de IA nunca vai ao ar sem humano: o agente (papel `agent`) só cria rascunhos `ai_draft`
   e post de origem IA só publica se `aiMeta.reviewStatus === 'approved'`
   (`src/collections/Posts/hooks/aiWorkflow.ts`). Vale para painel, REST, Local API e agendamento.
2. A IA entra só por `POST /api/posts/ai-draft` e pela ferramenta MCP `criarRascunho`, ambas via
   `createAiDraft` (`src/endpoints/aiDraft.ts`):
   campos em lista fixa, fonte (`sources`) obrigatória, o agente não escolhe status nem datas.
3. Papéis: `admin` (você), `reviewer` (cliente), `agent` (API key, nunca entra no painel).
   A chave do `agent` não tem acesso a nada na REST/GraphQL além das portas da regra 2
   (`src/access/lockOutAgent.ts`); endpoint novo precisa checar o papel por conta própria.
   Campos internos da IA (modelo, versão do brief, texto original) só o admin lê.
4. Slugs usam `ptSlugify` (transliteração). Não voltar ao slugify padrão do Payload: ele remove acentos.
5. Produção usa migrations (`payload migrate`), nunca o push automático do modo dev.

## Performance

- Rotas de post são SSG com revalidação ao publicar. Não ler `cookies()`/`headers()` no layout
  (torna tudo dinâmico).
- Orçamento: Lighthouse mobile ≥ 95, CLS 0, JS ≤ ~150 KB gzip na página de post
  (React + Next já são ~115 KB). Sem client component novo em rota de blog sem necessidade.
- Alvos conhecidos: lazy-load do bloco de código (prism), `tailwind-merge`, chunk do Lexical.

## Convenções

- Responder e escrever textos do site em português do Brasil.
- Marca como dado: nome, cores, fontes, navegação ficam em config/tokens, não espalhados em componentes.
- Não extrair template antes do Athanor estar no ar.

## Pendências

Tema próprio · publicação agendada com o portão de aprovação (não testada) · e-mail (hoje só loga no console) · purga de cache da Cloudflare ao publicar, se cachear HTML ·
defina `ADMIN_EMAIL`/`ADMIN_PASSWORD` no deploy (o admin nasce no primeiro boot e fecha `/admin/create-first-user`); depois pode apagar `ADMIN_PASSWORD` do ambiente.
