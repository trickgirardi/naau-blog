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
  {
    slug: 'musica-sem-piloto-automatico-por-que-troquei-o-spotify-pelo-qobuz',
    title: 'Música sem piloto automático: por que troquei o Spotify pelo Qobuz',
    description:
      'Troquei o Spotify pelo Qobuz: curadoria humana, som sem perdas, IA marcada e o mesmo preço. O que ganhei, o que falta e o lado ético.',
    markdown: `Eu abria o Spotify para ouvir o que eu gosto e dava de cara, logo na primeira dobra do app, com:

- música atual de um artista aleatório, que não tem nada a ver com o que eu escuto, e eu sem saber por que estava ali;
- toneladas de playlists genéricas, muitas feitas por IA;
- um app cheio de opções e de conteúdo genérico, que mais atrapalha do que ajuda.

E tem o lado ético. Eu tento ser um consumidor mais consciente, e saber o que está por trás do serviço que eu pago também pesou: o investimento do fundador em tecnologia militar, o uso de IA e a coleta de dados. Detalho isso mais abaixo.

Ouvir música virou procurar a minha música no meio do ruído. Foi aí que troquei pelo Qobuz.

## Por que isso importa

Consumo consciente não é só bloquear o que faz mal. É também escolher com intenção o que entra: música ocupa horas da sua atenção todo dia. E o serviço que você assina define o modelo. Em um, quem manda é o algoritmo. No outro, é uma curadoria feita por pessoas, e você escolhe o que ouvir.

## Ponto de partida: Qobuz

Streaming francês, só por assinatura, sem plano gratuito. A página oficial brasileira mostra o plano Studio [a partir de R$ 21,60 por mês](https://www.qobuz.com/br-pt/music/streaming/offers), com um mês grátis e modo offline incluído. É praticamente o mesmo preço do Spotify: o Premium Individual [custa R$ 23,90 por mês](https://tecnoblog.net/noticias/spotify-premium-fica-mais-caro-no-brasil-veja-os-novos-precos/).

- **Curadoria humana:** artigos, resenhas e playlists escritas por gente. A [TechRadar](https://www.techradar.com/reviews/qobuz-review) destaca isso, e a ausência de DJ de IA.
- **Música gerada por IA fica visível:** o Qobuz [passou a marcar essas faixas no app](https://www.musicbusinessworldwide.com/qobuz-starts-tagging-ai-generated-music-in-its-app-and-says-60-of-streams-on-ai-tracks-are-fraudulent/).
- **Paga melhor aos artistas:** o guia de streaming do [Ethical Consumer](https://www.ethicalconsumer.org/technology/shopping-guide/music-streaming) dá nota 60 de 100 em compensação de artistas ao Qobuz, contra 0 ao Spotify.
- **Som sem perdas, e em alta resolução:** no Qobuz, [100% do catálogo toca em qualidade de CD](https://try.qobuz.com/special-offer-bf-2025/?country=BR) (FLAC 16 bits/44,1 kHz), e boa parte dele chega a [24 bits/192 kHz](https://www.qobuz.com/store-router/music/streaming/offers). Com um bom fone ou uma boa caixa, você ouve nuances que a compressão do streaming comum pode deixar de lado. Num aparelho básico a diferença é mais discreta. É um investimento que cresce com o seu som: no dia em que você tiver um equipamento melhor, o Qobuz já estará pronto para entregar tudo.
- **Interface mais limpa e coesa:** eu gostei mais da UI/UX do Qobuz do que da do Spotify. Isso é pessoal, então vale ver com os seus próprios olhos no mês grátis.
- **O que falta:** não há podcasts ([Trusted Reviews](https://www.trustedreviews.com/reviews/qobuz-review)) nem áudio espacial ([Tom’s Guide](https://www.tomsguide.com/audio/qobuz-review)). Também não existem playlists colaborativas nem filtro de conteúdo explícito. O catálogo passa de [100 milhões de faixas](https://www.qobuz.com/store-router/music/streaming/offers), e no meu caso toda a MPB que escuto está lá. Vale testar com os seus favoritos no mês grátis.

**Para quem é:** quem gosta de ouvir álbuns e não apenas playlists, descobrir música com ajuda de gente e quer um som que acompanhe o equipamento que tiver.

E as suas playlists? Dá para levar para o Qobuz com ferramentas como o [Soundiiz](https://soundiiz.com/pt/tutorial/spotify-to-qobuz) e o [TuneMyMusic](https://www.tunemymusic.com/pt/transfer/spotify-to-qobuz), que transferem playlists, músicas curtidas, álbuns e artistas. No plano grátis do Soundiiz, a transferência é uma playlist por vez. Eu preferi começar do zero e ir reconhecendo as músicas que amo, e descobri muitas outras excelentes no processo.

## E o lado ético do Spotify?

Sem sermão, só fatos:

- O fundador, Daniel Ek, investiu em uma empresa de drones com IA, a Helsing, e vários artistas [tiraram a música da plataforma](https://www.npr.org/2025/09/09/nx-s1-5522297/musicians-leaving-spotify-protest-hotline-tnt-king-gizzard-and-the-lizard-wizard) por isso.
- Anúncios de recrutamento do ICE (órgão americano de imigração) [irritaram muitos usuários](https://www.euronews.com/culture/2025/10/22/spotify-users-boycott-streaming-platform-over-ice-recruitment-ads). O Spotify diz que pararam em janeiro de 2026.
- O Spotify diz [repassar cerca de 70% da receita à indústria da música](https://newsroom.spotify.com/tag/loudclear/). Críticos respondem que os números gerais escondem o que o artista comum recebe.
- IA na plataforma: o Spotify [aceita música feita com IA, desde que declarada](https://au.rollingstone.com/?p=84176), e só em agosto de 2026 passou a [marcar artistas de IA e tirá-los das recomendações](https://techcrunch.com/2026/08/11/spotify-will-label-ai-persona-profiles-and-exclude-their-music-from-recommendations/). A jornalista Liz Pelly também relata o uso de [“artistas fantasma” nas playlists](https://ra.co/news/83675) para pagar menos royalties. E tem a conta ambiental: IA generativa gasta muita energia, e uma [estimativa de 2025](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12827721/) coloca a pegada de carbono dos sistemas de IA entre 32,6 e 79,7 milhões de toneladas de CO₂ só naquele ano. Ninguém mediu quanto disso vem do Spotify, mas quanto mais a plataforma depende de IA, mais ela entra nessa conta.
- Mais dados coletados: a [Choice](https://www.choice.com.au/data-protection-and-privacy/data-collection-and-use/who-has-your-data/articles/spotify-personal-data) aponta que o Spotify coleta mais do que a maioria imagina, incluindo dados de sensores do celular e de outros aparelhos na sua rede Wi-Fi, e que o uso de IA nem é mencionado na política. O Qobuz, pela política dele, coleta o mínimo.

Você decide quanto isso pesa.

## Qual escolher?

- Quer streaming no dia a dia, sem algoritmo mandando: Qobuz.
- Ouve muito podcast: mantenha o app que já usa para isso e deixe o Qobuz para a música.
- Usa playlist colaborativa ou precisa filtrar conteúdo explícito: o Qobuz não tem essas duas coisas.

## Fechamento

Trocar de serviço não muda o mundo, mas mudou duas coisas para mim: a minha relação com o que eu escuto e a consciência de para quem vai o meu dinheiro. Pelo mesmo preço, ganhei um app mais limpo, um som que acompanha o equipamento que eu tiver e a volta de escolher a minha música, em vez de aceitar o que o algoritmo empurra. Começar do zero me fez reencontrar o que eu amo e descobrir muita coisa boa. Não é perfeito: faltam podcasts, playlist colaborativa e filtro de conteúdo explícito. Se isso não pesa para você, o mês grátis é um bom teste.`,
  },
]
