"use client"
import useContactForm from "./useContactForm";
import Honeypot from "./Honeypot";
import { service_options } from "./contactOptions";

// Formulário da página inicial (contact__form) — select com o mesmo visual dos campos de texto.
const selectStyle = {
    textTransform: "none" as const,
    border: "1px solid var(--tg-border-4)",
    borderRadius: "6px",
    background: "var(--tg-color-gray-2)",
    color: "var(--tg-heading-color)",
    fontWeight: 500,
    fontSize: "14px",
    height: "45px",
    padding: "10px 36px 10px 16px",
};

const HomeOneContactForm = () => {

    const { formRef, onSubmit, isPending, id } = useContactForm();

    return (
        <form ref={formRef} onSubmit={onSubmit} className="contact__form" style={{ position: "relative" }}>
            <Honeypot />
            <div className="row gutter-20">
                <div className="col-md-6">
                    <div className="form-grp">
                        <label htmlFor={`${id}-nome`} className="visually-hidden">Nome</label>
                        <input id={`${id}-nome`} type="text" name="nome" placeholder="Nome*" autoComplete="name" required minLength={2} maxLength={120} />
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="form-grp">
                        <label htmlFor={`${id}-email`} className="visually-hidden">E-mail</label>
                        <input id={`${id}-email`} type="email" name="email" placeholder="E-mail*" autoComplete="email" required maxLength={160} />
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="form-grp">
                        <label htmlFor={`${id}-telefone`} className="visually-hidden">Telefone ou WhatsApp</label>
                        <input id={`${id}-telefone`} type="text" inputMode="tel" name="telefone" placeholder="Telefone / WhatsApp*" autoComplete="tel" required maxLength={30} />
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="form-grp select-grp">
                        <label htmlFor={`${id}-servico`} className="visually-hidden">Serviço de interesse</label>
                        <select id={`${id}-servico`} name="servico" defaultValue="" required style={selectStyle}>
                            <option value="" disabled>Serviço de interesse*</option>
                            {service_options.map((option) => (
                                <option key={option} value={option}>{option}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>
            <div className="form-grp">
                <label htmlFor={`${id}-mensagem`} className="visually-hidden">Mensagem</label>
                <textarea id={`${id}-mensagem`} name="mensagem" placeholder="Mensagem*" required minLength={5} maxLength={5000}></textarea>
            </div>
            <button type="submit" className="tg-btn" disabled={isPending} aria-busy={isPending}>{isPending ? "Enviando..." : "Enviar mensagem"}</button>
        </form>
    )
}

export default HomeOneContactForm
