/**
 * Blur placeholder utilities for Next.js Image component
 *
 * These utilities provide placeholder blur data URLs for images
 * to improve perceived loading performance.
 */

/**
 * Predefined shimmer/placeholder colors matching our brand palette
 */
export const PLACEHOLDER_COLORS = {
  /** Warm cedar tones */
  cedar: '#d47f3a',

  /** Rich walnut brown */
  walnut: '#a97f60',

  /** Ember orange */
  ember: '#ed6420',

  /** Natural stone gray */
  stone: '#78716c',

  /** Forest green */
  forest: '#46a549',

  /** Warm cream */
  cream: '#fdf9f3',

  /** Light neutral */
  light: '#f5f5f4',

  /** Dark neutral */
  dark: '#292524',
} as const;

export type PlaceholderColor = keyof typeof PLACEHOLDER_COLORS;

/**
 * Create a tiny SVG data URL for use as a blur placeholder
 *
 * This creates a small colored rectangle that gets blurred by
 * the browser when used with blurDataURL prop.
 *
 * @param color - Hex color code or predefined color key
 * @param width - SVG width (default 10)
 * @param height - SVG height (default 10)
 * @returns Base64-encoded SVG data URL
 *
 * @example
 * <Image
 *   src="/my-image.jpg"
 *   placeholder="blur"
 *   blurDataURL={createBlurPlaceholder('cedar')}
 * />
 */
export function createBlurPlaceholder(
  color: PlaceholderColor | string = 'cream',
  width: number = 10,
  height: number = 10
): string {
  const hexColor =
    color in PLACEHOLDER_COLORS ? PLACEHOLDER_COLORS[color as PlaceholderColor] : color;

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">
      <filter id="blur" filterUnits="userSpaceOnUse">
        <feGaussianBlur stdDeviation="20" />
      </filter>
      <rect width="${width}" height="${height}" fill="${hexColor}" filter="url(#blur)"/>
    </svg>
  `.trim();

  const base64 = typeof window !== 'undefined' ? btoa(svg) : Buffer.from(svg).toString('base64');

  return `data:image/svg+xml;base64,${base64}`;
}

/**
 * Create a gradient blur placeholder with two colors
 *
 * @param startColor - Starting color (top/left)
 * @param endColor - Ending color (bottom/right)
 * @param direction - Gradient direction ('horizontal' | 'vertical' | 'diagonal')
 * @returns Base64-encoded SVG data URL
 *
 * @example
 * <Image
 *   src="/hero.jpg"
 *   placeholder="blur"
 *   blurDataURL={createGradientPlaceholder('cedar', 'walnut', 'diagonal')}
 * />
 */
export function createGradientPlaceholder(
  startColor: PlaceholderColor | string = 'cedar',
  endColor: PlaceholderColor | string = 'cream',
  direction: 'horizontal' | 'vertical' | 'diagonal' = 'vertical'
): string {
  const start =
    startColor in PLACEHOLDER_COLORS
      ? PLACEHOLDER_COLORS[startColor as PlaceholderColor]
      : startColor;
  const end =
    endColor in PLACEHOLDER_COLORS ? PLACEHOLDER_COLORS[endColor as PlaceholderColor] : endColor;

  const gradientCoords = {
    horizontal: { x1: '0%', y1: '0%', x2: '100%', y2: '0%' },
    vertical: { x1: '0%', y1: '0%', x2: '0%', y2: '100%' },
    diagonal: { x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
  }[direction];

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10">
      <defs>
        <linearGradient id="grad" x1="${gradientCoords.x1}" y1="${gradientCoords.y1}" x2="${gradientCoords.x2}" y2="${gradientCoords.y2}">
          <stop offset="0%" style="stop-color:${start}" />
          <stop offset="100%" style="stop-color:${end}" />
        </linearGradient>
        <filter id="blur" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="20" />
        </filter>
      </defs>
      <rect width="10" height="10" fill="url(#grad)" filter="url(#blur)"/>
    </svg>
  `.trim();

  const base64 = typeof window !== 'undefined' ? btoa(svg) : Buffer.from(svg).toString('base64');

  return `data:image/svg+xml;base64,${base64}`;
}

/**
 * Create a shimmer animation placeholder
 *
 * This creates a shimmer effect similar to skeleton loading states
 *
 * @param baseColor - Base color for the shimmer
 * @param highlightColor - Highlight/shine color
 * @returns Base64-encoded SVG data URL with animation
 *
 * @example
 * <Image
 *   src="/product.jpg"
 *   placeholder="blur"
 *   blurDataURL={createShimmerPlaceholder('light', 'cream')}
 * />
 */
export function createShimmerPlaceholder(
  baseColor: PlaceholderColor | string = 'light',
  highlightColor: PlaceholderColor | string = 'cream'
): string {
  const base =
    baseColor in PLACEHOLDER_COLORS ? PLACEHOLDER_COLORS[baseColor as PlaceholderColor] : baseColor;
  const highlight =
    highlightColor in PLACEHOLDER_COLORS
      ? PLACEHOLDER_COLORS[highlightColor as PlaceholderColor]
      : highlightColor;

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <linearGradient id="shimmer" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style="stop-color:${base}">
            <animate attributeName="offset" values="-1;0;1" dur="2s" repeatCount="indefinite"/>
          </stop>
          <stop offset="50%" style="stop-color:${highlight}">
            <animate attributeName="offset" values="-0.5;0.5;1.5" dur="2s" repeatCount="indefinite"/>
          </stop>
          <stop offset="100%" style="stop-color:${base}">
            <animate attributeName="offset" values="0;1;2" dur="2s" repeatCount="indefinite"/>
          </stop>
        </linearGradient>
        <filter id="blur" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>
      <rect width="100" height="100" fill="url(#shimmer)" filter="url(#blur)"/>
    </svg>
  `.trim();

  const base64 = typeof window !== 'undefined' ? btoa(svg) : Buffer.from(svg).toString('base64');

  return `data:image/svg+xml;base64,${base64}`;
}

/**
 * Predefined blur placeholders for common image types
 */
export const BLUR_PLACEHOLDERS = {
  /** Hero images - warm gradient */
  hero: createGradientPlaceholder('cream', 'cedar', 'diagonal'),

  /** Product images - light neutral */
  product: createBlurPlaceholder('light'),

  /** Gallery images - cream background */
  gallery: createBlurPlaceholder('cream'),

  /** Avatar/profile images - stone neutral */
  avatar: createBlurPlaceholder('stone'),

  /** Nature/outdoor images - forest tint */
  nature: createGradientPlaceholder('forest', 'cream', 'vertical'),

  /** Sauna interior images - warm wood tones */
  sauna: createGradientPlaceholder('walnut', 'cedar', 'diagonal'),

  /** Fire/ember feature images */
  fire: createGradientPlaceholder('ember', 'walnut', 'vertical'),

  /** Generic light placeholder */
  light: createBlurPlaceholder('light'),

  /** Generic dark placeholder */
  dark: createBlurPlaceholder('dark'),
} as const;

export type BlurPlaceholderKey = keyof typeof BLUR_PLACEHOLDERS;

/**
 * Get a predefined blur placeholder by key
 *
 * @param key - Predefined placeholder key
 * @returns Base64-encoded SVG data URL
 *
 * @example
 * <Image
 *   src="/sauna-interior.jpg"
 *   placeholder="blur"
 *   blurDataURL={getBlurPlaceholder('sauna')}
 * />
 */
export function getBlurPlaceholder(key: BlurPlaceholderKey): string {
  return BLUR_PLACEHOLDERS[key];
}
