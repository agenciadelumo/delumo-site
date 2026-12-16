import service_data from "@/data/ServiceData"
import Link from "next/link"
import { badgeStyle } from "../shared/badgeStyle"

const ServiceArea = () => {
    return (
        <section className="services__area section-bg section-py-140">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-6">
                        <div className="section__title section__title-two text-center mb-20">
                            <span className="sub-title">O que fazemos</span>
                            <h2 className="title">Soluções contábeis completas <br /> para o seu negócio</h2>
                        </div>
                    </div>
                    <div className="col-xl-8 col-lg-10">
                        {/* Por onde começar: atalhos para os serviços mais procurados conforme a situação do visitante */}
                        <p className="text-center mb-50" style={{ textTransform: "none" }}>
                            Não sabe por onde começar? Vai abrir a primeira empresa? Comece por <Link href="/servicos/abertura-de-empresas">Abertura de Empresas</Link>. Já tem CNPJ e quer mais atenção? Veja <Link href="/servicos/troca-de-contador">Troca de Contador</Link>. O MEI ficou pequeno? Conheça <Link href="/servicos/deixar-de-ser-mei">Deixar de Ser MEI</Link>. Vai contratar o primeiro funcionário? Veja <Link href="/servicos/folha-de-pagamento">Folha de Pagamento</Link>. Se preferir, <Link href="/contato">fale com a gente</Link> e indicamos o caminho.
                        </p>
                    </div>
                </div>
                <div className="row gutter-y-30 justify-content-center">
                    {service_data.map((item, i) => (
                        <div key={item.id} className="col-lg-4 col-md-6" data-sal="slide-up" data-sal-duration="700" data-sal-delay={String((i % 3 + 1) * 100)}>
                            <div className="services__item">
                                <div className="services__icon-wrap">
                                    <div className="services__icon">
                                        <i className={item.icon} aria-hidden="true"></i>
                                    </div>
                                </div>
                                <div className="services__content">
                                    {item.badge && (
                                        <span style={badgeStyle}>{item.badge}</span>
                                    )}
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
        </section>
    )
}

export default ServiceArea
