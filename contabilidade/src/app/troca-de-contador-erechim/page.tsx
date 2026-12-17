import type { Metadata } from "next";
import Wrapper from "@/layouts/Wrapper";
import JsonLd from "@/components/common/JsonLd";
import LandingTroca from "@/components/pages/lp-troca";
import site, { baseOpenGraph } from "@/data/site";
import { lp_faqs, lp_path, lp_seo, lp_updated, hero_variants } from "@/data/LandingTrocaData";

// Landing page de campanhas (Google Ads e Instagram/Facebook). Indexável, com canonical fixo:
// as variações por utm_* e gclid/fbclid apontam sempre para o endereço limpo.
// A imagem de compartilhamento é o arquivo opengraph-image.jpg desta pasta (1200x630).
export const metadata: Metadata = {
   title: { absolute: lp_seo.title },
   description: lp_seo.description,
   keywords: [
      "troca de contador Erechim",
      "trocar de contador",
      "como trocar de contador",
      "mudar de contador",
      "mudar de contabilidade",
      "contador em Erechim",
      "escritório de contabilidade Erechim",
      "contabilidade Alto Uruguai",
      "fim da escala 6x1 folha de pagamento",
      "eSocial nova jornada",
   ],
   alternates: { canonical: lp_path },
   // Sem "images" aqui: a imagem vem de opengraph-image.jpg / twitter-image.jpg desta pasta.
   openGraph: {
      type: baseOpenGraph.type,
      locale: baseOpenGraph.locale,
      siteName: baseOpenGraph.siteName,
      title: lp_seo.title,
      description: lp_seo.description,
      url: lp_path,
   },
   twitter: { card: "summary_large_image", title: lp_seo.title, description: lp_seo.description },
};

const pageUrl = `${site.url}${lp_path}`;
const orgId = `${site.url}/#organization`;

const jsonLd = {
   "@context": "https://schema.org",
   "@graph": [
      {
         "@type": "WebPage",
         "@id": `${pageUrl}#webpage`,
         url: pageUrl,
         name: lp_seo.title,
         headline: hero_variants.default.title,
         description: lp_seo.description,
         inLanguage: "pt-BR",
         datePublished: lp_updated.iso,
         dateModified: lp_updated.iso,
         about: { "@id": orgId },
         publisher: { "@id": orgId },
         mainEntity: { "@id": `${pageUrl}#service` },
         breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
         primaryImageOfPage: `${pageUrl}/opengraph-image.jpg`,
      },
      {
         "@type": "Service",
         "@id": `${pageUrl}#service`,
         name: "Troca de contador em Erechim e região",
         serviceType: "Troca de contador",
         description:
            "Transição da contabilidade para a Zambon: comunicação com o escritório anterior, transferência de documentos e acessos, conferência do balanço de entrada e início da rotina contábil, fiscal e de folha no mês combinado.",
         url: pageUrl,
         provider: { "@id": orgId },
         areaServed: [
            { "@type": "City", name: "Erechim" },
            { "@type": "State", name: "Rio Grande do Sul" },
         ],
         availableChannel: [
            {
               "@type": "ServiceChannel",
               name: "Escritório em Erechim",
               serviceLocation: {
                  "@type": "Place",
                  name: site.name,
                  address: {
                     "@type": "PostalAddress",
                     streetAddress: site.address.street,
                     addressLocality: site.address.city,
                     addressRegion: site.address.state,
                     addressCountry: "BR",
                  },
               },
            },
            { "@type": "ServiceChannel", name: "Telefone e WhatsApp", servicePhone: { "@type": "ContactPoint", telephone: site.phoneHref.replace("tel:", ""), contactType: "customer service", availableLanguage: "pt-BR" } },
         ],
      },
      {
         "@type": "FAQPage",
         "@id": `${pageUrl}#faq`,
         mainEntity: lp_faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
         })),
      },
      {
         "@type": "BreadcrumbList",
         "@id": `${pageUrl}#breadcrumb`,
         itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: site.url },
            { "@type": "ListItem", position: 2, name: "Troca de Contador em Erechim", item: pageUrl },
         ],
      },
   ],
};

const Page = () => (
   <Wrapper whatsappFloat={false}>
      <JsonLd data={jsonLd} />
      <LandingTroca />
   </Wrapper>
);

export default Page;
