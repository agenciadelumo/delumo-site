import Link from "next/link"
import Breadcrumb from "@/components/common/Breadcrumb"
import FooterTwo from "@/layouts/footers/FooterTwo"
import HeaderOne from "@/layouts/headers/HeaderOne"
import site from "@/data/site"
import { anpd_url, lgpd_url, privacy_updated } from "@/data/PrivacyData"
import CookiePrefsButton from "./CookiePrefsButton"

// Política de Privacidade em linguagem simples (LGPD). Fatos do site: campos dos formulários,
// armazenamento local da origem da visita (src/lib/campaign.ts, 90 dias), banner de consentimento
// e medição opcional (src/components/common/Analytics.tsx). Sem prazos de guarda inventados.
const Privacy = () => {
    return (
        <>
            <HeaderOne />
            <main className="main-area fix">
                <Breadcrumb title="Política de Privacidade" sub_title="Política de Privacidade" />
                <section className="zb-legal section-py-140">
                    <div className="container">
                        <div className="row justify-content-center">
                            <div className="col-xl-9 col-lg-10">
                                <p className="zb-legal__meta">Última atualização: <time dateTime={privacy_updated.iso}>{privacy_updated.label}</time></p>
                                <p>Esta política explica, de forma direta, quais dados pessoais a {site.name} recebe pelo site, pelos formulários e pelo WhatsApp, para que eles são usados e como você pode exercer os seus direitos previstos na <a href={lgpd_url} target="_blank" rel="noopener noreferrer">Lei Geral de Proteção de Dados (Lei nº 13.709/2018)</a>.</p>

                                <h2>1. Quem é o controlador dos dados</h2>
                                {/* TODO (cliente): incluir razão social e CNPJ quando forem informados (ver src/data/PrivacyData.ts). */}
                                <p>{site.name}, escritório de contabilidade com endereço na {site.address.full}. Contato para assuntos de privacidade: <a href={site.emailHref}>{site.email}</a> ou pelo telefone/WhatsApp <a href={site.phoneHref}>{site.phone}</a> ({site.hours.toLowerCase()}).</p>
                                {/* TODO (cliente): confirmar o nome do encarregado (ou o enquadramento como agente de tratamento de
                                    pequeno porte, Res. CD/ANPD nº 2/2022, que dispensa a indicação, mas exige este canal). */}
                                <p><strong>Encarregado pelo tratamento de dados pessoais (LGPD, art. 41):</strong> pedidos, dúvidas e reclamações sobre dados pessoais são recebidos pelo e-mail <a href={site.emailHref}>{site.email}</a> ou pelo WhatsApp <a href={site.phoneHref}>{site.phone}</a>, e respondidos pela {site.name}.</p>

                                <h2>2. Quais dados coletamos</h2>
                                <ul>
                                    <li><strong>Formulários de contato e de proposta:</strong> nome, e-mail, telefone/WhatsApp, o serviço de interesse e a mensagem que você escrever. No formulário da página de troca de contador, também o regime tributário e o motivo da troca, se você informar.</li>
                                    <li><strong>Origem da visita:</strong> quando você chega por um anúncio ou link de campanha, guardamos no seu navegador um resumo de onde veio a visita (por exemplo: Google, Instagram, nome da campanha e termo pesquisado). Esse resumo é enviado junto com o formulário, para sabermos por qual canal você nos encontrou.</li>
                                    <li><strong>WhatsApp:</strong> ao clicar em um botão de WhatsApp, a conversa acontece no aplicativo, com o seu número e as mensagens que você enviar. A mensagem inicial pode indicar a página ou o anúncio de onde você veio.</li>
                                    <li><strong>Telefone e e-mail:</strong> os dados que você nos passar ao ligar ou escrever.</li>
                                </ul>
                                <p>Não pedimos dados sensíveis pelo site. Por favor, não envie documentos, senhas ou certificados digitais pelos formulários: combinamos um canal seguro quando for necessário.</p>

                                <h2>3. Para que usamos os dados</h2>
                                <ul>
                                    <li>Responder ao seu contato e tirar dúvidas;</li>
                                    <li>Preparar e enviar uma proposta de serviços, quando você pedir;</li>
                                    <li>Se você se tornar cliente, iniciar o atendimento e cumprir as obrigações legais e contratuais da prestação de serviços contábeis;</li>
                                    <li>Saber quais canais e campanhas trazem contatos, de forma agregada, para melhorar o site e os anúncios.</li>
                                </ul>
                                <p>Não vendemos dados pessoais e não usamos os dados do formulário para outras finalidades sem avisar você.</p>

                                <h2>4. Bases legais (LGPD, art. 7º)</h2>
                                <ul>
                                    <li><strong>Procedimentos preliminares a um contrato, a seu pedido (inciso V):</strong> responder ao contato e preparar a proposta.</li>
                                    <li><strong>Execução de contrato e cumprimento de obrigação legal ou regulatória (incisos V e II):</strong> quando você se torna cliente.</li>
                                    <li><strong>Legítimo interesse (inciso IX):</strong> registrar a origem do contato e manter o histórico de atendimento, sempre limitado ao necessário.</li>
                                    <li><strong>Consentimento (inciso I):</strong> cookies e pixels de medição e anúncios, quando ativados, só são usados depois que você clica em “Aceitar”. Você pode retirar o consentimento a qualquer momento (art. 8º, § 5º).</li>
                                </ul>

                                <h2>5. Cookies, armazenamento local e medição</h2>
                                <ul>
                                    <li><strong>Necessários:</strong> o site guarda no seu navegador a sua escolha sobre cookies e o resumo da origem da visita (por até 90 dias). Essas informações ficam no seu dispositivo e só chegam até nós se você enviar um formulário.</li>
                                    <li><strong>Medição e anúncios (opcionais):</strong> quando ativadas, as ferramentas do Google (Google Tag Manager, Google Analytics e Google Ads) e da Meta (Pixel do Facebook e do Instagram) ajudam a medir quais anúncios geram contatos. Elas começam desligadas: os scripts do Google e da Meta só são carregados, e só gravam cookies, depois que você aceita no aviso de cookies. Se você recusar, nenhum deles é carregado e o site continua funcionando normalmente.</li>
                                    <li><strong>Mapa:</strong> o mapa do escritório é carregado do Google Maps, que segue a política de privacidade do Google.</li>
                                </ul>
                                <p>Você também pode apagar cookies e dados do site nas configurações do seu navegador.</p>
                                <CookiePrefsButton />

                                <h2>6. Com quem compartilhamos</h2>
                                <p>Somente com fornecedores necessários para o site e o atendimento funcionarem, que tratam os dados em nosso nome: provedores de hospedagem do site, de envio de e-mail e de banco de dados. Quando a medição está ativada e você aceita os cookies, Google e Meta recebem dados de navegação e de conversão conforme as políticas de cada empresa. Conversas pelo WhatsApp seguem também a política de privacidade do WhatsApp. Alguns desses fornecedores podem armazenar dados fora do Brasil; nesses casos, a transferência segue as hipóteses do art. 33 da LGPD.</p>
                                <p>Também podemos informar dados a autoridades quando a lei exigir.</p>

                                <h2>7. Por quanto tempo guardamos</h2>
                                <p>Pelo tempo necessário para responder ao seu contato e acompanhar a proposta. Se você não se tornar cliente, os dados são eliminados quando deixarem de ser necessários, ou antes, se você pedir. Se você se tornar cliente, os dados passam a ser guardados durante o contrato e pelos prazos que a legislação exigir (LGPD, arts. 15 e 16).</p>

                                <h2>8. Seus direitos (LGPD, art. 18)</h2>
                                <p>Você pode pedir, a qualquer momento e sem custo:</p>
                                <ul>
                                    <li>a confirmação de que tratamos dados seus e o acesso a eles;</li>
                                    <li>a correção de dados incompletos, inexatos ou desatualizados;</li>
                                    <li>a anonimização, o bloqueio ou a eliminação de dados desnecessários, excessivos ou tratados em desconformidade com a lei;</li>
                                    <li>a portabilidade dos dados a outro fornecedor, nos termos da regulamentação;</li>
                                    <li>a eliminação dos dados tratados com o seu consentimento, salvo as hipóteses do art. 16;</li>
                                    <li>a informação sobre com quem compartilhamos os seus dados;</li>
                                    <li>a informação sobre a possibilidade de não dar o consentimento e as consequências da negativa;</li>
                                    <li>a revogação do consentimento.</li>
                                </ul>
                                <p><strong>Como pedir:</strong> envie um e-mail para <a href={site.emailHref}>{site.email}</a> ou uma mensagem pelo WhatsApp <a href={site.phoneHref}>{site.phone}</a> dizendo qual direito quer exercer. Podemos pedir uma confirmação de identidade antes de atender. Você também pode apresentar reclamação à <a href={anpd_url} target="_blank" rel="noopener noreferrer">Autoridade Nacional de Proteção de Dados (ANPD)</a> (art. 18, § 1º).</p>

                                <h2>9. Segurança</h2>
                                <p>Usamos conexão segura (HTTPS) no site e limitamos o acesso aos dados às pessoas que precisam deles para o atendimento. Nenhum sistema é totalmente imune a incidentes; se ocorrer algum que possa causar risco relevante, seguiremos o que a LGPD determina.</p>

                                <h2>10. Alterações desta política</h2>
                                <p>Esta política pode ser atualizada quando mudarem os serviços, as ferramentas do site ou a legislação. A data da última atualização fica no topo desta página. Dúvidas? <Link href="/contato">Fale conosco</Link>.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <FooterTwo />
        </>
    )
}

export default Privacy
