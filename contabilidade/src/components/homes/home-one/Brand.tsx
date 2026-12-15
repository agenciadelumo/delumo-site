"use client"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { home_segments } from '@/data/HomeData';

// Faixa de "segmentos atendidos" no lugar dos logos de marcas do template.
// Mesma estrutura/swiper do componente de marcas; o texto usa o tom cinza dos logos originais.
const segments = home_segments;

// Lista duplicada para o loop do swiper funcionar com folga em telas largas.
const segment_data: string[] = [...segments, ...segments];

const settings = {
    loop: true,
    autoplay: {
        delay: 2000,
        disableOnInteraction: false,
    },
    breakpoints: {
        0: {
            spaceBetween: 10,
            slidesPerView: 2,
        },
        375: {
            spaceBetween: 20,
            slidesPerView: 2,
        },
        575: {
            spaceBetween: 20,
            slidesPerView: 3,
        },
        768: {
            spaceBetween: 10,
            slidesPerView: 4,
        },
        992: {
            spaceBetween: 20,
            slidesPerView: 5,
        },
        1200: {
            spaceBetween: 20,
            slidesPerView: 5,
        },
        1400: {
            spaceBetween: 20,
            slidesPerView: 6,
        },
    },
};

// Cor e tamanho da fonte ficam em .brand__segment (zambon-common.scss), com ajuste para o celular
const segmentStyle = {
    fontWeight: 800,
    lineHeight: 1.2,
    letterSpacing: "0.02em",
    textTransform: "uppercase" as const,
    textAlign: "center" as const,
    whiteSpace: "normal" as const,
};

const Brand = () => {
    return (
        <div className="brand__area fix" role="region" aria-label="Segmentos atendidos pela Zambon Contabilidade">
            <Swiper {...settings} modules={[Autoplay]} className="brand__active swiper-container fix" id="brandSlider">
                {segment_data.map((segment, i) => (
                    <SwiperSlide key={i} className="swiper-slide">
                        <div className="brand__item">
                            <span className="brand__segment" style={segmentStyle}>{segment}</span>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    )
}

export default Brand
