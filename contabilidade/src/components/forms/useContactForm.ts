"use client"
import { FormEvent, startTransition, useActionState, useEffect, useId, useRef } from "react";
import { toast } from "react-toastify";
import type { ContactFormState } from "@/app/action/sendContactEmail";
import submitContact from "@/components/forms/submitContact";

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
            toast.error(state.error, { autoClose: 9000 });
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
