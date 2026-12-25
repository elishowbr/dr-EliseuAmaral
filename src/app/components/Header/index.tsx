import { Head } from "./styles";
import Image from "next/image";
import Logo from "@/../public/LogoHead.png";
import { useState, useEffect } from "react";
import { ButtonLink } from "../ui";
import { WHATSAPP_URL } from "@/app/lib/contact";

const links = [
  { href: "#sobre", label: "Quem somos" },
  { href: "#primeira-consulta", label: "Primeira consulta" },
  { href: "#especialidades", label: "Tratamentos" },
  { href: "#duvidas", label: "Dúvidas" },
  { href: "#contact", label: "Contato" },
];

export function Header() {
  const [isMenuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  return (
    <Head>
      <a className="brand" href="#inicio">
        <Image src={Logo} alt="" width={46} height={46} />
        <span>
          <strong>Dr. Eliseu Amaral</strong>
          <small>Cirurgião-dentista, CRO-CE 2354</small>
        </span>
      </a>

      <nav id="menu" className={isMenuOpen ? "open" : ""}>
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
            {link.label}
          </a>
        ))}
      </nav>

      <ButtonLink className="cta" href={WHATSAPP_URL} target="_blank" rel="noopener">
        Agendar
      </ButtonLink>

      <button
        type="button"
        className={`menuButton ${isMenuOpen ? "open" : ""}`}
        aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
        aria-expanded={isMenuOpen}
        aria-controls="menu"
        onClick={() => setMenuOpen(!isMenuOpen)}
      >
        <span />
        <span />
        <span />
      </button>
    </Head>
  );
}
