import CtaButtons from "./CtaButtons";

const FinalCta = () => (
   <section className="lp-final" aria-labelledby="lp-final-title" data-track-location="final-cta">
      <div className="container">
         <div className="lp-final__box">
            <h2 id="lp-final-title" className="lp-final__title">Vamos conversar sobre a troca de contador?</h2>
            <p>Conte o momento da sua empresa. Apresentamos escopo e valores por escrito antes de qualquer contratação.</p>
            <CtaButtons dark showForm className="lp-cta-buttons--center" />
         </div>
      </div>
   </section>
);

export default FinalCta;
