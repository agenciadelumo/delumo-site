"use client"
import CurrentYear from "@/components/common/CurrentYear"
import Image from "next/image"
import Link from "next/link"

import logo from "@/assets/img/logo/logo-white.png"

import shape_1 from "@/assets/img/images/footer_shape.webp"
import site, { hasSocialProfiles } from "@/data/site"
import service_data from "@/data/ServiceData"
import SocialLinks from "@/layouts/SocialLinks"
import CookiePrefsLink from "@/components/common/CookiePrefsLink"

// Principais serviços exibidos no rodapé (ordem do briefing do cliente)
const footer_slugs = [
   "contabilidade-completa",
   "abertura-de-empresas",
   "troca-de-contador",
   "deixar-de-ser-mei",
   "gestao-fiscal-e-tributaria",
   "folha-de-pagamento",
];
const footer_services = footer_slugs
   .map((slug) => service_data.find((item) => item.slug === slug))
   .filter((item): item is (typeof service_data)[number] => Boolean(item));

const FooterTwo = () => {

   return (
      <footer className="footer__area-two fix">
         <div className="container">
            <div className="footer__top footer__top-two">
               <div className="row">
                  <div className="col-xl-3 col-lg-4 col-md-5">
                     <div className="footer__widget">
                        <div className="footer__logo">
                           <Link href="/"><Image src={logo} alt="Zambon Contabilidade" className="zb-logo" style={{ width: "auto", height: "52px" }} /></Link>
                        </div>
                        <div className="footer__content footer__content-two mb-15">
                           <p style={{ textTransform: "none" }}>Uma contabilidade além do convencional. Desde {site.foundedYear}, ao lado de empresas e empreendedores de Erechim-RS e de outras cidades.</p>
                        </div>
                        <div className="footer__contact">
                           <a href={site.phoneHref} className="phone">{site.phone}</a>
                           <a href={site.emailHref} className="mail" style={{ fontSize: "15px" }}>{site.email.split("@")[0]}@<wbr />{site.email.split("@")[1]}</a>
                        </div>
                     </div>
                  </div>
                  <div className="col-xl-3 col-lg-2 col-md-3 col-6">
                     <div className="footer__widget">
                        <h4 className="footer__widget-title">Institucional</h4>
                        <ul className="list-wrap footer__link">
                           <li><Link href="/" style={{ textTransform: "none" }}>Início</Link></li>
                           <li><Link href="/quem-somos" style={{ textTransform: "none" }}>Quem Somos</Link></li>
                           <li><Link href="/reforma-tributaria" style={{ textTransform: "none" }}>Reforma Tributária</Link></li>
                           <li><Link href="/escala-6x1-x-4x2" style={{ textTransform: "none" }}>Escala 6x1 x 4x2</Link></li>
                           <li><Link href="/troca-de-contador-erechim" style={{ textTransform: "none" }}>Troca de Contador em Erechim</Link></li>
                           <li><Link href="/contato" style={{ textTransform: "none" }}>Contato</Link></li>
                        </ul>
                     </div>
                  </div>
                  <div className="col-xl-2 col-lg-2 col-md-4 col-6">
                     <div className="footer__widget">
                        <h4 className="footer__widget-title">Serviços</h4>
                        <ul className="list-wrap footer__link">
                           {footer_services.map((item) => (
                              <li key={item.slug}><Link href={`/servicos/${item.slug}`} style={{ textTransform: "none" }}>{item.title}</Link></li>
                           ))}
                           <li><Link href="/servicos" style={{ textTransform: "none" }}>Todos os serviços</Link></li>
                        </ul>
                     </div>
                  </div>
                  <div className="col-xl-4 col-lg-4 col-md-6">
                     <div className="footer__widget">
                        <h4 className="footer__widget-title">Atendimento</h4>
                        <div className="footer__newsletter">
                           <p>{site.address.full}<br />{site.hours}</p>
                           <p>Já é cliente? Acesse documentos, guias e relatórios no Portal do Cliente.</p>
                           <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                              <a href={site.panelUrl} target="_blank" rel="noopener noreferrer" className="tg-btn" style={{ textTransform: "none" }}>Portal do Cliente
                                 <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M1 9L9 1M9 1H1M9 1V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M1 9L9 1M9 1H1M9 1V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                 </svg>
                              </a>
                              <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="tg-btn white-btn" style={{ textTransform: "none" }}>WhatsApp</a>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
            <div className="footer__cta-wrap footer__cta-wrap-two" data-sal="slide-up" data-sal-duration="700" data-sal-delay="100">
               <h2 className="title" style={{ textTransform: "none" }}>Vamos
                  <Link href="/contato" className="arrow" aria-label="Ir para a página de contato">
                     <svg width="91" height="31" viewBox="0 0 91 31" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3 15.0566H88M88 15.0566L75.5 2.55664M88 15.0566L75.5 27.5566" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M3 15.0566H88M88 15.0566L75.5 2.55664M88 15.0566L75.5 27.5566" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                     </svg>
                  </Link> conversar?
               </h2>
               <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="tg-btn" style={{ textTransform: "none" }}>Falar no WhatsApp
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                     <path d="M1 9L9 1M9 1H1M9 1V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                     <path d="M1 9L9 1M9 1H1M9 1V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
               </a>
            </div>
         </div>
         <div className="footer__bottom">
            <div className="container">
               <div className="row">
                  {/* Ícones das redes sociais só quando houver perfis cadastrados em site.ts (o WhatsApp
                      continua no botão flutuante e nos botões de contato); sem perfis, o copyright fica centralizado. */}
                  {hasSocialProfiles && (
                     <div className="col-sm-6 order-0 order-sm-2">
                        <div className="footer__social">
                           <ul className="list-wrap">
                              <SocialLinks whatsapp={false} />
                           </ul>
                        </div>
                     </div>
                  )}
                  <div className={hasSocialProfiles ? "col-sm-6" : "col-12"}>
                     <div className={hasSocialProfiles ? "copyright__text" : "copyright__text copyright__text--center"}>
                        <p>© <CurrentYear /> {site.name}. Todos os direitos reservados. <Link href="/politica-de-privacidade" className="zb-copyright-link">Política de Privacidade</Link><CookiePrefsLink /></p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
         <div className="footer__shape">
            <Image src={shape_1} width={484} height={478} alt="" className="rotateme rotatemeTwo" />
            <Image src={shape_1} width={484} height={478} alt="" className="rotateme rotatemeTwo" />
         </div>
      </footer>
   )
}

export default FooterTwo
