import type { Metadata } from "next";
import Privacy from "@/components/pages/privacy";
import Wrapper from "@/layouts/Wrapper";
import JsonLd from "@/components/common/JsonLd";
import site, { shareMetadata } from "@/data/site";
import { privacy_path, privacy_seo, privacy_updated } from "@/data/PrivacyData";

// Fora do menu principal: link no rodapé (ao lado do copyright), no aviso de cookies e nos formulários.
export const metadata: Metadata = {
  title: { absolute: privacy_seo.title },
  description: privacy_seo.description,
  alternates: { canonical: privacy_path },
  ...shareMetadata(privacy_seo.title, privacy_seo.description, privacy_path),
};

const pageUrl = `${site.url}${privacy_path}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: privacy_seo.title,
      description: privacy_seo.description,
      inLanguage: "pt-BR",
      dateModified: privacy_updated.iso,
      isPartOf: { "@id": `${site.url}/#website` },
      about: { "@id": `${site.url}/#organization` },
      publisher: { "@id": `${site.url}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: site.url },
        { "@type": "ListItem", position: 2, name: "Política de Privacidade", item: pageUrl },
      ],
    },
  ],
};

const page = () => (
  <Wrapper>
    <JsonLd data={jsonLd} />
    <Privacy />
  </Wrapper>
);

export default page;
