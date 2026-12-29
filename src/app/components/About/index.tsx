import { columnOf, move, useReveal } from "@/app/lib/motion";
import { defaultTheme } from "@/app/styles/theme/default";
import { AboutMe } from "./styles";
import { Gallery } from "../Gallery";
import { Couple } from "../Logo";
import { Lead } from "../ui";

const { ease } = defaultTheme;

const milestones = [
  {
    year: "1990",
    text: "Me formei em Odontologia pela Universidade Federal do Ceará. Comecei a carreira em Russas, pela FAE, do Ministério da Educação.",
  },
  {
    year: "1994",
    text: "Entrei por concurso público no Ministério da Saúde, na FUNASA. Também fui dentista concursado em Caucaia e Beberibe.",
  },
  {
    year: "Hoje",
    text: "Atendo na minha clínica, como especialista em Implantodontia, e coordeno equipes de saúde bucal em áreas indígenas do Ceará e do Piauí.",
  },
];

/** A pastilha encaixa e a linha corre a partir dela até o próximo ano. */
function revealMilestone(item: HTMLElement) {
  const delay = columnOf(item) * 420;

  return [
    move(item, [{ transform: "scale(0)" }, { transform: "none" }], { pseudoElement: "::after", duration: 420, delay, easing: ease.spring }),
    move(item, [{ transform: "scaleX(0)" }, { transform: "none" }], { pseudoElement: "::before", duration: 560, delay: delay + 120 }),
  ];
}

export function About() {
  const timeline = useReveal<HTMLUListElement>("li", revealMilestone);

  return (
    <AboutMe id="sobre">
      <Gallery />

      <div className="aboutText">
        <h2>Mais de 35 anos cuidando de gente no Ceará</h2>
        <Lead>
          Aqui somos só dois: eu, que sou o dentista, e a Jade, que me ajuda em tudo o que eu preciso. Somos família, e é assim que a gente gosta de receber você.
        </Lead>
        <Lead>
          Antes de olhar a sua boca, quero saber como você está, como é a sua rotina e o que espera do tratamento.
        </Lead>
        <div className="signature">
          <Couple size={64} />
          <p>
            <strong>Jade e Dr. Eliseu</strong>
            Juntos no consultório e&nbsp;em&nbsp;casa
          </p>
        </div>

        <details>
          <summary>Ler a minha trajetória completa</summary>

          <h3>Como comecei</h3>
          <p>Me formei pela <strong>Universidade Federal do Ceará</strong> em <strong>janeiro de 1990</strong>. Comecei na odontologia querendo contribuir para a saúde e o bem-estar das pessoas.</p>

          <p>Minha carreira começou na <strong>Fundação de Assistência ao Educando (FAE)</strong>, do <strong>Ministério da Educação</strong>, na Prefeitura Municipal de Russas. Depois fui dentista concursado nas prefeituras de Caucaia e Beberibe.</p>

          <p>Em <strong>1994</strong>, entrei por concurso público no <strong>Ministério da Saúde</strong>, na <strong>Fundação Nacional de Saúde (FUNASA)</strong>. Hoje tenho a honra de coordenar equipes de saúde bucal em áreas indígenas do Ceará e do Piauí, um trabalho que me ensina muito sobre saúde comunitária.</p>

          <h3>A minha clínica</h3>
          <p>Além do serviço público, mantenho a minha clínica particular. Nela atendo como especialista em <strong>Implantodontia</strong> e faço a reabilitação oral dos meus pacientes.</p>

          <h3>Como eu atendo</h3>
          <p>Acredito que o <strong>cuidado com os dentes deve ir além da estética e da função</strong>, porque ele faz parte da saúde da pessoa inteira.</p>

          <p>Por isso, em cada atendimento, levo em conta o corpo, a cabeça e a vida que a pessoa leva fora do consultório.</p>

          <h3>O que eu busco</h3>
          <p>Além de fazer a reabilitação oral, acompanho as condições de saúde de cada paciente. O que eu busco é que o tratamento <strong>melhore a qualidade de vida</strong> de quem confia em mim.</p>
        </details>
      </div>

      <ul ref={timeline} className="milestones">
        {milestones.map((item) => (
          <li key={item.year}>
            <h3>{item.year}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ul>
    </AboutMe>
  );
}
