import Image from 'next/image'
import ServiceSidebar from "./ServiceSidebar";
import CheckList from "../shared/CheckList";
import FaqAccordion from "../shared/FaqAccordion";
import { badgeStyle } from "../shared/badgeStyle";
import type { ServiceItem } from "@/data/ServiceData";

// Ícones existentes do template para os 2 cards de benefícios.
const benefit_icons = ["flaticon-profit-margin", "flaticon-test"];

const ServiceDetailsArea = ({ service }: { service: ServiceItem }) => {
    const benefits = service.benefits ?? [];
    const faqs = service.faqs ?? [];

    return (
        <section className="services__details-area section-py-120">
            <div className="container">
                <div className="row">
                    <div className="col-lg-8 order-0 order-lg-2">
                        <div className="services__details-wrap">
                            <div className="services__details-thumb">
                                <Image src={service.thumb} alt={`${service.title} - Zambon Contabilidade`} priority sizes="(max-width: 991px) 100vw, 856px" />
                            </div>
                            <div className="services__details-content">
                                {service.badge && (
                                    <span style={badgeStyle}>{service.badge}</span>
                                )}
                                <h2 className="title">{service.heading}</h2>
                                <p className="text-bold">{service.lead}</p>
                                {(service.paragraphs ?? []).map((paragraph, i) => (
                                    <p key={i}>{paragraph}</p>
                                ))}
                                <CheckList items={service.checklist ?? []} />
                                {service.benefits_title && <h2 className="title-two">{service.benefits_title}</h2>}
                                {service.benefits_text && <p>{service.benefits_text}</p>}
                                {benefits.length > 0 && (
                                    <div className="services__details-inner">
                                        <div className="thumb" style={{ alignSelf: "stretch" }}>
                                            <Image src={service.benefit_img} alt={`Benefícios do serviço de ${service.title}`} sizes="(max-width: 767px) 100vw, 400px" style={{ height: "100%", objectFit: "cover" }} />
                                        </div>
                                        <div className="services__details-inner-item-wrap">
                                            {benefits.map((benefit, i) => (
                                                <div key={i} className="services__details-inner-item">
                                                    <div className="icon">
                                                        <i className={benefit_icons[i % benefit_icons.length]} aria-hidden="true"></i>
                                                    </div>
                                                    <div className="content">
                                                        <h3 className="title">{benefit.title}</h3>
                                                        <p style={{ textTransform: "none" }}>{benefit.desc}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                            <FaqAccordion title="Perguntas frequentes" items={faqs} />
                        </div>
                    </div>
                    <div className="col-lg-4">
                        <ServiceSidebar service={service} />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ServiceDetailsArea
