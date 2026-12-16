import site, { whatsappLink } from "@/data/site"
import { WhatsAppIcon } from "@/components/pages/services/shared/icons"

import bg_img from "@/assets/img/zambon/orientacao-contadora-cliente.jpg"

// Faixa com imagem de fundo (estrutura da área de vídeo do template, sem vídeo)
// e chamada "Pesquisar > Orientação".
const VideoArea = () => {
    return (
        <div className="video__area-two">
            <div className="container custom-container-two">
                <div className="video__inner-wrap p-relative">
                    <div className="video__bg" style={{ backgroundImage: `url(${bg_img.src})`, backgroundPosition: "15% 10%" }} role="img" aria-label="Especialista explica um relatório impresso ao dono de uma empresa, em uma mesa de reunião"></div>
                    <div className="video__contact-wrap">
                        <span className="sub-title" style={{ display: "block", color: "var(--tg-color-white-default)", fontWeight: 700, marginBottom: "10px", letterSpacing: "0.04em" }}>PESQUISAR &gt; ORIENTAÇÃO</span>
                        <h2 className="title">Antes de decidir, pesquise. <br /> Para agir, conte com orientação.</h2>
                        <div className="cta__contact cta__contact-two">
                            <div className="content">
                                <span style={{ textTransform: "none" }}>Fale com um especialista</span>
                                <a href={site.phoneHref}>{site.phone}</a>
                            </div>
                        </div>
                        <a href={whatsappLink("Olá! Quero entender como a Reforma Tributária afeta a minha empresa.")} target="_blank" rel="noopener noreferrer" className="tg-btn white-btn" style={{ marginTop: "25px" }}>Falar no WhatsApp
                            <WhatsAppIcon size={16} />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default VideoArea
