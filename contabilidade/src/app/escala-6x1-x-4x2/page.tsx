import Escala from "@/components/pages/escala";
import Wrapper from "@/layouts/Wrapper";
import { escala_intro } from "@/data/EscalaData";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: escala_intro.seo_title },
  description: escala_intro.seo_description,
  alternates: { canonical: "/escala-6x1-x-4x2" },
  openGraph: { title: escala_intro.seo_title, description: escala_intro.seo_description, url: "/escala-6x1-x-4x2" },
};

const page = () => {
  return (
    <Wrapper>
      <Escala />
    </Wrapper>
  )
}

export default page
