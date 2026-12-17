import EdisonVideo from "@/components/common/EdisonVideo";
import testi_data from "@/data/TestimonialData";
import site from "@/data/site";

// Quem atende: vídeo institucional (Edison Zambon, sócio-proprietário) e os 2 depoimentos reais já publicados.
const testimonials = testi_data.filter((item) => item.page === "home_1");

const About = () => (
   <section className="lp-section lp-section--gray" aria-labelledby="lp-about-title">
      <div className="container">
         <div className="row align-items-center gutter-y-30">
            <div className="col-lg-5">
               <EdisonVideo className="lp-video" salDirection="slide-right" />
            </div>
            <div className="col-lg-7">
               <span className="lp-eyebrow lp-eyebrow--blue">Quem vai cuidar da sua empresa</span>
               <h2 id="lp-about-title" className="lp-section__title">Um escritório em Erechim desde {site.foundedYear}</h2>
               <p>
                  A equipe da Zambon Contabilidade é liderada pelo sócio-proprietário Edison Zambon. Você fala diretamente com
                  quem acompanha a sua contabilidade, no escritório da Rua Itália, por telefone, WhatsApp ou e-mail, e acessa
                  documentos e guias pelo Portal do Cliente.
               </p>
               <div className="lp-quotes">
                  {testimonials.map((item) => (
                     <figure key={item.id} className="lp-quote">
                        <blockquote><p>{item.desc}</p></blockquote>
                        <figcaption>{item.name} · {item.designation}</figcaption>
                     </figure>
                  ))}
               </div>
            </div>
         </div>
      </div>
   </section>
);

export default About;
