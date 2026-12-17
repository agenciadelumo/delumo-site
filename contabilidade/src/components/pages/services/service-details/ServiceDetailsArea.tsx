import Image from 'next/image'
import Link from 'next/link'
import ServiceSidebar from "./ServiceSidebar";
import CheckList from "../shared/CheckList";
import FaqAccordion from "../shared/FaqAccordion";
import { badgeStyle } from "../shared/badgeStyle";
import type { ServiceItem } from "@/data/ServiceData";
import site, { whatsappLink } from "@/data/site";
import { WhatsAppIcon } from "../shared/icons";

// Ícones existentes do template para os 2 cards de benefícios.
const benefit_icons = ["flaticon-profit-margin", "flaticon-test"];

// Botões com rótulos longos: permitem quebra de linha no celular (mesmo ajuste usado na página da Escala 6x1).
const ctaStyle = { textTransform: "none" as const, whiteSpace: "normal" as const, maxWidth: "100%", height: "auto", minHeight: "50px", lineHeight: 1.3 };

const ServiceDetailsArea = ({ service }: { service: ServiceItem }) => {
    const benefits = service.benefits ?? [];
    const faqs = service.faqs ?? [];
    const steps = service.steps ?? [];

    return (
        <section className="services__details-area section-py-120">
            <div className="container">
                <div className="row">
                    <div className="col-lg-8 order-0 order-lg-2">
                        <div className="services__details-wrap">
                            <div className="services__details-thumb">
                                <Image src={service.thumb} alt={service.thumb_alt} priority sizes="(max-width: 991px) 100vw, 856px" style={service.thumb_position ? { objectPosition: service.thumb_position } : undefined} />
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
                                {steps.length > 0 && (
                                    <>
                                        <h2 className="title-two">Como funciona</h2>
                                        {/* Etapas no visual dos cards do cronograma da Reforma Tributária (counter__item-four) */}
                                        <ol className="row gutter-y-30 list-wrap mb-40">
                                            {steps.map((step, i) => (
                                                <li key={i} className="col-md-6">
                                                    <div className="counter__item-four h-100">
                                                        <div className="counter__content-two" style={{ display: "flex", flexDirection: "column", height: "100%" }}>
                                                            <h3 className="title">{step.title}</h3>
                                                            <p style={{ textTransform: "none" }}>{step.desc}</p>
                                                            <span className="count" aria-hidden="true" style={{ marginTop: "auto", fontSize: "36px" }}>{String(i + 1).padStart(2, "0")}</span>
                                                        </div>
                                                    </div>
                                                </li>
                                            ))}
                                        </ol>
                                    </>
                                )}
                                <CheckList items={service.checklist ?? []} />
                                {service.benefits_title && <h2 className="title-two">{service.benefits_title}</h2>}
                                {service.benefits_text && <p>{service.benefits_text}</p>}
                                {benefits.length > 0 && (
                                    <div className="services__details-inner">
                                        <div className="thumb" style={{ alignSelf: "stretch" }}>
                                            <Image src={service.benefit_img} alt="" sizes="(max-width: 767px) 100vw, 760px" style={{ objectFit: "cover", ...(service.benefit_position ? { objectPosition: service.benefit_position } : {}) }} />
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
                                {service.local_page && (
                                    <aside className="zb-local-callout" aria-label={service.local_page.label}>
                                        <p>{service.local_page.text}</p>
                                        <Link href={service.local_page.href} className="zb-local-callout__link">{service.local_page.label}
                                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                                <path d="M1 9L9 1M9 1H1M9 1V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </Link>
                                    </aside>
                                )}
                                {/* Ação dentro do conteúdo: no celular a barra lateral só aparece depois das perguntas frequentes */}
                                <div className="d-flex flex-wrap align-items-center gap-3 mt-40">
                                    <a href={whatsappLink(service.whatsapp_message)} target="_blank" rel="noopener noreferrer" className="tg-btn" style={ctaStyle}>{service.cta_label}
                                        <WhatsAppIcon size={16} />
                                    </a>
                                    <a href={site.phoneHref} className="tg-btn black-btn" style={ctaStyle}>Ligar: {site.phone}</a>
                                </div>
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
