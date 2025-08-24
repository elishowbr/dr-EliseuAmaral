import { Head, WhatsappButton } from "./styles";
import Image from "next/image";
import Logo from "@/../public/LogoHead.png";
import { useState, useEffect } from 'react';

export function Header() {

  const [isShrunk, setShrunk] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 5) {
        setShrunk(true);
      } else {
        setShrunk(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);


  return (
    <Head>
      <div className={`logo ${isShrunk ? 'encolhe' : ''}`}>
        <Image src={Logo} alt="Logo" id="logoIcon" />
        <a href="#">
          <div className="logoInfo">
            <p>Dr.</p>
            <h1>Eliseu Amaral</h1>
            <p>CRO-CE 2354</p>
          </div>
        </a>
      </div>

      <div className="headerInfo">
        <nav>
          <a href="#especialidades">Especialidades</a>
          <a href="#sobre">Sobre</a>
          <a href="#contact">Contato</a>
        </nav>

        <WhatsappButton
          id="wppContact"
          target="_blank"
          $text={'Fale conosco'}
          href="https://wa.me/85988989216?text=Olá!%20Gostaria%20de%20agendar%20uma%20avaliação!"
          aria-label="ContatoWhatsapp"
        />
      </div>
    </Head>
  );
}
