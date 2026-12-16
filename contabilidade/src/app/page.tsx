import type { Metadata } from "next";
import site, { shareMetadata } from "@/data/site";
import HomeOne from "@/components/homes/home-one";
import Wrapper from "@/layouts/Wrapper";

const title = "Zambon Contabilidade | Contabilidade em Erechim-RS";
const description =
  `Contabilidade em Erechim-RS desde ${site.foundedYear}: abertura de empresas, MEI para ME, troca de contador, folha de pagamento, gestão fiscal e IR. Presencial e on-line.`;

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
