import Service from "@/components/pages/services/service";
import Wrapper from "@/layouts/Wrapper";
import type { Metadata } from "next";
import { shareMetadata } from "@/data/site";

const description =
  "Contabilidade completa, análise de riscos, IR, previdência, gestão fiscal, folha de pagamento, troca de contador, abertura de empresas e MEI para ME.";

export const metadata: Metadata = {
  title: "Nossos Serviços",
  description,
  ...shareMetadata("Nossos Serviços | Zambon Contabilidade", description, "/servicos"),
  alternates: { canonical: "/servicos" },
};

const page = () => {
  return (
    <Wrapper>
      <Service />
    </Wrapper>
  )
}

export default page
