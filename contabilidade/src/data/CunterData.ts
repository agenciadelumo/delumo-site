import site, { yearsOfExperience } from "./site";

// Contadores da página inicial (e da página Quem Somos).
// A Zambon não divulga números de clientes/projetos: usamos apenas fatos verificáveis
// (ano de fundação, anos de experiência, quantidade de serviços, segmentos e profissões
// destacados no briefing). Se o cliente fornecer métricas reais (ex.: empresas atendidas),
// troque aqui. // TODO: confirmar com o cliente se deseja exibir números de clientes atendidos.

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
        suffix: "+",
        title: "Anos de experiência",
    },
    {
        id: 2,
        page: "home_1",
        count: 100,
        suffix: "%",
        title: "Atendimento digital",
    },
    {
        id: 3,
        page: "home_1",
        count: 9, // quantidade de serviços em src/data/ServiceData.ts
        title: "Soluções contábeis",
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
        count: 7, // profissões liberais citadas no briefing
        title: "Profissões liberais em destaque",
    },
    {
        id: 3,
        page: "home2_1",
        count: 5, // atendimento de segunda a sexta
        title: "Dias de atendimento por semana (seg. a sex.)",
    },
    {
        id: 4,
        page: "home2_1",
        count: 5, // segmentos em destaque no briefing
        title: "Segmentos em destaque",
    },
];

export default counter_data;
