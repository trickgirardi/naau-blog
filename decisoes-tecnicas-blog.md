# Blog Athanor / produto de blogs com IA — decisões técnicas

Registro vivo das decisões deste projeto. Atualizado em 2026-12-09.

## Objetivo

1. Blog do Athanor (primeiro cliente, "cliente zero").
2. Aprender a fazer blogs vendáveis a empresas leigas: combo do blog + pack de posts semanais gerados por IA, com o cliente revisando e editando antes de publicar.

## Decisões tomadas

- **CMS:** Payload (self-hosted, MIT) em vez de Sanity (plano gratuito limitado, US$ 15/assento/mês no Growth, pesa no Brasil) e em vez de construir um CMS próprio (o editor é a parte cara e não é o diferencial).
- **Frontend:** Next.js no mesmo app do Payload (um deploy, Local API sem HTTP, preview nativo), em vez de Astro + Payload (dois deploys, sem preview nativo). Astro continua no Lar e Raiz.
- **Diferencial do produto:** fluxo de IA com revisão humana. O agente só cria rascunhos (`ai_draft`), fonte obrigatória, snapshot do texto original da IA, portão de publicação (post de IA só vai ao ar se "Aprovado").
- **Geração em produção:** via API do modelo com saída estruturada. Claude Code/Codex servem para construir o produto, não para gerar posts semanais.
- **Template:** extrair o template só depois do Athanor estar no ar; antes disso, manter separação marca (config) / conteúdo / tema.

## Resultados do spike (Payload 3.94.2, Next 16, Postgres 16)

- Rascunho, autosave, agendamento, live preview e revalidação ao publicar já vêm no template `website`.
- 10 testes do fluxo de IA e de papéis passaram (ver `SPIKE.md`).
- Slug padrão do Payload remove letras acentuadas; corrigido com slugify próprio.
- Performance (mobile simulado): 99–100, LCP 1,1 s, CLS 0. JS: ~253 KB gzip; o piso de React + Next é ~115 KB, então o orçamento de 100 KB não é atingível. Orçamento revisado: ≤ ~150 KB gzip.
- Build de produção: 60 s a frio, pico ~3,4 GB de RAM.

## Deploy (levantado em 2026-12-09)

Recomendação: VPS Contabo + Dokploy (app + Postgres), Cloudflare na frente (DNS/CDN), imagem buildada em CI. Pontos que exigem ação no código/infra antes do primeiro deploy:

- `next.config.ts` do template NÃO tem `output: 'standalone'`; Docker exige. Com standalone, rodar `node .next/standalone/server.js` (não `next start`).
- O build do template consulta o banco (`generateStaticParams`): o build da imagem precisa de Postgres acessível ou de um modo sem DB no build.
- Mídia enviada fica no disco do container: usar volume persistente ou storage S3-compatível (ex.: R2).
- Painel do Dokploy não deve ficar exposto sem proteção (Cloudflare Access ou allowlist); manter atualizado.
- Backups de Postgres do Dokploy para storage externo S3-compatível, fora do VPS.
- Consumo de RAM por app em runtime NÃO medido ainda (medir com `docker stats` antes de prometer quantos clientes cabem por VPS).
- Cloudflare cacheando HTML exige purga ao publicar.
- Payload no Cloudflare Workers: descartado por ora (plano pago por tamanho de bundle; Postgres exige Hyperdrive).

## Em aberto

- Modelo operacional: operar tudo para o cliente (mensalidade) ou entregar e o cliente assume. Decide onde cada blog mora.
- Multi-tenant em um app vs uma instância por cliente (e Postgres por cliente vs banco por cliente em instância compartilhada).
- Tema próprio, lazy-load do bloco de código (prism), publicação agendada com o portão de aprovação (não testada).
