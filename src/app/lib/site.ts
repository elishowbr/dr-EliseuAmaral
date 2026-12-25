export const SITE_URL = "https://www.eliseuamaraldentista.com.br";

export const SITE_TITLE = "Dentista em Fortaleza: Dr. Eliseu Amaral, implantes e próteses";

export const SITE_DESCRIPTION =
  "Consultório de família no Álvaro Weyne, em Fortaleza. Dr. Eliseu Amaral, dentista desde 1990: implantes, próteses, canal e gengiva. Agende pelo WhatsApp.";

// Dados do consultório para os buscadores (schema.org). Precisam bater com o que está na página.
// O horário fica de fora até ser confirmado, porque o Google o mostraria como fixo.
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#site`,
      url: SITE_URL,
      name: "Dr. Eliseu Amaral",
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE_URL}/#consultorio` },
    },
    {
      "@type": "Dentist",
      "@id": `${SITE_URL}/#consultorio`,
      name: "Dr. Eliseu Amaral",
      description: SITE_DESCRIPTION,
      url: SITE_URL,
      image: `${SITE_URL}/opengraph-image.jpg`,
      logo: `${SITE_URL}/LogoHead.png`,
      telephone: ["+55 85 98898-9216", "+55 85 98899-4048"],
      email: "eliseu.mrl@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Rua Cruzeiro do Sul, 321, Álvaro Weyne",
        addressLocality: "Fortaleza",
        addressRegion: "CE",
        postalCode: "60335-190",
        addressCountry: "BR",
      },
      geo: { "@type": "GeoCoordinates", latitude: -3.713843, longitude: -38.560541 },
      sameAs: "https://www.google.com/search?kgmid=/g/11f2wbyx_m",
      areaServed: { "@type": "City", name: "Fortaleza" },
      availableService: [
        "Implante dentário",
        "Prótese dentária",
        "Tratamento de canal",
        "Periodontia",
        "Cirurgia oral",
        "Reabilitação oral",
      ].map((name) => ({ "@type": "MedicalProcedure", name })),
      employee: {
        "@type": "Person",
        name: "Eliseu Amaral",
        honorificPrefix: "Dr.",
        jobTitle: "Cirurgião-dentista",
        identifier: "CRO-CE 2354",
        alumniOf: { "@type": "CollegeOrUniversity", name: "Universidade Federal do Ceará" },
      },
    },
  ],
};
