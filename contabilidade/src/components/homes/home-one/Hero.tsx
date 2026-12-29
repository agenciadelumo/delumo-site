"use client"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import Image, { StaticImageData } from "next/image"
import Link from 'next/link';

import site, { whatsappLink } from "@/data/site"

import bg_img1 from "@/assets/img/zambon/hero_empreendedora.jpg"
import bg_img2 from "@/assets/img/zambon/hero-troca-de-contador.jpg"
import bg_img3 from "@/assets/img/zambon/hero-atendimento-escritorio.jpg"
import shape from "@/assets/img/slider/slider_shape.webp"

interface ButtonType {
    label: string;
    href: string;
    external?: boolean;
}

interface DataType {
    id: number;
    bg_img: StaticImageData;
    bg_alt: string;
    bg_position?: string; // opcional: background-position da foto (o lado esquerdo fica sob a máscara azul)
    sub_title: string;
    title: string;
    desc: string;
    btn_primary: ButtonType;
    btn_secondary: ButtonType;
}

const hero_data: DataType[] = [
    {
        id: 1,
        bg_img: bg_img1,
        bg_alt: "Empreendedora sorridente com um tablet em sua loja, pronta para deixar de ser MEI",
        sub_title: "Seu negócio cresceu?",
        title: "Hora de deixar de ser MEI e crescer com segurança",
        desc: "Faturamento perto do teto ou precisa contratar mais? Fazemos a migração de MEI para ME com o regime tributário adequado, evitando multas e cuidando de toda a burocracia para você.",
        btn_primary: { label: "Quero deixar de ser MEI", href: "/servicos/deixar-de-ser-mei" },
        btn_secondary: {
            label: "Falar no WhatsApp",
            href: whatsappLink("Olá! Vim pelo site da Zambon Contabilidade e quero ajuda para deixar de ser MEI."),
            external: true,
        },
    },
    {
        id: 2,
        bg_img: bg_img2,
        bg_alt: "Contadora entrega documentos ao dono de uma loja de autopeças, no balcão da loja",
        bg_position: "58% center",
        sub_title: "Troca de contador",
        title: "Trocar de contador pode ser simples e seguro",
        desc: "Cuidamos de toda a transição: conferência do balanço de entrada, migração dos registros e contato com o contador anterior, sem interromper a rotina da sua empresa.",
        btn_primary: { label: "Quero trocar de contador", href: "/servicos/troca-de-contador" },
        btn_secondary: {
            label: "Falar no WhatsApp",
            href: whatsappLink("Olá! Vim pelo site da Zambon Contabilidade e quero trocar de contador."),
            external: true,
        },
    },
    {
        id: 3,
        bg_img: bg_img3,
        bg_alt: "Contadora atende um casal de jovens empreendedores em um escritório simples, mostrando informações no notebook",
        bg_position: "60% center",
        sub_title: `Contabilidade em Erechim desde ${site.foundedYear}`,
        title: "Contabilidade próxima, no escritório e no digital",
        desc: "Atendimento presencial em Erechim e on-line para empresas de outras cidades, com Portal do Cliente para documentos, guias e relatórios. Do primeiro CNPJ à rotina fiscal, sua empresa acompanhada de perto.",
        btn_primary: { label: "Abrir minha empresa", href: "/servicos/abertura-de-empresas" },
        btn_secondary: { label: "Ver todos os serviços", href: "/servicos" },
    },
];

const settings = {
    slidesPerView: 1,
    loop: true,
    spaceBetween: 0,
    speed: 2000,
    effect: 'fade',
    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".slider-pagination",
        clickable: true,
    },
    a11y: {
        enabled: false,
    },
};

const Hero = () => {
    return (
        <section className="slider__area fix">
            {/* H1 da página inicial (SEO), sem alterar o visual do template */}
            <h1 className="visually-hidden">Zambon Contabilidade: contabilidade em Erechim-RS desde {site.foundedYear}</h1>
            <Swiper {...settings} modules={[Autoplay, Pagination, EffectFade]} className="swiper-container slider__active" id="heroSlider">
                {hero_data.map((item) => (
                    <SwiperSlide key={item.id} className="swiper-slide">
                        <div className="slider__bg">
                            <div className="slider__bg-img" role="img" aria-label={item.bg_alt} style={{ backgroundImage: `url(${item.bg_img.src})`, backgroundSize: "cover", backgroundPosition: item.bg_position ?? "center" }}></div>
                            <div className="container">
                                <div className="row">
                                    <div className="col-xl-5 col-lg-6">
                                        <div className="slider__content">
                                            <span className="sub-title">{item.sub_title}</span>
                                            <h2 className="title">{item.title}</h2>
                                            <p>{item.desc}</p>
                                            <div className="slider__btn">
                                                <Link href={item.btn_primary.href} className="tg-btn" {...(item.btn_primary.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{item.btn_primary.label}
                                                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M1 9L9 1M9 1H1M9 1V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                                        <path d="M1 9L9 1M9 1H1M9 1V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                </Link>
                                                <Link href={item.btn_secondary.href} className="tg-btn white-btn" {...(item.btn_secondary.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{item.btn_secondary.label}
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
                            <div className="slider__shape">
                                <Image src={shape} width={315} height={821} alt="" aria-hidden="true" />
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
            <div className="slider-pagination"></div>
        </section>
    )
}

export default Hero
