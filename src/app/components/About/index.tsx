import Image from "next/image";
import { AboutMe } from "./styles";

export function About() {
  return (
    <AboutMe id="sobre">
      <Image
        id="imgProfile"
        src={"/images/imgProfileExample.jpg"}
        alt="Imagem do profissional odontologico"
        width={440}
        height={418}
      ></Image>

      <div id="containerAbout">
        <h2 id="aboutTitle">Sobre mim</h2>

        <h3>Formação e Trajetória Profissional</h3>
        <p  tabIndex={0}>Formado pela <strong>Universidade Federal do Ceará</strong> em <strong>Janeiro de 1990</strong>, iniciei minha jornada na odontologia com um propósito claro: contribuir para a saúde e o bem-estar das pessoas através de cuidados odontológicos de excelência.</p>

        <p>Minha carreira começou na <strong>Fundação de Assistência ao Educando (FAE)</strong> do <strong>Ministério da Educação</strong>, na Prefeitura Municipal de Russas. Essa experiência se expandiu quando assumi cargos como dentista concursado nas prefeituras de Caucaia e Beberibe, ampliando minha atuação pelo estado do Ceará.</p>

        <p>Um marco importante veio em <strong>1994</strong>, quando ingressei por concurso público no <strong>Ministério da Saúde</strong>, atuando na <strong>Fundação Nacional de Saúde (FUNASA)</strong>. Hoje, tenho a honra de coordenar equipes de saúde bucal em áreas indígenas nos estados do Ceará e Piauí, uma experiência que enriquece profundamente minha visão sobre saúde comunitária.</p>

        <h3>Especialização e Clínica Privada</h3>
        <p  tabIndex={0}>Paralelamente ao serviço público, mantenho minha clínica privada onde atuo como especialista em <strong>Implantodontia.</strong> Esta especialidade me permite oferecer soluções modernas e eficazes para a reabilitação oral dos meus pacientes.</p>

        <h3>Filosofia de Atendimento</h3>
        <p tabIndex={0}>Minha abordagem à odontologia transcende o tratamento convencional. Acredito firmemente que o <strong>cuidado odontológico deve ir além da estética e da funcionalidade</strong>, representando um aspecto fundamental da saúde integral.</p>

        <p>Para mim, é impossível separar o ser humano de seu contexto biológico, psicológico e social. Esta <strong>visão holística</strong> guia cada atendimento, buscando harmonia entre todos estes aspectos na vida do paciente.</p>
      </div>
    </AboutMe>
  );
}
