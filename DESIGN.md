# Design system: Pastilha

Leia antes de mudar qualquer coisa visual no site.

## A ideia

Um consultório de família, com duas pessoas: o Dr. Eliseu, único dentista, e quem o auxilia em tudo. Quem chega precisa sentir que vai ser recebido por eles, pelo nome, e não por uma empresa. Se uma parte do site serviria para uma rede de clínicas, ela está errada.

O visual vem da parede de pastilhas azuis do consultório: blocos retos, cor chapada, junta fina entre eles e muito branco em volta. A paleta é azul, sem fundo bege ou amarelo (testado e recusado). O acolhimento vem do texto e das fotos. O sorriso do logo aparece uma única vez, em pastilhas, sobre a foto da abertura. É o elemento marcante, então o resto fica quieto.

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
| `cobalt` | `#1c3fa8` | Cor principal: abertura, botões, uma pastilha de destaque por grupo |
| `ink` | `#101c47` | Texto e rodapé |
| `sky` | `#a9c1f5` | Segunda pastilha de destaque |
| `ice`, `mist` | `#e4ebfb`, `#eef2fc` | Pastilhas e fundos claros |
| `onDark` | `#c9d7ff` | Texto secundário sobre `cobalt` ou `ink` |
| `whatsapp` | `#1b7a47` | Só no botão fixo do celular |

`cobaltDark` e `cobaltLight` existem só para variar as pastilhas da abertura. Alterne o fundo das seções entre `white` e `mist`, com no máximo uma faixa `cobalt` além da abertura.

## Letra

Onest em tudo. Título em 800, subtítulo e botão em 700, menu em 500, texto em 400. Nada abaixo de 0,85rem. Texto corrido alinhado à esquerda, nunca justificado, com até 65 caracteres por linha.

## Forma

- Botões têm canto de 4px. Pastilhas, fotos e blocos têm canto reto.
- Blocos do mesmo grupo ficam separados por `grout` (4px), como a junta da parede.
- Sem sombra, degradê ou borda decorativa.

## Fotos

Gente antes de equipamento. Em ordem de prioridade:

1. Os dois juntos no consultório, sorrindo e sem máscara. Entra em "Aqui somos só dois".
2. O Dr. Eliseu de rosto à mostra, conversando. Entra na abertura.
3. O consultório arrumado, com a parede de pastilhas.

Não use banco de imagens. Foto com rosto de paciente só com autorização.

## Componentes

- `Section`: faixa da página. `$tone` aceita `white`, `mist` e `cobalt`.
- `Split`: título à esquerda e conteúdo à direita no computador.
- `ButtonLink`: a ação principal. Um por seção. `$variant="light"` sobre `cobalt`.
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
