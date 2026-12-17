import Breadcrumb from "@/components/common/Breadcrumb"
import Cta from "@/components/common/Cta"
import FooterTwo from "@/layouts/footers/FooterTwo"
import HeaderOne from "@/layouts/headers/HeaderOne"
import Intro from "./Intro"
import Comparison from "./Comparison"
import Impacts from "./Impacts"
import HowWeHelp from "./HowWeHelp"
import Faq from "./Faq"
import QuickAnswer from "./QuickAnswer"
import Sources from "./Sources"
import { escala_intro } from "@/data/EscalaData"

// Página "Escala 6x1 x 4x2": montada somente com markup/classes de componentes do template
// (choose__area-four, pricing__box, services__item, faq__wrap e cta__area-two), mais a resposta rápida,
// o quadro de situação e as fontes oficiais (estilos em styles/zambon-authority.scss).
const Escala = () => {
    return (
        <>
            <HeaderOne />
            <main className="main-area fix">
                <Breadcrumb title={escala_intro.page_title} sub_title="Escala 6x1 x 4x2" />
                <QuickAnswer />
                <Intro />
                <Comparison />
                <Impacts />
                <HowWeHelp />
                <Faq />
                <Sources />
                <Cta />
            </main>
            <FooterTwo />
        </>
    )
}

export default Escala
