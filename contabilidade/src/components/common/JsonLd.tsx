// Dados estruturados (schema.org) em JSON-LD. O conteúdo é gerado a partir dos dados do próprio site.
const JsonLd = ({ data }: { data: Record<string, unknown> }) => (
    <script
        type="application/ld+json"
        // "<" escapado para o JSON nunca fechar a tag <script> antes da hora.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
);

export default JsonLd;
