// utils/glyphs.ts
const GLYPHS: Record<string, string> = {
  '0': '\u24FF', // ⓿
  '1': '\u2776', // ❶
  '2': '\u2777', // ❷
  '3': '\u2778', // ❸
  '4': '\u2779', // ❹
  '5': '\u277A', // ❺
  '6': '\u277B', // ❻
  '7': '\u277C', // ❼
  '8': '\u277D', // ❽
  '9': '\u277E', // ❾
}

export function toGlyph(n: number): string {
  return String(n)
    .split('')
    .map(digit => GLYPHS[digit] ?? digit)
    .join('')
}