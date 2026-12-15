import About from "@/components/pages/about";
import Wrapper from "@/layouts/Wrapper";
import type { Metadata } from "next";

const description =
  "Desde 2010, a Zambon Contabilidade oferece uma contabilidade além do convencional, com atendimento próximo, proativo e inovador. Erechim-RS.";

export const metadata: Metadata = {
  title: "Quem Somos",
  description,
  alternates: { canonical: "/quem-somos" },
  openGraph: { title: "Quem Somos | Zambon Contabilidade", description, url: "/quem-somos" },
};

const page = () => {
  return (
    <Wrapper>
      <About />
    </Wrapper>
  )
}

export default page
