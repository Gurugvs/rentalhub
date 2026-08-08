export const sanitizeString = (value) =>
  String(value || '')
    .trim()
    .replace(/[<>$]/g, '');

export const sanitizeEmail = (value) => sanitizeString(value).toLowerCase();
