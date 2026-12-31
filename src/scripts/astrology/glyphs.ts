// Planet and sign symbols as line paths on a 24 by 24 grid, so no font can turn them into emoji.
const ring = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;

const PATHS: Record<string, string> = {
  Sun: `${ring(12, 12, 8.5)}${ring(12, 12, 0.8)}`,
  Moon: 'M8.5 3.5A8.7 8.7 0 1 1 8.5 20.5A10 10 0 0 0 8.5 3.5Z',
  Mercury: `${ring(12, 11, 4.2)}M12 15.2V22.5M8.3 19H15.7M7.3 2.2A4.7 4.7 0 0 0 16.7 2.2`,
  Venus: `${ring(12, 8, 5.2)}M12 13.2V22M8 17.6H16`,
  Mars: `${ring(10, 14, 6)}M14.3 9.7L20.5 3.5M14.5 3.5H20.5V9.5`,
  Jupiter: 'M4.5 7.5C5 3.5 12 2.5 12 8C12 12 8.5 15 4 16.5H20M16.5 4V21.5',
  Saturn: 'M8.5 2.5V17M5 6H13M8.5 12.5C10 9 16.5 8.5 16.5 13C16.5 16 13.5 17 13.8 19.5C14 21.5 16 21.5 17.5 20',
  Uranus: `M5.5 3V13M18.5 3V13M5.5 8H18.5M12 3V16${ring(12, 18.6, 2.6)}`,
  Neptune: 'M4.5 3.5V7.5A7.5 7.5 0 0 0 19.5 7.5V3.5M12 3V22M8 18.5H16',
  Pluto: `${ring(12, 6, 3.2)}M5.5 6A6.5 6.5 0 0 0 18.5 6M12 12.5V22M8 17.5H16`,
  Node: `${ring(6.2, 17.8, 2.4)}${ring(17.8, 17.8, 2.4)}M7.8 16C3.5 10 6 4 12 4C18 4 20.5 10 16.2 16`,
  Aries: 'M12 21V10C12 5 10 3.5 7.5 3.5C5 3.5 3.8 5.5 3.8 7.5C3.8 9.2 4.8 10.5 6.3 11M12 10C12 5 14 3.5 16.5 3.5C19 3.5 20.2 5.5 20.2 7.5C20.2 9.2 19.2 10.5 17.7 11',
  Taurus: `${ring(12, 15, 5.7)}M4.5 3C6 8 9 9.3 12 9.3C15 9.3 18 8 19.5 3`,
  Gemini: 'M5 3.5C9 5.5 15 5.5 19 3.5M5 20.5C9 18.5 15 18.5 19 20.5M9 5V19M15 5V19',
  Cancer: `${ring(6.8, 9.5, 2.8)}${ring(17.2, 14.5, 2.8)}M4 9C5.5 3.5 15 3.5 20.5 7.5M20 15C18.5 20.5 9 20.5 3.5 16.5`,
  Leo: `${ring(7, 14.5, 3)}M9.4 12.7C7.5 9 7.5 3.5 13 3.5C18.5 3.5 18 8.5 16 12C14.5 15 13.8 20.5 17 20.5C18.8 20.5 19.8 19.5 20.2 18`,
  Virgo: 'M3.5 5C5.5 4.3 6 6 6 8V18M6 8C6 3.5 10.5 3.5 10.5 8V18M10.5 8C10.5 3.5 15 3.5 15 8V16C15 19.5 17 21 20.5 21.5M15 10.5C17.5 7 21 9.5 19.8 13C18.8 16.5 16 19 12.5 21',
  Libra: 'M3.5 20H20.5M3.5 16H9.5C5.5 12.5 6.5 5 12 5C17.5 5 18.5 12.5 14.5 16H20.5',
  Scorpio: 'M3 5C5 4.3 5.5 6 5.5 8V18M5.5 8C5.5 3.5 10 3.5 10 8V18M10 8C10 3.5 14.5 3.5 14.5 8V17C14.5 19.5 16.5 20 20.5 20M18 17.3L20.8 20L18 22.7',
  Sagittarius: 'M4 20L20 4M11.5 4H20V12.5M6.5 11L13 17.5',
  Capricorn: `M3 5C5.5 5 6.5 7 6.5 10V16M6.5 9.5C7 4 12.8 4 12.8 9V17C12.8 20 11 21.5 9 21.5${ring(16.4, 16, 3.6)}`,
  Aquarius: 'M3 10.5L7 6.5L10 10.5L14 6.5L17 10.5L21 6.5M3 17.5L7 13.5L10 17.5L14 13.5L17 17.5L21 13.5',
  Pisces: 'M5.5 3.5C10 8.5 10 15.5 5.5 20.5M18.5 3.5C14 8.5 14 15.5 18.5 20.5M5 12H19',
};

/** A glyph placed inside another SVG, centred on x, y. */
export const glyph = (name: string, x: number, y: number, size: number) =>
  `<path class="ac-glyph" d="${PATHS[name]}" transform="translate(${(x - size / 2).toFixed(1)} ${(y - size / 2).toFixed(1)}) scale(${(size / 24).toFixed(3)})"/>`;

/** A glyph that sits in a line of text. Always paired with a written name. */
export const inlineGlyph = (name: string) => `<svg class="ac-inline" viewBox="0 0 24 24" aria-hidden="true"><path class="ac-glyph" d="${PATHS[name]}"/></svg>`;
