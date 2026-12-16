import Image from "next/image"

import { reforma_intro } from "@/data/ReformaData"
import { whatsappLink } from "@/data/site"
import { CheckIcon } from "@/components/pages/services/shared/CheckList"
import { WhatsAppIcon } from "@/components/pages/services/shared/icons"

import about_img1 from "@/assets/img/zambon/hero-troca-de-contador.jpg"
import about_img2 from "@/assets/img/zambon/sobre-padaria-familia.jpg"
import shape from "@/assets/img/images/inner_about_shape.svg"


const About = () => {
    return (
        <section className="about__area-five section-pt-140 section-pb-100">
            <div className="container">
                <div className="row align-items-center justify-content-center">
                    <div className="col-lg-6 col-md-10 order-0 order-lg-2">
                        <div className="about__img-five">
                            <Image src={about_img1} alt="Contadora entrega documentos ao dono de uma loja de autopeças, no balcão da loja" className="main-img" />
                            <div className="right-img">
                                <Image src={about_img2} alt="Casal dono de uma padaria revisa documentos com um contador, nos fundos do estabelecimento" className="img-two" data-sal="slide-left"
                                    data-sal-duration="800" data-sal-delay="100" />
                                <div className="satisfaction__wrap satisfaction__wrap-two" data-sal="slide-up" data-sal-duration="800"
                                    data-sal-delay="200">
                                    <div className="icon">
                                        <i className="flaticon-document" aria-hidden="true" style={{ fontSize: "52px", lineHeight: 1, color: "var(--tg-color-white-default)", display: "inline-block" }}></i>
                                    </div>
                                    <span style={{ textTransform: "none" }}>Transição <br /> até 2033</span>
                                </div>
                            </div>
                            <div className="shape">
                                <Image src={shape} alt="" aria-hidden="true" className="alltuchtopdown" />
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="about__content-five">
                            <div className="section__title section__title-two mb-25">
                                <span className="sub-title">{reforma_intro.sub_title}</span>
                                <h2 className="title">{reforma_intro.title}</h2>
                            </div>
                            {reforma_intro.text.split("\n\n").map((para, k) => (
                                <p key={k} style={{ textTransform: "none" }}>{para}</p>
                            ))}
                            <ul className="choose__list choose__list-three choose__list-four list-wrap">
                                {reforma_intro.checklist.map((list, i) => (
                                    <li key={i} style={{ textTransform: "none" }}>
                                        <CheckIcon />
                                        {list}
                                    </li>
                                ))}
                            </ul>
                            <a href={whatsappLink("Olá! Gostaria de orientação da Zambon sobre os impactos da Reforma Tributária na minha empresa.")} target="_blank" rel="noopener noreferrer" className="tg-btn black-btn">Pedir orientação pelo WhatsApp
                                <WhatsAppIcon size={16} />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
