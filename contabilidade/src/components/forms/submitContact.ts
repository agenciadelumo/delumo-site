import { handleContactFormAction, type ContactFormState } from "@/app/action/sendContactEmail";

// Envio padrão: server action com SMTP (src/app/action/sendContactEmail.tsx).
// No build estático este módulo é trocado por submitContact.static.ts (veja next.config.ts).
const submitContact = (formData: FormData): Promise<ContactFormState> =>
    handleContactFormAction({ success: false }, formData);

export default submitContact;
