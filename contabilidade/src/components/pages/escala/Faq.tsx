import { escala_faqs } from "@/data/EscalaData"
import FaqAccordion from "@/components/pages/services/shared/FaqAccordion"

const Faq = () => {
    if (!escala_faqs.length) return null;
    return (
        <section className="faq__area section-pt-140">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-xl-9 col-lg-10">
                        <FaqAccordion title="Perguntas frequentes sobre a nova jornada" items={escala_faqs} />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Faq
