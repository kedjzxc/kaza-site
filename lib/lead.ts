export type Lead = {
  name: string;
  contact: string;
  consent: true;
};
export const consentMessage = 'Подтвердите согласие на обработку персональных данных';
export const limits = {name: 80, contact: 180};
export function isEmail(value: string) {
  const parts = value.split('@');
  if (parts.length !== 2 || /[\s<>(),;:"\\[\]]/u.test(value)) return false;
  const [local, domain] = parts;
  if (!local || local.startsWith('.') || local.endsWith('.') || local.includes('..')) return false;
  const labels = domain.split('.');
  return labels.length >= 2 && labels.every(label =>
    /^[\p{L}\p{N}-]{1,63}$/u.test(label) && !label.startsWith('-') && !label.endsWith('-')
  );
}

export function readLead(input: unknown): Lead | null {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
  const raw = input as Record<string,unknown>;
  if (raw.website || (raw.consent !== 'true' && raw.consent !== true)) return null;
  const data = {} as Record<keyof typeof limits, string>;
  for (const k of Object.keys(limits) as Array<keyof typeof limits>) {
    const value = raw[k] ?? '';
    if (typeof value !== 'string' || value.length > limits[k]) return null;
    if (/[\r\n]/.test(value)) return null;
    data[k] = value.trim();
  }
  const contact = data.contact;
  // Неразрывные пробелы и дефисы встречаются в номерах, скопированных с телефона.
  const digits = contact.replace(/[ ()\u00a0\u202f\u2010-\u2014-]/g, '');
  const phone = /^\+?\d{7,15}$/.test(digits);
  const telegram = /^(?:@|(?:https?:\/\/)?t\.me\/)[a-zA-Z][\w]{3,31}$/.test(contact);
  if (!phone && !telegram && !isEmail(contact)) return null;
  return { ...data, consent: true };
}
export function asText(lead: Lead) {
  return [
    'Здравствуйте! Хотим обсудить дату',
    lead.name && 'Меня зовут ' + lead.name,
    'Для связи: ' + lead.contact,
  ].filter(Boolean).join('\n');
}
