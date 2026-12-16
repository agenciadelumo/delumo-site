import About from "@/components/pages/about";
import Wrapper from "@/layouts/Wrapper";
import type { Metadata } from "next";
import site, { shareMetadata } from "@/data/site";

const description =
  `Escritório de contabilidade em Erechim-RS desde ${site.foundedYear}, conduzido pelo sócio-proprietário Edison Zambon. Atendimento próximo, presencial e on-line.`;

export const metadata: Metadata = {
  title: "Quem Somos",
  description,
  alternates: { canonical: "/quem-somos" },
  ...shareMetadata("Quem Somos | Zambon Contabilidade", description, "/quem-somos"),
};

const page = () => {
  return (
    <Wrapper>
      <About />
    </Wrapper>
  )
}

export default page
