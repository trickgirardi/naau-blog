# Spike: blog replicável com Payload + Next.js (Athanor)

Base: template `website` do Payload 3.94.2 (tag v3.94.2), trocado de MongoDB para Postgres,
com papéis, fluxo de revisão de conteúdo gerado por IA e admin em português.

## Rodar

Requisitos: Node 24, pnpm, Postgres 16 (`docker compose up -d` sobe um).

```bash
cp .env.example .env        # ajuste os segredos
pnpm install
pnpm payload run src/scripts/spike-seed.ts   # cria os 3 usuários (sem posts)
pnpm dev                                      # ou: pnpm build && pnpm start
```

Usuários do seed (senha `password123`): `admin@athanor.test`, `cliente@athanor.test` (revisor),
`agente@athanor.test` (agente de IA, só API key). **A API key do seed é de teste: troque.**

## O que foi acrescentado ao template

| Peça | Onde |
|---|---|
| Papéis `admin` / `reviewer` / `agent` + API key para o agente | `src/collections/Users`, `src/access/roles.ts` |
| Aba "Revisão (IA)" no post: origem, status da revisão, notas, fontes, snapshot do texto original | `src/collections/Posts/index.ts` |
| Regras de fluxo (agente só cria rascunho; post de IA só publica se "Aprovado") | `src/collections/Posts/hooks/aiWorkflow.ts` |
| Endpoint `POST /api/posts/ai-draft` (Markdown → Lexical, fonte obrigatória) | `src/endpoints/aiDraft.ts` |
| Slug em português (transliteração; o padrão do Payload remove letras acentuadas) | `src/utilities/slugify.ts` |
| Admin em português | `src/payload.config.ts` (`i18n`) |
| Poda de JS: sem AdminBar, sem seletor de tema, `lang="pt-BR"` | `layout.tsx`, `Footer`, `posts/[slug]/page.tsx` |

## Testes (scripts/test-ai-flow.sh, contra `pnpm start`)

Os 10 passos passaram: rascunho válido (201), sem fonte (422), sem credencial (403), rascunho não é
público (404), agente não edita via REST (403), admin não publica IA sem aprovação (400), campos
internos escondidos do revisor, revisor não altera a origem, revisor aprova e publica (200), post
aparece na página pública (200).

**Não testado:** a publicação agendada (jobs do Payload) com o portão de aprovação; o `Dockerfile`
do template; Postgres fora da máquina local; e-mail (o template só loga no console).

## Medições (sandbox de 2 vCPU, Lighthouse mobile simulado, 3 execuções cada)

| | Template puro | Após poda |
|---|---|---|
| Performance | 90 / 95 / 97 | 100 / 99 / 99 |
| LCP / CLS | 1,1 s / 0 | 1,1 s / 0 |
| TBT | 190–410 ms | 90–140 ms |
| JS transferido (gzip) | 257 KB | 253 KB |

- O orçamento de 100 KB de JS **não é atingível com Next 16 + React 19**: os dois maiores chunks
  (React DOM e runtime do Next) somam ~115 KB gzip sozinhos.
- Maiores alvos restantes: `prism-react-renderer` (~83 KB brutos, vem do bloco de código mesmo sem
  código na página), `tailwind-merge` (~29 KB brutos) e um chunk do Lexical (~41 KB gzip, ainda a atribuir).
- Build de produção: 60 s a frio com pico de ~3,4 GB de RAM no sistema; 16 s com cache (~1,8 GB).

## Pendências conhecidas

- Tema próprio (o visual é o do template); lazy-load do bloco de código; revisar o chunk do Lexical.
- ~~Primeiro usuário vira admin por hook~~ removido; use `pnpm create-admin` (e crie o admin antes de expor o deploy).
- Em produção use migrations (`payload migrate`), não o push automático do modo dev.
- Se houver Cloudflare cacheando HTML na frente, é preciso purgar o cache ao publicar.
