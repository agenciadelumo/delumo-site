import AboutContact from "@/components/forms/AboutContact"
import site from "@/data/site"
import EmailText from "@/components/common/EmailText"
import { EnvelopeIcon, LocationIcon, PhoneIcon } from "@/components/pages/services/shared/icons"

const Contact = () => {
    return (
        <section className="contact__area-three fix section-py-140">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6">
                        <div className="contact__content-two">
                            <div className="section__title section__title-two mb-25">
                                <span className="sub-title">Fale conosco</span>
                                <h2 className="title">Vamos conversar sobre a sua empresa?</h2>
                            </div>
                            <p>Conte o momento da sua empresa e retornamos com uma orientação para o seu caso. Atendimento de segunda a sexta, das 7h30 às 18h, no escritório em Erechim (RS) ou on-line.</p>
                            <div className="contact__info-list contact__info-list-two">
                                <div className="contact__info-item contact__info-item-two">
                                    <div className="icon">
                                        <LocationIcon />
                                    </div>
                                    <div className="content">
                                        <h4 className="title"><a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer">{site.address.street} <br /> {site.address.city}/{site.address.state}</a></h4>
                                    </div>
                                </div>
                                <div className="contact__info-item contact__info-item-two">
                                    <div className="icon">
                                        <EnvelopeIcon />
                                    </div>
                                    <div className="content">
                                        <h4 className="title"><a href={site.emailHref} style={{ textTransform: "none", overflowWrap: "anywhere" }}><EmailText /></a></h4>
                                    </div>
                                </div>
                                <div className="contact__info-item contact__info-item-two">
                                    <div className="icon">
                                        <PhoneIcon />
                                    </div>
                                    <div className="content">
                                        <h4 className="title"><a href={site.phoneHref}>{site.phone}</a></h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6" data-sal="slide-left" data-sal-duration="700" data-sal-delay="300">
                        <div className="contact__form-wrap-two contact__form-wrap-three">
                            <h4 className="title">Preencha o formulário</h4>
                            <p>Responderemos o mais breve possível. Seus dados são usados somente para retornar o seu contato.</p>
                            <AboutContact />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact
