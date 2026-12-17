import Image from "next/image"
import Link from "next/link"
import { escala_how_we_help } from "@/data/EscalaData"
import { whatsappLink } from "@/data/site"
import { ArrowIcon, CheckIcon } from "@/components/pages/services/shared/CheckList"
import { WhatsAppIcon } from "@/components/pages/services/shared/icons"

import thumb from "@/assets/img/zambon/orientacao-contadora-cliente.jpg"

// Como a Zambon ajuda (markup choose__area-four do template, com a imagem à direita)
const HowWeHelp = () => {
    return (
        <section className="choose__area-four section-py-140">
            <div className="container">
                <div className="row align-items-center justify-content-center">
                    <div className="col-lg-6 col-md-10 order-lg-2">
                        <div className="choose__img-four" style={{ marginRight: 0 }}>
                            <Image src={thumb} alt="Especialista explica um relatório impresso ao dono de uma empresa, em uma mesa de reunião" style={{ aspectRatio: "4 / 3", height: "auto", objectPosition: "20% center" }} sizes="(max-width: 991px) 100vw, 960px" />
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="choose__content-four" style={{ width: "100%" }}>
                            <div className="section__title section__title-two mb-25">
                                <span className="sub-title">Como ajudamos</span>
                                <h2 className="title">A Zambon cuida da transição com você</h2>
                            </div>
                            <p style={{ textTransform: "none", fontWeight: 500, color: "var(--tg-body-color)" }}>Nosso <Link href="/servicos/folha-de-pagamento">departamento pessoal</Link> analisa a realidade da sua empresa e da sua categoria para indicar a escala mais adequada, com segurança jurídica e custo sob controle. Vai mudar de escritório? Revisamos escalas, folha e eSocial já na <Link href="/troca-de-contador-erechim">troca de contador em Erechim</Link>.</p>
                            {escala_how_we_help.length > 0 && (
                                <ul className="choose__list choose__list-three list-wrap" style={{ marginBottom: "35px" }}>
                                    {escala_how_we_help.map((item, i) => (
                                        <li key={i} style={{ textTransform: "none" }}>
                                            <CheckIcon />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            )}
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}>
                                <a href={whatsappLink("Olá! Preciso de ajuda para adequar as escalas da minha empresa ao fim da escala 6x1.")} target="_blank" rel="noopener noreferrer" className="tg-btn">Falar no WhatsApp
                                    <WhatsAppIcon size={16} />
                                </a>
                                <Link href="/contato" className="tg-btn black-btn">Fale conosco
                                    <ArrowIcon />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HowWeHelp
