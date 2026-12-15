'use client'
import useContactForm from "./useContactForm";
import Honeypot from "./Honeypot";
import { service_options } from "./contactOptions";

// Formulário da página Contato (contact__form-two)
const selectStyle = {
    textTransform: "none" as const,
    borderBottom: "1px solid #D8D8D8",
    height: "40px",
    padding: "5px 20px 12px 0",
    fontSize: "15px",
};

const ContactForm = () => {

    const { formRef, onSubmit, isPending, id } = useContactForm();

    return (
        <form ref={formRef} onSubmit={onSubmit} id="contact-form" className="contact__form-two" style={{ position: "relative" }}>
            <Honeypot />
            <div className="row">
                <div className="col-md-6">
                    <div className="form-grp">
                        <label htmlFor={`${id}-nome`} className="visually-hidden">Nome</label>
                        <input id={`${id}-nome`} name="nome" type="text" placeholder="Nome*" autoComplete="name" required minLength={2} maxLength={120} />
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
                        <select id={`${id}-servico`} name="servico" className="orderby" defaultValue="" required style={selectStyle}>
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

export default ContactForm
