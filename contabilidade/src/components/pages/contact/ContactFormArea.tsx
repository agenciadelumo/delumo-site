import ContactForm from "@/components/forms/ContactForm"

const ContactFormArea = () => {
    return (
        <section className="job__form-area section-bg section-py-140">
            <div className="container">
                <div className="contact__form-wrap contact__form-wrap-four">
                    <h3 className="title">Envie sua mensagem</h3>
                    {/* TODO: se o cliente confirmar que a primeira conversa é gratuita e sem obrigação de contratar, acrescentar essa informação aqui. */}
                    <p>Conte rapidamente o que você precisa. Retornamos em horário de atendimento (segunda a sexta, das 7h30 às 18h) por telefone, WhatsApp ou e-mail. Não é preciso ter CNPJ nem separar documentos para essa primeira conversa.</p>
                    <ContactForm />
                </div>
            </div>
        </section>
    )
}

export default ContactFormArea
