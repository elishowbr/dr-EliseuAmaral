# Design system: Pastilha

Leia antes de mudar qualquer coisa visual no site.

## A ideia

Um consultório de família, com duas pessoas: o Dr. Eliseu, único dentista, e a Jade, que o ajuda em tudo o que ele precisa. Ela não é formada em odontologia, então nenhum texto, título ou legenda pode dar a entender que é. Quem chega precisa sentir que vai ser recebido por eles, pelo nome, e não por uma empresa. Se uma parte do site serviria para uma rede de clínicas, ela está errada.

O visual vem da parede de pastilhas azuis do consultório. O dente da abertura e as setas das fotos são feitos de pastilhas quadradas. O logo é o mesmo dente da abertura, com olhinhos contentes e sem boca: branco no fundo escuro, azul no claro. Ele representa o Dr. Eliseu. O mesmo dente com bochechas rosa é a Jade, e os dois juntos (`Couple`) aparecem só onde o texto fala deles. Use em tamanhos múltiplos de 16 px, para os pontos ficarem nítidos. O que explica um tratamento, como os ícones dos cartões e a animação do implante, mostra dentes de verdade, em desenho 2D simples. O fundo é azul ou branco, e o rosa gengiva aparece pouco, para marcar o ponto que importa. Laranja, bege e amarelo foram testados e recusados.

A abertura é uma parede de pastilhas inteira, e o dente que se forma nela, em volta de uma pastilha rosa que vira um dos olhos, é o elemento marcante. O resto fica quieto.

O paciente típico está no celular, talvez com dor ou com medo. Tudo leva para uma ação: chamar no WhatsApp.

## Onde fica cada coisa

| O quê | Arquivo |
|---|---|
| Cores, espaços, tamanhos de letra, telas | `src/app/styles/theme/default.ts` |
| Estilos básicos de título, link e foco | `src/app/styles/Global.tsx` |
| Seção, botão, link e texto de abertura | `src/app/components/ui/index.ts` |
| Desenho com pastilhas | `src/app/components/Tiles/` |
| Logo | `src/app/components/Logo/` |
| Dente e parede da abertura | `src/app/components/Tooth/` |
| Ícones dos tratamentos | `src/app/components/Symptoms/icons.tsx` |
| Animação do implante | `src/app/components/Implant/` (os desenhos ficam em `drawings.tsx`) |
| Fotos | `src/app/components/Gallery/` |
| Pastilhas que cobrem um desenho ou foto e se soltam | `src/app/components/Veil/` |
| Animação ao rolar | `src/app/lib/motion.ts` |
| WhatsApp e horário | `src/app/lib/contact.ts` |

Não escreva cor, espaço de seção ou tamanho de título direto no componente. Se faltar um valor, acrescente no tema.

## Cores

| Nome | Valor | Uso |
|---|---|---|
| `cobalt` (Pastilha) | `#1746c7` | Cor principal: abertura e botões |
| `ink` (Noite) | `#0b1e57` | Títulos, rodapé e a seção do implante |
| `text` | `#33416e` | Texto corrido sobre fundo claro |
| `ice` (Gelo) | `#eaf1ff` | Blocos e fundos claros |
| `frost` | `#d8e4ff` | Cartão tocado e pastilha clara do canto |
| `sky` | `#c3d6ff` | Linhas finas e marcas apagadas |
| `onDark` | `#d5e0ff` | Texto secundário sobre `cobalt` ou `ink` |
| `outline` | `#7fa0f0` | Tracejado do dente que falta |
| `gum` (Gengiva) | `#f47c9b` | Destaque pequeno, sempre em desenho |
| `whatsapp` | `#1b7a47` | Só no botão fixo do celular |

- `gum` não é cor de texto nem de botão, porque o contraste é baixo.
- `wall` são os azuis da parede da abertura, e `wallCalm` são os da parte que fica atrás do texto. `silver` é só do parafuso do implante.
- Alterne o fundo das seções entre `white` e `ice`, com uma faixa `ink` (implante) e no máximo uma `cobalt` além da abertura.

## Desenhos de pastilha

Cada desenho é uma lista de linhas de texto, em que cada letra é uma pastilha. Fica vazio o que não tem cor. Para mudar o desenho, mude as letras. O dente de pastilhas é sempre branco e fica sobre `cobalt` ou `ink`.

A parede da abertura usa a mesma grade do dente, em que cada ponto é meia pastilha, então tudo encaixa em qualquer tela. Se mudar o desenho do dente, mude também o do logo. Atrás do texto só entram os tons de `wallCalm`, para manter o contraste de 4,5:1. Ela começa no alto da página, por trás do cabeçalho, que volta a ser azul liso quando a pessoa rola. Fora da abertura e da imagem de compartilhamento do site, que repete a abertura, a parede não vira fundo.

## Desenhos de dente (ícones e implante)

