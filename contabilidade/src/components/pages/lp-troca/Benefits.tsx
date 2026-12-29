import Image, { StaticImageData } from "next/image";
import { benefits } from "@/data/LandingTrocaData";

import img_troca from "@/assets/img/zambon/lp-conduzimos-a-troca.webp"; // 720x480
import img_conferencia from "@/assets/img/zambon/lp-conferencia-documentos.webp";
import img_atendimento from "@/assets/img/zambon/lp-atendimento-direto.webp";

// Fotos na mesma ordem de benefits.items (LandingTrocaData.ts).
const photos: { src: StaticImageData; alt: string }[] = [
   { src: img_troca, alt: "Contadora recebe documentos do dono de uma loja de autopeças, no balcão da loja" },
   { src: img_conferencia, alt: "Especialista confere um relatório impresso com o dono de uma empresa" },
   { src: img_atendimento, alt: "Contadora atende um casal de empreendedores no escritório" },
];

const Benefits = () => (
   <section className="lp-section" aria-labelledby="lp-benefits-title">
      <div className="container">
         <div className="lp-section__head">
            <h2 id="lp-benefits-title" className="lp-section__title">{benefits.title}</h2>
         </div>
         <ul className="lp-benefits list-wrap">
            {benefits.items.map((item, i) => (
               <li key={item.title} className="lp-benefit">
                  <Image src={photos[i].src} alt={photos[i].alt} sizes="(max-width: 767px) 100vw, 400px" className="lp-benefit__img" />
                  <div className="lp-benefit__body">
                     <h3 className="lp-benefit__title">{item.title}</h3>
                     <p>{item.desc}</p>
                  </div>
               </li>
            ))}
         </ul>
      </div>
   </section>
);

export default Benefits;
