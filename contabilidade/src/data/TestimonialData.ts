import { StaticImageData } from "next/image";

// Ícone da Zambon no lugar de fotos: os depoimentos são reais, mas não temos
// fotos autorizadas dos clientes. Na home, o avatar é renderizado com as iniciais.
import zambon_icon from "@/assets/img/zambon/logo_icon.png"

// SOMENTE depoimentos reais publicados no site atual da Zambon (não inventar outros).
// TODO: confirmar com o cliente a atividade/empresa de cada depoente para o campo "designation".

export interface TestimonialDataType {
    id: number;
    page: string;
    title?: string;
    desc: string;
    avatar: StaticImageData;
    initials: string;
    name: string;
    designation: string;
}

const real_testimonials = [
    {
        id: 1,
        title: "Parceira desde o início",
        desc: "“A Zambon tem sido nossa parceira desde o início. Sempre com suporte ágil e soluções que fizeram toda a diferença para o crescimento do nosso negócio.”",
        avatar: zambon_icon,
        initials: "FP",
        name: "Fernando Paiva",
        designation: "Cliente Zambon",
    },
    {
        id: 2,
        title: "Suporte desde a constituição",
        desc: "“A Zambon foi fundamental desde a constituição da nossa empresa, nos deram todo o suporte tributário, fiscal e de contratação dos nossos colaboradores.”",
        avatar: zambon_icon,
        initials: "AS",
        name: "Ana Silva",
        designation: "Cliente Zambon",
    },
];

const testi_data: TestimonialDataType[] = [
    // home_1 (página inicial)
    ...real_testimonials.map((item) => ({ ...item, page: "home_1" })),
    // home_2 (usado na página Quem Somos)
    ...real_testimonials.map((item) => ({ ...item, page: "home_2" })),
];

export default testi_data;
