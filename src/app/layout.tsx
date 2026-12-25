import type { Metadata } from "next";
import { Onest } from "next/font/google";
import StyledComponentsRegistry from "./lib/registry";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL, structuredData } from "./lib/site";

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  authors: { name: "Dr. Eliseu Amaral" },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  icons: { icon: "/favicon.ico" },
  verification: { google: "-HSSY-tLtxuvdOWRxu8PC5rPWxtKdaXpjQ9OWRFVeaM" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Dr. Eliseu Amaral",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={onest.variable}>
        <StyledComponentsRegistry>
          {children}
        </StyledComponentsRegistry>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
