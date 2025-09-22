import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import StyledComponentsRegistry from "./lib/registry";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  preload: true
});



export const metadata: Metadata = {
  title: "Dr. Eliseu Amaral",
  description: "Consultório Odontológico",
  keywords: "cirurgia, cirurgião-dentista, dentista, saúde bucal, implantodontia, periodontia, endodontia, reabilitação oral, próteses, cirurgias, consulta odontológica, dentista fortaleza",
  authors: {name: "Dr. Eliseu Amaral"},
  robots: "index, follow",
  icons: {icon: "icon", href: "/favicon.ico"}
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
      </head>

      <body className={poppins.className}>
        <StyledComponentsRegistry>
          {children}
          </StyledComponentsRegistry>
      </body>
    </html>
  );
}
