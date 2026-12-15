import site from "@/data/site";

// E-mail com pontos de quebra naturais para telas estreitas:
// "contato@" / "zamboncontabilidade" / ".com.br" (nunca no meio de uma palavra).
const EmailText = ({ email = site.email }: { email?: string }) => {
    const [user, domain = ""] = email.split("@");
    const dot = domain.indexOf(".");
    if (dot < 0) return <>{email}</>;
    return <>{user}@<wbr />{domain.slice(0, dot)}<wbr />{domain.slice(dot)}</>;
};

export default EmailText;
