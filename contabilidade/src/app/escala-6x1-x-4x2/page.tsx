import Escala from "@/components/pages/escala";
import Wrapper from "@/layouts/Wrapper";
import JsonLd from "@/components/common/JsonLd";
import { escala_faqs, escala_intro, escala_quick_answer, escala_source_list, escala_sources, escala_updated } from "@/data/EscalaData";
import type { Metadata } from "next";
import site, { shareMetadata } from "@/data/site";

const path = "/escala-6x1-x-4x2";

export const metadata: Metadata = {
  title: { absolute: escala_intro.seo_title },
  description: escala_intro.seo_description,
  alternates: { canonical: path },
  ...shareMetadata(escala_intro.seo_title, escala_intro.seo_description, path),
};

// Dados estruturados: artigo de referência (autor e editor = o escritório, @id do layout), perguntas
// frequentes idênticas às exibidas e trilha de navegação. Sem datePublished: a data original não é conhecida.
const pageUrl = `${site.url}${path}`;
const orgId = `${site.url}/#organization`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      headline: escala_intro.page_title,
      description: escala_intro.seo_description,
      abstract: escala_quick_answer,
      inLanguage: "pt-BR",
      dateModified: escala_updated.iso,
      author: { "@id": orgId },
      publisher: { "@id": orgId },
      mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl, url: pageUrl, isPartOf: { "@id": `${site.url}/#website` } },
      image: `${site.url}/opengraph-image.jpg`,
      about: [
        {
          "@type": "Legislation",
          name: "Emenda Constitucional nº 141, de 16 de outubro de 2026",
          legislationIdentifier: "EC 141/2026",
          legislationDate: "2026-10-16",
          legislationJurisdiction: "BR",
          url: escala_sources.ec141.url,
        },
        {
          "@type": "Legislation",
          name: "Decreto nº 13.173, de 19 de novembro de 2026",
          legislationIdentifier: "Decreto 13.173/2026",
          legislationDate: "2026-11-19",
          legislationJurisdiction: "BR",
          url: escala_sources.decreto.url,
        },
        {
          "@type": "Legislation",
          name: "Portaria MTE nº 2.041, de 19 de novembro de 2026",
          legislationIdentifier: "Portaria MTE 2.041/2026",
          legislationDate: "2026-11-19",
          legislationJurisdiction: "BR",
          url: escala_sources.portaria.url,
        },
        { "@type": "Thing", name: "Fim da escala 6x1 e jornada de trabalho de 42 e 40 horas semanais" },
      ],
      keywords: "fim da escala 6x1, escala 5x2, escala 4x2, jornada de 42 horas, jornada de 40 horas, duas folgas semanais, eSocial S-2206, EC 141/2026",
      citation: escala_source_list.map((source) => source.url),
      spatialCoverage: { "@type": "Country", name: "Brasil" },
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: escala_faqs.map((faq) => ({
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
        { "@type": "ListItem", position: 2, name: "Escala 6x1 x 4x2", item: pageUrl },
      ],
    },
  ],
};

const page = () => {
  return (
    <Wrapper>
      <JsonLd data={jsonLd} />
      <Escala />
    </Wrapper>
  )
}

export default page
