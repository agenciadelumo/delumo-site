import Service from "@/components/pages/services/service";
import Wrapper from "@/layouts/Wrapper";
import type { Metadata } from "next";

const description =
  "Contabilidade completa, análise de riscos, IR, previdência, gestão fiscal, troca de contador, abertura de empresas e MEI para ME. Zambon Contabilidade.";

export const metadata: Metadata = {
  title: "Nossos Serviços",
  description,
  openGraph: { title: "Nossos Serviços | Zambon Contabilidade", description, url: "/servicos" },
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
