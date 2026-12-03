export const CONSENT_VERSION = "2026-12-03-v1";
export const CONSENT_TEXT = "I explicitly consent to BetaOffice Ltd trading as CareBridge Health processing my name, email and treatment interest (which may reveal health information) solely to assess demand and respond about this enquiry. I can withdraw consent at any time. My details will not be sent to healthcare or tourism partners in Turkey.";
export const TREATMENTS = ["Dental", "Hair transplant", "Eye treatment", "Women’s health / gynaecological procedure", "Cosmetic surgery", "Weight loss surgery", "Other"] as const;

export function validateEnquiry(input: unknown) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const data = input as Record<string, unknown>;
  const keys = ["fullName", "email", "treatment", "adultConfirmed", "consentDataProcessing", "consentDisclaimer", "consentVersion"];
  if (Object.keys(data).some(key => !keys.includes(key))) return null;
  if (typeof data.fullName !== "string" || !data.fullName.trim() || data.fullName.length > 120 || /[\r\n]/.test(data.fullName)) return null;
  if (typeof data.email !== "string" || data.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return null;
  if (!TREATMENTS.some(treatment => treatment === data.treatment)) return null;
  if (data.adultConfirmed !== true || data.consentDataProcessing !== true || data.consentDisclaimer !== true || data.consentVersion !== CONSENT_VERSION) return null;
  return { fullName: data.fullName.trim(), email: data.email, treatment: data.treatment as string };
}
