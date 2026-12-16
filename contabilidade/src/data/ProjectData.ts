import { StaticImageData } from "next/image";
import { reforma_topics } from "./ReformaData";

// Na Zambon, o carrossel "Projects" do template exibe os destaques da Reforma Tributária.
// Os conteúdos (título, rótulo e imagem) vêm de src/data/ReformaData.ts; cada card
// aponta para a âncora correspondente em /reforma-tributaria.

export interface ProjectDataType {
    id: number;
    page: string;
    thumb: StaticImageData;
    thumb_position?: string;
    alt: string;
    title: string;
    designation: string;
    link: string;
    col?: string;
}

const from_reforma = (page: string, cols?: string[]): ProjectDataType[] =>
    reforma_topics.map((topic, i) => ({
        id: topic.id,
        page,
        thumb: topic.image,
        ...(topic.image_position ? { thumb_position: topic.image_position } : {}),
        alt: topic.title,
        title: topic.title,
        designation: topic.tag,
        link: `/reforma-tributaria#${topic.slug}`,
        ...(cols ? { col: cols[i % cols.length] } : {}),
    }));

const project_data: ProjectDataType[] = [
    // home_1: carrossel "Destaques da Reforma Tributária" da página inicial
    ...from_reforma("home_1"),

    // home_3: grade em colunas alternadas
    ...from_reforma("home_3", ["col-lg-8 col-md-6", "col-lg-4 col-md-6", "col-lg-4 col-md-6", "col-lg-8 col-md-6"]).slice(0, 4),

    // inner_page: grade completa
    ...from_reforma("inner_page"),
];

export default project_data;
