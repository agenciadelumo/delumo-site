import { home_segments } from "@/data/HomeData";
import site from "@/data/site";

// Segmentos em destaque (mesma lista da home) e área de atendimento.
const Segments = () => (
   <section className="lp-section lp-segments" aria-labelledby="lp-segments-title">
      <div className="container">
         <div className="lp-section__head">
            <span className="lp-eyebrow lp-eyebrow--blue">Para quem</span>
            <h2 id="lp-segments-title" className="lp-section__title">Segmentos que atendemos em Erechim e região</h2>
            <p>
               Empresas do Alto Uruguai e de outras cidades: ao todo, empresas de {site.citiesServed} cidades, com atendimento
               presencial no escritório de Erechim ou a distância.
            </p>
         </div>
         <ul className="lp-tags list-wrap">
            {home_segments.map((segment) => (
               <li key={segment}>{segment}</li>
            ))}
         </ul>
      </div>
   </section>
);

export default Segments;
