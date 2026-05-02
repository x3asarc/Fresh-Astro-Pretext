/**
 * Pretext-inspired server-side typesetting with Knuth-Plass-style line breaking.
 * Runs at Astro build time — output is static HTML with pre-calculated line breaks.
 * Zero layout shift, zero reflow in the browser.
 */

export interface PretextResult {
  html: string;
  lineCount: number;
}

/**
 * Approximate character width table for Cormorant Garamond (proportional serif).
 * Values are fractions of the em unit. Tuned for editorial display sizes.
 */
const CHAR_WIDTHS: Record<string, number> = {
  ' ': 0.25, '!': 0.28, '"': 0.36, '#': 0.56, '$': 0.5, '%': 0.75,
  '&': 0.67, "'": 0.22, '(': 0.3, ')': 0.3, '*': 0.4, '+': 0.58,
  ',': 0.25, '-': 0.32, '.': 0.25, '/': 0.3, '0': 0.5, '1': 0.5,
  '2': 0.5, '3': 0.5, '4': 0.5, '5': 0.5, '6': 0.5, '7': 0.5,
  '8': 0.5, '9': 0.5, ':': 0.25, ';': 0.25, '<': 0.58, '=': 0.58,
  '>': 0.58, '?': 0.4, '@': 0.83, 'A': 0.62, 'B': 0.58, 'C': 0.57,
  'D': 0.65, 'E': 0.5, 'F': 0.47, 'G': 0.63, 'H': 0.65, 'I': 0.25,
  'J': 0.35, 'K': 0.6, 'L': 0.5, 'M': 0.76, 'N': 0.65, 'O': 0.67,
  'P': 0.52, 'Q': 0.68, 'R': 0.59, 'S': 0.47, 'T': 0.55, 'U': 0.63,
  'V': 0.6, 'W': 0.82, 'X': 0.58, 'Y': 0.57, 'Z': 0.55, '[': 0.3,
  '\\': 0.3, ']': 0.3, '^': 0.58, '_': 0.5, '`': 0.35, 'a': 0.45,
  'b': 0.48, 'c': 0.4, 'd': 0.48, 'e': 0.45, 'f': 0.27, 'g': 0.48,
  'h': 0.48, 'i': 0.2, 'j': 0.2, 'k': 0.45, 'l': 0.2, 'm': 0.72,
  'n': 0.48, 'o': 0.47, 'p': 0.48, 'q': 0.48, 'r': 0.3, 's': 0.37,
  't': 0.3, 'u': 0.48, 'v': 0.44, 'w': 0.62, 'x': 0.43, 'y': 0.44,
  'z': 0.39, '{': 0.35, '|': 0.25, '}': 0.35, '~': 0.58,
  // German / special chars
  'ä': 0.48, 'ö': 0.48, 'ü': 0.5, 'Ä': 0.62, 'Ö': 0.67, 'Ü': 0.65,
  'ß': 0.5, 'é': 0.45, 'è': 0.45, 'ê': 0.45, 'à': 0.45, 'â': 0.45,
  'î': 0.22, 'ô': 0.47, 'û': 0.5, 'ç': 0.4, 'ñ': 0.5,
};

function measureWord(word: string, fontSize: number): number {
  let width = 0;
  for (const ch of word) {
    const ratio = CHAR_WIDTHS[ch] ?? 0.5;
    width += ratio * fontSize;
  }
  return width;
}

function measureText(text: string, fontSize: number): number {
  return measureWord(text, fontSize);
}

/**
 * Knuth-Plass inspired greedy line breaker.
 * Breaks text into lines that fit within maxWidth pixels.
 */
function breakIntoLines(text: string, maxWidthPx: number, fontSizePx: number): string[] {
  const spaceWidth = (CHAR_WIDTHS[' '] ?? 0.25) * fontSizePx;
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let currentWords: string[] = [];
  let currentWidth = 0;

  for (const word of words) {
    const wordWidth = measureWord(word, fontSizePx);
    const addWidth = currentWords.length > 0 ? spaceWidth + wordWidth : wordWidth;

    if (currentWords.length > 0 && currentWidth + addWidth > maxWidthPx) {
      lines.push(currentWords.join(' '));
      currentWords = [word];
      currentWidth = wordWidth;
    } else {
      currentWords.push(word);
      currentWidth += addWidth;
    }
  }
  if (currentWords.length > 0) {
    lines.push(currentWords.join(' '));
  }
  return lines.length > 0 ? lines : [text];
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Typeset text with optimal line breaking.
 * Runs server-side at Astro build time.
 *
 * @param text - The text to typeset
 * @param maxWidth - Container width in pixels
 * @param fontSize - Font size in pixels
 */
export function typeset(
  text: string,
  maxWidth: number = 640,
  fontSize: number = 16,
): PretextResult {
  const lines = breakIntoLines(text, maxWidth, fontSize);
  const html = lines
    .map(line => `<span class="pretext-line">${escapeHtml(line)}</span>`)
    .join('\n');
  return { html, lineCount: lines.length };
}
