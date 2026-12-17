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
]
