export type Lead = {
  name: string;
  contact: string;
};
export const limits = {name: 80, contact: 180};
export const isEmail = (s:string) => /^[^\s<>(),;:@]+@[^\s<>(),;:@]+\.[^\s<>(),;:@]+$/u.test(s);

export function readLead(input: unknown): Lead | null {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
  const raw = input as Record<string,unknown>;
  if (raw.website) return null;
  const data = {} as Lead;
  for (const k of Object.keys(limits) as Array<keyof Lead>) {
    const value = raw[k] ?? '';
    if (typeof value !== 'string' || value.length > limits[k]) return null;
    if (/[\r\n]/.test(value)) return null;
    data[k] = value.trim();
  }
  const contact = data.contact;
  const phone = /^\+?[\d ()-]+$/.test(contact) && /^\d{7,15}$/.test(contact.replace(/\D/g, ''));
  const telegram = /^(?:@|(?:https?:\/\/)?t\.me\/)[a-zA-Z][\w]{3,31}$/.test(contact);
  if (!phone && !telegram && !isEmail(contact)) return null;
  return data;
}

export function asText(lead: Lead) {
  return [
    'Здравствуйте! Хотим обсудить организацию события.',
    lead.name && 'Меня зовут ' + lead.name + '.',
    'Для связи: ' + lead.contact,
  ].filter(Boolean).join('\n');
}
