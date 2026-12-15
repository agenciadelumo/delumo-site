'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import site from '@/data/site';
import Wrapper from '@/layouts/Wrapper';
import HeaderOne from '@/layouts/headers/HeaderOne';
import FooterTwo from '@/layouts/footers/FooterTwo';
import Breadcrumb from '@/components/common/Breadcrumb';

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
   useEffect(() => {
      console.error(error);
   }, [error]);

   return (
      <Wrapper>
         <HeaderOne />
         <main className="main-area fix">
            <Breadcrumb title="Algo deu errado" sub_title="Erro" />
            <section className="error-area section-py-130">
               <div className="container">
                  <div className="row justify-content-center">
                     <div className="col-lg-8">
                        <div className="error-wrap text-center">
                           <div className="error-content">
                              <h2 className="title" style={{ textTransform: "none" }}>Não foi possível carregar esta página. <span>Tente novamente em instantes. Se o problema persistir, fale com a gente pelo telefone <a href={site.phoneHref}>{site.phone}</a> ou pelo e-mail <a href={site.emailHref}>{site.email}</a>.</span></h2>
                              <div className="tg-button-wrap" style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
                                 <button type="button" onClick={() => reset()} className="tg-btn" style={{ textTransform: "none" }}>Tentar novamente</button>
                                 <Link href="/" className="tg-btn black-btn" style={{ textTransform: "none" }}>Voltar para o início</Link>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </section>
         </main>
         <FooterTwo />
      </Wrapper>
   );
}
