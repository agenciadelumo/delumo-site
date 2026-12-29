"use client"
import HomeOneContactForm from "@/components/forms/HomeOneContactForm"
import site, { whatsappLink } from "@/data/site"
import EmailText from "@/components/common/EmailText"
import Image from "next/image"

import map from "@/assets/img/images/map.webp"

const Contact = () => {
    return (
        <section className="contact__area">
            <div className="container">
                <div className="contact__inner-wrap">
                    <div className="row align-items-center">
                        <div className="col-lg-6" data-sal="slide-right" data-sal-duration="700" data-sal-delay="100">
                            <div className="contact__content">
                                <div className="section__title mb-10">
                                    <span className="sub-title">Fale conosco</span>
                                    <h2 className="title">Converse agora com nossos especialistas</h2>
                                </div>
                                <p>Conte o momento da sua empresa e retornamos com uma orientação para o seu caso. Atendimento de segunda a sexta, das 7h30 às 18h, no escritório em Erechim (RS) ou on-line.</p>
                                <div className="contact__info-list">
                                    <div className="contact__info-item">
                                        <div className="icon">
                                            <svg aria-hidden="true" width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M25 12.5761C25 21.0609 14.1667 28.3337 14.1667 28.3337C14.1667 28.3337 3.33334 21.0609 3.33334 12.5761C3.33334 9.68281 4.47471 6.90804 6.50635 4.86219C8.538 2.81634 11.2935 1.66699 14.1667 1.66699C17.0399 1.66699 19.7954 2.81634 21.827 4.86219C23.8586 6.90804 25 9.68281 25 12.5761Z" stroke="currentColor" strokeWidth="2.16667" strokeLinecap="round" strokeLinejoin="round" />
                                                <path d="M14.1667 16.2124C16.161 16.2124 17.7778 14.5844 17.7778 12.5761C17.7778 10.5678 16.161 8.93972 14.1667 8.93972C12.1723 8.93972 10.5556 10.5678 10.5556 12.5761C10.5556 14.5844 12.1723 16.2124 14.1667 16.2124Z" stroke="currentColor" strokeWidth="2.16667" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                        <div className="content">
                                            <h4 className="title">Endereço</h4>
                                            <p><a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer">{site.address.full}</a></p>
                                        </div>
                                    </div>
                                    <div className="contact__info-item">
                                        <div className="icon">
                                            <svg aria-hidden="true" width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M28.3333 7.5C28.3333 6.125 27.1333 5 25.6667 5H4.33332C2.86666 5 1.66666 6.125 1.66666 7.5M28.3333 7.5V22.5C28.3333 23.875 27.1333 25 25.6667 25H4.33332C2.86666 25 1.66666 23.875 1.66666 22.5V7.5M28.3333 7.5L15 16.2501L1.66666 7.5" stroke="currentColor" strokeWidth="1.83333" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                        <div className="content">
                                            <h4 className="title">E-mail</h4>
                                            <a href={site.emailHref} style={{ overflowWrap: "anywhere" }}><EmailText /></a>
                                        </div>
                                    </div>
                                    <div className="contact__info-item">
                                        <div className="icon">
                                            <svg aria-hidden="true" width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M26.6197 20.8025V24.3151C26.6211 24.6412 26.5543 24.964 26.4236 25.2627C26.293 25.5615 26.1014 25.8297 25.8611 26.0502C25.6208 26.2706 25.3371 26.4384 25.0282 26.5429C24.7193 26.6474 24.392 26.6862 24.0672 26.6568C20.4643 26.2653 17.0034 25.0342 13.9626 23.0623C11.1336 21.2646 8.73509 18.8661 6.93742 16.0371C4.95862 12.9825 3.72718 9.50477 3.34285 5.88562C3.31359 5.56183 3.35207 5.2355 3.45584 4.92741C3.55961 4.61931 3.72639 4.33619 3.94557 4.09608C4.16475 3.85598 4.43153 3.66414 4.72891 3.53278C5.0263 3.40142 5.34777 3.33343 5.67288 3.33312H9.18548C9.75372 3.32753 10.3046 3.52875 10.7354 3.89927C11.1663 4.2698 11.4477 4.78435 11.5272 5.34702C11.6755 6.47113 11.9504 7.57486 12.3468 8.63716C12.5044 9.05624 12.5385 9.5117 12.4451 9.94956C12.3517 10.3874 12.1347 10.7893 11.8199 11.1077L10.3329 12.5947C11.9997 15.526 14.4268 17.9531 17.3582 19.6199L18.8452 18.1329C19.1635 17.8181 19.5654 17.6012 20.0033 17.5078C20.4411 17.4144 20.8966 17.4485 21.3157 17.606C22.378 18.0024 23.4817 18.2774 24.6058 18.4256C25.1746 18.5059 25.694 18.7923 26.0654 19.2306C26.4367 19.6688 26.634 20.2283 26.6197 20.8025Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                        <div className="content">
                                            <h4 className="title">Telefone e WhatsApp</h4>
                                            <a href={site.phoneHref}>{site.phone}</a>
                                            {" · "}
                                            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">Falar no WhatsApp</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6" data-sal="slide-left" data-sal-duration="700" data-sal-delay="100">
                            <div className="contact__form-wrap">
                                <HomeOneContactForm />
                                <p className="ajax-response mb-0"></p>
                            </div>
                        </div>
                    </div>
                    <Image src={map} width={1001} height={501} alt="" aria-hidden="true" className="shape" />
                </div>
            </div>
        </section>
    )
}

export default Contact
