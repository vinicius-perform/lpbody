const VALID_BR_DDDS = new Set([
  "11", "12", "13", "14", "15", "16", "17", "18", "19",
  "21", "22", "24", "27", "28",
  "31", "32", "33", "34", "35", "37", "38",
  "41", "42", "43", "44", "45", "46", "47", "48", "49",
  "51", "53", "54", "55",
  "61", "62", "63", "64", "65", "66", "67", "68", "69",
  "71", "73", "74", "75", "77", "79",
  "81", "82", "83", "84", "85", "86", "87", "88", "89",
  "91", "92", "93", "94", "95", "96", "97", "98", "99",
]);

export function normalizePhoneDigits(value: string): string {
  return value.replace(/\D/g, "").slice(0, 11);
}

export function formatBrazilianPhone(value: string): string {
  const digits = normalizePhoneDigits(value);
  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
}

export function isValidBrazilianPhone(value: string): boolean {
  const digits = normalizePhoneDigits(value);
  if (digits.length !== 10 && digits.length !== 11) {
    return false;
  }

  const ddd = digits.slice(0, 2);
  if (!VALID_BR_DDDS.has(ddd)) {
    return false;
  }

  // Rejeita sequências repetidas como 11999999999 ou 00000000000
  const subscriber = digits.slice(2);
  if (/^(\d)\1+$/.test(digits) || /^(\d)\1+$/.test(subscriber)) {
    return false;
  }

  // Celulares brasileiros com 11 dígitos iniciam com 9 após o DDD
  if (digits.length === 11 && digits[2] !== "9") {
    return false;
  }

  return true;
}
