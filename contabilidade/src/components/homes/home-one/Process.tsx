import { home_process } from "@/data/HomeData"
import { whatsappLink } from "@/data/site"

// "Como funciona": markup e classes do Process do template (home-two: work__area / work__item),
// com ícones flaticon do projeto no lugar dos SVGs de exemplo.
const Process = () => {
    return (
        <section className="work__area section-bg section-py-140 p-relative" aria-labelledby="como-funciona-title">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-xl-6 col-lg-8">
                        <div className="section__title text-center mb-50" data-sal="slide-up" data-sal-duration="700" data-sal-delay="100">
                            <span className="sub-title">{home_process.sub_title}</span>
                            <h2 className="title" id="como-funciona-title">{home_process.title}</h2>
                        </div>
                    </div>
                </div>
                <ol className="row gutter-y-30 justify-content-center list-wrap">
                    {home_process.steps.map((item) => (
                        <li key={item.id} className="col-xl-3 col-md-6 col-sm-8" data-sal="slide-up" data-sal-duration="700" data-sal-delay={String(item.id * 100)}>
                            <div className="work__item">
                                <span className="step">{item.step}</span>
                                <div className="work__icon">
                                    <i className={item.icon} aria-hidden="true" style={{ fontSize: "48px", lineHeight: 1, color: "var(--tg-theme-primary)", display: "inline-block" }}></i>
                                </div>
                                <div className="work__content">
                                    <h3 className="title">{item.title}</h3>
                                    <p>{item.desc}</p>
                                </div>
                            </div>
                        </li>
                    ))}
                </ol>
                <div className="text-center mt-50">
                    <a href={whatsappLink("Olá! Vim pelo site da Zambon Contabilidade e gostaria de conversar sobre a minha empresa.")} target="_blank" rel="noopener noreferrer" className="tg-btn">Fale com a Zambon
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <path d="M1 9L9 1M9 1H1M9 1V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M1 9L9 1M9 1H1M9 1V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Process
