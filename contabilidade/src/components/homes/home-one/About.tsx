import Image from "next/image"
import Link from "next/link"
import site, { yearsOfExperience } from "@/data/site"

import img_1 from "@/assets/img/zambon/sobre-padaria-familia.jpg"
import shape from "@/assets/img/images/about_shape.webp"
import EdisonVideo from "@/components/common/EdisonVideo"

const About = () => {
    return (
        <section className="about__area section-pt-140 section-pb-110 fix">
            <div className="container">
                <div className="row align-items-end justify-content-center">
                    <div className="col-lg-4 col-md-8 order-0 order-lg-2">
                        <div className="about__img" data-sal="slide-up" data-sal-duration="700" data-sal-delay="100">
                            <Image src={img_1} alt="Casal dono de uma padaria revisa documentos com um contador, nos fundos do estabelecimento" className="main-img" />
                            <div className="experience__wrap">
                                <h2 className="count">{yearsOfExperience()}</h2>
                                <span className="text">Anos de <br /> experiência</span>
                            </div>
                            <Image src={shape} width={296} height={300} alt="" aria-hidden="true" className="shape rotateme" />
                        </div>
                    </div>
                    <div className="col-lg-8">
                        <div className="about__content">
                            <div className="section__title mb-15">
                                <span className="sub-title">Quem somos</span>
                                <h2 className="title">Uma contabilidade além do convencional.</h2>
                            </div>
                            <p>Desde {site.foundedYear}, oferecemos conhecimento e experiência aos nossos clientes com uma abordagem proativa e inovadora, que vai além das expectativas convencionais da contabilidade. Trabalhamos de perto com cada empresa, conhecendo suas necessidades, metas e visões de futuro, para antecipar demandas, identificar soluções e garantir um crescimento sustentável.</p>
                            <div className="about__content-inner">
                                <EdisonVideo />
                                <div className="about__list-wrap" data-sal="slide-left" data-sal-duration="700" data-sal-delay="100">
                                    <div className="about__list-item">
                                        <div className="icon">
                                            <i className="flaticon-inspiration"></i>
                                        </div>
                                        <div className="content">
                                            <h2 className="title">Atendimento próximo e personalizado</h2>
                                            <p>Cada negócio é único: conhecemos sua rotina para orientar com precisão.</p>
                                        </div>
                                    </div>
                                    <div className="about__list-item">
                                        <div className="icon">
                                            <i className="flaticon-settings"></i>
                                        </div>
                                        <div className="content">
                                            <h2 className="title">Soluções tecnológicas integradas</h2>
                                            <p>Conta digital, emissor de notas e portal do cliente conectados à contabilidade.</p>
                                        </div>
                                    </div>
                                    <Link href="/quem-somos" className="tg-btn black-btn">Conheça a Zambon
                                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 9L9 1M9 1H1M9 1V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M1 9L9 1M9 1H1M9 1V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
