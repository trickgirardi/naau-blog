/**
 * Posts de conteúdo real que devem estar no ar em produção.
 * Aplicados por `src/scripts/seed-content.ts` (idempotente, só cria o que não existe).
 * Texto em Markdown; o título (H1) fica em `title`, não no corpo.
 */
export type SeedPost = {
  slug: string
  title: string
  description: string
  markdown: string
}

export const posts: SeedPost[] = [
  {
    slug: 'seu-celular-nao-precisa-ser-um-caca-niquel',
    title: 'Seu celular não precisa ser um caça-níquel',
    description:
      'Trocar de launcher no Android muda o caminho até os apps e quebra a memória muscular. Conheça o OLauncher e o Niagara.',
    markdown: `Você desbloqueia o celular para ver a hora. Dois minutos depois, está no Instagram. Culpa da sua força de vontade? Nem sempre. Em boa parte das vezes, é a memória muscular: o polegar sabe exatamente onde fica o ícone.

## Trocar de launcher é trocar de hábito

O launcher é a tela inicial do Android: grade de ícones, pastas, widgets. Trocá-lo não apaga nenhum app, mas muda o caminho até eles. Quando o ícone não está mais no mesmo lugar, o piloto automático falha e você precisa decidir o que quer abrir. É uma pausa de um segundo, e ela basta para o uso virar escolha.

Pepu Ricca, editor do [Xataka Móvil](https://www.xatakamovil.com/sistemas-operativos/he-vuelto-a-instalar-este-launcher-minimalista-mi-android-mejor-decision-que-he-tomado-para-desengancharme-movil), voltou a usar o Niagara no Pixel e contou que o tempo de tela caiu. Segundo ele, a memória muscular estava tão treinada que ele desbloqueava o celular para olhar a hora e acabava no Instagram por inércia, só porque o polegar sabia onde ficava o ícone. Com os apps em outro lugar, o piloto automático deixou de funcionar.

Dois launchers valem o teste.

### OLauncher: o minimalista

Uma tela quase vazia, com uma lista curta de apps em texto. Sem ícones coloridos pedindo atenção.

- É gratuito, de código aberto, focado em privacidade e sem anúncios. O próprio desenvolvedor brinca que o "AF" do nome também quer dizer "Ad-Free".
- Tem gestos, temas claro e escuro e um visual sem poluição.
- Se quiser um pouco mais, existe a versão paga, o Pro Launcher. Ele é descrito como um launcher minimalista de produtividade, com widgets, clima, wallpapers e recursos de bem-estar digital. Também é uma forma de apoiar o desenvolvimento.

**Para quem é:** quem quer cortar o mal pela raiz e aceita abrir mão de enfeites.

### Niagara: o meio-termo

O Niagara também é minimalista, mas segue outra lógica. Em vez de uma tela cheia de ícones, pastas e blocos, ele mostra uma lista alfabética de apps ao longo de um dos lados. Os favoritos ficam à mão, e o resto está a um gesto de distância. Funciona bem com uma mão só.

- É mais bonito e mais personalizável que o OLauncher, sem virar bagunça.
- Os recursos básicos continuam gratuitos, e há uma versão Pro para quem quiser mais.
- Pode estranhar nos primeiros dias, porque é um jeito diferente de usar o celular.

**Para quem é:** quem quer foco sem cara de celular "de monge".

## Qual escolher?

- **OLauncher** se você quer o mínimo possível.
- **Niagara** se quer foco com um pouco de estilo.

Nenhum dos dois faz milagre sozinho, e o celular continua com os mesmos apps. Mas, quando o caminho até eles deixa de ser automático, você volta a escolher o que abre.`,
  },
  {
    slug: 'troque-o-porteiro-da-sua-internet',
    title: 'Troque o porteiro da sua internet',
    description:
      'O DNS é o porteiro da internet. Trocá-lo cria um segundo de atrito antes dos sites que te fazem mal. Veja Cloudflare for Families e NextDNS.',
    markdown: `Você abre o navegador pra checar um e-mail. Três abas depois, está num site que nem sabia que existia, às 23h40: um site adulto, um jogo online, uma casa de apostas, uma rede social onde você só ia "dar uma olhadinha". Falta de força de vontade? Em parte. O resto é facilidade: tudo está a um clique de distância.

## Por que o DNS entra nessa história

O DNS é o porteiro da internet. Toda vez que você digita um endereço, ele traduz o nome do site no lugar certo. Por padrão, quem faz esse papel é o porteiro do seu provedor, que deixa todo mundo entrar.

Dá pra trocar por um que barra certos endereços antes de a página carregar. Não é um muro, é uma lombada: um segundo de atrito, o bastante pra você perceber o que ia fazer e decidir se quer mesmo. E funciona em qualquer navegador e aplicativo do aparelho, sem instalar nada de bloqueio.

Honestidade: quem quiser burlar, burla. A troca não te prende, ela só devolve a decisão pra você.

## Como se troca o DNS (é mais fácil do que parece)

Trocar de DNS é trocar dois números (ou um nome) numa configuração de rede. Você pode fazer isso em três lugares:

- **No aparelho:** vale só pra ele. No celular, em Wi-Fi ou DNS privado, e no computador, nas configurações de rede.
- **No roteador:** vale pra todos os aparelhos conectados ao Wi-Fi da casa. Não vale quando o celular está no 4G ou 5G.
- **No navegador:** vale só pra ele. O Firefox, por exemplo, tem a opção de DNS sobre HTTPS nas configurações de privacidade.

O passo a passo é quase sempre o mesmo:

1. Abra a configuração de rede (do aparelho, do roteador ou do navegador).
2. Troque o DNS "automático" por "manual" (ou "personalizado").
3. Cole os endereços do serviço escolhido.
4. Salve e abra um site qualquer pra confirmar que a internet continua funcionando.

Se quiser desfazer, é só voltar pro automático.

## Opção simples: Cloudflare for Families

É só trocar os endereços e pronto. A versão "Families" bloqueia sites de malware e conteúdo adulto.

- Malware e conteúdo adulto: \`1.1.1.3\` e \`1.0.0.3\`
- IPv6: \`2606:4700:4700::1113\` e \`2606:4700:4700::1003\`
- DoH (DNS criptografado, via HTTPS): \`https://family.cloudflare-dns.com/dns-query\`
- DoT (criptografado, via TLS): \`family.cloudflare-dns.com\`
- Só malware, sem filtro adulto: \`1.1.1.2\` e \`1.0.0.2\`

Os endereços estão na [documentação oficial da Cloudflare](https://developers.cloudflare.com/1.1.1.1/setup/).

- Sem conta, sem painel, sem limite de consultas
- Em dois minutos você configura e esquece
- Em compensação, não tem ajuste nenhum: é o filtro pronto, e ele não bloqueia redes sociais nem apostas

**Para quem é:** quem quer uma barreira contra conteúdo adulto e malware sem mexer em mais nada.

## Opção robusta: NextDNS

Aqui você monta o seu próprio porteiro, pelo [painel do NextDNS](https://nextdns.io/).

- **Listas de bloqueio:** anúncios, rastreadores, malware e outras, que você soma como quiser
- **Controle parental:** bloqueio por categoria, site ou app (redes sociais, jogos, apostas, o que for o seu vício)
- **Allowlist e denylist:** libere o que quebrou, bloqueie o que te distrai
- **Perfis por dispositivo:** regras diferentes pro celular e pro notebook
- **Logs:** você vê o que foi consultado e decide quanto guardar, inclusive nada

Nem tudo é perfeito:

- Dá mais trabalho pra configurar
- O plano gratuito tem [300 mil consultas por mês](https://nextdns.io/pricing), o que dá cerca de 10 mil por dia. Pra uma pessoa, é bastante coisa e costuma ser suficiente. Se você passar disso, o serviço continua resolvendo os endereços, mas sem bloquear nada. O Pro (US$ 1,99 por mês, o preço de uma coxinha, com consultas ilimitadas) resolve e ajuda a apoiar o serviço.

**Para quem é:** quem quer escolher exatamente o que bloquear, inclusive os próprios vícios.

## Qual escolher?

Se você só quer um filtro básico e zero manutenção, vá de Cloudflare. Se quer bloquear redes sociais ou apostas e ver o que anda consumindo sua atenção, vá de NextDNS. Dá pra começar pelo primeiro e migrar depois.

## Pra fechar

Bloquear o caminho não é vencer o vício, mas faz você pensar uma vez antes de ir. Às vezes uma vez já basta.`,
  },
]
