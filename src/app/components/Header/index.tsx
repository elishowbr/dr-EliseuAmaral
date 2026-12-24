import { Head } from "./styles";
import Image from "next/image";
import Logo from "@/../public/LogoHead.png";
import { useState, useEffect } from 'react';

export function Header() {

  const [isShrunk, setShrunk] = useState(false);
  const [isMenuOpen, setMenuOpen] = useState(false);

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

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  const closeMenu = () => setMenuOpen(false);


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
        <button
          type="button"
          className={`menuButton ${isMenuOpen ? 'open' : ''}`}
          aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isMenuOpen}
          aria-controls="menu"
          onClick={() => setMenuOpen(!isMenuOpen)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="menu" className={isMenuOpen ? 'open' : ''}>
          <a href="#especialidades" onClick={closeMenu}>Especialidades</a>
          <a href="#sobre" onClick={closeMenu}>Sobre</a>
          <a href="#slogan" onClick={closeMenu}>Objetivo</a>
          <a href="#duvidas" onClick={closeMenu}>Dúvidas</a>
          <a href="#contact" onClick={closeMenu}>Contato</a>
        </nav>
      </div>
    </Head>
  );
}
