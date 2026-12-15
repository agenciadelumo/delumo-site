import { escala_comparison } from "@/data/EscalaData"

// Comparação 6x1 x 4x2 (markup pricing__box do template)
const Comparison = () => {
    if (!escala_comparison.length) return null;
    return (
        <section className="pricing__area section-py-140 section-bg-two">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-7 col-md-6" data-sal="slide-right" data-sal-duration="700" data-sal-delay="100">
                        <div className="section__title mb-50">
                            <span className="sub-title">Comparativo</span>
                            <h2 className="title">Escala 6x1 x escala 4x2: <br /> o que muda na prática</h2>
                        </div>
                    </div>
                    <div className="col-lg-5 col-md-6" data-sal="slide-left" data-sal-duration="700" data-sal-delay="100">
                        <div className="section__content mb-50">
                            <p style={{ textTransform: "none" }}>Entenda as principais diferenças entre os dois modelos antes de reorganizar as escalas da sua equipe.</p>
                        </div>
                    </div>
                </div>
                <div className="row gutter-50 gutter-y-30 justify-content-center">
                    {escala_comparison.map((item) => (
                        <div key={item.label} className="col-lg-5 col-md-6" data-sal="slide-up" data-sal-duration="700" data-sal-delay="100">
                            <div className="pricing__box h-100">
                                <div className="pricing__content">
                                    <h3 className="title">{item.label}</h3>
                                    <p style={{ textTransform: "none" }}>{item.subtitle}</p>
                                </div>
                                <div className="pricing__list">
                                    <ul className="list-wrap">
                                        {item.items.map((list, i) => (
                                            <li key={i} style={{ textTransform: "none" }}>
                                                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M19.9428 7.33556C20.2803 8.59518 19.0204 9.94926 18.8596 11.1655C18.6928 12.4268 19.54 14.0595 18.9147 15.1464C18.2894 16.2334 16.4484 16.3141 15.4396 17.0893C14.4672 17.8391 13.9233 19.6055 12.6643 19.9429C11.4054 20.2802 10.051 19.0196 8.83403 18.8591C7.57279 18.6923 5.94002 19.5394 4.85305 18.9141C3.76609 18.2888 3.68532 16.4479 2.91085 15.4389C2.16092 14.4667 0.394673 13.9234 0.0571579 12.6638C-0.28037 11.4042 0.980371 10.0505 1.14109 8.83424C1.30729 7.5732 0.460077 5.94048 1.08543 4.85354C1.71078 3.7666 3.55172 3.68584 4.56057 2.91073C5.53348 2.16065 6.0768 0.394446 7.33579 0.057115C8.59479 -0.280228 9.94981 0.980128 11.1661 1.14084C12.4274 1.30769 14.0601 0.4605 15.1471 1.08584C16.2341 1.71117 16.3148 3.55206 17.0899 4.56089C17.8364 5.53056 19.6046 6.07334 19.9428 7.33556Z" fill="currentColor" /> <path d="M12.8508 8.18213L8.30537 12.7276L6.23926 10.6615" stroke="white" strokeWidth="1.36364" strokeLinecap="round" strokeLinejoin="round" /> </svg>
                                                {list}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Comparison
