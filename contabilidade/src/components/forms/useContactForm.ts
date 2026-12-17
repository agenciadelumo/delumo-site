"use client"
import { createElement, FormEvent, startTransition, useActionState, useEffect, useId, useRef } from "react";
import { toast } from "react-toastify";
import type { ContactFormState } from "@/app/action/sendContactEmail";
import submitContact from "@/components/forms/submitContact";
import site from "@/data/site";

// Lógica comum dos formulários de contato (página Contato, página inicial, Quem Somos e landing page):
// envia (server action ou endpoint, conforme o build), mostra avisos em português e limpa o formulário só após o envio.
// Opções (usadas pela landing page /troca-de-contador-erechim):
//   transform  -> ajusta os dados antes do envio (ex.: monta a mensagem e o campo "origem");
//   onSuccess  -> chamado uma vez após o envio aceito (ex.: evento de conversão);
//   whatsappHref -> link do WhatsApp oferecido no aviso de erro (ex.: com a mensagem da campanha).
interface UseContactFormOptions {
    transform?: (formData: FormData) => void;
    onSuccess?: () => void;
    whatsappHref?: string;
}

const useContactForm = ({ transform, onSuccess, whatsappHref = site.whatsappUrl }: UseContactFormOptions = {}) => {
    const [state, formAction, isPending] = useActionState<ContactFormState, FormData>(
        (_prev, formData) => submitContact(formData),
        { success: false }
    );
    const formRef = useRef<HTMLFormElement>(null);
    const id = useId();

    useEffect(() => {
        if (!state.ts) return;
        if (state.success) {
            onSuccess?.();
            toast.success("Mensagem enviada com sucesso! Em breve a equipe da Zambon entrará em contato.");
            formRef.current?.reset();
        } else if (state.error) {
            // Quando a mensagem sugere o WhatsApp, inclui um link clicável (no celular o número em texto não é tocável).
            const offersWhatsapp = state.error.includes("WhatsApp");
            const content = offersWhatsapp
                ? createElement(
                      "span",
                      null,
                      `${state.error} `,
                      createElement(
                          "a",
                          { href: whatsappHref, target: "_blank", rel: "noopener noreferrer", style: { fontWeight: 600, textDecoration: "underline" } },
                          "Abrir o WhatsApp"
                      )
                  )
                : state.error;
            toast.error(content, { autoClose: offersWhatsapp ? 12000 : 9000 });
        }
        // onSuccess de cada envio é lido no momento do envio; não deve disparar de novo se mudar de referência
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [state]);

    // Envio manual (sem o reset automático do React), para não apagar o que a pessoa digitou se houver erro.
    const onSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        transform?.(formData);
        startTransition(() => formAction(formData));
    };

    return { formRef, onSubmit, isPending, id, state };
};

export default useContactForm;
