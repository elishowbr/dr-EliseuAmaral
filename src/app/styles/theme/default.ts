// Fonte única de cores, espaços e medidas do site. As regras de uso estão em DESIGN.md.
export const defaultTheme = {
  color: {
    white: "#ffffff",
    /** Texto e fundos escuros */
    ink: "#101c47",
    /** Cor principal: abertura, botões e destaques */
    cobalt: "#1c3fa8",
    cobaltDark: "#19389a",
    cobaltLight: "#2349b8",
    /** Pastilhas claras */
    sky: "#a9c1f5",
    ice: "#e4ebfb",
    mist: "#eef2fc",
    /** Texto secundário sobre cobalt ou ink */
    onDark: "#c9d7ff",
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
  radius: "4px",
  /** Junta entre pastilhas */
  grout: "4px",
  media: {
    tablet: "@media (min-width: 768px)",
    desktop: "@media (min-width: 1024px)",
  },
} as const;
