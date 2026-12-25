# Design system: Pastilha

Leia antes de mudar qualquer coisa visual no site.

## A ideia

Um consultório de família, com duas pessoas: o Dr. Eliseu, único dentista, e quem o auxilia em tudo. Quem chega precisa sentir que vai ser recebido por eles, pelo nome, e não por uma empresa. Se uma parte do site serviria para uma rede de clínicas, ela está errada.

O visual vem da sala de verdade: a luz amarelada e as pastilhas azuis da parede. O sorriso do logo aparece uma única vez, em pastilhas, sobre a foto da abertura. É o elemento marcante, então o resto fica quieto.

O paciente típico está no celular, talvez com dor ou com medo. Tudo leva para uma ação: chamar no WhatsApp.

## Onde fica cada coisa

| O quê | Arquivo |
|---|---|
| Cores, espaços, tamanhos de letra, telas | `src/app/styles/theme/default.ts` |
| Estilos básicos de título, link e foco | `src/app/styles/Global.tsx` |
| Seção, botão, link e texto de abertura | `src/app/components/ui/index.ts` |
| Pastilhas e sorriso | `src/app/components/Mosaic/` |
| WhatsApp e horário | `src/app/lib/contact.ts` |

Não escreva cor, espaço de seção ou tamanho de título direto no componente. Se faltar um valor, acrescente no tema.

## Cores

| Nome | Valor | Uso |
|---|---|---|
| `paper` | `#fdf6e8` | Fundo quente da abertura e de seções alternadas |
| `linen` | `#f9ebcf` | Espaço reservado do mapa enquanto carrega |
| `honey` | `#ffd27d` | A luz do consultório: faixa do medo, números, pastilhas do sorriso |
| `cobalt` | `#2546ad` | Botões, links e pastilhas. Nunca como fundo de seção |
| `cobaltLight`, `sky` | `#4a6fd3`, `#a9c1f5` | Só nas pastilhas do sorriso |
| `ink` | `#1b2450` | Texto e rodapé |
| `onDark` | `#d5dcf5` | Texto secundário sobre `ink` |
| `whatsapp` | `#1b7a47` | Só no botão fixo do celular |

Alterne o fundo das seções entre `white` e `paper`, com no máximo uma faixa `honey` na página.

## Letra

Gabarito em 700 nos títulos, por ser arredondada e amigável. Onest no resto: botão em 700, menu em 500, texto em 400. Nada abaixo de 0,85rem. Texto corrido alinhado à esquerda, nunca justificado, com até 65 caracteres por linha.

## Forma

- Botões, números e perguntas usam `radius.small`. Fotos e mapa usam `radius.large`.
- Prefira texto solto a caixas. Lista de cartões iguais tem cara de empresa.
- Sem sombra, degradê ou borda decorativa.

## Fotos

Gente antes de equipamento. Em ordem de prioridade:

1. Os dois juntos no consultório, sorrindo e sem máscara. Entra em "Aqui somos só dois".
2. O Dr. Eliseu de rosto à mostra, conversando. Entra na abertura.
3. O consultório arrumado, com luz quente e a parede de pastilhas.

Não use banco de imagens. Foto com rosto de paciente só com autorização.

## Componentes

- `Section`: faixa da página. `$tone` aceita `white`, `paper` e `honey`.
- `Split`: título à esquerda e conteúdo à direita no computador.
- `ButtonLink`: a ação principal. Um por seção.
- `TextLink`: ação secundária.
- `Mosaic`: só na abertura.

## Movimento

Só o sorriso, que aparece pastilha por pastilha ao abrir a página, e respostas a cliques. Nada de animação ao rolar. Respeite `prefers-reduced-motion`.

## Texto

- Quem fala é o Dr. Eliseu, em primeira pessoa: "eu ouço a sua história". Use "a gente" quando forem os dois.
- Evite palavras de empresa: "nossa equipe", "soluções", "excelência", "referência". Mostre o cuidado com um fato.
- Linguagem simples primeiro, termo técnico depois: "Tratamento de canal", com "Endodontia" embaixo.
- O botão diz o que acontece: "Agendar pelo WhatsApp".
- Não prometa resultado nem compare com outros dentistas. O Dr. Eliseu revisa todo texto, porque é a voz dele.

## Antes de publicar

Confira em 390, 820 e 1280px, sem rolagem lateral, e use o teclado para passar pelos links.
