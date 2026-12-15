import service_data from "@/data/ServiceData"
import Image from "next/image"
import Link from "next/link"

import shape from "@/assets/img/images/services_shape.svg"

// Selo discreto (ex.: "Novo | Recomendado") exibido acima do título do card.
const badgeStyle = {
    display: "inline-block",
    marginBottom: "10px",
    padding: "4px 12px",
    borderRadius: "50px",
    background: "var(--tg-theme-primary)",
    color: "var(--tg-color-white-default)",
    fontSize: "12px",
    fontWeight: 700,
    lineHeight: 1.4,
    letterSpacing: "0.03em",
    textTransform: "uppercase" as const,
};

const Service = () => {
    return (
        <section className="services__area section-bg section-py-140 fix">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-xl-5 col-lg-6">
                        <div className="section__title text-center mb-45" data-sal="slide-up" data-sal-duration="700" data-sal-delay={"100"}>
                            <span className="sub-title">Nossos Serviços</span>
                            <h2 className="title">Tudo o que sua empresa precisa em um só lugar</h2>
                        </div>
                    </div>
                </div>
                <div className="row gutter-y-30 justify-content-center">
                    {service_data.map((item, i) => (
                        <div key={item.id} className="col-lg-4 col-md-6" data-sal="slide-up" data-sal-duration="700" data-sal-delay={String((i % 3 + 1) * 100)}>
                            <div className="services__item">
                                <div className="services__icon-wrap">
                                    <div className="services__icon">
                                        <i className={item.icon}></i>
                                    </div>
                                </div>
                                <div className="services__content">
                                    {item.badge && (
                                        <span style={badgeStyle}>{item.badge}</span>
                                    )}
                                    <h2 className="title"><Link href={`/servicos/${item.slug}`}>{item.title}</Link></h2>
                                    <p>{item.desc}</p>
                                    <Link href={`/servicos/${item.slug}`} className="tg-text-btn" aria-label={`Saiba mais sobre ${item.title}`}>Saiba mais
                                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 11L11 1M11 1H1M11 1V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M1 11L11 1M11 1H1M11 1V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="services__shape">
                <Image src={shape} alt="" aria-hidden="true" className="alltuchtopdown" />
            </div>
        </section>
    )
}

export default Service
