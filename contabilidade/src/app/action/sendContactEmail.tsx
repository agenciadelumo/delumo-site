'use server'

import nodemailer from 'nodemailer'
import site from '@/data/site'
import { service_options } from '@/components/forms/contactOptions'

// Envio do formulário de contato por e-mail (SMTP).
// Variáveis de ambiente (veja .env.example na raiz do projeto):
//   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS  -> servidor de envio
//   CONTACT_TO (opcional)                       -> destinatário; padrão: e-mail da empresa em src/data/site.ts
// Sem as variáveis SMTP, o formulário não quebra: retorna uma mensagem amigável sugerindo o WhatsApp.

export interface ContactFormState {
    success: boolean
    error?: string
    // muda a cada envio, para o aviso (toast) aparecer mesmo quando a mensagem se repete
    ts?: number
}

const WHATSAPP_HINT = `Se preferir, fale com a gente agora pelo WhatsApp ${site.phone}.`

const clean = (value: FormDataEntryValue | null, max: number) =>
    String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max)

const escapeHtml = (value: string) =>
    value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')

const fail = (error: string): ContactFormState => ({ success: false, error, ts: Date.now() })

export async function sendContactEmail(formData: FormData): Promise<ContactFormState> {
    // Campo "armadilha" para robôs (fica oculto para as pessoas).
    if (clean(formData.get('hp_zx91'), 200)) {
        return { success: true, ts: Date.now() }
    }

    const nome = clean(formData.get('nome'), 120)
    const email = clean(formData.get('email'), 160).toLowerCase()
    const telefone = clean(formData.get('telefone'), 30)
    const servico = clean(formData.get('servico'), 120)
    const mensagem = String(formData.get('mensagem') ?? '').trim().slice(0, 5000)
    // Página/campanha de origem (landing page: resumo de utm_* e tipo de clique, sem dados pessoais)
    const origem = clean(formData.get('origem'), 400)

    // Validação no servidor
    if (nome.length < 2) return fail('Informe seu nome.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return fail('Informe um e-mail válido.')
    const digits = telefone.replace(/\D/g, '')
    if (digits.length < 10 || digits.length > 13) return fail('Informe um telefone ou WhatsApp válido, com DDD.')
    if (!service_options.includes(servico)) return fail('Selecione o serviço de interesse.')
    if (mensagem.length < 5) return fail('Escreva uma mensagem contando como podemos ajudar.')

    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env
    if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
        console.warn('[contato] SMTP não configurado: defina SMTP_HOST, SMTP_PORT, SMTP_USER e SMTP_PASS.')
        return fail(`No momento não foi possível enviar sua mensagem pelo site. ${WHATSAPP_HINT}`)
    }

    const port = Number(SMTP_PORT) || 587
    const transporter = nodemailer.createTransport({
        host: SMTP_HOST,
        port,
        secure: port === 465,
        auth: { user: SMTP_USER, pass: SMTP_PASS },
    })

    const rows: [string, string][] = [
        ['Nome', nome],
        ['E-mail', email],
        ['Telefone/WhatsApp', telefone],
        ['Serviço de interesse', servico],
    ]
    if (origem) rows.push(['Origem', origem])

    const html = `
      <h2 style="margin:0 0 16px">Nova mensagem pelo site</h2>
      <table cellpadding="6" style="border-collapse:collapse">
        ${rows.map(([label, value]) => `<tr><td><strong>${label}:</strong></td><td>${escapeHtml(value)}</td></tr>`).join('')}
      </table>
      <p><strong>Mensagem:</strong></p>
      <p style="white-space:pre-line">${escapeHtml(mensagem)}</p>
    `
    const text = `${rows.map(([label, value]) => `${label}: ${value}`).join('\n')}\n\nMensagem:\n${mensagem}`

    try {
        await transporter.sendMail({
            from: `"Site ${site.name}" <${SMTP_USER}>`,
            to: CONTACT_TO || site.email,
            replyTo: `"${nome.replace(/"/g, '')}" <${email}>`,
            subject: `Contato pelo site: ${servico} - ${nome}`,
            html,
            text,
        })
        return { success: true, ts: Date.now() }
    } catch (err: unknown) {
        console.error('[contato] Erro ao enviar e-mail:', err)
        return fail(`Não conseguimos enviar sua mensagem agora. Tente novamente em instantes. ${WHATSAPP_HINT}`)
    }
}

export async function handleContactFormAction(
    _prevState: ContactFormState,
    formData: FormData
): Promise<ContactFormState> {
    return await sendContactEmail(formData)
}
