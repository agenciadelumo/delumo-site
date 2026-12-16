"use client"
import { createElement, FormEvent, startTransition, useActionState, useEffect, useId, useRef } from "react";
import { toast } from "react-toastify";
import type { ContactFormState } from "@/app/action/sendContactEmail";
import submitContact from "@/components/forms/submitContact";
import site from "@/data/site";

// Lógica comum dos formulários de contato (página Contato, página inicial e Quem Somos):
// envia (server action ou endpoint, conforme o build), mostra avisos em português e limpa o formulário só após o envio.
const useContactForm = () => {
    const [state, formAction, isPending] = useActionState<ContactFormState, FormData>(
        (_prev, formData) => submitContact(formData),
        { success: false }
    );
    const formRef = useRef<HTMLFormElement>(null);
    const id = useId();

    useEffect(() => {
        if (!state.ts) return;
        if (state.success) {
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
                          { href: site.whatsappUrl, target: "_blank", rel: "noopener noreferrer", style: { fontWeight: 600, textDecoration: "underline" } },
                          "Abrir o WhatsApp"
                      )
                  )
                : state.error;
            toast.error(content, { autoClose: offersWhatsapp ? 12000 : 9000 });
        }
    }, [state]);

    // Envio manual (sem o reset automático do React), para não apagar o que a pessoa digitou se houver erro.
    const onSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        startTransition(() => formAction(formData));
    };

    return { formRef, onSubmit, isPending, id };
};

export default useContactForm;
