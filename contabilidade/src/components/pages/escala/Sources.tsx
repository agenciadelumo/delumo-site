import { escala_source_list, escala_updated } from "@/data/EscalaData"

// Fontes oficiais consultadas (links externos em nova aba, sem repassar a origem).
const Sources = () => {
    if (!escala_source_list.length) return null;
    return (
        <section className="zb-sources section-pb-140" aria-labelledby="fontes-oficiais">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-xl-9 col-lg-10">
                        <h2 className="zb-sources__title" id="fontes-oficiais">Fontes oficiais</h2>
                        <p>Textos consultados em {escala_updated.label}. Esta página é informativa e não substitui a análise da convenção coletiva e da realidade de cada empresa.</p>
                        <ul className="zb-sources__list list-wrap">
                            {escala_source_list.map((source) => (
                                <li key={source.url}>
                                    <a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Sources
