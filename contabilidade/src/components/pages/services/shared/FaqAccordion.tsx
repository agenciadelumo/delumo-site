"use client"
import { useId, useState } from "react";

// Acordeão de perguntas frequentes com o markup/classes do template (faq__wrap + accordion).
// O primeiro item começa aberto; clicar em um item abre-o e fecha os demais.

export interface FaqItem {
    question: string;
    answer: string;
}

interface FaqAccordionProps {
    title?: string;
    items: FaqItem[];
    className?: string;
}

const FaqAccordion = ({ title = "Perguntas frequentes", items, className = "faq__wrap" }: FaqAccordionProps) => {

    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const baseId = useId();

    if (!items?.length) return null;

    return (
        <div className={className}>
            <h2 className="title">{title}</h2>
            <div className="accordion">
                {items.map((item, i) => {
                    const isOpen = openIndex === i;
                    const headingId = `${baseId}-heading-${i}`;
                    const panelId = `${baseId}-panel-${i}`;
                    return (
                        <div key={i} className="accordion-item">
                            <h3 className="accordion-header" id={headingId}>
                                <button
                                    className={`accordion-button ${isOpen ? "" : "collapsed"}`}
                                    type="button"
                                    aria-expanded={isOpen}
                                    aria-controls={panelId}
                                    onClick={() => setOpenIndex(isOpen ? null : i)}
                                    style={{ textTransform: "none" }}
                                >
                                    {item.question}
                                </button>
                            </h3>
                            <div id={panelId} role="region" aria-labelledby={headingId} className={`accordion-collapse collapse ${isOpen ? "show" : ""}`}>
                                <div className="accordion-body">
                                    <p>{item.answer}</p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default FaqAccordion;
