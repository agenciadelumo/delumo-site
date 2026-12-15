import { reforma_faqs } from "@/data/ReformaData"
import FaqAccordion from "@/components/pages/services/shared/FaqAccordion"

const Faq = () => {
    if (!reforma_faqs.length) return null;
    return (
        <section className="faq__area section-py-140" id="perguntas-frequentes" style={{ scrollMarginTop: "100px" }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-xl-9 col-lg-10">
                        <FaqAccordion title="Perguntas frequentes sobre a Reforma Tributária" items={reforma_faqs} />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Faq
