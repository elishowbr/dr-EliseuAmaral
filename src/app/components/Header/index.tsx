import { Head } from "./styles";
import Image from "next/image";
import Logo from "@/../public/LogoHead.png";
import { useState, useEffect } from 'react';

export function Header() {

  const [isShrunk, setShrunk] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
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
          <a href="#slogan">Objetivo</a>
          <a href="#contact">Contato</a>
        </nav>
      </div>
    </Head>
  );
}
