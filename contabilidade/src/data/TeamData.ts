import { StaticImageData } from "next/image";

import team_1 from "@/assets/img/team/team_img01.jpg"
import team_2 from "@/assets/img/team/team_img02.jpg"
import team_3 from "@/assets/img/team/team_img03.jpg"
import team_4 from "@/assets/img/team/team_img04.jpg"
import team_5 from "@/assets/img/team/team_img05.jpg"
import team_6 from "@/assets/img/team/team_img06.jpg"
import team_7 from "@/assets/img/team/team_img07.jpg"
import team_8 from "@/assets/img/team/team_img08.jpg"

// Na Zambon, o bloco "Team" do template vira "Profissionais liberais: hora de virar PJ".
// name = profissão; designation = subtítulo curto; alt = descrição da foto (banco de imagens).
export interface TeamDataType {
    id: number;
    page: string;
    thumb: StaticImageData;
    alt: string;
    name: string;
    designation: string;
    link: string;
    shape: "shape1" | "shape2";
}

const PJ_LINK = "/servicos/abertura-de-empresas";

const team_data: TeamDataType[] = [
    // home_1 (página inicial e Quem Somos): 4 cards
    {
        id: 1,
        page: "home_1",
        thumb: team_6,
        alt: "Profissional de terno azul, sorridente e de braços cruzados",
        name: "Advogados",
        designation: "Sociedade de advogados e tributação PJ",
        link: PJ_LINK,
        shape: "shape1",
    },
    {
        id: 2,
        page: "home_1",
        thumb: team_3,
        alt: "Profissional sorridente de cardigã cinza e braços cruzados",
        name: "Médicos e Dentistas",
        designation: "Abertura de empresa e tributação PJ",
        link: PJ_LINK,
        shape: "shape2",
    },
    {
        id: 3,
        page: "home_1",
        thumb: team_2,
        alt: "Profissional sentada à mesa, com expressão acolhedora",
        name: "Psicólogos e Fisioterapeutas",
        designation: "Atendimento como PJ com tributação planejada",
        link: PJ_LINK,
        shape: "shape2",
    },
    {
        id: 4,
        page: "home_1",
        thumb: team_4,
        alt: "Jovem profissional de óculos à mesa com gráficos e anotações",
        name: "Engenheiros e Programadores",
        designation: "Contrato PJ com segurança fiscal",
        link: PJ_LINK,
        shape: "shape1",
    },

    // inner_page: um card por profissão liberal atendida
    {
        id: 1,
        page: "inner_page",
        thumb: team_6,
        alt: "Profissional de terno azul, sorridente e de braços cruzados",
        name: "Advogados",
        designation: "Sociedade de advogados e tributação PJ",
        link: PJ_LINK,
        shape: "shape1",
    },
    {
        id: 2,
        page: "inner_page",
        thumb: team_3,
        alt: "Profissional sorridente de cardigã cinza e braços cruzados",
        name: "Médicos",
        designation: "Abertura de clínica e tributação PJ",
        link: PJ_LINK,
        shape: "shape2",
    },
    {
        id: 3,
        page: "inner_page",
        thumb: team_5,
        alt: "Profissional sorridente de blazer preto",
        name: "Dentistas",
        designation: "Consultório como empresa, sem complicação",
        link: PJ_LINK,
        shape: "shape2",
    },
    {
        id: 4,
        page: "inner_page",
        thumb: team_2,
        alt: "Profissional sentada à mesa, com expressão acolhedora",
        name: "Psicólogos",
        designation: "Atendimento como PJ com tributação planejada",
        link: PJ_LINK,
        shape: "shape1",
    },
    {
        id: 5,
        page: "inner_page",
        thumb: team_1,
        alt: "Profissional sorridente de camisa social e braços cruzados",
        name: "Engenheiros",
        designation: "Projetos e consultorias como PJ",
        link: PJ_LINK,
        shape: "shape1",
    },
    {
        id: 6,
        page: "inner_page",
        thumb: team_4,
        alt: "Jovem profissional de óculos à mesa com gráficos e anotações",
        name: "Programadores",
        designation: "Contrato PJ com segurança fiscal",
        link: PJ_LINK,
        shape: "shape2",
    },
    {
        id: 7,
        page: "inner_page",
        thumb: team_7,
        alt: "Profissional de blazer escuro em frente a uma estante de pastas",
        name: "Fisioterapeutas",
        designation: "Abertura de empresa e enquadramento ideal",
        link: PJ_LINK,
        shape: "shape2",
    },
    {
        id: 8,
        page: "inner_page",
        thumb: team_8,
        alt: "Jovem profissional sorridente de blazer cinza",
        name: "Outros profissionais",
        designation: "Consultores, arquitetos, designers e mais",
        link: PJ_LINK,
        shape: "shape1",
    },
];

export default team_data;
