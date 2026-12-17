import { signs } from "@/data/LandingTrocaData";

const Signs = () => (
   <section className="lp-section lp-signs" aria-labelledby="lp-signs-title">
      <div className="container">
         <div className="lp-section__head">
            <span className="lp-eyebrow lp-eyebrow--blue">Quando trocar</span>
            <h2 id="lp-signs-title" className="lp-section__title">{signs.title}</h2>
            <p>{signs.text}</p>
         </div>
         <ul className="lp-cards list-wrap">
            {signs.items.map((item) => (
               <li key={item.title} className="lp-card">
                  <i className={`${item.icon} lp-card__icon`} aria-hidden="true"></i>
                  <h3 className="lp-card__title">{item.title}</h3>
                  <p>{item.desc}</p>
               </li>
            ))}
         </ul>
      </div>
   </section>
);

export default Signs;
