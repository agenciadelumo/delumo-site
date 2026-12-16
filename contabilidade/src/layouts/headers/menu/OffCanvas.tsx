import Image from "next/image"
import Link from "next/link"
import site, { hasSocialProfiles } from "@/data/site"
import SocialLinks from "@/layouts/SocialLinks"

import logo from "@/assets/img/logo/logo.png"

interface MobileSidebarProps {
   offCanvas: boolean;
   setOffCanvas: (offCanvas: boolean) => void;
}

const OffCanvas = ({ offCanvas, setOffCanvas }: MobileSidebarProps) => {

   return (
      <>
         <div className={`offCanvas__info ${offCanvas ? "active" : ""}`}>
            <div className="offCanvas__close-icon menu-close">
               <button onClick={() => setOffCanvas(false)} aria-label="Fechar">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                     <path d="M13 1L1 13M1 1L13 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
               </button>
            </div>
            {/* Mesmo arquivo do logo do cabeçalho (já carregado): "eager" evita o falso alerta de LCP do Next em dev */}
            <div className="offCanvas__logo mb-30">
               <Link href="/" onClick={() => setOffCanvas(false)}><Image src={logo} alt="Zambon Contabilidade" className="zb-logo" style={{ width: "auto", height: "44px" }} loading="eager" /></Link>
            </div>
            <div className="offCanvas__content">
               <p style={{ textTransform: "none" }}>
                  Uma contabilidade além do convencional. Desde {site.foundedYear}, a Zambon Contabilidade atua de forma próxima e proativa para impulsionar o crescimento de empresas de Erechim-RS e de outras cidades.
               </p>
            </div>
            <div className="offCanvas__info-wrap mb-30">
               <h2 className="offCanvas__title" style={{ textTransform: "none" }}>Contatos</h2>
               <div className="offCanvas__info-list">
                  <div className="offCanvas__info-list-item">
                     <div className="icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                           <path d="M19.9998 10.0606C19.9998 16.8485 11.3332 22.6667 11.3332 22.6667C11.3332 22.6667 2.6665 16.8485 2.6665 10.0606C2.6665 7.746 3.5796 5.52618 5.20491 3.8895C6.83023 2.25282 9.03463 1.33334 11.3332 1.33334C13.6317 1.33334 15.8361 2.25282 17.4614 3.8895C19.0867 5.52618 19.9998 7.746 19.9998 10.0606Z" stroke="currentColor" strokeWidth="1.73333" strokeLinecap="round" strokeLinejoin="round" />
                           <path d="M11.3332 12.9697C12.9287 12.9697 14.2221 11.6673 14.2221 10.0606C14.2221 8.45397 12.9287 7.15153 11.3332 7.15153C9.73768 7.15153 8.44428 8.45397 8.44428 10.0606C8.44428 11.6673 9.73768 12.9697 11.3332 12.9697Z" stroke="currentColor" strokeWidth="1.73333" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                     </div>
                     <p style={{ textTransform: "none" }}><a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer">{site.address.full}</a></p>
                  </div>
                  <div className="offCanvas__info-list-item">
                     <div className="icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                           <path d="M21.2956 16.6422V19.4523C21.2967 19.7132 21.2432 19.9714 21.1387 20.2104C21.0342 20.4495 20.8809 20.664 20.6887 20.8404C20.4965 21.0167 20.2695 21.151 20.0224 21.2346C19.7753 21.3182 19.5134 21.3492 19.2536 21.3257C16.3712 21.0125 13.6025 20.0276 11.1699 18.4501C8.90672 17.0119 6.9879 15.0931 5.54976 12.8299C3.96673 10.3862 2.98157 7.60406 2.67411 4.70874C2.6507 4.44972 2.68148 4.18865 2.7645 3.94217C2.84751 3.6957 2.98094 3.4692 3.15629 3.27712C3.33163 3.08503 3.54505 2.93156 3.78296 2.82647C4.02087 2.72139 4.27805 2.66699 4.53813 2.66675H7.34822C7.8028 2.66227 8.2435 2.82325 8.58818 3.11967C8.93285 3.41609 9.15798 3.82773 9.22161 4.27786C9.34021 5.17715 9.56018 6.06014 9.87729 6.90998C10.0033 7.24524 10.0306 7.60961 9.95589 7.9599C9.88118 8.31019 9.70762 8.63173 9.45578 8.88641L8.26618 10.076C9.59962 12.4211 11.5413 14.3627 13.8864 15.6962L15.076 14.5066C15.3306 14.2547 15.6522 14.0812 16.0025 14.0065C16.3527 13.9318 16.7171 13.959 17.0524 14.0851C17.9022 14.4022 18.7852 14.6221 19.6845 14.7408C20.1395 14.8049 20.5551 15.0341 20.8521 15.3847C21.1492 15.7353 21.307 16.1829 21.2956 16.6422Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                     </div>
                     <a href={site.phoneHref}>{site.phone}</a>
                  </div>
                  <div className="offCanvas__info-list-item">
                     <div className="icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                           <path d="M22.6668 6C22.6668 4.9 21.7068 4 20.5335 4H3.46683C2.2935 4 1.3335 4.9 1.3335 6M22.6668 6V18C22.6668 19.1 21.7068 20 20.5335 20H3.46683C2.2935 20 1.3335 19.1 1.3335 18V6M22.6668 6L12.0002 13.0001L1.3335 6" stroke="currentColor" strokeWidth="1.46667" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                     </div>
                     <a href={site.emailHref}>{site.email.split("@")[0]}@<wbr />{site.email.split("@")[1]}</a>
                  </div>
                  <div className="offCanvas__info-list-item">
                     <div className="icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                           <path d="M12 22.6667C17.891 22.6667 22.6667 17.891 22.6667 12C22.6667 6.10896 17.891 1.33334 12 1.33334C6.10896 1.33334 1.33334 6.10896 1.33334 12C1.33334 17.891 6.10896 22.6667 12 22.6667Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                           <path d="M12 5.6V12L16 14.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                     </div>
                     <p style={{ textTransform: "none" }}>{site.hours}</p>
                  </div>
               </div>
            </div>
            <div className="offCanvas__btn mb-30" style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
               <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="tg-btn" style={{ textTransform: "none" }}>Falar no WhatsApp</a>
               <a href={site.panelUrl} target="_blank" rel="noopener noreferrer" className="tg-btn black-btn" style={{ textTransform: "none" }}>Portal do Cliente</a>
            </div>
            {/* Só exibe "Redes sociais" quando houver perfis cadastrados em site.ts (o WhatsApp já está no botão acima) */}
            {hasSocialProfiles && (
               <div className="offCanvas__social-wrap">
                  <h2 className="offCanvas__title" style={{ textTransform: "none" }}>Redes sociais</h2>
                  <ul className="list-wrap">
                     <SocialLinks whatsapp={false} />
                  </ul>
               </div>
            )}
         </div>
         <div onClick={() => setOffCanvas(false)} className={`offCanvas__overly ${offCanvas ? "active" : ""}`}></div>
      </>
   )
}

export default OffCanvas
