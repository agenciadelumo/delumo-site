import site from "@/data/site";
import { ClockIcon, EnvelopeIcon, LocationIcon, PhoneIcon } from "@/components/pages/services/shared/icons";

// Nome, endereço e telefone iguais em todo o site (NAP) + mapa do escritório (carregado só ao chegar perto).
const Location = () => (
   <section id="endereco" className="lp-section lp-location" aria-labelledby="lp-location-title" data-track-location="location">
      <div className="container">
         <div className="row align-items-center gutter-y-30">
            <div className="col-lg-5">
               <span className="lp-eyebrow lp-eyebrow--blue">Onde estamos</span>
               <h2 id="lp-location-title" className="lp-section__title">{site.name} em Erechim</h2>
               <ul className="lp-nap list-wrap">
                  <li><LocationIcon /><span><strong>Endereço</strong><a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer">{site.address.full}</a></span></li>
                  <li><PhoneIcon /><span><strong>Telefone e WhatsApp</strong><a href={site.phoneHref}>{site.phone}</a></span></li>
                  <li><EnvelopeIcon /><span><strong>E-mail</strong><a href={site.emailHref}>{site.email}</a></span></li>
                  <li><ClockIcon /><span><strong>Horário</strong>{site.hours}</span></li>
               </ul>
            </div>
            <div className="col-lg-7">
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
