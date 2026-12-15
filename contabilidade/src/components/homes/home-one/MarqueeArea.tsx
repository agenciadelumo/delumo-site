import Marquee from "react-fast-marquee";

const marquee_data: string[] = [
    "Contabilidade Completa",
    "Deixe de ser MEI com segurança",
    "Troca de contador sem complicação",
    "Abertura de empresas",
    "Gestão fiscal e tributária",
    "Preparação para a Reforma Tributária",
    "Uma contabilidade além do convencional",
];

const MarqueeArea = () => {
    return (
        <section className="marquee__area fix">
            <div className="slider__marquee clearfix marquee-wrap">
                <Marquee
                    speed={20}
                    gradient={false}
                    pauseOnHover={false}
                    direction="left"
                    delay={0} className="marquee_mode marquee__group">
                    {marquee_data.map((text, i) => (
                        <h6 key={i} className="marquee__item">
                            <svg aria-hidden="true" className="rotateme" width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fillRule="evenodd" clipRule="evenodd" d="M12.4289 0H16.5711V6.76884L19.9561 0.90669L23.5445 2.97839L20.1595 8.84054L26.0216 5.45676L28.0933 9.04388L22.2312 12.4289H29V16.5711H22.2312L28.0933 19.9561L26.0216 23.5445L20.1595 20.1595L23.5445 26.0216L19.9561 28.0933L16.5711 22.2312V29H12.4289V22.2312L9.04388 28.0933L5.45548 26.0216L8.84054 20.1595L2.97839 23.5445L0.90669 19.9561L6.76884 16.5711H0V12.4289H6.76884L0.90669 9.04388L2.97839 5.45676L8.84054 8.84054L5.45676 2.97839L9.04388 0.90669L12.4289 6.76884V0Z" fill="currentColor" />
                            </svg>
                            {text}
                        </h6>
                    ))}
                </Marquee>
            </div>
        </section>
    )
}

export default MarqueeArea
