export function normalizeIndonesianPhoneNumber(input: string): string {
  const raw = input.trim();

  const jidClean = raw
    .replace(/@s\.whatsapp\.net$/i, '')
    .replace(/@lid$/i, '')
    .split(':')[0]
    .trim();

  const digits = jidClean.replace(/\D/g, '');

  if (!digits) return '';
  if (digits.startsWith('62')) return digits;
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  return digits;
}
