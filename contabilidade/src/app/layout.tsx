import type { Metadata, Viewport } from "next";
import site from "@/data/site";
import "../styles/index.scss";
import { Montserrat, Raleway } from "next/font/google";

// Tipografia oficial (manual de identidade visual): Raleway (principal) e Montserrat (secundária)
const raleway = Raleway({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-raleway",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

const defaultTitle = "Zambon Contabilidade | Contabilidade em Erechim-RS";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: defaultTitle,
    template: "%s | Zambon Contabilidade",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "contabilidade em Erechim",
    "escritório de contabilidade Erechim",
    "contador Erechim RS",
    "Zambon Contabilidade",
    "contabilidade completa",
    "abertura de empresas",
    "troca de contador",
    "deixar de ser MEI",
    "gestão fiscal e tributária",
    "planejamento tributário",
    "reforma tributária",
    "declaração de imposto de renda",
    "planejamento previdenciário",
    "contabilidade digital",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: site.url,
    siteName: site.name,
    title: defaultTitle,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: site.description,
  },
  // NEXT_PUBLIC_NOINDEX=1 em ambientes de teste (ex.: delumo.com.br/contabilidade) para não indexar no Google.
  robots: process.env.NEXT_PUBLIC_NOINDEX === "1" ? { index: false, follow: false } : { index: true, follow: true },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#22315E",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${raleway.variable} ${montserrat.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
