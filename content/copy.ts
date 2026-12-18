// Одна и та же фраза попадает в текст страницы и в JSON-LD без HTML.
export function linked(before: string, label: string, href: string, after = '') {
  return { before, label, href, after };
}

export type Copy = string | ReturnType<typeof linked>;

export function plainText(copy: Copy) {
  return typeof copy === 'string' ? copy : copy.before + copy.label + copy.after;
}
