import Link from "next/link";
import { escala_block } from "@/data/LandingTrocaData";
import CtaButtons from "./CtaButtons";

// Faixa sobre a nova jornada de trabalho (fim da escala 6x1): só as datas oficiais e o convite.
// Explicação completa, fontes e data de conferência ficam em /escala-6x1-x-4x2.
const EscalaBlock = () => (
   <section id="nova-jornada" className="lp-section lp-section--tight lp-escala" aria-labelledby="lp-escala-title" data-track-location="escala">
      <div className="container">
         <div className="lp-section__head">
            <span className="lp-eyebrow">{escala_block.eyebrow}</span>
            <h2 id="lp-escala-title" className="lp-section__title">{escala_block.title}</h2>
            <p>{escala_block.text}</p>
         </div>
         <ol className="lp-timeline list-wrap">
            {escala_block.facts.map((fact) => (
               <li key={fact.date}>
                  <strong>{fact.date}</strong>
                  <span>{fact.text}</span>
               </li>
            ))}
         </ol>
         <CtaButtons dark only="whatsapp" intent={escala_block.cta_whatsapp} whatsappLabel="Simular o impacto na minha folha" className="lp-cta-buttons--center" />
         <p className="lp-escala__more">
            <Link href="/escala-6x1-x-4x2">Ver as regras completas e as fontes oficiais</Link>
         </p>
      </div>
   </section>
);

export default EscalaBlock;
