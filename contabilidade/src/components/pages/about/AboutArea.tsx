import Image from "next/image"
import Link from "next/link"
import site from "@/data/site"
import testi_data from "@/data/TestimonialData"
import { ArrowIcon, CheckIcon } from "@/components/pages/services/shared/CheckList"

import img_1 from "@/assets/img/zambon/hero-atendimento-escritorio.jpg"
import img_2 from "@/assets/img/zambon/sobre-padaria-familia.jpg"
import shape_1 from "@/assets/img/images/inner_about_shape01.svg"
import shape_2 from "@/assets/img/images/inner_about_shape02.webp"
import EdisonVideo from "@/components/common/EdisonVideo"

// Diferenciais da Zambon: apenas fatos verificáveis (sem superlativos).
// TODO: incluir o número de registro no CRC do escritório e do responsável técnico quando o cliente informar.
const list_data: string[] = [
    "Atendimento no escritório, em Erechim, e a distância",
    "Portal do Cliente, emissor de notas e conta digital integrados",
    "Equipe que acompanha as mudanças da legislação",
    "Planejamento tributário dentro da lei",
];

// Iniciais dos depoimentos reais (sem fotos: não temos imagens autorizadas dos clientes).
const initials = Array.from(new Set(testi_data.map((item) => item.initials))).slice(0, 3);

const initialsStyle = (i: number) => ({
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    border: "2px solid var(--tg-color-white-default)",
    background: i % 2 === 0 ? "var(--tg-theme-primary)" : "var(--tg-theme-secondary)",
    color: "var(--tg-color-white-default)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 800,
    fontSize: "15px",
    marginLeft: i === 0 ? 0 : "-8px",
});

const AboutArea = () => {
    return (
        <section className="about__area-four section-py-140 p-relative fix">
            <div className="container">
                <div className="row align-items-center justify-content-center">
                    <div className="col-lg-6 col-md-9">
                        <div className="about__img-four">
                            <Image src={img_1} alt="Contadora atende um casal de jovens empreendedores em um escritório simples, mostrando informações no notebook" className="main-img" />
                            <Image src={img_2} alt="Casal dono de uma padaria revisa documentos com um contador, nos fundos do estabelecimento" className="img-two" data-sal="slide-right" data-sal-duration="700" data-sal-delay="100" />
                            <div className="satisfaction__wrap" data-sal="slide-up" data-sal-duration="800" data-sal-delay="200">
                                <div className="icon">
                                    <i className="flaticon-verified" aria-hidden="true" style={{ fontSize: "56px", lineHeight: 1, color: "var(--tg-color-white-default)", display: "inline-block" }}></i>
                                </div>
                                <span style={{ textTransform: "none" }}>Desde <br /> {site.foundedYear}</span>
                            </div>
                            <div className="shape">
                                <Image src={shape_1} alt="" aria-hidden="true" className="alltuchtopdown" />
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="about__content-four">
                            <div className="section__title section__title-two mb-15">
                                <span className="sub-title">Quem somos</span>
                                <h2 className="title">Uma contabilidade além do convencional</h2>
                            </div>
                            <p>A Zambon Contabilidade nasceu em {site.foundedYear}, em Erechim, com a proposta de fazer uma contabilidade que vai além de cumprir prazos: entender cada negócio e ajudar o empresário a decidir com segurança. À frente do escritório está o sócio-proprietário Edison Zambon, que acompanha de perto a rotina dos clientes.</p>
                            <p>Atendemos no escritório da Rua Itália e também a distância, com Portal do Cliente, emissor de notas e conta digital integrados à contabilidade. Da abertura da empresa à migração de MEI para ME, da troca de contador à gestão fiscal, ao imposto de renda e ao planejamento previdenciário, cuidamos de cada etapa com atendimento direto e linguagem clara.</p>
                            <div className="about__content-inner-three">
                                <ul className="choose__list choose__list-three list-wrap" data-sal="slide-right" data-sal-duration="700" data-sal-delay="100">
                                    {list_data.map((list, i) => (
                                        <li key={i} style={{ textTransform: "none" }}>
                                            <CheckIcon />
                                            {list}
                                        </li>
                                    ))}
                                </ul>
                                <EdisonVideo className="about__content-video about__content-video-two" salDirection="slide-left" />
                            </div>
                            <div className="about__content-bottom about__content-bottom-two" data-sal="slide-up" data-sal-duration="800" data-sal-delay="300">
                                <Link href="/contato" className="tg-btn">Fale conosco
                                    <ArrowIcon />
                                </Link>
                                {initials.length > 0 && (
                                    <div className="about__rating">
                                        <div className="thumb" aria-hidden="true">
                                            {initials.map((item, i) => (
                                                <span key={item} style={initialsStyle(i)}>{item}</span>
                                            ))}
                                        </div>
                                        <div className="content">
                                            <Link href="#depoimentos"><span style={{ textTransform: "none" }}>Veja o que dizem nossos clientes</span></Link>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="about__shape">
                <Image src={shape_2} width={342} height={347} alt="" aria-hidden="true" className="rotateme rotatemeTwo" />
            </div>
        </section>
    )
}

export default AboutArea
