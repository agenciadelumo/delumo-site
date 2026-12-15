import { home_faqs } from "@/data/HomeData"
import FaqAccordion from "@/components/pages/services/shared/FaqAccordion"

// Perguntas frequentes gerais da página inicial (mesmo layout das FAQs da Reforma Tributária e da Escala 6x1).
const Faq = () => {
    if (!home_faqs.length) return null;
    return (
        <section className="faq__area section-py-140" id="perguntas-frequentes" style={{ scrollMarginTop: "100px" }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-xl-9 col-lg-10">
                        <FaqAccordion title="Perguntas frequentes" items={home_faqs} />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Faq
