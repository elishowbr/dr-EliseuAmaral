import { defaultTheme } from "@/app/styles/theme/default";
import { Crown, Screw, Tooth } from "../Implant/drawings";

const { color, tooth } = defaultTheme;

// Os ícones ficam soltos no fundo claro do cartão. O recorte começa em 4, para o desenho alinhar com o texto de baixo.
export const ICON = "4 0 110 110";

/** Dente inteiro sobre o parafuso, dentro da gengiva. */
export function ImplantIcon() {
  return (
    <>
      <path d="M4 57C4 50 11 49 17 51C30 55 42 53 55 53C68 53 80 55 93 51C99 49 106 50 106 57V93Q106 107 92 107H18Q4 107 4 93Z" fill={color.gum} />
      <g transform="translate(55 4) scale(0.7)">
        <Screw id="icone" />
        <Crown tone="onLight" />
      </g>
    </>
  );
}

const LIPS = "M5 45C18 33 36 24 47 25.5C51 26 53 28.5 55 28.5C57 28.5 59 26 63 25.5C74 24 92 33 105 45C98 76 78 94 55 94C32 94 12 76 5 45Z";
const MOUTH = "M15 46C30 40 43 38.5 55 39.5C67 38.5 80 40 95 46C88 69 73 82 55 82C37 82 22 69 15 46Z";

/** Boca aberta, com todos os dentes de cima. */
export function RehabilitationIcon() {
  return (
    <g transform="translate(0 -2)">
      <path d={LIPS} fill={color.gum} />
      <clipPath id="sorriso">
        <path d={MOUTH} />
      </clipPath>
      <g clipPath="url(#sorriso)">
        <path d={MOUTH} fill={color.ink} />
        <path d="M8 36H102V50C90 61 73 66 55 66C37 66 20 61 8 50Z" fill={color.white} />
        <path d="M55 36V67M41 36V66M69 36V66M28.5 36V62M81.5 36V62" stroke={color.sky} strokeWidth={2} />
      </g>
      <ellipse cx={55} cy={82} rx={20} ry={9} fill={color.gum} />
    </g>
  );
}

// Metade esquerda da prótese, do fundo para a frente. A direita é o espelho dela.
const DENTURE = [
  { x: 22.1, y: 85.9, angle: -100.8, width: 17.6, height: 20 },
  { x: 20.3, y: 64.9, angle: -88.2, width: 16.6, height: 19 },
  { x: 23.5, y: 47.1, angle: -70, width: 12.6, height: 17 },
  { x: 31.9, y: 33.8, angle: -44.3, width: 12, height: 16 },
  { x: 46.2, y: 26, angle: -13.2, width: 14, height: 16 },
];

const DENTURE_TEETH = [...DENTURE, ...DENTURE.map((tooth) => ({ ...tooth, x: 110 - tooth.x, angle: -tooth.angle }))];

/** Prótese vista por dentro: base de gengiva e os dentes em volta do arco. */
export function ProsthesisIcon() {
  return (
    <g transform="translate(-5.5 -5) scale(1.1)">
      <path
        d="M17 93C10 44 26 20 55 20C84 20 100 44 93 93C92 101 80 101 78 93C75 73 68 64 55 64C42 64 35 73 32 93C30 101 18 101 17 93Z"
        fill={color.gum}
      />
      {DENTURE_TEETH.map(({ x, y, angle, width, height }) => (
        <g key={`${x} ${y}`} transform={`translate(${x} ${y}) rotate(${angle})`}>
          {/* A sombra aparece do lado de dentro do arco. */}
          <rect x={-width / 2} y={-height / 2} width={width} height={height} rx={5.5} fill={tooth.onLight.shade} />
          <rect x={-width / 2} y={-height / 2} width={width} height={height - 4} rx={5} fill={tooth.onLight.crown} />
        </g>
      ))}
    </g>
  );
}

/** Dente em corte, com o nervo em destaque e sinais de dor em volta. */
export function CanalIcon() {
  return (
    <g transform="translate(-5.5 -6) scale(1.1)">
      <g transform="translate(55 3) scale(0.7)">
        <Tooth tone="onLight" />
        <path
          d="M-14 46C-16 35-8 31-5 38C-3 42 3 42 5 38C8 31 16 35 14 46C13 58 17 70 16 86C15.5 104 14.5 116 12.5 128C10.5 114 10 96 4 84C2 80-2 80-4 84C-10 96-10.5 114-12.5 128C-14.5 116-15.5 104-16 86C-17 70-13 58-14 46Z"
          fill={color.gum}
        />
      </g>
      <path
        d="M18 24L25 29M12 43H21M18 62L25 57M92 24L85 29M98 43H89M92 62L85 57"
        stroke={color.gum}
        strokeWidth={4}
        strokeLinecap="round"
      />
    </g>
  );
}

/** Dente de cima com a gengiva inchada dos dois lados e uma gota caindo dela. */
export function GumIcon() {
  return (
    <>
      <g transform="translate(50 105) scale(0.78 -1)">
        <Crown crease={false} tone="onLight" />
      </g>
      <path
        d="M4 17Q4 3 18 3H92Q106 3 106 17V47C106 57 97 62 88 62C81 62 77.5 58 75.5 53C71 42 62 38 50 38C38 38 29 42 24.5 53C22.5 58 19 62 14 62C7 62 4 56 4 48Z"
        fill={color.gum}
      />
      <path
        d="M0-12C1-5 8-1 8 6C8 11 4.5 14 0 14C-4.5 14-8 11-8 6C-8-1-1-5 0-12Z"
        transform="translate(89 87)"
        fill={color.gum}
      />
    </>
  );
}

/** Siso inclinado embaixo da gengiva, ao lado de um dente no lugar. */
export function SurgeryIcon() {
  return (
    <>
      <path d="M4 56C4 50 9 50 15 51.5C32 55 48 50 59 45C70 40 84 39 95 41C103 42.5 106 47 106 54V93Q106 107 92 107H18Q4 107 4 93Z" fill={color.gum} />
      <g transform="translate(28 7) scale(0.64)">
        <Tooth tone="onLight" />
      </g>
      <g transform="translate(75 77) rotate(-45) scale(0.45) translate(0 -72)">
        <Tooth tone="onLight" />
      </g>
    </>
  );
}
