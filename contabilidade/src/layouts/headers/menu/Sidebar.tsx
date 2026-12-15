"use client"
import Image from "next/image"
import Link from "next/link"
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import MobileMenus from "./MobileMenu";
import SocialLinks from "@/layouts/SocialLinks";
import site from "@/data/site";

import logo from "@/assets/img/logo/logo.png"

interface MobileSidebarProps {
   sidebar: boolean;
   setSidebar: (sidebar: boolean) => void;
}

const Sidebar = ({ sidebar, setSidebar }: MobileSidebarProps) => {

   const pathname = usePathname();
   const close = () => setSidebar(false);

   // Fecha o menu sempre que a rota mudar
   useEffect(() => {
      setSidebar(false);
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [pathname]);

   return (
      <div className={`${sidebar ? "mobile-menu-visible" : ""}`}>
         <div className="tgmobile__menu">
            <nav className="tgmobile__menu-box">
               <div onClick={close} className="close-btn" role="button" aria-label="Fechar menu"><i className="tg-flaticon-close-1"></i></div>
               <div className="nav-logo">
                  <Link href="/" onClick={close}><Image src={logo} alt="Zambon Contabilidade" className="zb-logo" style={{ width: "auto", height: "44px" }} /></Link>
               </div>
               <div className="tgmobile__menu-outer">
                  <MobileMenus onNavigate={close} />
               </div>
               <div className="tgmobile__menu-cta" style={{ padding: "30px 25px 0", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <Link href="/contato" onClick={close} className="tg-btn" style={{ justifyContent: "center", textTransform: "none" }}>Fale Conosco</Link>
                  <a href={site.panelUrl} target="_blank" rel="noopener noreferrer" className="tg-btn black-btn" style={{ justifyContent: "center", textTransform: "none" }}>Portal do Cliente</a>
               </div>
               <div className="social-links">
                  <ul className="list-wrap">
                     <SocialLinks />
                  </ul>
               </div>
            </nav>
         </div>
         <div onClick={close} className="tgmobile__menu-backdrop"></div>
      </div>
   )
}

export default Sidebar
