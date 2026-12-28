#!/bin/bash
B=http://localhost:3000
KEY='users API-Key spike-agent-api-key-0123456789abcdef'
c() { curl -s --noproxy '*' "$@"; }
j() { python3 -c "import sys,json; d=json.load(sys.stdin); print($1)" 2>/dev/null; }

echo "== 1. Agente cria rascunho válido"
R=$(c -X POST $B/api/posts/ai-draft -H "Authorization: $KEY" -H 'Content-Type: application/json' \
 -d '{"title":"Como configurar DNS filtrado no roteador","markdown":"## Passo a passo\n\nEntre no painel do roteador e troque o DNS.\n\n- Anote o DNS atual\n- Troque pelo filtrado","description":"Guia rápido de DNS filtrado.","sources":[{"title":"Doc do provedor","url":"https://example.com/dns"}],"model":"claude-sonnet-5-5","briefVersion":"brief-v1"}')
echo "$R"
ID=$(echo "$R" | j "d['id']"); SLUG=$(echo "$R" | j "d['slug']")

echo "== 2. Sem fontes -> deve dar 422"
c -o /dev/null -w "%{http_code}\n" -X POST $B/api/posts/ai-draft -H "Authorization: $KEY" -H 'Content-Type: application/json' -d '{"title":"x","markdown":"y"}'

echo "== 3. Sem credencial -> deve dar 403"
c -o /dev/null -w "%{http_code}\n" -X POST $B/api/posts/ai-draft -H 'Content-Type: application/json' -d '{"title":"x","markdown":"y","sources":[{"url":"https://a.b"}]}'

echo "== 4. Rascunho NÃO é público (esperado 404)"
c -o /dev/null -w "%{http_code}\n" $B/posts/$SLUG

echo "== 5. Agente tenta publicar/editar via REST (esperado 403)"
c -o /dev/null -w "%{http_code}\n" -X PATCH $B/api/posts/$ID -H "Authorization: $KEY" -H 'Content-Type: application/json' -d '{"_status":"published"}'

login() { c -X POST $B/api/users/login -H 'Content-Type: application/json' -d "{\"email\":\"$1\",\"password\":\"password123\"}" | j "d['token']"; }
ADM=$(login admin@athanor.test); REV=$(login cliente@athanor.test)

echo "== 6. Admin tenta publicar sem aprovar (esperado 400)"
c -X PATCH "$B/api/posts/$ID?draft=false" -H "Authorization: JWT $ADM" -H 'Content-Type: application/json' -d '{"_status":"published"}' | j "d.get('errors',d)"

echo "== 7. Visibilidade por papel dos campos internos (esperado: admin vê, revisor não)"
echo -n "admin  : "; c "$B/api/posts/$ID?draft=true" -H "Authorization: JWT $ADM" | j "'model=%s original=%s' % (d['aiMeta'].get('model'), bool(d['aiMeta'].get('aiOriginalMarkdown')))"
echo -n "revisor: "; c "$B/api/posts/$ID?draft=true" -H "Authorization: JWT $REV" | j "'model=%s original=%s origin=%s status=%s' % (d['aiMeta'].get('model'), bool(d['aiMeta'].get('aiOriginalMarkdown')), d['aiMeta'].get('origin'), d['aiMeta'].get('reviewStatus'))"

echo "== 8. Revisor tenta mudar a origem para humano (esperado: ignorado)"
c -o /dev/null -X PATCH "$B/api/posts/$ID?draft=true" -H "Authorization: JWT $REV" -H 'Content-Type: application/json' -d '{"aiMeta":{"origin":"human"}}'
echo -n "origin agora: "; c "$B/api/posts/$ID?draft=true" -H "Authorization: JWT $ADM" | j "d['aiMeta']['origin']"

echo "== 9. Revisor aprova E publica (esperado 200)"
c -o /tmp/pub.json -w "%{http_code}\n" -X PATCH "$B/api/posts/$ID?draft=false" -H "Authorization: JWT $REV" -H 'Content-Type: application/json' -d '{"_status":"published","aiMeta":{"reviewStatus":"approved"}}'
sleep 2
echo "== 10. Post publicado aparece na página pública (esperado 200)"
c -o /dev/null -w "%{http_code}\n" $B/posts/$SLUG
echo "slug=$SLUG id=$ID"

# --- MCP (POST /api/mcp) ---
mcp() { c -X POST $B/api/mcp -H 'Content-Type: application/json' -H 'Accept: application/json, text/event-stream' "$@"; }

echo "== 11. MCP sem a chave do agente (esperado 401 401)"
mcp -o /dev/null -w "%{http_code} " -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
mcp -o /dev/null -w "%{http_code}\n" -H "Authorization: JWT $ADM" -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'

echo "== 12. MCP expõe só a ferramenta de rascunho (esperado: criarRascunho)"
mcp -H "Authorization: $KEY" -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}' | sed -n 's/^data: //p' | j "' '.join(t['name'] for t in d['result']['tools'])"

echo "== 13. Agente cria rascunho via MCP (esperado: status draft; página pública 404)"
R=$(mcp -H "Authorization: $KEY" -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"criarRascunho","arguments":{"title":"Rascunho criado via MCP","markdown":"## Teste\n\nTexto.","sources":[{"url":"https://example.com/mcp"}]}}}' | sed -n 's/^data: //p' | j "d['result']['content'][0]['text']")
echo "$R"
c -o /dev/null -w "%{http_code}\n" $B/posts/$(echo "$R" | j "d['slug']")

echo "== 14. Ninguém cria chave MCP própria do plugin (esperado 403 403)"
for t in "$KEY" "JWT $ADM"; do c -o /dev/null -w "%{http_code} " -X POST $B/api/payload-mcp-api-keys -H "Authorization: $t" -H 'Content-Type: application/json' -d '{"enableAPIKey":true,"apiKey":"x-0123456789abcdef"}'; done; echo

echo "== 15. Chave do agente não faz mais nada na API (esperado: só 403; jobs/run 401; graphql "not allowed")"
code() { c -o /dev/null -w "%{http_code} " -H "Authorization: $KEY" -H 'Content-Type: application/json' "$@"; }
code -X POST $B/api/pages -d '{"title":"x","slug":"x-agente","_status":"published"}'
code -X PATCH $B/api/pages/1 -d '{"title":"x"}'
code -X POST $B/api/posts -d '{"title":"sem fonte"}'
code $B/api/posts
code $B/api/users
code -X POST $B/api/categories -d '{"title":"x"}'
code -X POST $B/api/media -d '{"alt":"x"}'
code -X POST $B/api/globals/header -d '{"navItems":[]}'
code -X POST $B/api/redirects -d '{"from":"/a"}'
code -X POST $B/api/forms -d '{"title":"x"}'
code $B/api/form-submissions
code -X POST $B/api/payload-folders -d '{"name":"x"}'
code $B/api/payload-jobs/run
echo
echo -n "graphql: "; c -X POST $B/api/graphql -H "Authorization: $KEY" -H 'Content-Type: application/json' -d '{"query":"{ Users { totalDocs } }"}' | j "d['errors'][0]['message']"

echo "== 16. Revisor segue com acesso normal (esperado 200 200) e anônimo lê o site (esperado 200)"
for p in posts pages; do c -o /dev/null -w "%{http_code} " $B/api/$p -H "Authorization: JWT $REV"; done
c -o /dev/null -w "%{http_code}\n" $B/api/pages
