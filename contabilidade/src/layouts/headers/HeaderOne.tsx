"use client"
import Image from 'next/image'
import Link from 'next/link'
import NavMenu from './menu/NavMenu'
import { useState } from 'react'
import OffCanvas from './menu/OffCanvas'
import Sidebar from './menu/Sidebar'
import HeaderTopOne from './menu/HeaderTopOne'
import useSticky from '@/hooks/useSticky'

import logo_1 from "@/assets/img/logo/logo.png"

const HeaderOne = () => {

   const { sticky } = useSticky();
   const [sidebar, setSidebar] = useState<boolean>(false);
   const [offCanvas, setOffCanvas] = useState<boolean>(false);

   return (
      <header className="transparent-header">
         <HeaderTopOne />
         <div id="sticky-header" className={`tg-header__area ${sticky ? "sticky-menu" : ""}`}>
            <div className="container custom-container">
               <div className="row">
                  <div className="col-12">
                     <div className="tgmenu__wrap">
                        <nav className="tgmenu__nav">
                           <div className="logo">
                              <Link href="/" aria-label="Zambon Contabilidade - página inicial"><Image src={logo_1} alt="Zambon Contabilidade" className="zb-logo" style={{ width: "auto", height: "50px" }} priority /></Link>
                           </div>
                           <div className="tgmenu__navbar-wrap tgmenu__main-menu d-none d-xl-flex">
                              <NavMenu />
                           </div>
                           <div className="tgmenu__action">
                              <ul className="list-wrap">
                                 <li className="header-btn">
                                    <Link href="/contato" className="tg-btn" style={{ textTransform: "none" }}>Fale conosco</Link>
                                 </li>
                                 <li className="offCanvas-menu">
                                    <a onClick={() => setOffCanvas(true)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOffCanvas(true); } }} tabIndex={0} style={{ cursor: "pointer" }} className="menu-tigger" role="button" aria-label="Abrir informações de contato" aria-expanded={offCanvas}>
                                       <svg width="19" height="20" viewBox="0 0 19 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                          <rect width="4" height="4" rx="2" fill="currentColor" />
                                          <rect x="7.19995" width="4" height="4" rx="2" fill="currentColor" />
                                          <rect x="14.3999" width="4" height="4" rx="2" fill="currentColor" />
                                          <rect y="8" width="4" height="4" rx="2" fill="currentColor" />
                                          <rect x="7.19995" y="8" width="4" height="4" rx="2" fill="currentColor" />
                                          <rect x="14.3999" y="8" width="4" height="4" rx="2" fill="currentColor" />
                                          <rect y="16" width="4" height="4" rx="2" fill="currentColor" />
                                          <rect x="7.19995" y="16" width="4" height="4" rx="2" fill="currentColor" />
                                          <rect x="14.3999" y="16" width="4" height="4" rx="2" fill="currentColor" />
                                       </svg>
                                    </a>
                                 </li>
                              </ul>
                           </div>
                           <div onClick={() => setSidebar(true)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSidebar(true); } }} tabIndex={0} className="mobile-nav-toggler" role="button" aria-label="Abrir menu" aria-expanded={sidebar}>
                              <svg width="19" height="20" viewBox="0 0 19 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                 <rect width="4" height="4" rx="2" fill="currentColor" />
                                 <rect x="7.19995" width="4" height="4" rx="2" fill="currentColor" />
                                 <rect x="14.3999" width="4" height="4" rx="2" fill="currentColor" />
                                 <rect y="8" width="4" height="4" rx="2" fill="currentColor" />
                                 <rect x="7.19995" y="8" width="4" height="4" rx="2" fill="currentColor" />
                                 <rect x="14.3999" y="8" width="4" height="4" rx="2" fill="currentColor" />
                                 <rect y="16" width="4" height="4" rx="2" fill="currentColor" />
                                 <rect x="7.19995" y="16" width="4" height="4" rx="2" fill="currentColor" />
                                 <rect x="14.3999" y="16" width="4" height="4" rx="2" fill="currentColor" />
                              </svg>
                           </div>
                        </nav>
                     </div>
                  </div>
               </div>
            </div>
         </div>
         <OffCanvas offCanvas={offCanvas} setOffCanvas={setOffCanvas} />
         <Sidebar sidebar={sidebar} setSidebar={setSidebar} />
      </header>
   )
}

export default HeaderOne
