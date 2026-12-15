import Image from "next/image"
import Link from "next/link"
import site from "@/data/site"
import testi_data from "@/data/TestimonialData"
import { ArrowIcon, CheckIcon } from "@/components/pages/services/shared/CheckList"

import img_1 from "@/assets/img/images/inner_about-img01.jpg"
import img_2 from "@/assets/img/images/inner_about-img02.jpg"
import shape_1 from "@/assets/img/images/inner_about_shape01.svg"
import shape_2 from "@/assets/img/images/inner_about_shape02.svg"
import EdisonVideo from "@/components/common/EdisonVideo"

// Diferenciais da Zambon (site atual: "Por que escolher a Zambon").
const list_data: string[] = [
    "Atendimento próximo e personalizado",
    "Integração com conta digital e emissão de notas fiscais",
    "Profissionais preparados para as demandas do mercado",
    "Foco na economia e no crescimento sustentável",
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
    marginLeft: i === 0 ? 0 : "-20px",
});

const Star = () => (
    <svg aria-hidden="true" width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M8.20504 0.5L10.6419 5.43691L16.0915 6.23344L12.1483 10.0741L13.0789 15.5L8.20504 12.9369L3.33122 15.5L4.26182 10.0741L0.318604 6.23344L5.76813 5.43691L8.20504 0.5Z" fill="currentColor" />
                                                </svg>
);

const AboutArea = () => {
    return (
        <section className="about__area-four section-py-140 p-relative fix">
            <div className="container">
                <div className="row align-items-center justify-content-center">
                    <div className="col-lg-6 col-md-9">
                        <div className="about__img-four">
                            <Image src={img_1} alt="Equipe em reunião de trabalho no escritório" className="main-img" />
                            <Image src={img_2} alt="Profissionais analisando documentos da empresa" className="img-two" data-sal="slide-right" data-sal-duration="700" data-sal-delay="100" />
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
                                <span className="sub-title">Quem Somos nós?</span>
                                <h2 className="title">Uma contabilidade além do convencional</h2>
                            </div>
                            <p>Somos uma empresa especializada em oferecer conhecimento e experiências para nossos clientes, com uma abordagem de trabalho proativa e inovadora, que vai além das expectativas convencionais da contabilidade para impulsionar o desenvolvimento e o progresso dos negócios que atendemos.</p>
                            <p>Entendemos que cada negócio é único, com desafios e oportunidades específicos. Por isso, trabalhamos de perto com nossos clientes, conhecendo profundamente suas necessidades, metas e visões de futuro. Nossos clientes são nossos parceiros: estamos sempre um passo à frente, antecipando demandas, identificando soluções e otimizando processos para garantir o crescimento sustentável e a prosperidade de cada um deles. Desde {site.foundedYear}.</p>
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
                                            <div className="rating" role="img" aria-label="Avaliação de 5 estrelas">
                                                <Star /><Star /><Star /><Star /><Star />
                                            </div>
                                            <span style={{ textTransform: "none" }}>Recomendada por nossos clientes</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="about__shape">
                <Image src={shape_2} alt="" aria-hidden="true" className="rotateme rotatemeTwo" />
            </div>
        </section>
    )
}

export default AboutArea
