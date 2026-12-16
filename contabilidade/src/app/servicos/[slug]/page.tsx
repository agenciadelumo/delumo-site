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
        name: service.title,
        description: service.seo_description,
        url: pageUrl,
        provider: { "@id": `${site.url}/#organization` },
        areaServed: "BR",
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
