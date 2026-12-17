import Image from "next/image";
import { documents, no_worries } from "@/data/LandingTrocaData";
import CheckList from "@/components/pages/services/shared/CheckList";

import img_orientacao from "@/assets/img/zambon/orientacao-contadora-cliente.jpg";

// "Com o que você não precisa se preocupar" + documentos e acessos que serão pedidos.
const NoWorries = () => (
   <>
      <section className="lp-section" aria-labelledby="lp-noworries-title">
         <div className="container">
            <div className="row align-items-center gutter-y-30">
               <div className="col-lg-5">
                  <div className="lp-photo">
                     <Image
                        src={img_orientacao}
                        alt="Especialista explica um relatório impresso ao dono de uma empresa, em uma mesa de reunião"
                        sizes="(max-width: 991px) 100vw, 480px"
                        style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "20% center" }}
                     />
                  </div>
               </div>
               <div className="col-lg-7">
                  <span className="lp-eyebrow lp-eyebrow--blue">Sem dor de cabeça</span>
                  <h2 id="lp-noworries-title" className="lp-section__title">{no_worries.title}</h2>
                  <CheckList items={no_worries.items} />
               </div>
            </div>
         </div>
      </section>
      <section id="documentos" className="lp-section lp-section--gray" aria-labelledby="lp-docs-title">
         <div className="container">
            <div className="lp-section__head">
               <span className="lp-eyebrow lp-eyebrow--blue">Checklist</span>
               <h2 id="lp-docs-title" className="lp-section__title">{documents.title}</h2>
               <p>{documents.text}</p>
            </div>
            <div className="row gutter-y-30">
               {[documents.from_you, documents.from_previous].map((group) => (
                  <div key={group.title} className="col-lg-6">
                     <div className="lp-doc-card">
                        <h3 className="lp-doc-card__title">{group.title}</h3>
                        <CheckList items={group.items} />
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>
   </>
);

export default NoWorries;
