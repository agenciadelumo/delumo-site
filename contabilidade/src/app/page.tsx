import type { Metadata } from "next";
import { shareMetadata } from "@/data/site";
import HomeOne from "@/components/homes/home-one";
import Wrapper from "@/layouts/Wrapper";

const title = "Zambon Contabilidade | Contabilidade em Erechim-RS";
const description =
  "Contabilidade em Erechim-RS desde 2010: abertura de empresas, MEI para ME, troca de contador, gestão fiscal e IR. Atendimento presencial e on-line.";

export const metadata: Metadata = {
  title: {
    absolute: title,
  },
  description,
  alternates: {
    canonical: "/",
  },
  ...shareMetadata(title, description, "/"),
};

const page = () => {
  return (
    <Wrapper>
      <HomeOne />
    </Wrapper>
  )
}

export default page
