import type { Metadata } from "next";
import HomeOne from "@/components/homes/home-one";
import Wrapper from "@/layouts/Wrapper";

export const metadata: Metadata = {
  title: {
    absolute: "Zambon Contabilidade | Contabilidade em Erechim-RS",
  },
  description:
    "Contabilidade em Erechim-RS desde 2010: abertura de empresas, MEI para ME, troca de contador, gestão fiscal e IR. Atendimento próximo e 100% digital.",
  alternates: {
    canonical: "/",
  },
};

const page = () => {
  return (
    <Wrapper>
      <HomeOne />
    </Wrapper>
  )
}

export default page
