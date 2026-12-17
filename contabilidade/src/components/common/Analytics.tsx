"use client"
import Script from "next/script";
import Link from "next/link";
import { useCallback, useEffect, useSyncExternalStore } from "react";
import { CONSENT_KEY, hasTracking, readConsent, trackEvent, tracking_ids, type ConsentChoice } from "@/lib/tracking";

// Tags de medição e banner de consentimento (LGPD), montados uma vez no layout.
// - Sem IDs configurados: não carrega nenhum script externo e não mostra o banner; só registra
//   os cliques em WhatsApp/telefone no dataLayer local (array em memória).
// - Com IDs: o Consent Mode v2 é declarado com tudo "denied" (fila local do dataLayer), mas NENHUM script externo
//   (GTM, gtag.js ou Meta Pixel) é carregado antes do "Aceitar". Com "Recusar", nada de terceiros é carregado.
//   (Opção "básica" do Consent Mode: sem pings sem cookies antes do consentimento, como diz a Política de Privacidade.)
// IDs em variáveis de ambiente (README.md, seção "Medição de campanhas").

const CONSENT_CHANGE_EVENT = "zb:consent-change";

// Escolha de cookies como "store" externo (localStorage), lida com useSyncExternalStore.
// "pending" no servidor e na hidratação (banner oculto), "unset" quando ainda não houve escolha.
type ConsentSnapshot = ConsentChoice | "unset" | "pending";
const subscribeConsent = (callback: () => void) => {
   window.addEventListener("storage", callback);
   window.addEventListener(CONSENT_CHANGE_EVENT, callback);
   return () => {
      window.removeEventListener("storage", callback);
      window.removeEventListener(CONSENT_CHANGE_EVENT, callback);
   };
};
const consentSnapshot = (): ConsentSnapshot => readConsent() ?? "unset";
const consentServerSnapshot = (): ConsentSnapshot => "pending";

const storeConsent = (choice: ConsentChoice | null) => {
   try {
      if (choice) window.localStorage.setItem(CONSENT_KEY, choice);
      else window.localStorage.removeItem(CONSENT_KEY);
   } catch {
      // sem armazenamento: a escolha não fica salva
   }
   window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
};

// Reabre o banner (link "Preferências de cookies"): apaga a escolha salva.
export const reopenConsent = () => storeConsent(null);

const consentUpdate = (choice: ConsentChoice) => ({
   ad_storage: choice,
   analytics_storage: choice,
   ad_user_data: choice,
   ad_personalization: choice,
});

// Clique em qualquer link de WhatsApp ou telefone do site (botão flutuante, cabeçalho, rodapé, landing page).
const useContactClickTracking = () => {
   useEffect(() => {
      const onClick = (event: MouseEvent) => {
         const target = event.target as Element | null;
         const link = target?.closest?.("a[href]") as HTMLAnchorElement | null;
         if (!link) return;
         const href = link.getAttribute("href") || "";
         const location = link.closest("[data-track-location]")?.getAttribute("data-track-location") || undefined;
         const page_path = window.location.pathname;
         if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) trackEvent("whatsapp_click", { page_path, location });
         else if (href.startsWith("tel:")) trackEvent("phone_click", { page_path, location });
      };
      document.addEventListener("click", onClick, { capture: true });
      return () => document.removeEventListener("click", onClick, { capture: true });
   }, []);
};

const ConsentBanner = ({ onChoose }: { onChoose: (choice: ConsentChoice) => void }) => (
   <div className="zb-consent" role="region" aria-label="Aviso de cookies">
      <p>
         Usamos cookies de medição e de anúncios (Google e Meta) somente com a sua autorização, para saber quais campanhas
         trazem contatos. Veja a <Link href="/politica-de-privacidade">Política de Privacidade</Link>.
      </p>
      <div className="zb-consent__actions">
         <button type="button" className="tg-btn" onClick={() => onChoose("granted")}>Aceitar</button>
         <button type="button" className="tg-btn black-btn" onClick={() => onChoose("denied")}>Recusar</button>
      </div>
   </div>
);

const Analytics = () => {
   useContactClickTracking();
   const consent = useSyncExternalStore(subscribeConsent, consentSnapshot, consentServerSnapshot);

   const choose = useCallback((choice: ConsentChoice) => {
      window.gtag?.("consent", "update", consentUpdate(choice));
      storeConsent(choice);
   }, []);

   if (!hasTracking) return null;

   const { gtm, googleAds, metaPixel } = tracking_ids;
   const granted = consent === "granted";
   // Padrões do Consent Mode v2 + escolha já salva. Só cria a fila local (window.dataLayer / gtag); não carrega nada.
   const bootstrap = `
window.dataLayer=window.dataLayer||[];
window.gtag=function(){dataLayer.push(arguments);};
gtag('consent','default',{ad_storage:'denied',analytics_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});
try{var c=localStorage.getItem('${CONSENT_KEY}');if(c==='granted'){gtag('consent','update',{ad_storage:'granted',analytics_storage:'granted',ad_user_data:'granted',ad_personalization:'granted'});}}catch(e){}
gtag('js',new Date());
${googleAds ? `gtag('config',${JSON.stringify(googleAds)});` : ""}
`;
   // Carregador do GTM: só depois do "Aceitar".
   const gtmLoader = gtm
      ? `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${JSON.stringify(gtm)});`
      : "";

   return (
      <>
         {(gtm || googleAds) && <Script id="zb-consent-default" strategy="afterInteractive">{bootstrap}</Script>}
         {gtm && granted && <Script id="zb-gtm" strategy="afterInteractive">{gtmLoader}</Script>}
         {googleAds && granted && <Script id="zb-gtag" strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(googleAds)}`} />}
         {metaPixel && granted && (
            <Script id="zb-meta-pixel" strategy="afterInteractive">{`
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init',${JSON.stringify(metaPixel)});fbq('track','PageView');
`}</Script>
         )}
         {consent === "unset" && <ConsentBanner onChoose={choose} />}
      </>
   );
};

export default Analytics;
