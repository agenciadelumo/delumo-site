import { steps } from "@/data/LandingTrocaData";
import CtaButtons from "./CtaButtons";

// Resumo da troca em 3 passos. A página do serviço (/servicos/troca-de-contador) tem a versão completa.
// O id "como-funciona" é usado nos sitelinks dos anúncios.
const Steps = () => (
   <section id="como-funciona" className="lp-section lp-section--gray" aria-labelledby="lp-steps-title" data-track-location="steps">
      <div className="container">
         <div className="lp-section__head">
            <h2 id="lp-steps-title" className="lp-section__title">{steps.title}</h2>
         </div>
         <ol className="lp-steps list-wrap">
            {steps.items.map((item, i) => (
               <li key={item.title} className="lp-step">
                  <span className="lp-step__num" aria-hidden="true">{i + 1}</span>
                  <div>
                     <h3 className="lp-step__title">{item.title}</h3>
                     <p>{item.desc}</p>
                  </div>
               </li>
            ))}
         </ol>
         <CtaButtons showForm className="lp-cta-buttons--center" />
      </div>
   </section>
);

export default Steps;
