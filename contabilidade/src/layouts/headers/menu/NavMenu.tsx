"use client";
import menu_data from "@/data/MenuData";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { isActiveRoute, isExactRoute } from "./isActiveRoute";

// O template aplica "capitalize" nos links; em português isso quebra a grafia (ex.: "Imposto De Renda").
const noTransform = { textTransform: "none" as const };

const NavMenu = () => {
   const currentRoute = usePathname();

   return (
      <ul className="navigation">
         {menu_data.map((menu) => (
            <li key={menu.id}
               className={menu.has_dropdown ? "menu-item-has-children" : ""}
            >
               <Link href={menu.link} className={isActiveRoute(currentRoute, menu.link) ? "active" : ""} style={noTransform}>
                  {menu.title}
               </Link>

               {menu.has_dropdown && menu.sub_menus && (
                  <ul className="sub-menu">
                     {menu.sub_menus.map((sub_m, i) => (
                        <li key={i}>
                           <Link
                              href={sub_m.link}
                              style={noTransform}
                              className={isExactRoute(currentRoute, sub_m.link) ? "active" : ""}>
                              {sub_m.title}
                           </Link>
                        </li>
                     ))}
                  </ul>
               )}
            </li>
         ))}
      </ul>
   );
};

export default NavMenu;
