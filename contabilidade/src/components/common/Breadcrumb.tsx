import Link from 'next/link'

// Fundo: foto de gestão/relatórios (zambon/gestao.jpg), recortada em 2880x780 e escurecida
import bg_img from "@/assets/img/zambon/breadcrumb_bg.jpg"

interface BreadcrumbParent {
   title: string;
   link: string;
}

interface DataType {
   title: string;
   sub_title: string;
   // Item intermediário opcional (ex.: Início / Serviços / Abertura de Empresas)
   parent?: BreadcrumbParent;
}

const Breadcrumb = ({ title, sub_title, parent }: DataType) => {
   return (
      <>
         <section className="breadcrumb__area breadcrumb__bg fix" style={{ backgroundImage: `url(${bg_img.src})` }}>
            <div className="container">
               <div className="row">
                  <div className="col-12">
                     <div className="breadcrumb__content">
                        <h1 className="title" style={{ textTransform: "none" }}>{title}</h1>
                        <nav className="breadcrumb" aria-label="Você está em">
                           <span property="itemListElement">
                              <Link href="/">Início</Link>
                           </span>
                           <span className="breadcrumb-separator">/</span>
                           {parent && (
                              <>
                                 <span property="itemListElement" style={{ textTransform: "none" }}>
                                    <Link href={parent.link}>{parent.title}</Link>
                                 </span>
                                 <span className="breadcrumb-separator">/</span>
                              </>
                           )}
                           <span property="itemListElement" aria-current="page" style={{ textTransform: "none" }}>{sub_title}</span>
                        </nav>
                     </div>
                  </div>
               </div>
            </div>
         </section>
      </>
   )
}

export default Breadcrumb
