import site from "@/data/site";
import { ClockIcon, LocationIcon, PhoneIcon } from "@/components/pages/services/shared/icons";
import CtaButtons from "./CtaButtons";

// Chamada final + endereço. Nome, endereço e telefone iguais em todo o site (NAP);
// o mapa só carrega quando o visitante chega perto.
const Location = () => (
   <section id="endereco" className="lp-section lp-location" aria-labelledby="lp-location-title" data-track-location="final-cta">
      <div className="container">
         <div className="row align-items-center gutter-y-30">
            <div className="col-lg-6">
               <h2 id="lp-location-title" className="lp-section__title">Vamos conversar sobre a sua troca?</h2>
               <ul className="lp-nap list-wrap">
                  <li><LocationIcon /><a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer">{site.address.full}</a></li>
                  <li><PhoneIcon /><a href={site.phoneHref}>{site.phone}</a></li>
                  <li><ClockIcon /><span>{site.hours}</span></li>
               </ul>
               <CtaButtons dark showForm />
            </div>
            <div className="col-lg-6">
               <div className="lp-map">
                  <iframe
                     src={site.address.mapsEmbed}
                     title={`Mapa: ${site.name} - ${site.address.full}`}
                     loading="lazy"
                     referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
               </div>
            </div>
         </div>
      </div>
   </section>
);

export default Location;
