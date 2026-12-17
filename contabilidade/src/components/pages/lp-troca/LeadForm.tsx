"use client"
import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import useContactForm from "@/components/forms/useContactForm";
import Honeypot from "@/components/forms/Honeypot";
import site from "@/data/site";
import { form_reasons, form_regimes, lp_service_title } from "@/data/LandingTrocaData";
import { trackEvent } from "@/lib/tracking";
import { WhatsAppIcon } from "@/components/pages/services/shared/icons";
import { useCampaign } from "./CampaignContext";

// Formulário curto da landing page. A API exige nome, e-mail, telefone, serviço e mensagem (5+ caracteres):
// a mensagem é montada a partir das opções marcadas (regime e motivo) e do comentário opcional.
// O campo oculto "origem" leva o resumo da campanha (src/lib/campaign.ts), nunca IDs de clique completos.

const buildMensagem = (formData: FormData) => {
   const regime = String(formData.get("regime") || "Não informado");
   const motivo = String(formData.get("motivo") || "Não informado");
   const comentario = String(formData.get("comentario") || "").trim();
   return [
      "Pedido pela página Troca de Contador em Erechim.",
      `Regime/porte: ${regime}.`,
      `Motivo da troca: ${motivo}.`,
      comentario ? `Comentário: ${comentario}` : "",
   ]
      .filter(Boolean)
      .join("\n");
};

