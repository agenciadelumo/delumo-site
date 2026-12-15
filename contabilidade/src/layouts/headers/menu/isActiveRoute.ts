// Verifica se um link do menu deve ficar ativo para a rota atual.
// "/" só é ativo na página inicial; demais links também ficam ativos em rotas filhas
// (ex.: /servicos/abertura-de-empresas ativa "Serviços").
export const isActiveRoute = (pathname: string | null, link: string) => {
   if (!pathname) return false;
   const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
   if (link === "/") return path === "/";
   return path === link || path.startsWith(`${link}/`);
};

// Para itens de submenu: correspondência exata (evita "Todos os serviços" ativo em /servicos/xxx).
export const isExactRoute = (pathname: string | null, link: string) => {
   if (!pathname) return false;
   const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
   return path === link;
};
