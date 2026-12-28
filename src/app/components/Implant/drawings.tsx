import { defaultTheme } from "@/app/styles/theme/default";

const { color, silver, tooth } = defaultTheme;

type Tone = keyof typeof tooth;

// Cada cena tem 220 x 160. Os dentes são desenhados com o centro em x = 0 e a linha da gengiva em y = 66.
export const SCENE = "0 0 220 160";
const LEFT = 37;
const MIDDLE = 110;
const RIGHT = 183;

const CROWN =
  "M-23 69C-29 58-34 42-33 28C-32 14-24 7-15 9C-9 10.5-5 14 0 14C5 14 9 10.5 15 9C24 7 32 14 33 28C34 42 29 58 23 69C15 76 7 72 0 72C-7 72-15 76-23 69Z";
const CROWN_SHADE = "M22.7 9.6C28.2 11.8 32.3 18.2 33 28C34 42 29 58 23 69C19 72.4 15 73.3 11 73.3C22 60 28 34 22.7 9.6Z";
const ROOTS =
  "M-24 64C-26 88-23 116-17 135C-15 142-8 141-8 133C-8 115-6 101 0 96C6 101 8 115 8 133C8 141 15 142 17 135C23 116 26 88 24 64Z";
const TOOTH =
  "M-23 69C-29 58-34 42-33 28C-32 14-24 7-15 9C-9 10.5-5 14 0 14C5 14 9 10.5 15 9C24 7 32 14 33 28C34 42 29 58 23 69C25 92 22 118 17 135C15 142 8 141 8 133C8 115 6 101 0 96C-6 101-8 115-8 133C-8 141-15 142-17 135C-22 118-25 92-23 69Z";

/** "crease" é a curva da mordida. Ela sai quando o dente fica de cabeça para baixo, porque vira uma boca triste. */
export function Crown({ crease = true, tone = "onDark" }: { crease?: boolean; tone?: Tone }) {
  const fill = tooth[tone];

  return (
    <g>
      <path d={CROWN} fill={fill.crown} />
      <path d={CROWN_SHADE} fill={fill.shade} />
      {crease && (
        <path d="M-11 21C-6 25-3 25.5 0 25.5C3 25.5 6 25 11 21" fill="none" stroke={fill.crease} strokeWidth={2.4} strokeLinecap="round" />
      )}
    </g>
  );
}

export function Tooth({ tone = "onDark" }: { tone?: Tone }) {
  const fill = tooth[tone];

  return (
    <g>
      <path d={ROOTS} fill={fill.root} />
      <path d="M13 72C15 94 14 116 11.5 138C14 139.5 16 138.5 17 135C23 116 26 88 24 64Z" fill={fill.shade} />
      <Crown tone={tone} />
    </g>
  );
}

/** Gengiva com os dois dentes vizinhos. No meio fica o lugar do dente que falta. */
export function Jaw() {
  return (
    <>
      <path
        d={`M0 61C8 71 20 74 ${LEFT} 74C54 74 66 71 73.5 60C80 68 92 70 ${MIDDLE} 70C128 70 140 68 146.5 60C154 71 166 74 ${RIGHT} 74C200 74 212 71 220 61V160H0Z`}
        fill={color.gum}
      />
      <At x={LEFT}><Tooth /></At>
      <At x={RIGHT}><Tooth /></At>
    </>
  );
}

function At({ x, children }: { x: number; children: React.ReactNode }) {
  return <g transform={`translate(${x} 0)`}>{children}</g>;
}

/** Centraliza uma peça no lugar do dente que falta. */
export function Middle({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <At x={MIDDLE}>
      <g className={className}>{children}</g>
    </At>
  );
}

/** Contorno tracejado de onde estava o dente inteiro, ou só a coroa. */
export function Outline({ part }: { part: "tooth" | "crown" }) {
  const shape = part === "tooth" ? TOOTH : CROWN;
  const clip = `contorno-${part}`;

  // O recorte deixa o traço só do lado de dentro, para sumir atrás da peça quando ela está no lugar.
  return (
    <>
      <clipPath id={clip}>
        <path d={shape} />
      </clipPath>
      <path
        d={shape}
        clipPath={`url(#${clip})`}
        fill={color.ink}
        stroke={color.outline}
        strokeWidth={3.4}
        strokeDasharray="4 3.5"
      />
    </>
  );
}

// Perfil do parafuso: sete voltas de rosca que afinam até a ponta.
const THREADS = 7;
const THREAD_TOP = 76;
const THREAD_STEP = 8;

function threadSide(side: 1 | -1) {
  return Array.from({ length: THREADS }, (_, index) => {
    const outer = 16 - index * 1.1;
    const inner = outer - 4;
    // O lado direito desce meia volta, o que inclina a rosca.
    const y = THREAD_TOP + index * THREAD_STEP + (side === 1 ? 2.5 : 0);
    return [
      [side * inner, y],
      [side * outer, y + 3],
      [side * outer, y + 4.6],
      [side * inner, y + 7.4],
    ];
  }).flat();
}

const toPath = (points: number[][]) => points.map(([x, y]) => `L${x.toFixed(1)} ${y.toFixed(1)}`).join("");

const BODY = `M-14.5 65H14.5V71L12 75${toPath(threadSide(1))}L4 138Q0 141.5-4 138${toPath(threadSide(-1).reverse())}L-12 75L-14.5 71Z`;

/** Parafuso de titânio. "id" separa o recorte de cada cena, e "shines" dá a ele um brilho próprio. */
export function Screw({ id, shines = false }: { id: string; shines?: boolean }) {
  const clip = `parafuso-${id}`;

  return (
    <>
      <clipPath id={clip}>
        <path d={BODY} />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <rect x={-18} y={60} width={36} height={84} fill={silver.base} />
        <rect x={5} y={60} width={13} height={84} fill={silver.shade} />
        <rect x={-8} y={60} width={5} height={84} fill={silver.light} />
        {Array.from({ length: THREADS }, (_, index) => {
          const y = THREAD_TOP + index * THREAD_STEP;
          return <path key={index} d={`M-17 ${y - 0.8}L17 ${y + 1.8}`} stroke={silver.shade} strokeWidth={1.6} />;
        })}
        <path d="M-14.5 72H14.5" stroke={silver.shade} strokeWidth={1.4} />
        {shines && <path className="shine" d="M-12 58H4L-6 146H-22Z" fill={color.white} />}
      </g>
    </>
  );
}

// O branco não aparece sobre a coroa branca: ali o reflexo é azul claro, e volta a ser branco na sombra e no parafuso.
const GLEAMS = [
  { id: "parafuso", shape: BODY, fill: color.white },
  { id: "dente", shape: CROWN, fill: color.sky },
  { id: "sombra", shape: CROWN_SHADE, fill: color.white },
];

/** Reflexo único que atravessa a coroa e o parafuso juntos. */
export function Gleam() {
  return GLEAMS.map(({ id, shape, fill }) => (
    <g key={id} clipPath={`url(#reflexo-${id})`}>
      <clipPath id={`reflexo-${id}`}>
        <path d={shape} />
      </clipPath>
      <path className="gleam" d="M6 0H24L-6 146H-24Z" fill={fill} />
    </g>
  ));
}
