import { escala_impacts } from "@/data/EscalaData"

// Ícones existentes do template, na ordem dos impactos (custo, quadro, horas extras, riscos).
const icons = ["flaticon-profit-margin", "flaticon-technical-support", "flaticon-curve", "flaticon-document"];

// Impactos para a empresa (markup services__item do template)
const Impacts = () => {
    if (!escala_impacts.length) return null;
    return (
        <section className="services__area section-bg section-py-140">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-xl-6 col-lg-8">
                        <div className="section__title section__title-two text-center mb-50" data-sal="slide-up" data-sal-duration="700" data-sal-delay="100">
                            <span className="sub-title">Impactos</span>
                            <h2 className="title">Como a nova jornada afeta a sua empresa</h2>
                        </div>
                    </div>
                </div>
                <div className="row gutter-y-30">
                    {escala_impacts.map((item, i) => (
                        <div key={i} className="col-lg-6" data-sal="slide-up" data-sal-duration="700" data-sal-delay={String((i % 2 + 1) * 100)}>
                            <div className="services__item h-100">
                                <div className="services__icon-wrap">
                                    <div className="services__icon">
                                        <i className={icons[i % icons.length]} aria-hidden="true"></i>
                                    </div>
                                </div>
                                <div className="services__content">
                                    <h3 className="title">{item.title}</h3>
                                    <p style={{ textTransform: "none" }}>{item.desc}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Impacts
