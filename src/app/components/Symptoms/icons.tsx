import { defaultTheme } from "@/app/styles/theme/default";
import { Crown, Screw, Tooth } from "../Implant/drawings";

const { color } = defaultTheme;

// Cada ícone ocupa um quadrado de 110 x 110. O que encosta na borda passa um pouco dela, para não abrir fresta no movimento.
export const ICON = "0 0 110 110";

/** Dente inteiro sobre o parafuso, dentro da gengiva. */
export function ImplantIcon() {
  return (
    <>
      <path d="M-5 50C14 60 32 53 55 53C78 53 96 60 115 50V120H-5Z" fill={color.gum} />
      <g transform="translate(55 4) scale(0.7)">
        <Screw id="icone" />
        <Crown />
      </g>
    </>
  );
}

const SMILE = "M14 38C30 33 42 37 55 39C68 37 80 33 96 38C95 68 78 88 55 88C32 88 15 68 14 38Z";

/** Sorriso com todos os dentes de cima. */
export function RehabilitationIcon() {
  return (
    <>
      <clipPath id="sorriso">
        <path d={SMILE} />
      </clipPath>
      <g clipPath="url(#sorriso)">
        <path d={SMILE} fill={color.ink} />
        <ellipse cx={55} cy={90} rx={25} ry={16} fill={color.gum} />
        <path d="M10 30H100V50C86 60 70 63 55 63C40 63 24 60 10 50Z" fill={color.white} />
        <path d="M55 36V64M42 36V63M68 36V63M30 34V60M80 34V60" stroke={color.sky} strokeWidth={2} />
      </g>
      <path d={SMILE} fill="none" stroke={color.gum} strokeWidth={6} strokeLinejoin="round" />
    </>
  );
}

// Prótese vista de frente. Cada dente vai de "left" a "right" e desce até "bottom".
const DENTURE = [
  { left: 10, right: 19, bottom: 76 },
  { left: 19, right: 30, bottom: 81 },
  { left: 30, right: 42, bottom: 84 },
  { left: 42, right: 55, bottom: 87 },
  { left: 55, right: 68, bottom: 87 },
  { left: 68, right: 80, bottom: 84 },
  { left: 80, right: 91, bottom: 81 },
  { left: 91, right: 100, bottom: 76 },
];

// A gengiva faz uma curva sobre cada dente.
const DENTURE_EDGE = DENTURE.map(({ left, right }) => `Q${(left + right) / 2} 48 ${right} 60`).join("");

/** Prótese vista de frente: base de gengiva e a fileira de dentes. */
export function ProsthesisIcon() {
  return (
    <>
      {DENTURE.map(({ left, right, bottom }) => (
        <path
          key={left}
          d={`M${left + 0.6} 45H${right - 0.6}V${bottom - 5}Q${right - 0.6} ${bottom} ${right - 4.5} ${bottom}H${left + 4.5}Q${left + 0.6} ${bottom} ${left + 0.6} ${bottom - 5}Z`}
          fill={left < 19 || right > 91 ? color.sky : color.white}
        />
      ))}
      <path d={`M10 60${DENTURE_EDGE}Q106 63 106 54C104 34 84 23 55 23C26 23 6 34 4 54Q4 63 10 60Z`} fill={color.gum} />
    </>
  );
}

/** Dente em corte, com o nervo em destaque. */
export function CanalIcon() {
  return (
    <g transform="translate(55 3) scale(0.7)">
      <Tooth />
      <path
        d="M-14 46C-16 35-8 31-5 38C-3 42 3 42 5 38C8 31 16 35 14 46C13 58 17 70 16 86C15.5 104 14.5 116 12.5 128C10.5 114 10 96 4 84C2 80-2 80-4 84C-10 96-10.5 114-12.5 128C-14.5 116-15.5 104-16 86C-17 70-13 58-14 46Z"
        fill={color.gum}
      />
    </g>
  );
}

const UPPER_TOOTH = "M-16 30V62C-17 78-14 90-7 91C-3 91.5 3 91.5 7 91C14 90 17 78 16 62V30Z";
const UPPER_SHADE = "M8 30C11 54 10 76 5 91.2L7 91C14 90 17 78 16 62V30Z";

/** Dentes de cima, com uma gota saindo da gengiva. */
export function GumIcon() {
  return (
    <>
      {[19, 55, 91].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d={UPPER_TOOTH} fill={color.white} />
          <path d={UPPER_SHADE} fill={color.sky} />
        </g>
      ))}
      <path d="M-5-10H115V50C110 50 108 54 109 56C105 42 77 42 73 58C69 42 41 42 37 58C33 42 5 42 1 56C2 54 0 50-5 50Z" fill={color.gum} />
      <path d="M53 52C53 60 46 63 46 69.5C46 74 49.5 77 53.5 77C57.5 77 61 74 61 69.5C61 63 54 60 53 52Z" fill={color.gum} />
    </>
  );
}

/** Dente com a cruz de cuidado médico, em uma cor só. */
export function SurgeryIcon() {
  return (
    <>
      <g transform="translate(49 3) scale(0.7)">
        <Tooth />
      </g>
      <circle cx={78} cy={76} r={24} fill={color.cobalt} />
      <circle cx={78} cy={76} r={20} fill={color.gum} />
      <path d="M74 64H82V72H90V80H82V88H74V80H66V72H74Z" fill={color.white} />
    </>
  );
}
