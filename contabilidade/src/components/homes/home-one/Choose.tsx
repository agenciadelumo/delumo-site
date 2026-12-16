import Image from "next/image";
import Link from "next/link"
import site from "@/data/site"

import shape from "@/assets/img/images/choose_shape.png"
import bg_img from "@/assets/img/zambon/produtora-rural-envio-documentos.jpg"

const list_data: string[] = [
    `Escritório em Erechim desde ${site.foundedYear}`,
    "Atendimento presencial, por WhatsApp e on-line",
    "Portal do Cliente para documentos e guias",
    "Contato direto com quem cuida da sua empresa",
];

const Choose = () => {
    return (
        <section className="choose__area">
            <div className="container">
                <div className="row">
                    <div className="col-xl-8">
                        <div className="choose__inner-wrap">
                            <div className="row align-items-center">
                                <div className="col-md-6">
                                    <div className="choose__content">
                                        <div className="section__title white-title mb-15">
                                            <span className="sub-title">Por que escolher a Zambon?</span>
                                            <h2 className="title">Uma parceira para o crescimento da sua empresa</h2>
                                        </div>
                                        <p>Unimos a experiência de um escritório local, presente em Erechim desde {site.foundedYear}, a ferramentas digitais que simplificam a rotina: você envia documentos, recebe guias e acompanha relatórios sem sair da empresa e, quando precisar, conversa pessoalmente com a nossa equipe.</p>
                                        <Link href="/contato" className="tg-btn white-btn">Fale com a Zambon
                                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M1 9L9 1M9 1H1M9 1V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                                <path d="M1 9L9 1M9 1H1M9 1V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <ul className="choose__list list-wrap">
                                        {list_data.map((list, i) => (
                                            <li key={i}>
                                                <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M29.9142 11.0033C30.4204 12.8928 28.5305 14.9239 28.2895 16.7482C28.0392 18.6401 29.31 21.0892 28.372 22.7197C27.434 24.35 24.6725 24.4711 23.1593 25.6339C21.7009 26.7586 20.8849 29.4083 18.9964 29.9144C17.108 30.4204 15.0765 28.5295 13.251 28.2886C11.3592 28.0384 8.91003 29.3092 7.27958 28.3713C5.64914 27.4332 5.52798 24.6719 4.36627 23.1584C3.24138 21.7001 0.592009 20.885 0.0857368 18.9957C-0.420555 17.1063 1.47056 15.0757 1.71164 13.2514C1.96094 11.3598 0.690114 8.91071 1.62814 7.2803C2.56617 5.6499 5.32758 5.52875 6.84086 4.3661C8.30021 3.24097 9.1152 0.591668 11.0037 0.0856724C12.8922 -0.420342 14.9247 1.47019 16.7491 1.71127C18.641 1.96154 21.0903 0.69075 22.7206 1.62875C24.3511 2.56676 24.4722 5.3281 25.6349 6.84134C26.7545 8.29583 29.4068 9.11001 29.9142 11.0033Z" fill="currentColor" />
                                                    <path d="M20.8182 10.5L12.8182 18.5L9.18182 14.8636" stroke="white" strokeWidth="2.18182" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                                {list}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="choose__img" role="img" aria-label="Produtora rural fotografa um documento com o celular ao lado do carro, no pátio da propriedade" style={{ backgroundImage: `url(${bg_img.src})` }}></div>
            <div className="choose__shape">
                <Image src={shape} alt="" aria-hidden="true" />
            </div>
        </section>
    )
}

export default Choose
