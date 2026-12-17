"use client"
import WhatsAppFloat from "@/components/common/WhatsAppFloat";
import { useCampaign } from "./CampaignContext";

// Botão flutuante com a mensagem da campanha; no celular fica oculto (a barra fixa já tem o WhatsApp).
const LpWhatsAppFloat = () => {
   const campaign = useCampaign();
   // data-track-location: o clique entra no dataLayer como whatsapp_click com location "float".
   return (
      <div data-track-location="float">
         <WhatsAppFloat href={campaign.whatsappHref()} className="whatsapp-float lp-float" />
      </div>
   );
};

export default LpWhatsAppFloat;
