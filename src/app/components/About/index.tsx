import Image from "next/image";
import { AboutMe } from "./styles";
import { Lead } from "../ui";

export function About() {
  return (
    <AboutMe id="sobre">
      <div className="aboutPhoto">
        <Image
          src="/images/saiba-mais.jpg"
          alt="Consultório do Dr. Eliseu Amaral, com a cadeira e os equipamentos de atendimento"
          width={600}
          height={300}
        />
      </div>

      <div className="aboutText">
        <h2>Sobre mim</h2>
        <Lead>
          Não separo o dente da pessoa. Cada atendimento considera a sua saúde, a sua rotina e o que você espera do tratamento.
        </Lead>

        <dl>
          <div>
            <dt>1990</dt>
            <dd>Formatura em Odontologia pela Universidade Federal do Ceará.</dd>
          </div>
          <div>
            <dt>1994</dt>
            <dd>Ingresso por concurso no Ministério da Saúde, atuando na FUNASA.</dd>
          </div>
          <div>
            <dt>Hoje</dt>
            <dd>Clínica particular com foco em implantodontia e coordenação de equipes de saúde bucal em áreas indígenas do Ceará e do Piauí.</dd>
          </div>
        </dl>

        <details>
          <summary>Ler a trajetória completa</summary>

          <h3>Formação e Trajetória Profissional</h3>
          <p>Formado pela <strong>Universidade Federal do Ceará</strong> em <strong>Janeiro de 1990</strong>, iniciei minha jornada na odontologia com um propósito claro: contribuir para a saúde e o bem-estar das pessoas através de cuidados odontológicos de excelência.</p>

          <p>Minha carreira começou na <strong>Fundação de Assistência ao Educando (FAE)</strong> do <strong>Ministério da Educação</strong>, na Prefeitura Municipal de Russas. Essa experiência se expandiu quando assumi cargos como dentista concursado nas prefeituras de Caucaia e Beberibe, ampliando minha atuação pelo estado do Ceará.</p>

          <p>Um marco importante veio em <strong>1994</strong>, quando ingressei por concurso público no <strong>Ministério da Saúde</strong>, atuando na <strong>Fundação Nacional de Saúde (FUNASA)</strong>. Hoje, tenho a honra de coordenar equipes de saúde bucal em áreas indígenas nos estados do Ceará e Piauí, uma experiência que enriquece profundamente minha visão sobre saúde comunitária.</p>

          <h3>Especialização e Clínica Privada</h3>
          <p>Paralelamente ao serviço público, mantenho minha clínica privada onde atuo como especialista em <strong>Implantodontia.</strong> Esta especialidade me permite oferecer soluções modernas e eficazes para a reabilitação oral dos meus pacientes.</p>

          <h3>Filosofia de Atendimento</h3>
          <p>Minha abordagem à odontologia transcende o tratamento convencional. Acredito firmemente que o <strong>cuidado odontológico deve ir além da estética e da funcionalidade</strong>, representando um aspecto fundamental da saúde integral.</p>

          <p>Para mim, é impossível separar o ser humano de seu contexto biológico, psicológico e social. Esta <strong>visão holística</strong> guia cada atendimento, buscando harmonia entre todos estes aspectos na vida do paciente.</p>

          <h3>Meu objetivo</h3>
          <p>Minha atuação vai além da reabilitação oral: envolve o acompanhamento completo das condições de saúde, sempre em busca de resultados que efetivamente <strong>melhorem a qualidade de vida</strong> de cada pessoa que confia em meus cuidados.</p>
        </details>
      </div>
    </AboutMe>
  );
}
