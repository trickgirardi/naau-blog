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
