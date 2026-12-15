import site, { yearsOfExperience } from "./site";
import service_data from "./ServiceData";
import { home_segments } from "./HomeData";

// Contadores da página inicial (e da página Quem Somos).
// A Zambon não divulga números de clientes/projetos: usamos apenas fatos verificáveis e sem
// repetição (anos de experiência, canais de atendimento, ano de fundação, quantidade de serviços,
// profissões e segmentos destacados no site, fim da transição da Reforma Tributária — EC 132/2023).
// Nada de percentuais ou "+" que exagerem os números.
// TODO: pedir ao cliente o número real de empresas atendidas antes de criar um contador de clientes.

export interface CounterDataType {
    id: number;
    page: string;
    count: number;
    suffix?: string;
    static?: boolean; // exibe o número sem animação (ex.: ano, para não aparecer "2,010")
    title: string;
}

const counter_data: CounterDataType[] = [
    // home_1: faixa com barras (3 itens)
    {
        id: 1,
        page: "home_1",
        count: yearsOfExperience(),
        title: "Anos de experiência",
    },
    {
        id: 2,
        page: "home_1",
        count: 7, // profissões liberais em destaque (Team.tsx / TeamData.ts)
        title: "Profissões liberais em destaque",
    },
    {
        id: 3,
        page: "home_1",
        count: 5, // os mesmos canais citados na página de contato (ContactArea.tsx): escritório, WhatsApp, telefone, e-mail e videochamada
        title: "Canais de atendimento",
    },

    // home2_1: faixa azul com ícones (4 itens)
    {
        id: 1,
        page: "home2_1",
        count: site.foundedYear,
        static: true,
        title: "Ano de fundação",
    },
    {
        id: 2,
        page: "home2_1",
        count: service_data.length,
        title: "Serviços contábeis",
    },
    {
        id: 3,
        page: "home2_1",
        count: home_segments.length, // segmentos em destaque (mesma lista da faixa do Brand.tsx)
        title: "Segmentos em destaque",
    },
    {
        id: 4,
        page: "home2_1",
        count: 2033,
        static: true,
        title: "Fim da transição da Reforma Tributária",
    },
];

export default counter_data;
