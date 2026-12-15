import Breadcrumb from "@/components/common/Breadcrumb"
import Cta from "@/components/common/Cta"
import FooterTwo from "@/layouts/footers/FooterTwo"
import HeaderOne from "@/layouts/headers/HeaderOne"
import Intro from "./Intro"
import Comparison from "./Comparison"
import Impacts from "./Impacts"
import HowWeHelp from "./HowWeHelp"
import Faq from "./Faq"

// Página "Escala 6x1 x 4x2": montada somente com markup/classes de componentes do template
// (choose__area-four, pricing__box, services__item, faq__wrap e cta__area-two).
const Escala = () => {
    return (
        <>
            <HeaderOne />
            <main className="main-area fix">
                <Breadcrumb title="Escala 6x1 x 4x2" sub_title="Escala 6x1 x 4x2" />
                <Intro />
                <Comparison />
                <Impacts />
                <HowWeHelp />
                <Faq />
                <Cta />
            </main>
            <FooterTwo />
        </>
    )
}

export default Escala
