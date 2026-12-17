import FaqAccordion from "@/components/pages/services/shared/FaqAccordion";
import { lp_faqs, lp_updated } from "@/data/LandingTrocaData";

const Faq = () => (
   <section id="faq" className="lp-section faq__area lp-faq" aria-label="Perguntas frequentes sobre troca de contador">
      <div className="container">
         <div className="row justify-content-center">
            <div className="col-lg-10">
               <FaqAccordion title="Perguntas frequentes sobre trocar de contador" items={lp_faqs} />
               <p className="lp-updated">Página atualizada em <time dateTime={lp_updated.iso}>{lp_updated.label}</time>.</p>
            </div>
         </div>
      </div>
   </section>
);

export default Faq;
