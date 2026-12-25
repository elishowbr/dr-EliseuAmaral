// Fonte única de cores, espaços e medidas do site. As regras de uso estão em DESIGN.md.
export const defaultTheme = {
  color: {
    white: "#ffffff",
    /** Fundos claros e quentes */
    paper: "#fdf6e8",
    linen: "#f9ebcf",
    /** Luz do consultório: acolhimento e destaques */
    honey: "#ffd27d",
    /** Azul das pastilhas: botões, links e o sorriso */
    cobalt: "#2546ad",
    cobaltLight: "#4a6fd3",
    sky: "#a9c1f5",
    /** Texto e rodapé */
    ink: "#1b2450",
    /** Texto secundário sobre ink */
    onDark: "#d5dcf5",
    /** Só no botão fixo de WhatsApp */
    whatsapp: "#1b7a47",
  },
  space: {
    xs: "0.5rem",
    sm: "1rem",
    md: "1.5rem",
    lg: "2.5rem",
    xl: "4rem",
    /** Respiro vertical das seções */
    section: "clamp(4rem, 8vw, 6.5rem)",
    /** Margem lateral: 5vw, com conteúdo de até 1240px */
    gutter: "max(5vw, calc((100vw - 1240px) / 2))",
  },
  font: {
    display: "clamp(2.35rem, 4.4vw, 3.9rem)",
    title: "clamp(2rem, 3.4vw, 3rem)",
    subtitle: "1.3rem",
    lead: "1.2rem",
    body: "1.0625rem",
    small: "1rem",
  },
  radius: {
    /** Botões e pastilhas pequenas */
    small: "12px",
    /** Fotos, mapa e blocos */
    large: "24px",
  },
  media: {
    tablet: "@media (min-width: 768px)",
    desktop: "@media (min-width: 1024px)",
  },
} as const;
