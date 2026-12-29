"use client"
import { getImageProps } from "next/image";
import { hero_bullets } from "@/data/LandingTrocaData";
import { CheckIcon } from "@/components/pages/services/shared/CheckList";
import { useCampaign } from "./CampaignContext";
import CtaButtons from "./CtaButtons";
import LeadForm from "./LeadForm";

import hero_lg from "@/assets/img/zambon/hero-troca-de-contador-lg.webp"; // 1600x900 (computador)
import hero_sm from "@/assets/img/zambon/hero-troca-de-contador-sm.webp"; // 720x1200, recorte em retrato (celular)

// Foto de fundo com direção de arte: no celular, um recorte em retrato bem mais leve. O build estático não
// redimensiona imagens (images.unoptimized), por isso os dois arquivos já saem do tamanho certo, em WebP.
const heroCommon = {
   alt: "Contadora entrega documentos ao dono de uma loja de autopeças, no balcão da loja",
   fill: true,
   sizes: "100vw",
   fetchPriority: "high" as const,
   loading: "eager" as const,
};
const { props: { srcSet: heroSmSrcSet, src: heroSmSrc } } = getImageProps({ ...heroCommon, src: hero_sm });
const { props: heroLgProps } = getImageProps({ ...heroCommon, src: hero_lg });

// Primeira dobra: H1 com a intenção "trocar de contador em Erechim", subtítulo, botões e formulário.
// O texto vem da variante escolhida pelo termo do anúncio (lista fechada); no HTML inicial, a variante padrão.
const Hero = () => {
   const { variant, kind } = useCampaign();
   const text = kind === "meta" ? variant.text_social : variant.text;

   return (
      <section className="lp-hero" aria-labelledby="lp-hero-title" data-track-location="hero">
         <picture>
            <source media="(max-width: 767.98px)" srcSet={heroSmSrcSet || heroSmSrc} />
            {/* eslint-disable-next-line jsx-a11y/alt-text -- o alt vem de heroCommon (getImageProps) */}
            <img {...heroLgProps} className="lp-hero__bg" style={{ ...heroLgProps.style, objectFit: "cover", objectPosition: "55% 30%" }} />
         </picture>
         <div className="lp-hero__overlay" aria-hidden="true" />
         <div className="container">
            <div className="row align-items-center align-items-lg-start align-items-xl-center gutter-y-30">
               <div className="col-lg-7">
                  <div className="lp-hero__content">
                     <span className="lp-eyebrow">{variant.eyebrow}</span>
                     <h1 id="lp-hero-title" className="lp-hero__title">{variant.title}</h1>
                     <p className="lp-hero__text">{text}</p>
                     <ul className="lp-hero__bullets list-wrap">
                        {hero_bullets.map((item) => (
                           <li key={item}><CheckIcon /> {item}</li>
                        ))}
                     </ul>
                     {/* No celular os botões somem: o formulário vem logo abaixo e a barra fixa já tem WhatsApp e Ligar */}
                     <CtaButtons dark showForm={kind !== "direct" && kind !== "other"} className="lp-hero__cta" />
                  </div>
               </div>
               <div className="col-lg-5">
                  <LeadForm />
               </div>
            </div>
         </div>
      </section>
   );
};

export default Hero;
