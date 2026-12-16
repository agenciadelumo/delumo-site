"use client"
import Image from "next/image"
import Link from "next/link"
import { useEffect, type KeyboardEvent } from "react";
import { usePathname } from "next/navigation";
import MobileMenus from "./MobileMenu";
import SocialLinks from "@/layouts/SocialLinks";
import site, { hasSocialProfiles } from "@/data/site";
import { WhatsAppIcon } from "@/components/pages/services/shared/icons";

import logo from "@/assets/img/logo/logo.png"

interface MobileSidebarProps {
   sidebar: boolean;
   setSidebar: (sidebar: boolean) => void;
}

const Sidebar = ({ sidebar, setSidebar }: MobileSidebarProps) => {

   const pathname = usePathname();
   const close = () => setSidebar(false);
   // Botões feitos com <div> (markup do template): Enter/Espaço também acionam
   const onKeyClose = (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Enter" || e.key === " ") {
         e.preventDefault();
         close();
      }
   };

   // Fecha o menu sempre que a rota mudar
   useEffect(() => {
      setSidebar(false);
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [pathname]);

   // Com o menu aberto: trava a rolagem da página ao fundo e fecha com Esc
   useEffect(() => {
      if (!sidebar) return;
      const html = document.documentElement;
      const prevBody = document.body.style.overflow;
      const prevHtml = html.style.overflow;
      document.body.style.overflow = "hidden";
      html.style.overflow = "hidden";
      const onEsc = (e: globalThis.KeyboardEvent) => { if (e.key === "Escape") setSidebar(false); };
      window.addEventListener("keydown", onEsc);
      return () => {
         document.body.style.overflow = prevBody;
         html.style.overflow = prevHtml;
         window.removeEventListener("keydown", onEsc);
      };
   }, [sidebar, setSidebar]);

   return (
      <div className={`${sidebar ? "mobile-menu-visible" : ""}`}>
         <div className="tgmobile__menu">
            <nav className="tgmobile__menu-box">
               <div onClick={close} onKeyDown={onKeyClose} tabIndex={sidebar ? 0 : -1} className="close-btn" role="button" aria-label="Fechar menu"><i className="tg-flaticon-close-1"></i></div>
               {/* Mesmo arquivo do logo do cabeçalho (já carregado): "eager" evita o falso alerta de LCP do Next em dev */}
               <div className="nav-logo">
                  <Link href="/" onClick={close}><Image src={logo} alt="Zambon Contabilidade" className="zb-logo" style={{ width: "auto", height: "44px" }} loading="eager" /></Link>
               </div>
               <div className="tgmobile__menu-outer">
                  <MobileMenus onNavigate={close} />
               </div>
               <div className="tgmobile__menu-cta" style={{ padding: "30px 25px 0", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <Link href="/contato" onClick={close} className="tg-btn" style={{ justifyContent: "center", textTransform: "none" }}>Fale conosco</Link>
                  <a href={site.panelUrl} target="_blank" rel="noopener noreferrer" className="tg-btn black-btn" style={{ justifyContent: "center", textTransform: "none" }}>Portal do Cliente</a>
               </div>
               {/* Contatos rápidos: o painel "offcanvas" do desktop não aparece abaixo de 1200px */}
               <div className="tgmobile__menu-contact">
                  <ul className="list-wrap">
                     <li>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                           <path d="M21.2956 16.6422V19.4523C21.2967 19.7132 21.2432 19.9714 21.1387 20.2104C21.0342 20.4495 20.8809 20.664 20.6887 20.8404C20.4965 21.0167 20.2695 21.151 20.0224 21.2346C19.7753 21.3182 19.5134 21.3492 19.2536 21.3257C16.3712 21.0125 13.6025 20.0276 11.1699 18.4501C8.90672 17.0119 6.9879 15.0931 5.54976 12.8299C3.96673 10.3862 2.98157 7.60406 2.67411 4.70874C2.6507 4.44972 2.68148 4.18865 2.7645 3.94217C2.84751 3.6957 2.98094 3.4692 3.15629 3.27712C3.33163 3.08503 3.54505 2.93156 3.78296 2.82647C4.02087 2.72139 4.27805 2.66699 4.53813 2.66675H7.34822C7.8028 2.66227 8.2435 2.82325 8.58818 3.11967C8.93285 3.41609 9.15798 3.82773 9.22161 4.27786C9.34021 5.17715 9.56018 6.06014 9.87729 6.90998C10.0033 7.24524 10.0306 7.60961 9.95589 7.9599C9.88118 8.31019 9.70762 8.63173 9.45578 8.88641L8.26618 10.076C9.59962 12.4211 11.5413 14.3627 13.8864 15.6962L15.076 14.5066C15.3306 14.2547 15.6522 14.0812 16.0025 14.0065C16.3527 13.9318 16.7171 13.959 17.0524 14.0851C17.9022 14.4022 18.7852 14.6221 19.6845 14.7408C20.1395 14.8049 20.5551 15.0341 20.8521 15.3847C21.1492 15.7353 21.307 16.1829 21.2956 16.6422Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <a href={site.phoneHref}>{site.phone}</a>
                     </li>
                     <li>
                        <WhatsAppIcon size={20} />
                        <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer">Falar no WhatsApp</a>
                     </li>
                     <li>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                           <path d="M12 22.6667C17.891 22.6667 22.6667 17.891 22.6667 12C22.6667 6.10896 17.891 1.33334 12 1.33334C6.10896 1.33334 1.33334 6.10896 1.33334 12C1.33334 17.891 6.10896 22.6667 12 22.6667Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                           <path d="M12 5.6V12L16 14.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span>{site.hours}</span>
                     </li>
                  </ul>
               </div>
               {/* Ícones das redes sociais só quando houver perfis cadastrados em site.ts ("Falar no WhatsApp" fica acima) */}
               {hasSocialProfiles && (
                  <div className="social-links">
                     <ul className="list-wrap">
                        <SocialLinks whatsapp={false} />
                     </ul>
                  </div>
               )}
            </nav>
         </div>
         <div onClick={close} className="tgmobile__menu-backdrop"></div>
      </div>
   )
}

export default Sidebar
