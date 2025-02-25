import Image from "next/image";
import { AboutMe } from "./styles";

export function About() {
  return (
    <AboutMe id="sobre">
      <Image
        id="imgProfile"
        src={"/images/imgProfileExample.jpg"}
        alt="Imagem do profissional odontologico"
        width={400}
        height={380}
      ></Image>

      <div id="containerAbout">
        <h2 id="aboutTitle">Sobre mim</h2>
        <p tabIndex={0}>
        Eliseu Sousa do Amaral, registrado sob o CRO CE-CD-2354, é um profissional altamente qualificado e dedicado à promoção da saúde bucal. Com uma sólida formação acadêmica e experiência prática, Dr. Eliseu se destaca na realização de procedimentos odontológicos que vão desde a prevenção até tratamentos complexos, sempre priorizando o bem-estar e a satisfação de seus pacientes. Seu compromisso com a atualização constante e a adoção de técnicas inovadoras garantem um atendimento de excelência, refletindo sua paixão pela odontologia e seu respeito pela ética profissional.
        </p>
      </div>
    </AboutMe>
  );
}
