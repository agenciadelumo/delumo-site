"use client"
import site from "@/data/site";
import { WhatsAppIcon } from "@/components/pages/services/shared/icons";
import { useCampaign } from "./CampaignContext";
import { PhoneGlyph } from "./CtaButtons";

// Barra fixa no celular (< 768px) com WhatsApp e Ligar. O botão flutuante de WhatsApp fica oculto
// no celular nesta página e o "voltar ao topo" sobe acima da barra (src/styles/zambon-landing.scss).
const StickyMobileCta = () => {
   const campaign = useCampaign();
   const whatsapp = (
      <a key="wa" href={campaign.whatsappHref()} target="_blank" rel="noopener noreferrer" className="lp-sticky__btn lp-sticky__btn--wa">
         <WhatsAppIcon size={20} /> WhatsApp
      </a>
   );
   const phone = (
      <a key="tel" href={site.phoneHref} className="lp-sticky__btn lp-sticky__btn--tel" aria-label={`Ligar: ${site.phone}`}>
         <PhoneGlyph /> Ligar
      </a>
   );
   return (
      <nav className="lp-sticky" aria-label="Contato rápido" data-track-location="sticky-bar">
         {campaign.kind === "google" ? [phone, whatsapp] : [whatsapp, phone]}
      </nav>
   );
};

export default StickyMobileCta;
