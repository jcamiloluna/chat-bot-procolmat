/** Conservative heuristics, not a guarantee of sensitive-data detection. */
export function containsProbablePII(text: string): boolean {
  return /[\w.!#$%&'*+/=?^`{|}~-]+@[\w-]+(?:\.[\w-]+)+/i.test(text)
    || /(?:\+?\d[\s().-]*){7,}/.test(text)
    || /\b(?:c[eé]dula|documento|identificaci[oó]n|pasaporte|dni|cc|nit)\s*(?:n[uú]mero|no\.?|n[°º])?\s*[:#.-]?\s*[a-z0-9][a-z0-9 .-]{3,}/i.test(text);
}

export const PRIVACY_WARNING = "Detecté un posible correo, teléfono o documento de identificación. Elimina esos datos y vuelve a escribir tu consulta. No se envió a OpenRouter ni se preparó texto para WhatsApp.";