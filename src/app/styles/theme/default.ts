// Fonte única de cores, espaços e medidas do site. As regras de uso estão em DESIGN.md.
export const defaultTheme = {
  color: {
    white: "#ffffff",
    /** "Noite": títulos e fundos escuros */
    ink: "#0b1e57",
    /** Texto corrido sobre fundo claro */
    text: "#33416e",
    /** "Pastilha": cor principal, fundos e botões */
    cobalt: "#1746c7",
    /** "Gelo": blocos claros */
    ice: "#eaf1ff",
    /** Entre ice e sky: cartão tocado e pastilha clara do canto */
    frost: "#d8e4ff",
    /** Linhas finas e marcas apagadas */
    sky: "#c3d6ff",
    /** Texto secundário sobre cobalt ou ink */
    onDark: "#d5e0ff",
    /** Contorno tracejado do dente que falta */
    outline: "#7fa0f0",
    /** "Gengiva": só destaque, gengiva e ponto do tratamento */
    gum: "#f47c9b",
    /** Só no botão fixo de WhatsApp */
    whatsapp: "#1b7a47",
  },
  /** Azuis da parede de pastilhas da abertura */
  wall: ["#1746c7", "#2558e0", "#1f52da", "#123cb0", "#0f359f", "#1b4dd3"],
  /** Os mesmos azuis, mais próximos entre si, para a parte da parede que fica atrás do texto */
  wallCalm: ["#1746c7", "#1e51d7", "#1b4dd3", "#133db4", "#1541bc"],
  /** Luz da parede em volta do mouse. "reach" é a distância em pastilhas, e "calm" é a luz atrás do texto */
  wallGlow: [
    { reach: 0.8, color: "#8db4ff", calm: "#2f60e2" },
    { reach: 1.6, color: "#5c88f0", calm: "#2657db" },
    { reach: 2.3, color: "#3565e4", calm: "#1f51d6" },
  ],
  /** Dente do logo: branco no fundo escuro, e azul no claro, porque branco some */
  logo: {
    onDark: { tooth: "#ffffff", shade: "#c3d6ff", eyes: "#0b1e57" },
    onLight: { tooth: "#1746c7", shade: "#0f359f", eyes: "#ffffff" },
  },
  /** Dente desenhado. "onDark" é branco. "onLight" é azul claro, porque branco some no fundo claro */
  tooth: {
    onDark: { crown: "#ffffff", root: "#eaf1ff", shade: "#c3d6ff", crease: "#c3d6ff" },
    onLight: { crown: "#c3d6ff", root: "#a5c0fb", shade: "#7fa0f0", crease: "#ffffff" },
  },
  /** Parafuso do implante. O brilho é exclusivo dele */
  silver: { base: "#b9c3cf", light: "#f6f9fc", shade: "#76839a" },
  space: {
    xs: "0.5rem",
    sm: "1rem",
    md: "1.5rem",
    lg: "2.5rem",
    xl: "4rem",
    /** Respiro vertical das seções */
    section: "clamp(3.5rem, 7.4vw, 6rem)",
    /** Altura do cabeçalho, que fica por cima da abertura */
    header: "4.875rem",
    /** Margem lateral, com conteúdo de até 1040px */
    gutter: "max(clamp(20px, 5vw, 60px), calc((100vw - 1040px) / 2))",
  },
  font: {
    display: "clamp(2.625rem, 5.4vw, 4.375rem)",
    title: "clamp(2.0625rem, 4vw, 3.125rem)",
    subtitle: "1.5625rem",
    lead: "1.25rem",
    body: "1.125rem",
    small: "1.0625rem",
  },
  radius: "4px",
  /** Junta entre blocos */
  grout: "8px",
  /** Curvas do movimento: "soft" chega devagar, "spring" passa um pouco do ponto e volta */
  ease: {
    soft: "cubic-bezier(0.2, 0.7, 0.2, 1)",
    spring: "cubic-bezier(0.2, 0.9, 0.3, 1.3)",
  },
  media: {
    tablet: "@media (min-width: 768px)",
    desktop: "@media (min-width: 1024px)",
  },
} as const;
