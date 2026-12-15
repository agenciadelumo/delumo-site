import ContactForm from "@/components/forms/ContactForm"

const ContactFormArea = () => {
    return (
        <section className="job__form-area section-bg section-py-140">
            <div className="container">
                <div className="contact__form-wrap contact__form-wrap-four">
                    <h3 className="title">Envie sua mensagem</h3>
                    <p>Preencha os campos abaixo e nossa equipe retornará o mais breve possível.</p>
                    <ContactForm />
                </div>
            </div>
        </section>
    )
}

export default ContactFormArea
