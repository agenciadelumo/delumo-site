import type { Metadata } from "next";
import NotFound from "@/components/pages/error";
import Wrapper from "@/layouts/Wrapper";

export const metadata: Metadata = {
   title: "Página não encontrada",
   robots: { index: false, follow: true },
};

const NotFoundPage = () => {
   return (
      <Wrapper>
         <NotFound />
      </Wrapper>
   )
}

export default NotFoundPage