const LeadForm = ({ headingId = "lp-form-title" }: { headingId?: string }) => {
   const campaign = useCampaign();
   const started = useRef(false);
   const [sent, setSent] = useState(false);
   const [phoneError, setPhoneError] = useState("");
   const sentHeadingRef = useRef<HTMLHeadingElement>(null);

   const { formRef, onSubmit, isPending, id, state } = useContactForm({
      transform: (formData) => {
         formData.set("servico", lp_service_title);
         formData.set("mensagem", buildMensagem(formData));
         formData.set("origem", campaign.origem);
      },
      onSuccess: () => {
         setSent(true);
         trackEvent("generate_lead", { page_path: window.location.pathname, form: "lp-troca", variant: campaign.variantKey, source_kind: campaign.kind });
      },
      whatsappHref: campaign.whatsappHref(),
   });

   // Depois do envio, o formulário vira um aviso bem mais curto: leva a tela e o foco até ele
   // (no celular, sem isso o aviso ficava acima da tela e o foco voltava para o início da página).
   useEffect(() => {
      if (!sent) return;
      const heading = sentHeadingRef.current;
      if (!heading) return;
      heading.focus({ preventScroll: true });
      const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      heading.closest(".lp-form")?.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" });
   }, [sent]);

   const onFocus = () => {
      if (started.current) return;
      started.current = true;
      trackEvent("form_start", { page_path: window.location.pathname, form: "lp-troca" });
   };

   const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
      const phone = event.currentTarget.elements.namedItem("telefone") as HTMLInputElement | null;
      const digits = (phone?.value || "").replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 13) {
         event.preventDefault();
         setPhoneError("Informe o telefone ou WhatsApp com DDD, por exemplo (54) 99999-9999.");
         phone?.focus();
         return;
      }
      setPhoneError("");
      onSubmit(event);
   };

   const isGoogle = campaign.kind === "google";
   const errorMessage = !isPending && state.ts && !state.success ? state.error || "" : "";
   const errorOffersWhatsapp = errorMessage.includes("WhatsApp");

   if (sent) {
      return (
         <div className="lp-form lp-form--sent" data-track-location="form">
            <h2 className="lp-form__title" id={headingId} tabIndex={-1} ref={sentHeadingRef}>Pedido recebido!</h2>
            <p>
               Obrigado. A equipe da Zambon vai entrar em contato pelo telefone ou e-mail informado, em horário comercial
               ({site.hours.toLowerCase()}).
            </p>
            <p>Se preferir adiantar a conversa, chame no WhatsApp:</p>
            <a href={campaign.whatsappHref()} target="_blank" rel="noopener noreferrer" className="tg-btn lp-btn-whatsapp">
               <WhatsAppIcon size={18} /> Falar no WhatsApp
            </a>
         </div>
      );
   }

   return (
      <form
         ref={formRef}
         id="formulario"
         onSubmit={handleSubmit}
         onFocus={onFocus}
         className="lp-form"
         aria-labelledby={headingId}
         data-track-location="form"
         style={{ position: "relative" }}
      >
         <h2 className="lp-form__title" id={headingId}>{isGoogle ? "Peça sua proposta de troca" : "Quero trocar de contador"}</h2>
         <p className="lp-form__text">Formulário curto: só nome, telefone e e-mail são obrigatórios. A Zambon retorna em horário comercial.</p>
         <Honeypot />
         <input type="hidden" name="servico" value={lp_service_title} />
         <input type="hidden" name="origem" value={campaign.origem} />
         <input type="hidden" name="mensagem" value="Pedido pela página Troca de Contador em Erechim." />

         <div className="lp-form__grid">
            <div className="lp-field lp-field--full">
               <label htmlFor={`${id}-nome`}>Nome <span aria-hidden="true">*</span></label>
               <input id={`${id}-nome`} type="text" name="nome" autoComplete="name" required minLength={2} maxLength={120} />
            </div>
            <div className="lp-field">
               <label htmlFor={`${id}-telefone`}>WhatsApp ou telefone <span aria-hidden="true">*</span></label>
               <input
                  id={`${id}-telefone`}
                  type="tel"
                  inputMode="tel"
                  name="telefone"
                  autoComplete="tel"
                  placeholder="(54) 9..."
                  required
                  maxLength={30}
                  aria-invalid={phoneError ? true : undefined}
                  aria-describedby={phoneError ? `${id}-telefone-erro` : undefined}
                  onChange={() => phoneError && setPhoneError("")}
               />
               {phoneError && <p className="lp-field__error" id={`${id}-telefone-erro`} role="alert">{phoneError}</p>}
            </div>
            <div className="lp-field">
               <label htmlFor={`${id}-email`}>E-mail <span aria-hidden="true">*</span></label>
               <input id={`${id}-email`} type="email" name="email" autoComplete="email" required maxLength={160} />
            </div>
         </div>

         <fieldset className="lp-chips">
            <legend>Regime da empresa <span className="lp-optional">(opcional)</span></legend>
            <div className="lp-chips__list">
               {form_regimes.map((option) => (
                  <label key={option} className="lp-chip">
                     <input type="radio" name="regime" value={option} />
                     <span>{option}</span>
                  </label>
               ))}
            </div>
         </fieldset>

         <div className="lp-field lp-field--full">
            <label htmlFor={`${id}-motivo`}>Principal motivo da troca <span className="lp-optional">(opcional)</span></label>
            <select id={`${id}-motivo`} name="motivo" defaultValue="">
               <option value="">Selecione</option>
               {form_reasons.map((option) => (
                  <option key={option} value={option}>{option}</option>
               ))}
            </select>
         </div>

         <div className="lp-field lp-field--full">
            <label htmlFor={`${id}-comentario`}>Quer contar mais? <span className="lp-optional">(opcional)</span></label>
            <textarea id={`${id}-comentario`} name="comentario" rows={2} maxLength={2000}></textarea>
         </div>

         {/* Erro do envio visível no próprio formulário (além do aviso no topo da tela) e anunciado por leitores de tela */}
         <div className="lp-form__error" aria-live="assertive">
            {errorMessage && (
               <p className="lp-field__error">
                  {errorMessage}
                  {errorOffersWhatsapp && (
                     <>
                        {" "}
                        <a href={campaign.whatsappHref()} target="_blank" rel="noopener noreferrer">Abrir o WhatsApp</a>
                     </>
                  )}
               </p>
            )}
         </div>
         <button type="submit" className="tg-btn lp-form__submit" disabled={isPending} aria-busy={isPending}>
            {isPending ? "Enviando..." : "Quero receber o contato"}
         </button>
         <p className="lp-form__privacy">
            Usamos seus dados só para responder a este pedido. Veja a <Link href="/politica-de-privacidade">Política de Privacidade</Link>.
         </p>
      </form>
   );
};

export default LeadForm;
