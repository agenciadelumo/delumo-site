import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ServiceDetails from "@/components/pages/services/service-details";
import Wrapper from "@/layouts/Wrapper";
import service_data, { getServiceBySlug } from "@/data/ServiceData";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Gera as 9 páginas de serviço no build.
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
      title: service.seo_title,
      description: service.seo_description,
      url: `/servicos/${service.slug}`,
      images: [{ url: service.thumb.src }],
    },
  };
}

const page = async ({ params }: PageProps) => {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <Wrapper>
      <ServiceDetails service={service} />
    </Wrapper>
  );
};

export default page;
