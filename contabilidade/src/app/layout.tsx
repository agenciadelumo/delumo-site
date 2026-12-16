import type { Metadata, Viewport } from "next";
import site from "@/data/site";
import JsonLd from "@/components/common/JsonLd";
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
    "folha de pagamento",
    "departamento pessoal",
    "folha de pagamento Erechim",
    "planejamento tributário",
    "reforma tributária",
    "declaração de imposto de renda",
    "planejamento previdenciário",
    "contabilidade digital",
    "contador em Erechim",
    "abrir empresa em Erechim",
    "trocar de contador",
    "MEI para ME",
    "contabilidade para profissionais liberais",
    "imposto de renda Erechim",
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

// Escritório local (schema.org AccountingService): somente fatos confirmados (endereço, telefone,
// e-mail, horário, ano de fundação e coordenadas). Sem CEP, fundador ou avaliações até o cliente confirmar.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  logo: `${site.url}/icon.png`,
  image: `${site.url}/opengraph-image.jpg`,
  description: site.description,
  telephone: site.phoneHref.replace("tel:", ""),
  email: site.email,
  foundingDate: String(site.foundedYear),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    addressCountry: "BR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: site.address.lat,
    longitude: site.address.lng,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:30",
      closes: "18:00",
    },
  ],
  areaServed: [
    { "@type": "City", name: "Erechim" },
    { "@type": "Country", name: "Brasil" },
  ],
  sameAs: [site.social.facebook, site.social.instagram, site.social.linkedin].filter(Boolean),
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
        <JsonLd data={organizationJsonLd} />
        {children}
      </body>
    </html>
  );
}
