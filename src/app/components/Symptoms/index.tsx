import { whatsappUrl } from "@/app/lib/contact";
import { columnOf, move, useReveal } from "@/app/lib/motion";
import { defaultTheme } from "@/app/styles/theme/default";
import { TILE, eachTile, tileBox } from "../Tiles";
import { Lead } from "../ui";
import { Veil, lift } from "../Veil";
import { CanalIcon, GumIcon, ICON, ImplantIcon, ProsthesisIcon, RehabilitationIcon, SurgeryIcon } from "./icons";
import { SymptomsSection } from "./styles";

const { color, wall } = defaultTheme;

const VEIL_COLORS = [wall[0], wall[2], wall[0], wall[5]];

// Canto que aparece ao passar o mouse no cartão, a partir do alto à direita. A rosa entra por último.
const CORNER = ["ssfs", ".sgs", "..fs", "...s"];
const CORNER_COLORS: Record<string, string> = { s: color.sky, f: color.frost, g: color.gum };

const symptoms = [
  {
    title: "Perdi um dente",
    treatment: "Implantodontia",
    Icon: ImplantIcon,
    text: "Eu fixo no osso um pequeno parafuso de titânio, que faz o papel da raiz. Em cima dele vai uma coroa que imita o dente natural.",
    message: "Olá! Perdi um dente e gostaria de agendar uma avaliação.",
  },
  {
    title: "Mastigar ou falar ficou difícil",
    treatment: "Reabilitação oral",
    Icon: RehabilitationIcon,
    text: "Para quem perdeu vários dentes, tem dentes muito gastos ou problema na mordida. Costuma juntar mais de um procedimento.",
    message: "Olá! Mastigar ou falar ficou difícil e gostaria de agendar uma avaliação.",
  },
  {
    title: "Preciso de uma prótese",
    treatment: "Próteses",
    Icon: ProsthesisIcon,
    text: "Ficam no lugar dos dentes que você perdeu e ajudam a mastigar e a sorrir. Existe mais de um tipo, e o indicado depende do seu caso.",
    message: "Olá! Preciso de uma prótese e gostaria de agendar uma avaliação.",
  },
  {
    title: "Meu dente dói por dentro",
    treatment: "Endodontia",
    Icon: CanalIcon,
    text: "É o tratamento de canal. Cuida do nervo do dente quando uma cárie funda, uma pancada ou uma fratura causou inflamação ou infecção.",
    message: "Olá! Meu dente dói por dentro e gostaria de agendar uma avaliação.",
  },
  {
    title: "Minha gengiva sangra",
    treatment: "Periodontia",
    Icon: GumIcon,
    text: "Trata a gengiva e o osso que segura os dentes. Sem cuidado, a gengivite e a periodontite podem levar à perda do dente.",
    message: "Olá! Minha gengiva sangra e gostaria de agendar uma avaliação.",
  },
  {
    title: "Preciso de uma cirurgia",
    treatment: "Cirurgias",
    Icon: SurgeryIcon,
    text: "Para corrigir, reparar ou prevenir um problema, quando o caso pede uma intervenção maior.",
    message: "Olá! Preciso de uma cirurgia e gostaria de agendar uma avaliação.",
  },
];

function Corner() {
  return (
    <svg className="corner" viewBox={`0 0 ${CORNER.length * TILE} ${CORNER.length * TILE}`} aria-hidden="true">
      {eachTile(CORNER).map(({ key, column, row }) => {
        const fromCorner = CORNER.length - 1 - column + row;
        const delay = fromCorner * 45 + (key === "g" ? 220 : 0);

        return (
          <rect
            key={`${column}-${row}`}
            {...tileBox(column, row, 1.4)}
            fill={CORNER_COLORS[key]}
            style={{ transitionDelay: `${delay}ms` }}
          />
        );
      })}
    </svg>
  );
}

/** O cartão sobe e, em seguida, as pastilhas soltam o ícone. */
function revealCard(card: HTMLElement) {
  const delay = columnOf(card) * 90;
  const veil = card.querySelector<SVGSVGElement>(".veil");

  return [
    move(card, [{ opacity: 0, transform: "translateY(28px)" }, { opacity: 1, transform: "none" }], { duration: 650, delay }),
    ...(veil ? lift(veil, { delay: delay + 260, step: 55, duration: 260 }) : []),
  ];
}

export function Symptoms() {
  const list = useReveal<HTMLUListElement>("li", revealCard);

  return (
    <SymptomsSection id="especialidades">
      <h2>O que você está sentindo?</h2>
      <Lead>Escolha a frase mais parecida com o seu caso.</Lead>

      <ul ref={list}>
        {symptoms.map((item) => (
          <li key={item.title}>
            <a href={whatsappUrl(item.message)} target="_blank" rel="noopener">
              <Corner />
              <span className="icon">
                <svg className="drawing" viewBox={ICON} aria-hidden="true">
                  <item.Icon />
                </svg>
                <Veil columns={5} rows={5} colors={VEIL_COLORS} />
              </span>
              <h3>{item.title}</h3>
              <p>
                <strong>{item.treatment}.</strong> {item.text}
              </p>
              <span className="action">Falar no WhatsApp</span>
            </a>
          </li>
        ))}
      </ul>
    </SymptomsSection>
  );
}
