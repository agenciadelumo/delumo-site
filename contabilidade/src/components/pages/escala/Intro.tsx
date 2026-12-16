import Image from "next/image"
import { escala_intro } from "@/data/EscalaData"
import { whatsappLink } from "@/data/site"
import { WhatsAppIcon } from "@/components/pages/services/shared/icons"

import thumb from "@/assets/img/zambon/escala-equipe-restaurante.jpg"

// Introdução (markup choose__area-four do template)
const Intro = () => {
    return (
        <section className="choose__area-four section-py-140">
            <div className="container">
                <div className="row align-items-center justify-content-center">
                    <div className="col-lg-6 col-md-10">
                        <div className="choose__img-four">
                            <Image src={thumb} alt="Equipe de um restaurante se prepara para o turno enquanto a gerente confere a escala de trabalho" style={{ aspectRatio: "4 / 3", height: "auto" }} sizes="(max-width: 991px) 100vw, 960px" priority />
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="choose__content-four">
                            <div className="section__title section__title-two mb-25">
                                <span className="sub-title">{escala_intro.sub_title}</span>
                                <h2 className="title">{escala_intro.title}</h2>
                            </div>
                            <p style={{ textTransform: "none", fontWeight: 500, color: "var(--tg-body-color)" }}>{escala_intro.text}</p>
                            <a href={whatsappLink("Olá! Quero simular o impacto da nova jornada de trabalho (fim da escala 6x1) na folha da minha empresa.")} target="_blank" rel="noopener noreferrer" className="tg-btn" style={{ textTransform: "none", whiteSpace: "normal", maxWidth: "100%", height: "auto", minHeight: "50px", lineHeight: 1.3 }}>{escala_intro.highlight}
                                <WhatsAppIcon size={16} />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Intro
