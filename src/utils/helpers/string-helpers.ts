export const isUpperCaseUnicode = (cahr: string) => /\p{Lu}/u.test(cahr);

export const normalizeText = (text: string) => {
  return text
    .replace(/[\t\n\r\f\v\u00A0\u2028\u2029]+/g, ' ')
    .replace(/[–—−]/g, '-')
    .replace(/ {2,}/g, ' ')
    .trim();
};
