"use client"
import site from "@/data/site";
import { WhatsAppIcon } from "@/components/pages/services/shared/icons";
import { useCampaign } from "./CampaignContext";

// Botões de contato que mudam conforme a origem do anúncio:
// Instagram/Facebook -> WhatsApp em destaque; Google (pesquisa) -> ligação e formulário em destaque.
// Sem parâmetros (visita direta/orgânica), WhatsApp primeiro e telefone em seguida.

interface CtaButtonsProps {
   intent?: string; // complemento da mensagem de WhatsApp (ex.: simulação da nova jornada)
   whatsappLabel?: string;
   showForm?: boolean; // inclui o botão que leva ao formulário
   only?: "whatsapp"; // só o botão de WhatsApp (blocos com um único convite)
   className?: string;
   dark?: boolean; // fundo escuro: botão secundário branco
}

export const PhoneGlyph = () => (
   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
   </svg>
);

const CtaButtons = ({ intent, whatsappLabel = "Falar no WhatsApp", showForm = false, only, className = "", dark = false }: CtaButtonsProps) => {
   const campaign = useCampaign();
   const secondary = dark ? "tg-btn white-btn" : "tg-btn black-btn";

   const whatsapp = (primary: boolean) => (
      <a key="wa" href={campaign.whatsappHref(intent)} target="_blank" rel="noopener noreferrer" className={primary ? "tg-btn lp-btn-whatsapp" : secondary}>
         <WhatsAppIcon size={18} /> {whatsappLabel}
      </a>
   );
   const phone = (primary: boolean) => (
      <a key="tel" href={site.phoneHref} className={primary ? "tg-btn" : secondary}>
         <PhoneGlyph /> Ligar: {site.phone}
      </a>
   );
   const form = (
      <a key="form" href="#formulario" className={secondary}>Pedir proposta</a>
   );

   let buttons;
   if (only === "whatsapp") buttons = [whatsapp(true)];
   else if (campaign.kind === "google") buttons = [phone(true), showForm ? form : whatsapp(false)];
   else if (campaign.kind === "meta") buttons = [whatsapp(true), showForm ? form : phone(false)];
   else buttons = [whatsapp(true), phone(false)];

   return <div className={`lp-cta-buttons ${className}`}>{buttons}</div>;
};

export default CtaButtons;
