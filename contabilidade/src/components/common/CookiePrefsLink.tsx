"use client"
import { hasTracking } from "@/lib/tracking";
import { reopenConsent } from "@/components/common/Analytics";

// "Preferências de cookies" ao lado da Política de Privacidade nos rodapés do site (LGPD, art. 8º, § 5º:
// revogar o consentimento deve ser fácil). Só aparece quando há medição configurada (o banner só existe nesse caso).
const CookiePrefsLink = () => {
   if (!hasTracking) return null;
   return (
      <button type="button" className="zb-copyright-link zb-copyright-link--btn" onClick={reopenConsent}>
         Preferências de cookies
      </button>
   );
};

export default CookiePrefsLink;
