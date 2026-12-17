"use client"
import Image from "next/image";
import Link from "next/link";
import site from "@/data/site";
import { WhatsAppIcon } from "@/components/pages/services/shared/icons";
import { useCampaign } from "./CampaignContext";
import { PhoneGlyph } from "./CtaButtons";

import logo from "@/assets/img/logo/logo-white.webp"; // 2x da altura exibida (46px), em WebP

// Cabeçalho enxuto da landing page: logo, telefone e WhatsApp. Sem menu, para não tirar o foco do contato.
const LpHeader = () => {
   const campaign = useCampaign();
   return (
      <header className="lp-header" data-track-location="header">
         <div className="container">
            <div className="lp-header__wrap">
               <Link href="/" className="lp-header__logo" aria-label="Zambon Contabilidade - página inicial">
                  <Image src={logo} alt="Zambon Contabilidade" priority style={{ width: "auto", height: "46px" }} />
               </Link>
               <div className="lp-header__actions">
                  <a href={site.phoneHref} className="lp-header__phone" aria-label={`Ligar para a Zambon: ${site.phone}`}>
                     <PhoneGlyph /> <span>{site.phone}</span>
                  </a>
                  <a href={campaign.whatsappHref()} target="_blank" rel="noopener noreferrer" className="tg-btn lp-btn-whatsapp lp-header__wa" aria-label="Falar no WhatsApp">
                     <WhatsAppIcon size={18} /> <span>Falar no WhatsApp</span>
                  </a>
               </div>
            </div>
         </div>
      </header>
   );
};

export default LpHeader;
