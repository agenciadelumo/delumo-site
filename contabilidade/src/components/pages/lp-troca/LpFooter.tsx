"use client"
import Image from "next/image";
import Link from "next/link";
import site from "@/data/site";
import { hasTracking } from "@/lib/tracking";
import CurrentYear from "@/components/common/CurrentYear";
import { reopenConsent } from "@/components/common/Analytics";

import logo from "@/assets/img/logo/logo-white.webp";

// Rodapé enxuto da landing page: dados de contato, registro profissional (quando informado) e links essenciais.
const LpFooter = () => {
   const { crc, cnpj } = site.registration;
   return (
      <footer className="lp-footer" data-track-location="footer">
         <div className="container">
            <div className="lp-footer__grid">
               <div>
                  <Link href="/" aria-label="Zambon Contabilidade - página inicial">
                     <Image src={logo} alt="Zambon Contabilidade" style={{ width: "auto", height: "44px" }} />
                  </Link>
                  <p className="lp-footer__slogan">{site.slogan}</p>
               </div>
               <address className="lp-footer__contact">
                  <span>{site.address.full}</span>
                  <a href={site.phoneHref}>{site.phone}</a>
                  <a href={site.emailHref}>{site.email}</a>
                  <span>{site.hours}</span>
               </address>
               <nav aria-label="Links do rodapé" className="lp-footer__links">
                  <Link href="/">Início</Link>
                  <Link href="/servicos/troca-de-contador">Serviço de troca de contador</Link>
                  <Link href="/escala-6x1-x-4x2">Nova jornada: escala 6x1 x 4x2</Link>
                  <Link href="/politica-de-privacidade">Política de Privacidade</Link>
                  {hasTracking && (
                     <button type="button" className="lp-footer__linkbtn" onClick={reopenConsent}>
                        Preferências de cookies
                     </button>
                  )}
               </nav>
            </div>
            <div className="lp-footer__bottom">
               <p>
                  © <CurrentYear /> {site.name}.
                  {crc && <> Registro CRC: {crc}.</>}
                  {cnpj && <> CNPJ: {cnpj}.</>}
               </p>
            </div>
         </div>
      </footer>
   );
};

export default LpFooter;
