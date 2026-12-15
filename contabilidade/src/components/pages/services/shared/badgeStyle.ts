// Selo discreto (ex.: "Novo | Recomendado") — mesmo estilo usado nos cards da página inicial.
export const badgeStyle = {
    display: "inline-block",
    marginBottom: "10px",
    padding: "4px 12px",
    borderRadius: "50px",
    background: "var(--tg-theme-primary)",
    color: "var(--tg-color-white-default)",
    fontSize: "12px",
    fontWeight: 700,
    lineHeight: 1.4,
    letterSpacing: "0.03em",
    textTransform: "uppercase" as const,
};
