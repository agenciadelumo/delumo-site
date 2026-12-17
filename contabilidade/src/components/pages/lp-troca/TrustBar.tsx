import { trust_items } from "@/data/LandingTrocaData";

// Faixa de confiança: somente fatos já publicados no site (ano de fundação, endereço, cidades atendidas,
// número de serviços em ServiceData e canais de atendimento).
const TrustBar = () => (
   <section className="lp-trust" aria-label="Sobre a Zambon Contabilidade">
      <div className="container">
         <ul className="lp-trust__list list-wrap">
            {trust_items.map((item) => (
               <li key={item.value}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
               </li>
            ))}
         </ul>
      </div>
   </section>
);

export default TrustBar;
