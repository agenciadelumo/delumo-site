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
               <h2 id="lp-about-title" className="lp-section__title">Quem vai cuidar da sua empresa</h2>
               <p>
                  Edison Zambon, sócio-proprietário, lidera a equipe em Erechim desde {site.foundedYear}. Documentos e guias
                  ficam no Portal do Cliente.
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
