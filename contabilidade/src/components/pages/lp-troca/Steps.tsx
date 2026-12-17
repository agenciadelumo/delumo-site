import { steps } from "@/data/LandingTrocaData";
import CtaButtons from "./CtaButtons";

// Etapas da troca conforme as regras conferidas (NBC PG 01, contrato/distrato, Autorizações de Acesso no e-CAC,
// FGTS Digital e Receita Estadual). Texto próprio da landing page; a página de serviço tem a versão institucional.
const Steps = () => (
   <section id="como-funciona" className="lp-section lp-section--gray" aria-labelledby="lp-steps-title" data-track-location="steps">
      <div className="container">
         <div className="lp-section__head">
            <span className="lp-eyebrow lp-eyebrow--blue">Passo a passo</span>
            <h2 id="lp-steps-title" className="lp-section__title">{steps.title}</h2>
            <p>{steps.text}</p>
         </div>
         <ol className="lp-steps list-wrap">
            {steps.items.map((item, i) => (
               <li key={item.title} className="lp-step">
                  <span className="lp-step__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="lp-step__title">{item.title}</h3>
                  <p>{item.desc}</p>
               </li>
            ))}
         </ol>
         <CtaButtons showForm className="lp-cta-buttons--center" />
      </div>
   </section>
);

export default Steps;
