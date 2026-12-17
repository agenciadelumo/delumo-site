import Link from "next/link"
import { escala_quick_answer, escala_status, escala_updated, type EscalaStatusItem } from "@/data/EscalaData"

// Resposta rápida + quadro "Situação em dezembro de 2026" (aprovado/em vigor x pendente), com fonte oficial
// em cada item. Sem data-sal: o conteúdo fica visível desde o primeiro carregamento (leitores e robôs).
const StatusList = ({ items }: { items: EscalaStatusItem[] }) => (
    <ul className="zb-status__list list-wrap">
        {items.map((item, i) => (
            <li key={i}>
                {item.date && <time className="zb-status__date">{item.date}</time>}
                <span className="zb-status__text">
                    {item.text}
                    {item.source && (
                        <>
                            {" "}
                            <a href={item.source.url} target="_blank" rel="noopener noreferrer" className="zb-status__source">
                                Fonte: {item.source.label}
                            </a>
                        </>
                    )}
                </span>
            </li>
        ))}
    </ul>
)

const QuickAnswer = () => {
    return (
        <section className="zb-answer section-pt-140" aria-labelledby="resposta-rapida">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-xl-10">
                        <div className="section__title section__title-two mb-25">
                            <span className="sub-title">Resposta rápida</span>
                            <h2 className="title" id="resposta-rapida">A escala 6x1 acabou?</h2>
                        </div>
                        <p className="zb-answer__lead">{escala_quick_answer}</p>
                        <p className="zb-answer__meta">
                            Última atualização: <time dateTime={escala_updated.iso}>{escala_updated.label}</time>. Conteúdo revisado pela equipe da Zambon Contabilidade com base nos textos oficiais listados abaixo.
                        </p>
                        <p className="zb-answer__links">
                            Quer saber quanto isso custa na sua empresa? Nosso departamento pessoal simula o impacto na{" "}
                            <Link href="/servicos/folha-de-pagamento">folha de pagamento</Link>. Se está pensando em mudar de escritório, veja como funciona a{" "}
                            <Link href="/troca-de-contador-erechim">troca de contador em Erechim</Link>.
                        </p>

                        <div className="zb-status" role="region" aria-labelledby="situacao-dezembro">
                            <h2 className="zb-status__title" id="situacao-dezembro">
                                Situação em dezembro de 2026 <span>(atualizado em {escala_updated.label})</span>
                            </h2>
                            <div className="zb-status__grid">
                                <div className="zb-status__col zb-status__col--ok">
                                    <h3>Aprovado: em vigor e próximas datas</h3>
                                    <StatusList items={escala_status.in_force} />
                                </div>
                                <div className="zb-status__col zb-status__col--pending">
                                    <h3>Ainda pendente</h3>
                                    <StatusList items={escala_status.pending} />
                                    <p className="zb-status__note">Esta página é atualizada quando houver nova lei, portaria ou decisão publicada.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default QuickAnswer
