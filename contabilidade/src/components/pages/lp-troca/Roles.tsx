import { roles } from "@/data/LandingTrocaData";
import CheckList from "@/components/pages/services/shared/CheckList";

// "Quem faz o quê": as tarefas de cada lado, incluindo documentos e acessos.
// O id "documentos" é usado nos sitelinks dos anúncios.
const Roles = () => (
   <section id="documentos" className="lp-section" aria-labelledby="lp-roles-title">
      <div className="container">
         <div className="lp-section__head">
            <h2 id="lp-roles-title" className="lp-section__title">{roles.title}</h2>
         </div>
         <div className="lp-roles">
            <div className="lp-role">
               <h3 className="lp-role__title">{roles.you.title}</h3>
               <CheckList items={roles.you.items} />
            </div>
            <div className="lp-role lp-role--zambon">
               <h3 className="lp-role__title">{roles.zambon.title}</h3>
               <CheckList items={roles.zambon.items} />
            </div>
         </div>
      </div>
   </section>
);

export default Roles;
