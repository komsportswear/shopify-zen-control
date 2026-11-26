export interface PhoneCountry {
  iso: string;
  name: { es: string; en: string };
  flag: string;
  dial: string;
  min: number;
  max: number;
  /** Prefijo obligatorio del celular (sin indicativo). */
  mobilePrefix?: string;
  example: string;
}

export const PHONE_COUNTRIES: PhoneCountry[] = [
  { iso: "CO", name: { es: "Colombia", en: "Colombia" }, flag: "🇨🇴", dial: "57", min: 10, max: 10, mobilePrefix: "3", example: "310 000 0000" },
  { iso: "US", name: { es: "Estados Unidos / Canadá", en: "United States / Canada" }, flag: "🇺🇸", dial: "1", min: 10, max: 10, example: "555 000 0000" },
  { iso: "MX", name: { es: "México", en: "Mexico" }, flag: "🇲🇽", dial: "52", min: 10, max: 10, example: "55 0000 0000" },
  { iso: "EC", name: { es: "Ecuador", en: "Ecuador" }, flag: "🇪🇨", dial: "593", min: 9, max: 9, mobilePrefix: "9", example: "99 000 0000" },
  { iso: "PE", name: { es: "Perú", en: "Peru" }, flag: "🇵🇪", dial: "51", min: 9, max: 9, mobilePrefix: "9", example: "900 000 000" },
  { iso: "CL", name: { es: "Chile", en: "Chile" }, flag: "🇨🇱", dial: "56", min: 9, max: 9, mobilePrefix: "9", example: "9 0000 0000" },
  { iso: "AR", name: { es: "Argentina", en: "Argentina" }, flag: "🇦🇷", dial: "54", min: 10, max: 11, example: "9 11 0000 0000" },
  { iso: "PA", name: { es: "Panamá", en: "Panama" }, flag: "🇵🇦", dial: "507", min: 8, max: 8, mobilePrefix: "6", example: "6000 0000" },
  { iso: "CR", name: { es: "Costa Rica", en: "Costa Rica" }, flag: "🇨🇷", dial: "506", min: 8, max: 8, example: "8000 0000" },
  { iso: "VE", name: { es: "Venezuela", en: "Venezuela" }, flag: "🇻🇪", dial: "58", min: 10, max: 10, example: "412 000 0000" },
  { iso: "ES", name: { es: "España", en: "Spain" }, flag: "🇪🇸", dial: "34", min: 9, max: 9, example: "600 000 000" },
  { iso: "GB", name: { es: "Reino Unido", en: "United Kingdom" }, flag: "🇬🇧", dial: "44", min: 10, max: 10, mobilePrefix: "7", example: "7400 000000" },
  { iso: "DE", name: { es: "Alemania", en: "Germany" }, flag: "🇩🇪", dial: "49", min: 10, max: 11, example: "151 0000 0000" },
  { iso: "FR", name: { es: "Francia", en: "France" }, flag: "🇫🇷", dial: "33", min: 9, max: 9, example: "6 00 00 00 00" },
  { iso: "IT", name: { es: "Italia", en: "Italy" }, flag: "🇮🇹", dial: "39", min: 9, max: 10, example: "312 000 0000" },
  { iso: "AU", name: { es: "Australia", en: "Australia" }, flag: "🇦🇺", dial: "61", min: 9, max: 9, mobilePrefix: "4", example: "412 000 000" },
];

export const getCountry = (iso: string) => PHONE_COUNTRIES.find((c) => c.iso === iso) ?? PHONE_COUNTRIES[0];

export const onlyDigits = (v: string) => v.replace(/\D/g, "");

const isFake = (d: string) => /^(\d)\1+$/.test(d) || "01234567890".includes(d) || "98765432109".includes(d);

export type PhoneError = "empty" | "length" | "prefix" | "fake" | null;

export const validatePhone = (iso: string, value: string): PhoneError => {
  const c = getCountry(iso);
  let d = onlyDigits(value);
  if (!d) return "empty";
  // Si el usuario pegó el indicativo, se ignora.
  if (d.length > c.max && d.startsWith(c.dial)) d = d.slice(c.dial.length);
  if (d.length < c.min || d.length > c.max) return "length";
  if (c.mobilePrefix && !d.startsWith(c.mobilePrefix)) return "prefix";
  if (isFake(d)) return "fake";
  return null;
};

export const isPhoneValid = (iso: string, value: string) => validatePhone(iso, value) === null;

/** Devuelve el número en formato internacional E.164 (+573101234567). */
export const toE164 = (iso: string, value: string) => {
  const c = getCountry(iso);
  let d = onlyDigits(value);
  if (d.length > c.max && d.startsWith(c.dial)) d = d.slice(c.dial.length);
  return `+${c.dial}${d}`;
};

export const phoneErrorMessage = (iso: string, error: PhoneError, lang: "es" | "en" = "es") => {
  const c = getCountry(iso);
  const digits = c.min === c.max ? `${c.min}` : `${c.min}–${c.max}`;
  if (lang === "en") {
    if (error === "prefix") return `Mobile numbers in ${c.name.en} start with ${c.mobilePrefix} (e.g. ${c.example})`;
    if (error === "fake") return "Please enter your real WhatsApp number";
    return `Enter a valid ${digits}-digit mobile number (e.g. ${c.example})`;
  }
  if (error === "prefix") return `Los celulares de ${c.name.es} empiezan por ${c.mobilePrefix} (ej: ${c.example})`;
  if (error === "fake") return "Escribe tu número real de WhatsApp";
  return `Ingresa un celular válido de ${digits} dígitos (ej: ${c.example})`;
};
