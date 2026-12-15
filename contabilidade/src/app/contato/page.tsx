import Contact from "@/components/pages/contact";
import Wrapper from "@/layouts/Wrapper";
import site, { shareMetadata } from "@/data/site";
import type { Metadata } from "next";

const description = `Fale com a Zambon Contabilidade: ${site.address.full}. WhatsApp ${site.phone}. ${site.hours}.`;

export const metadata: Metadata = {
  title: "Contato",
  description,
  alternates: { canonical: "/contato" },
  ...shareMetadata("Contato | Zambon Contabilidade", description, "/contato"),
};

const page = () => {
  return (
    <Wrapper>
      <Contact />
    </Wrapper>
  )
}

export default page
