import service_data from "./ServiceData";

export interface MenuItem {
   id: number;
   title: string;
   link: string;
   has_dropdown: boolean;
   sub_menus?: {
      link: string;
      title: string;
   }[];
};

const menu_data: MenuItem[] = [
   {
      id: 1,
      has_dropdown: false,
      title: "Início",
      link: "/",
   },
   {
      id: 2,
      has_dropdown: false,
      title: "Quem Somos",
      link: "/quem-somos",
   },
   {
      id: 3,
      has_dropdown: true,
      title: "Serviços",
      link: "/servicos",
      sub_menus: [
         { link: "/servicos", title: "Todos os Serviços" },
         ...service_data.map((item) => ({ link: `/servicos/${item.slug}`, title: item.title })),
      ],
   },
   {
      id: 4,
      has_dropdown: false,
      title: "Reforma Tributária",
      link: "/reforma-tributaria",
   },
   {
      id: 5,
      has_dropdown: false,
      title: "Escala 6x1 x 4x2",
      link: "/escala-6x1-x-4x2",
   },
   {
      id: 6,
      has_dropdown: false,
      title: "Contato",
      link: "/contato",
   },
];

export default menu_data;
