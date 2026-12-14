/** Convert Arabic-Indic and Eastern Arabic-Indic digits in a math fragment.
 * This is a character mapping, including digits inside TeX text commands.
 */
export function asciiDigits(source) {
  return source.replace(/[٠-٩۰-۹]/gu, digit => String(digit.charCodeAt(0) & 15));
}
