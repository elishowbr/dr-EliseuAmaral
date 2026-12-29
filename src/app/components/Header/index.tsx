import { Head } from "./styles";
import { useState, useEffect } from "react";
import { Logo } from "../Logo";
import { ButtonLink } from "../ui";
import { WHATSAPP_URL } from "@/app/lib/contact";

const links = [
  { href: "#especialidades", label: "Tratamentos" },
  { href: "#sobre", label: "Dr. Eliseu" },
  { href: "#primeira-consulta", label: "Primeira consulta" },
  { href: "#duvidas", label: "Dúvidas" },
  { href: "#contact", label: "Contato" },
];

export function Header() {
  const [isMenuOpen, setMenuOpen] = useState(false);
  // Sem JavaScript o cabeçalho fica sempre liso, e o menu continua fácil de ler em cima do conteúdo
  const [isAtTop, setAtTop] = useState(false);

  useEffect(() => {
    const update = () => setAtTop(window.scrollY < 12);

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  return (
    <Head className={isAtTop ? "atTop" : ""}>
      <a className="brand" href="#inicio" aria-label="Dr. Eliseu Amaral, início">
        <Logo size={48} />
      </a>

      <nav id="menu" aria-label="Principal" className={isMenuOpen ? "open" : ""}>
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
            {link.label}
          </a>
        ))}
      </nav>

      <ButtonLink className="cta" href={WHATSAPP_URL} target="_blank" rel="noopener" $variant="light">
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
