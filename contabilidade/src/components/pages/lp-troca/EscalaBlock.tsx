import Image from "next/image";
import Link from "next/link";
import { escala_block, lp_updated } from "@/data/LandingTrocaData";
import CtaButtons from "./CtaButtons";

import escala_img from "@/assets/img/zambon/escala-equipe-restaurante.jpg";

// Autoridade na nova jornada de trabalho (fim da escala 6x1): só fatos dos textos oficiais, com fontes e data.
// A explicação completa fica em /escala-6x1-x-4x2.
const EscalaBlock = () => (
   <section id="nova-jornada" className="lp-section lp-escala" aria-labelledby="lp-escala-title" data-track-location="escala">
      <div className="container">
         <div className="row align-items-center gutter-y-30">
            <div className="col-lg-6 order-lg-2">
               <span className="lp-eyebrow">{escala_block.eyebrow}</span>
               <h2 id="lp-escala-title" className="lp-section__title">{escala_block.title}</h2>
               <p>{escala_block.text}</p>
               <ol className="lp-timeline list-wrap">
                  {escala_block.facts.map((fact) => (
                     <li key={fact.date}>
                        <strong>{fact.date}</strong>
                        <span>{fact.text}</span>
                     </li>
                  ))}
               </ol>
               <p className="lp-escala__note">{escala_block.note}</p>
               <CtaButtons dark intent={escala_block.cta_whatsapp} whatsappLabel="Simular o impacto na minha folha" />
               <p className="lp-escala__more">
                  <Link href="/escala-6x1-x-4x2">Entenda as novas regras: escala 6x1 x 4x2</Link>
               </p>
               <p className="lp-escala__sources">
                  Fontes oficiais:{" "}
                  {escala_block.sources.map((source, i) => (
                     <span key={source.url}>
                        {i > 0 && "; "}
                        <a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a>
                     </span>
                  ))}
                  . Conferido em <time dateTime={lp_updated.iso}>{lp_updated.label}</time>.
               </p>
            </div>
            <div className="col-lg-6">
               <div className="lp-photo lp-photo--square">
                  <Image
                     src={escala_img}
                     alt="Equipe de um restaurante se prepara para o turno enquanto a gerente confere a escala de trabalho"
                     sizes="(max-width: 991px) 100vw, 540px"
                     style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
               </div>
            </div>
         </div>
      </div>
   </section>
);

export default EscalaBlock;
