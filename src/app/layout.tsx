import type { Metadata } from "next";
import { Poppins, Lora } from "next/font/google";
import StyledComponentsRegistry from "./lib/registry";

const poppins = Poppins({
  variable : "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  preload: true
});

const lora = Lora({
  variable : "--font-lora",
  subsets: ["latin"],
  weight: "400",
  preload: true
})

export const metadata: Metadata = {
  title: "Dr. Eliseu Amaral",
  description: "Consultório Odontológico",
  keywords: ["Odontologia", "Dentista", "Cirurgia", "Implantodontia", "Saúde Bucal", "Consultório Odontológico", "Dr. Eliseu Amaral", "Tratamentos Dentários", "Estética Dental", "Clínica Odontológica", "Cuidados com os Dentes", "cirurgião-dentista", "periodontia", "endodontia", "reabilitação oral", "próteses", "cirurgias", "consulta odontológica", "dentista fortaleza"],
  authors: {name: "Dr. Eliseu Amaral"},
  robots: "index, follow",
  icons: {icon: "icon", href: "/favicon.ico"},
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
        <link rel="icon" href="/favicon.ico" type="image/x-icon" sizes="any" />
        <meta name="google-site-verification" content="-HSSY-tLtxuvdOWRxu8PC5rPWxtKdaXpjQ9OWRFVeaM" />
      </head>

      <body className={`${poppins.variable} ${lora.variable}`}>
        <StyledComponentsRegistry>
          {children}
          </StyledComponentsRegistry>
      </body>
    </html>
  );
}
