import { useState } from "react";
import { Main } from "./styles";
import { whatsappUrl } from "@/app/lib/contact";
import Image from "next/image";

const especialidades = [
  {
    id : "implantodontia",
    name: "Implantodontia",
    pathIcon: "/icons/implantIcon.png",
    alt: "ImplantodontiaIcon",
    exampleImg : "/images/Implantodontia.jpg",
    descricao:
      "A implantodontia é a especialidade responsável pela reabilitação de pacientes que perderam um ou mais dentes, utilizando pequenos parafusos de titânio fixados no osso da mandíbula ou maxila, substituindo o dente perdido, e sobre ele é colocada uma coroa protética que imita um dente natural.",
  },
  {
    id : "reabilitacao",
    name: "Reabilitação Oral",
    pathIcon: "/icons/rehabIcon.png",
    alt: "Reabilitação Oral Icon",
    exampleImg : "/images/Reabilitacao.jpg",
    descricao:
      "A reabilitação oral é um conjunto de procedimentos odontológicos que restauram a função, a saúde e a estética do sorriso. É indicada para pacientes que apresentam perdas dentárias, desgastes severos, problemas na mordida ou dificuldades na fala e mastigação.",
  },
  {
    id : "proteses",
    name: "Próteses",
    pathIcon: "/icons/prothesisIcon.png",
    alt: "Próteses Icon",
    exampleImg : "/images/proteses.jpg",
    descricao:
      "A especialidade de próteses dentárias foca na substituição de dentes perdidos, devolvendo estética e funcionalidade ao sorriso. Existem diferentes tipos de próteses, cada uma indicada para um caso específico.",
  },
  {
    id : "cirurgias",
    name: "Cirurgias",
    pathIcon: "/icons/surgeryIcon.png",
    alt: "Cirurgias Icon",
    exampleImg : "/images/Cirurgia.jpg",
    descricao:
      "A cirurgia odontológica abrange diversos procedimentos que exigem intervenções mais complexas para a saúde bucal. Essas cirurgias podem ser corretivas, reparadoras ou preventivas.",
  },
  {
    id : "endodontia",
    name: "Endodontia",
    pathIcon: "/icons/endoIcon.png",
    alt: "Endodontia Icon",
    exampleImg : "/images/endodontia.jpg",
    descricao:
      "A endodontia é a área da odontologia responsável pelo tratamento da polpa dentária (nervo do dente). O procedimento mais comum dessa especialidade é o tratamento de canal, indicado quando a polpa dentária está infeccionada ou inflamada devido a cáries profundas, traumas ou fraturas.",
  },
  {
    id : "periodontia",
    name: "Periodontia",
    pathIcon: "/icons/periIcon.png",
    alt: "Periodontia Icon",
    exampleImg : "/images/periodontia.jpg",
    descricao:
      "A periodontia é a especialidade que trata das doenças gengivais e do suporte ósseo dos dentes. Doenças periodontais, como gengivite e periodontite, podem levar à perda dentária se não forem tratadas adequadamente.",
  }
];

// Começa em Cirurgias porque a foto não destaca o rosto de nenhum paciente.
const especialidadeInicial = especialidades.find((item) => item.id === "cirurgias") ?? especialidades[0];

export function Especialidades() {
  const [select, setSelect] = useState(especialidadeInicial);

  return (
    <Main id="especialidades">
      <h2>Especialidades e Serviços</h2>
      <section className="servicos">

        <ul className="specialtys">
          {especialidades.map((item, index) => {
            return (
              <li key={index}>
                <button
                  type="button"
                  id={item.id}
                  className="specialtyitem"
                  aria-pressed={select.id === item.id}
                  onClick={() => setSelect(item)}
                >
                  <Image src={item.pathIcon} alt="" width={50} height={50} />
                  <span>{item.name}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <article className="card">

          <Image
            src={select.exampleImg}
            alt={select.alt}
            id="imgCard"
            width={600}
            height={300}
          />

          <div id="textCard">
            <h3 id="titleCard">{select.name}</h3>
            <p>{select.descricao}</p>
            <a
              href={whatsappUrl(`Olá! Gostaria de saber mais sobre ${select.name}.`)}
              target="_blank"
              rel="noopener"
            >
              Perguntar sobre {select.name}
            </a>
          </div>

        </article>
      </section>
    </Main>
  );
}
