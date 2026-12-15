"use client";
import menu_data from "@/data/MenuData";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import { isActiveRoute, isExactRoute } from "./isActiveRoute";

interface MobileMenusProps {
   onNavigate?: () => void;
}

const noTransform = { textTransform: "none" as const };

const MobileMenus = ({ onNavigate }: MobileMenusProps) => {

   const currentRoute = usePathname();

   // Submenu aberto: começa aberto se a rota atual pertence a ele (ex.: /servicos/xxx).
   const [navTitle, setNavTitle] = useState<string>(
      () => menu_data.find((m) => m.has_dropdown && isActiveRoute(currentRoute, m.link))?.title ?? ""
   );

   // Abre ou fecha o submenu do item pai (botão "+")
   const toggleSubMenu = (menu: string) => {
      setNavTitle((prev: string) => (prev === menu ? "" : menu));
   };

   return (
      <ul className="navigation">
         {menu_data.map((menu, i) => (
            <React.Fragment key={i}>
               {menu.has_dropdown && (
                  <li className="menu-item-has-children">
                     <Link href={menu.link} onClick={onNavigate} style={noTransform}
                        className={isActiveRoute(currentRoute, menu.link) ? "active" : ""}>
                        {menu.title}
                     </Link>
                     <div
                        role="button"
                        aria-label={`${navTitle === menu.title ? "Fechar" : "Abrir"} submenu ${menu.title}`}
                        aria-expanded={navTitle === menu.title}
                        className={`dropdown-btn ${navTitle === menu.title ? "open" : ""}`}
                        tabIndex={0}
                        onClick={() => toggleSubMenu(menu.title)}
                        onKeyDown={(e) => {
                           if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              toggleSubMenu(menu.title);
                           }
                        }} >
                        <span className="plus-line"></span>
                     </div>
                     {menu.sub_menus && menu.sub_menus.length > 0 && (
                        <ul className="sub-menu" style={{ display: navTitle === menu.title ? "block" : "none" }}>
                           {menu.sub_menus.map((sub, index) => (
                              <li key={index}>
                                 <Link href={sub.link} onClick={onNavigate} style={noTransform}
                                    className={isExactRoute(currentRoute, sub.link) ? "active" : ""}>
                                    {sub.title}
                                 </Link>
                              </li>
                           ))}
                        </ul>
                     )}
                  </li>
               )}
               {!menu.has_dropdown && (
                  <li className="menu-item-has-children">
                     <Link onClick={onNavigate} href={menu.link} style={noTransform} className={isActiveRoute(currentRoute, menu.link) ? "active" : ""}>
                        {menu.title}
                     </Link>
                  </li>
               )}
            </React.Fragment>
         ))}
      </ul>
   );
}

export default MobileMenus;
