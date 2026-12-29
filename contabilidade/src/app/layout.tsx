import type { Metadata, Viewport } from "next";
import site from "@/data/site";
import JsonLd from "@/components/common/JsonLd";
import Analytics from "@/components/common/Analytics";
import service_data from "@/data/ServiceData";
import "../styles/index.scss";
import localFont from "next/font/local";

// Tipografia oficial (manual de identidade visual): Raleway (principal) e Montserrat (secundária).
// Arquivos variáveis do Google Fonts (subconjunto latino, licença OFL) guardados no projeto: baixá-los a cada
// build falhava de vez em quando e derrubava a publicação.
const raleway = localFont({
  src: "../assets/fonts/raleway-latin.woff2",
  weight: "300 800",
  variable: "--font-raleway",
  display: "swap",
});

const montserrat = localFont({
  src: "../assets/fonts/montserrat-latin.woff2",
  weight: "300 700",
  variable: "--font-montserrat",
  display: "swap",
});

// Perfis sociais cadastrados (vazios por enquanto: nada é publicado em sameAs).
const socialProfiles = [site.social.facebook, site.social.instagram, site.social.linkedin].filter(Boolean);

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

// Entidades do site inteiro (schema.org), num único @graph:
// - o escritório (AccountingService, que já é LocalBusiness, + ProfessionalService) com @id estável
//   `${site.url}/#organization`, referenciado pelas demais páginas (Service, Article, WebPage...);
// - o WebSite (@id `${site.url}/#website`).
// Somente fatos confirmados (endereço, telefone, e-mail, horário, ano de fundação, coordenadas e serviços).
// Sem CEP, CNPJ, CRC, fundador ou avaliações até o cliente confirmar (site.registration fica vazio).
const orgId = `${site.url}/#organization`;
const { crc, cnpj } = site.registration;

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["AccountingService", "ProfessionalService"],
      "@id": orgId,
      name: site.name,
      alternateName: "Zambon Contabilidade Erechim",
      slogan: site.slogan,
      url: site.url,
      logo: { "@type": "ImageObject", url: `${site.url}/icon.png` },
      image: `${site.url}/opengraph-image.jpg`,
      description: site.description,
      telephone: site.phoneHref.replace("tel:", ""),
      email: site.email,
      foundingDate: String(site.foundedYear),
      ...(cnpj ? { taxID: cnpj } : {}),
      ...(crc ? { hasCredential: { "@type": "EducationalOccupationalCredential", credentialCategory: "Registro no CRC", identifier: crc } } : {}),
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
      hasMap: site.address.mapsUrl,
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "07:30",
          closes: "18:00",
        },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: site.phoneHref.replace("tel:", ""),
        email: site.email,
        contactType: "customer service",
        availableLanguage: "pt-BR",
      },
      areaServed: [
        { "@type": "City", name: "Erechim", containedInPlace: { "@type": "State", name: "Rio Grande do Sul" } },
        { "@type": "AdministrativeArea", name: "Região do Alto Uruguai (RS)" },
        { "@type": "State", name: "Rio Grande do Sul" },
      ],
      employee: {
        "@type": "Person",
        "@id": `${site.url}/#edison-zambon`,
        name: "Edison Zambon",
        jobTitle: "Sócio-proprietário",
        worksFor: { "@id": orgId },
      },
      knowsAbout: [
        "Contabilidade empresarial",
        "Troca de contador",
        "Abertura de empresas",
        "MEI e transição de MEI para ME",
        "Simples Nacional",
        "Lucro Presumido e Lucro Real",
        "Gestão fiscal e tributária",
        "Folha de pagamento e departamento pessoal",
        "eSocial",
        "FGTS Digital",
        "Fim da escala 6x1",
        "Nova jornada de trabalho (42 e 40 horas semanais)",
        "Escalas 5x2, 4x2 e 12x36",
        "Reforma Tributária (CBS e IBS)",
        "Declaração de Imposto de Renda",
        "Planejamento previdenciário",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Serviços contábeis da Zambon Contabilidade",
        itemListElement: service_data.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": `${site.url}/servicos/${service.slug}#service`,
            name: service.title,
            description: service.desc,
            url: `${site.url}/servicos/${service.slug}`,
            provider: { "@id": orgId },
          },
        })),
      },
      ...(socialProfiles.length ? { sameAs: socialProfiles } : {}),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      inLanguage: "pt-BR",
      publisher: { "@id": orgId },
    },
  ],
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
        {/* Medição (GTM/Google Ads/Meta Pixel) e banner de cookies: só com IDs em NEXT_PUBLIC_* (README.md).
            Fica no início do <body> para o aviso de cookies (fixo no rodapé da tela) ser o primeiro item do Tab. */}
        <Analytics />
        <JsonLd data={organizationJsonLd} />
        {children}
      </body>
    </html>
  );
}
