import Contact from "@/components/pages/contact";
import Wrapper from "@/layouts/Wrapper";
import site from "@/data/site";
import type { Metadata } from "next";

const description = `Fale com a Zambon Contabilidade: ${site.address.full}. WhatsApp ${site.phone}. Seg. a sex., das 7h30 às 18h.`;

export const metadata: Metadata = {
  title: "Contato",
  description,
  alternates: { canonical: "/contato" },
  openGraph: { title: "Contato | Zambon Contabilidade", description, url: "/contato" },
};

const page = () => {
  return (
    <Wrapper>
      <Contact />
    </Wrapper>
  )
}

export default page
