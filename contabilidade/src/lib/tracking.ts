// Eventos de conversão (Google Tag Manager / Google Ads / Meta Pixel).
//
// - Sempre registra o evento em window.dataLayer (é só um array local; nada é enviado se o GTM não estiver carregado).
// - Chama gtag/fbq APENAS quando os IDs estão configurados (variáveis NEXT_PUBLIC_*, veja README.md)
//   e os scripts foram carregados (Meta Pixel só depois do consentimento: src/components/common/Analytics.tsx).
// - Sem nenhum ID configurado, nenhum script externo é carregado e o banner de consentimento não aparece.

export const tracking_ids = {
   gtm: process.env.NEXT_PUBLIC_GTM_ID || "",
   googleAds: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "", // ex.: AW-123456789
   googleAdsLeadLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL || "", // rótulo da conversão "Lead"
   metaPixel: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
};

export const hasTracking = Boolean(tracking_ids.gtm || tracking_ids.googleAds || tracking_ids.metaPixel);

export const CONSENT_KEY = "zb_consent"; // "granted" | "denied"
export type ConsentChoice = "granted" | "denied";

export type TrackEventName = "lp_view" | "form_start" | "generate_lead" | "whatsapp_click" | "phone_click";

type Gtag = (...args: unknown[]) => void;
type Fbq = ((...args: unknown[]) => void) & { loaded?: boolean };

declare global {
   interface Window {
      dataLayer?: unknown[];
      gtag?: Gtag;
      fbq?: Fbq;
   }
}

export const readConsent = (): ConsentChoice | null => {
   try {
      const value = window.localStorage.getItem(CONSENT_KEY);
      return value === "granted" || value === "denied" ? value : null;
   } catch {
      return null;
   }
};

const newEventId = () =>
   typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

// Parâmetros aceitos: apenas textos curtos e não pessoais (nunca nome, e-mail ou telefone).
export type TrackParams = Record<string, string | number | boolean | undefined>;

export const trackEvent = (name: TrackEventName, params: TrackParams = {}) => {
   if (typeof window === "undefined") return;
   const event_id = newEventId();
   window.dataLayer = window.dataLayer || [];
   window.dataLayer.push({ event: name, event_id, ...params });

   // Google (gtag.js direto, quando NEXT_PUBLIC_GOOGLE_ADS_ID está definido). Com GTM, as tags são configuradas no contêiner.
   if (typeof window.gtag === "function" && tracking_ids.googleAds) {
      if (name === "generate_lead" && tracking_ids.googleAdsLeadLabel) {
         window.gtag("event", "conversion", {
            send_to: `${tracking_ids.googleAds}/${tracking_ids.googleAdsLeadLabel}`,
            transaction_id: event_id,
         });
      }
      if (name !== "lp_view") window.gtag("event", name, params);
   }

   // Meta Pixel (carregado somente após o consentimento).
   if (typeof window.fbq === "function" && tracking_ids.metaPixel) {
      if (name === "generate_lead") window.fbq("track", "Lead", {}, { eventID: event_id });
      if (name === "whatsapp_click" || name === "phone_click") {
         window.fbq("track", "Contact", { content_name: name === "whatsapp_click" ? "whatsapp" : "telefone" }, { eventID: event_id });
      }
   }
};
