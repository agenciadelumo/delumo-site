import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ServiceDetails from "@/components/pages/services/service-details";
import Wrapper from "@/layouts/Wrapper";
import service_data, { getServiceBySlug } from "@/data/ServiceData";
import site, { baseOpenGraph } from "@/data/site";
import JsonLd from "@/components/common/JsonLd";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Gera uma página por serviço cadastrado em ServiceData no build.
export function generateStaticParams() {
  return service_data.map((item) => ({ slug: item.slug }));
}

// Somente os slugs cadastrados em ServiceData; os demais retornam 404.
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: { absolute: service.seo_title },
    description: service.seo_description,
    alternates: { canonical: `/servicos/${service.slug}` },
    openGraph: {
      ...baseOpenGraph,
      title: service.seo_title,
      description: service.seo_description,
      url: `/servicos/${service.slug}`,
      images: [{ url: service.thumb.src, alt: service.thumb_alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: service.seo_title,
      description: service.seo_description,
    },
  };
}

const page = async ({ params }: PageProps) => {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const pageUrl = `${site.url}/servicos/${service.slug}`;
  // Perguntas frequentes e trilha de navegação da página (schema.org FAQPage e BreadcrumbList).
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`, // mesmo @id do catálogo de serviços do escritório (layout.tsx)
        name: service.title,
        serviceType: service.title,
        description: service.seo_description,
        url: pageUrl,
        provider: { "@id": `${site.url}/#organization` },
        // Mesma área do escritório (layout.tsx): Erechim, Alto Uruguai e RS (atendimento local, sem "todo o Brasil").
        areaServed: [
          { "@type": "City", name: "Erechim", containedInPlace: { "@type": "State", name: "Rio Grande do Sul" } },
          { "@type": "AdministrativeArea", name: "Região do Alto Uruguai (RS)" },
          { "@type": "State", name: "Rio Grande do Sul" },
        ],
        // Página local da troca de contador (Erechim e região): ligação explícita entre as duas páginas.
        // O nó é tipado e tem nome/URL para ser entendido mesmo por quem lê só esta página.
        ...(service.local_page
          ? {
              isRelatedTo: {
                "@type": "Service",
                "@id": `${site.url}${service.local_page.href}#service`,
                name: "Troca de contador em Erechim e região",
                url: `${site.url}${service.local_page.href}`,
              },
            }
          : {}),
      },
      ...(service.faqs.length
        ? [{
            "@type": "FAQPage",
            mainEntity: service.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }]
        : []),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: site.url },
          { "@type": "ListItem", position: 2, name: "Serviços", item: `${site.url}/servicos` },
          { "@type": "ListItem", position: 3, name: service.title, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <Wrapper>
      <JsonLd data={structuredData} />
      <ServiceDetails service={service} />
    </Wrapper>
  );
};

export default page;
