import site, { whatsappLink } from "@/data/site"
import { ClockIcon, EnvelopeIcon, LocationIcon, PhoneIcon } from "@/components/pages/services/shared/icons"

const ContactArea = () => {
    return (
        <section className="contact__area-four section-py-140">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-5">
                        <div className="team__details-content contact__content-three">
                            <h2 className="name">Fale com a Zambon</h2>
                            <span className="sub-title">Estamos prontos para atender você</span>
                            <p style={{ textTransform: "none" }}>Tire suas dúvidas, peça uma proposta ou agende uma conversa com a nossa equipe. Atendemos no escritório, em Erechim (RS), e também a distância, por WhatsApp, telefone, e-mail ou videochamada, o que nos permite acompanhar empresas de qualquer cidade do Brasil.</p>
                            <div className="contact__info-list contact__info-list-three">
                                <div className="contact__info-item contact__info-item-three">
                                    <div className="icon">
                                        <LocationIcon />
                                    </div>
                                    <div className="content">
                                        <span>Endereço</span>
                                        <h4 className="title"><a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer">{site.address.full}</a></h4>
                                    </div>
                                </div>
                                <div className="contact__info-item contact__info-item-three">
                                    <div className="icon">
                                        <EnvelopeIcon />
                                    </div>
                                    <div className="content">
                                        <span>E-mail</span>
                                        <h4 className="title"><a href={site.emailHref} style={{ textTransform: "none", overflowWrap: "break-word" }}>{site.email.split("@")[0]}@<wbr />{site.email.split("@")[1]}</a></h4>
                                    </div>
                                </div>
                                <div className="contact__info-item contact__info-item-three">
                                    <div className="icon">
                                        <PhoneIcon />
                                    </div>
                                    <div className="content">
                                        <span>Telefone e WhatsApp</span>
                                        <h4 className="title">
                                            <a href={site.phoneHref}>{site.phone}</a>
                                            {" · "}
                                            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">Chamar no WhatsApp</a>
                                        </h4>
                                    </div>
                                </div>
                                <div className="contact__info-item contact__info-item-three">
                                    <div className="icon">
                                        <ClockIcon />
                                    </div>
                                    <div className="content">
                                        <span>Horário de atendimento</span>
                                        <h4 className="title" style={{ textTransform: "none" }}>{site.hours}</h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-7">
                        <div className="contact-map">
                            <iframe
                                src={site.address.mapsEmbed}
                                title={`Mapa: ${site.name} - ${site.address.full}`}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ContactArea
