import service_data from "@/data/ServiceData"
import Image from "next/image"
import Link from "next/link"
import { badgeStyle } from "@/components/pages/services/shared/badgeStyle"

import shape from "@/assets/img/images/services_shape.svg"

// Serviços em destaque na página Quem Somos (os demais estão em /servicos).
const featured_slugs = ["contabilidade-completa", "gestao-fiscal-e-tributaria", "consultoria-especializada"];
const featured = featured_slugs
    .map((slug) => service_data.find((item) => item.slug === slug))
    .filter((item): item is (typeof service_data)[number] => Boolean(item));
const items = featured.length === 3 ? featured : service_data.slice(0, 3);

const Service = () => {
    return (
        <section className="services__area section-bg section-py-140 fix">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-xl-5 col-lg-6">
                        <div className="section__title section__title-two text-center mb-45" data-sal="slide-up" data-sal-duration="700" data-sal-delay="100">
                            <span className="sub-title">Nossas especialidades</span>
                            <h2 className="title">Conhecimento a serviço do crescimento da sua empresa</h2>
                            <p>Da rotina contábil às decisões estratégicas, cuidamos de cada detalhe para que você tenha segurança e informação clara para crescer.</p>
                        </div>
                    </div>
                </div>
                <div className="row gutter-y-30 justify-content-center">
                    {items.map((item, i) => (
                        <div key={item.id} className="col-lg-4 col-md-6" data-sal="slide-up" data-sal-duration="700" data-sal-delay={String((i + 1) * 100)}>
                            <div className="services__item">
                                <div className="services__icon-wrap">
                                    <div className="services__icon">
                                        <i className={item.icon} aria-hidden="true"></i>
                                    </div>
                                </div>
                                <div className="services__content">
                                    {item.badge && <span style={badgeStyle}>{item.badge}</span>}
                                    <h2 className="title"><Link href={`/servicos/${item.slug}`}>{item.title}</Link></h2>
                                    <p style={{ textTransform: "none" }}>{item.desc}</p>
                                    <Link href={`/servicos/${item.slug}`} className="tg-text-btn" aria-label={`Saiba mais sobre ${item.title}`}>Saiba mais
                                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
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
