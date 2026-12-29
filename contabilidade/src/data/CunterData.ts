import site, { yearsOfExperience } from "./site";
import service_data from "./ServiceData";

// Contadores da página inicial (e da página Quem Somos).
// A Zambon não divulga números de clientes/projetos: usamos apenas fatos verificáveis e sem
// repetição na mesma página (anos de experiência, soluções = serviços cadastrados em ServiceData e
// cidades atendidas informadas pelo cliente).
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
        count: service_data.length, // soluções = serviços cadastrados em ServiceData.ts (10 com Folha de Pagamento)
        title: "Soluções em contabilidade",
    },
    {
        id: 3,
        page: "home_1",
        count: site.citiesServed, // cidades com empresas atendidas: número informado pelo cliente (dez/2026)
        title: "Cidades atendidas",
    },
];

export default counter_data;
