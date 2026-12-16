import Image from "next/image";
import { reforma_topics } from "@/data/ReformaData";
import { CheckIcon } from "@/components/pages/services/shared/CheckList";
import ScrollToHash from "@/components/common/ScrollToHash";

// Destaques da Reforma Tributária: um bloco por tópico (markup choose__area-four do template),
// alternando imagem e texto. Cada bloco tem id = slug (âncoras usadas pela página inicial).
const Speciality = () => {
    if (!reforma_topics.length) return null;
    return (
        <>
            <ScrollToHash />
            {reforma_topics.map((topic, i) => {
                const reverse = i % 2 === 1;
                return (
                    <section
                        key={topic.slug}
                        id={topic.slug}
                        className={`choose__area-four ${reverse ? "" : "section-bg"} section-py-140`}
                        style={{ scrollMarginTop: "100px" }}
                    >
                        <div className="container">
                            <div className="row align-items-center justify-content-center">
                                <div className={`col-lg-6 col-md-10 ${reverse ? "order-lg-2" : ""}`}>
                                    <div className="choose__img-four" style={reverse ? { marginRight: 0 } : undefined}>
                                        <Image src={topic.image} alt={topic.image_alt} style={{ aspectRatio: "4 / 3", height: "auto", ...(topic.image_position ? { objectPosition: topic.image_position } : {}) }} sizes="(max-width: 991px) 100vw, 960px" />
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="choose__content-four" style={reverse ? { width: "100%" } : undefined}>
                                        <div className="section__title section__title-two mb-25">
                                            <span className="sub-title">{topic.tag}</span>
                                            <h2 className="title">{topic.title}</h2>
                                        </div>
                                        {topic.text.split("\n\n").map((para, k) => (
                                            <p key={k} style={{ textTransform: "none", fontWeight: 500, color: "var(--tg-body-color)" }}>{para}</p>
                                        ))}
                                        {topic.points?.length > 0 && (
                                            <ul className="choose__list choose__list-three list-wrap">
                                                {topic.points.map((point, j) => (
                                                    <li key={j} style={{ textTransform: "none" }}>
                                                        <CheckIcon />
                                                        {point}
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                );
            })}
        </>
    )
}

export default Speciality
