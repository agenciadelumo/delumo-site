import site from "@/data/site";
import type { ContactFormState } from "@/app/action/sendContactEmail";

// Envio no build estático: POST JSON para NEXT_PUBLIC_CONTACT_ENDPOINT
// (em delumo.com.br: /api/zambon-contato, que grava o contato no banco Neon).
const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "";
const WHATSAPP_HINT = `Se preferir, fale com a gente agora pelo WhatsApp ${site.phone}.`;

const submitContact = async (formData: FormData): Promise<ContactFormState> => {
    const fail = (error: string): ContactFormState => ({ success: false, error, ts: Date.now() });
    if (!endpoint) return fail(`No momento não foi possível enviar sua mensagem pelo site. ${WHATSAPP_HINT}`);
    const body = Object.fromEntries(
        ["nome", "email", "telefone", "servico", "mensagem", "hp_zx91"].map((key) => [key, String(formData.get(key) ?? "")])
    );
    try {
        const response = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            // origem: resumo da campanha enviado pela landing page (campo oculto "origem") ou, nos demais
            // formulários, o caminho da página. A API guarda até 400 caracteres.
            body: JSON.stringify({ ...body, origem: String(formData.get("origem") || window.location.pathname).slice(0, 400) }),
        });
        const data = await response.json().catch(() => ({}));
        if (response.ok) return { success: true, ts: Date.now() };
        const message = typeof data?.error === "string" ? data.error : "Não conseguimos enviar sua mensagem agora.";
        // Erros de validação (400) já dizem o que corrigir; nos demais, oferece o WhatsApp.
        return fail(response.status === 400 ? message : `${message} ${WHATSAPP_HINT}`);
    } catch {
        return fail(`Não conseguimos enviar sua mensagem agora. Tente novamente em instantes. ${WHATSAPP_HINT}`);
    }
};

export default submitContact;
