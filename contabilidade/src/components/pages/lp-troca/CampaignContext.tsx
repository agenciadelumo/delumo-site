"use client"
import { createContext, ReactNode, Suspense, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { buildOrigem, recordVisit, resolveVariant, sourceKind, sourceLabel, type Attribution, type SourceKind, type VariantKey } from "@/lib/campaign";
import { whatsappLink } from "@/data/site";
import { hero_variants, lp_whatsapp_message, type HeroVariant } from "@/data/LandingTrocaData";
import { trackEvent } from "@/lib/tracking";

// Personalização da landing page pelo anúncio de origem.
// O HTML gerado no servidor (e no export estático) traz a variante padrão, boa para SEO; depois da
// hidratação, o leitor de parâmetros (dentro de <Suspense>, exigência do useSearchParams no export)
// grava a atribuição e escolhe a variante da lista fechada em hero_variants.

interface CampaignState {
   ready: boolean;
   attribution: Attribution;
   variantKey: VariantKey;
   variant: HeroVariant;
   kind: SourceKind;
   origem: string;
   whatsappHref: (intent?: string) => string;
}

const emptyAttribution: Attribution = { current: null, first: null, last: null };

const buildState = (attribution: Attribution, ready: boolean): CampaignState => {
   const variantKey = resolveVariant(attribution.current);
   const variant = hero_variants[variantKey];
   const phrase = sourceLabel(attribution.current);
   return {
      ready,
      attribution,
      variantKey,
      variant,
      kind: sourceKind(attribution.current),
      origem: buildOrigem(attribution, variantKey),
      whatsappHref: (intent?: string) => whatsappLink(lp_whatsapp_message(phrase, intent ?? variant.whatsapp_intent)),
   };
};

const defaultState = buildState(emptyAttribution, false);
const CampaignContext = createContext<CampaignState>(defaultState);

export const useCampaign = () => useContext(CampaignContext);

const ParamsReader = ({ onRead }: { onRead: (attribution: Attribution) => void }) => {
   const searchParams = useSearchParams();
   const search = searchParams.toString();
   useEffect(() => {
      onRead(recordVisit(search));
   }, [search, onRead]);
   return null;
};

export const CampaignProvider = ({ children }: { children: ReactNode }) => {
   const [attribution, setAttribution] = useState<Attribution | null>(null);
   const value = useMemo(() => (attribution ? buildState(attribution, true) : defaultState), [attribution]);

   const viewed = useRef(false);
   useEffect(() => {
      if (!value.ready || viewed.current) return;
      viewed.current = true; // um lp_view por carregamento da página
      trackEvent("lp_view", { page_path: window.location.pathname, variant: value.variantKey, source_kind: value.kind });
   }, [value]);

   return (
      <CampaignContext.Provider value={value}>
         <Suspense fallback={null}>
            <ParamsReader onRead={setAttribution} />
         </Suspense>
         {children}
      </CampaignContext.Provider>
   );
};
