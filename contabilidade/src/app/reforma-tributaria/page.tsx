import Choose from "@/components/pages/choose";
import Wrapper from "@/layouts/Wrapper";
import { reforma_intro } from "@/data/ReformaData";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: reforma_intro.seo_title },
  description: reforma_intro.seo_description,
  alternates: { canonical: "/reforma-tributaria" },
  openGraph: { title: reforma_intro.seo_title, description: reforma_intro.seo_description, url: "/reforma-tributaria" },
};

const page = () => {
  return (
    <Wrapper>
      <Choose />
    </Wrapper>
  )
}

export default page
