import type { Metadata } from "next";
import { Gabarito, Onest } from "next/font/google";
import StyledComponentsRegistry from "./lib/registry";

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
});

const gabarito = Gabarito({
  variable: "--font-gabarito",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dr. Eliseu Amaral",
  description: "Consultório de família em Fortaleza, com o Dr. Eliseu Amaral, dentista desde 1990.",
  keywords: ["Odontologia", "Dentista", "Cirurgia", "Implantodontia", "Saúde Bucal", "Consultório Odontológico", "Dr. Eliseu Amaral", "Tratamentos Dentários", "Estética Dental", "Clínica Odontológica", "Cuidados com os Dentes", "cirurgião-dentista", "periodontia", "endodontia", "reabilitação oral", "próteses", "cirurgias", "consulta odontológica", "dentista fortaleza"],
  authors: {name: "Dr. Eliseu Amaral"},
  robots: "index, follow",
  icons: {icon: "/favicon.ico"},
  openGraph : {
    title: "Dr. Eliseu Amaral - Consultório Odontológico",
    description: "Especialista em Cirurgia e Implantodontia. Agende sua consulta hoje mesmo!",
    url: "https://www.eliseuamaraldentista.com.br",
    siteName: "Dr. Eliseu Amaral",
    images: []
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <meta name="google-site-verification" content="-HSSY-tLtxuvdOWRxu8PC5rPWxtKdaXpjQ9OWRFVeaM" />
      </head>

      <body className={`${onest.variable} ${gabarito.variable}`}>
        <StyledComponentsRegistry>
          {children}
          </StyledComponentsRegistry>
      </body>
    </html>
  );
}
