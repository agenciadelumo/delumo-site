import { StaticImageData } from "next/image";

import pj_advocacia from "@/assets/img/zambon/pj-advocacia.jpg"
import pj_odontologia from "@/assets/img/zambon/pj-consultorio-odontologico.jpg"
import pj_fisioterapia from "@/assets/img/zambon/pj-fisioterapia.jpg"
import pj_engenharia from "@/assets/img/zambon/pj-engenharia.jpg"

// Na Zambon, o bloco "Team" do template vira "Profissionais liberais: hora de virar PJ".
// name = profissão; designation = subtítulo curto; alt = descrição da foto (imagem ilustrativa).
// Só há os 4 cards "home_1" (página inicial e Quem Somos); a grade "inner_page" do template não era exibida e foi removida.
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
        thumb: pj_advocacia,
        alt: "Advogada organiza processos em papel na mesa de seu escritório",
        name: "Advogados",
        designation: "Sociedade de advogados e tributação PJ",
        link: PJ_LINK,
        shape: "shape1",
    },
    {
        id: 2,
        page: "home_1",
        thumb: pj_odontologia,
        alt: "Dentista conversa com uma paciente em um consultório odontológico",
        name: "Médicos e Dentistas",
        designation: "Abertura de empresa e tributação PJ",
        link: PJ_LINK,
        shape: "shape2",
    },
    {
        id: 3,
        page: "home_1",
        thumb: pj_fisioterapia,
        alt: "Fisioterapeuta orienta exercício de joelho de um paciente em uma clínica",
        name: "Psicólogos e Fisioterapeutas",
        designation: "Atendimento como PJ com tributação planejada",
        link: PJ_LINK,
        shape: "shape2",
    },
    {
        id: 4,
        page: "home_1",
        thumb: pj_engenharia,
        alt: "Engenheira confere a planta de uma obra residencial ao lado de um pedreiro",
        name: "Engenheiros e Programadores",
        designation: "Contrato PJ com segurança fiscal",
        link: PJ_LINK,
        shape: "shape1",
    },
];

export default team_data;