- Os ícones têm 110px e ficam soltos no cartão `ice`, sem quadrado atrás. Use as mesmas peças de `Implant/drawings.tsx` (`Tooth`, `Crown`, `Screw`).
- O dente tem dois tons, em `tooth` no tema. Sobre fundo escuro é branco (`onDark`). Sobre fundo claro é azul claro (`onLight`), porque branco quase some ali.
- Gengiva em `gum`, sem buraco azul depois que cicatriza.
- Cores chapadas, sem contorno preto, sem instrumento e sem cena de sangue: quem vê pode estar com medo. A única gota é a do ícone de gengiva, em `gum`.
- O parafuso usa só os tons de `silver`.
- O rosa também marca o ponto do tratamento, como o nervo do dente e os sinais de dor em volta dele.
- Cada ícone mostra o caso da frase do cartão, sem símbolo genérico. Cirurgia é um siso inclinado embaixo da gengiva.
- Reflexo sobre a coroa é em `sky`, porque branco não aparece em cima de branco.

## Letra

Archivo em tudo. Títulos em 700 com largura de 115% (`font-stretch`), botão e link em 700, menu em 500, texto em 400. Nada abaixo de 1rem. Texto corrido alinhado à esquerda, nunca justificado, com até 65 caracteres por linha.

## Forma

- Botões, blocos e fotos têm canto de 4px.
- Blocos do mesmo grupo ficam separados por `grout` (8px), como a junta da parede.
- Sem sombra, degradê ou borda decorativa. O reflexo no fim da animação do implante é a única exceção, e é feito com formas chapadas.

## Fotos

Gente antes de equipamento. Em ordem de prioridade:

1. Os dois juntos no consultório, sorrindo e sem máscara.
2. O Dr. Eliseu de rosto à mostra, conversando.
3. O consultório arrumado, com a parede de pastilhas.

As fotos novas entram na lista de `Gallery`. Não use banco de imagens nem espaço reservado para foto que ainda não existe. Foto com rosto de paciente só com autorização.

## Componentes

- `Section`: faixa da página. `$tone` aceita `white`, `ice`, `cobalt` e `ink`.
- `Split`: título à esquerda e conteúdo à direita no computador.
- `ButtonLink`: a ação principal. Um por seção. `$variant="light"` sobre `cobalt`.
- `TextLink`: ação secundária.
- `Tiles`: pastilhas dentro de um `<svg>`. Cada uma ocupa 10 unidades.

## Movimento

O movimento vem da parede de pastilhas: peças que encaixam, se soltam ou acendem. Cada efeito está ligado ao que a seção conta.

- Abertura: o título sobe em duas linhas. A pastilha rosa cai na parede e afunda de leve ao encaixar. A luz sai dela, forma o dente por onde passa e segue até as bordas, num movimento só. No fim, o dente cobre a pastilha rosa e abre os olhos. Clicar no dente repete. A parede também acende perto do mouse ou do dedo, com luz mais fraca atrás do texto.
- Tratamentos: os cartões entram um depois do outro e cada ícone se monta pastilha por pastilha. Com o mouse, aparece um canto de pastilhas, e a rosa entra por último.
- Implante: o ciclo de 8 segundos começa do início quando a seção aparece e tem botão de pausar. O dente some aos poucos, o parafuso desce, a coroa encaixa e, no fim, um reflexo atravessa o dente e o parafuso juntos.
- Dr. Eliseu: a primeira foto surge da parede de pastilhas, e a linha do tempo se desenha ano a ano, com a rosa em "Hoje".
- Primeira consulta: os números encaixam como pastilhas.
- Frase: se preenche de cor conforme a pessoa rola.
- Botão branco: um reflexo atravessa ao passar o mouse.
- "Tem medo de dentista?" não tem animação de propósito. Quem lê essa parte precisa de calma.

Regras:

- Título de seção e parágrafo comum não se mexem. Nada pisca, nada gira sem parar, nada segue o cursor pela página.
- A entrada acontece uma vez só, em até 0,65s por peça. A foto inteira leva perto de um segundo.
- Só espera a rolagem quem está abaixo da tela. O HTML chega completo: sem JavaScript, na impressão ou com `prefers-reduced-motion`, nada fica escondido.
- Use `useReveal` e as curvas de `ease` do tema. Não acrescente biblioteca de animação.

## Texto

- Quem fala é o Dr. Eliseu, em primeira pessoa: "eu ouço a sua história". Use "a gente" quando forem os dois.
- Evite palavras de empresa: "nossa equipe", "soluções", "excelência", "referência". Mostre o cuidado com um fato.
- Comece pelo que a pessoa sente, com o termo técnico depois: "Meu dente dói por dentro", com "Endodontia" no texto.
- O botão diz o que acontece: "Agendar pelo WhatsApp".
- Não prometa resultado nem compare com outros dentistas. O Dr. Eliseu revisa todo texto, porque é a voz dele.

## Antes de publicar

Confira em 390, 820 e 1280px, sem rolagem lateral, e use o teclado para passar pelos links.
