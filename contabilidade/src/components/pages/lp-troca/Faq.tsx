import FaqAccordion from "@/components/pages/services/shared/FaqAccordion";
import { lp_faqs } from "@/data/LandingTrocaData";

const Faq = () => (
   <section id="faq" className="lp-section faq__area lp-faq" aria-label="Perguntas frequentes sobre troca de contador">
      <div className="container">
         <div className="row justify-content-center">
            <div className="col-lg-10">
               <FaqAccordion title="Dúvidas sobre a troca de contador" items={lp_faqs} />
            </div>
         </div>
      </div>
   </section>
);

export default Faq;
