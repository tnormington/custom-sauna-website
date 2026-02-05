/**
 * Image optimization utilities for consistent usage across the site
 *
 * These utilities work with Next.js Image component to provide:
 * - Responsive image sizes based on our Tailwind breakpoints
 * - Blur placeholder generation
 * - Common image configurations
 */

/**
 * Breakpoint values that match our Tailwind config
 */
export const BREAKPOINTS = {
  xs: 475,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

export type Breakpoint = keyof typeof BREAKPOINTS;

/**
 * Predefined image size configurations for common use cases
 */
export const IMAGE_SIZES = {
  /** Full-width hero images */
  hero: '100vw',

  /** Full-width section images with max container width */
  fullWidth: '(min-width: 1536px) 1536px, 100vw',

  /** Large feature images (2/3 of container) */
  feature:
    '(min-width: 1536px) 1024px, (min-width: 1280px) 853px, (min-width: 1024px) 682px, (min-width: 768px) 512px, 100vw',

  /** Half-width images for two-column layouts */
  half: '(min-width: 1536px) 768px, (min-width: 1280px) 640px, (min-width: 1024px) 512px, (min-width: 768px) 384px, 100vw',

  /** Third-width images for three-column layouts */
  third:
    '(min-width: 1536px) 512px, (min-width: 1280px) 426px, (min-width: 1024px) 341px, (min-width: 768px) 256px, 100vw',

  /** Quarter-width images for four-column layouts */
  quarter:
    '(min-width: 1536px) 384px, (min-width: 1280px) 320px, (min-width: 1024px) 256px, (min-width: 768px) 192px, 50vw',

  /** Card images (fixed aspect ratio containers) */
  card: '(min-width: 1536px) 400px, (min-width: 1280px) 350px, (min-width: 1024px) 300px, (min-width: 768px) 350px, (min-width: 640px) 280px, 100vw',

  /** Gallery thumbnail images */
  thumbnail: '(min-width: 768px) 200px, (min-width: 640px) 150px, 100px',

  /** Avatar/profile images */
  avatar: '(min-width: 768px) 128px, 96px',

  /** Icon-sized images */
  icon: '64px',
} as const;

export type ImageSizeKey = keyof typeof IMAGE_SIZES;

/**
 * Common aspect ratios for images
 */
export const ASPECT_RATIOS = {
  /** Square images (1:1) */
  square: 1,

  /** Standard photo ratio (4:3) */
  photo: 4 / 3,

  /** Widescreen video ratio (16:9) */
  widescreen: 16 / 9,

  /** Ultra-wide cinematic ratio (21:9) */
  ultrawide: 21 / 9,

  /** Portrait ratio (3:4) */
  portrait: 3 / 4,

  /** Tall portrait ratio (9:16) */
  tallPortrait: 9 / 16,

  /** Banner ratio (3:1) */
  banner: 3,

  /** Hero section ratio (2:1) */
  hero: 2,
} as const;

export type AspectRatioKey = keyof typeof ASPECT_RATIOS;

/**
 * Image quality presets
 */
export const QUALITY_PRESETS = {
  /** Low quality for thumbnails and previews */
  low: 60,

  /** Standard quality for most images */
  standard: 75,

  /** High quality for hero and feature images */
  high: 85,

  /** Maximum quality for detailed product shots */
  max: 95,
} as const;

export type QualityPreset = keyof typeof QUALITY_PRESETS;

/**
 * Get responsive sizes string for an image based on its layout role
 *
 * @param size - Predefined size key or custom sizes string
 * @returns Sizes attribute string for Next.js Image
 *
 * @example
 * // Using predefined size
 * <Image sizes={getImageSizes('hero')} />
 *
 * @example
 * // Using custom sizes string
 * <Image sizes={getImageSizes('(min-width: 768px) 50vw, 100vw')} />
 */
export function getImageSizes(size: ImageSizeKey | string): string {
  if (size in IMAGE_SIZES) {
    return IMAGE_SIZES[size as ImageSizeKey];
  }
  return size;
}

/**
 * Get quality value from preset or number
 *
 * @param quality - Quality preset key or number (1-100)
 * @returns Quality number for Next.js Image
 *
 * @example
 * <Image quality={getImageQuality('high')} />
 */
export function getImageQuality(quality: QualityPreset | number): number {
  if (typeof quality === 'number') {
    return Math.min(100, Math.max(1, quality));
  }
  return QUALITY_PRESETS[quality];
}

/**
 * Calculate dimensions while maintaining aspect ratio
 *
 * @param originalWidth - Original image width
 * @param originalHeight - Original image height
 * @param targetWidth - Target width (optional)
 * @param targetHeight - Target height (optional)
 * @returns Calculated width and height
 *
 * @example
 * // Scale down to fit within 800px width
 * const { width, height } = calculateDimensions(1920, 1080, 800);
 */
export function calculateDimensions(
  originalWidth: number,
  originalHeight: number,
  targetWidth?: number,
  targetHeight?: number
): { width: number; height: number } {
  const aspectRatio = originalWidth / originalHeight;

  if (targetWidth && targetHeight) {
    // Fit within both constraints
    const widthRatio = targetWidth / originalWidth;
    const heightRatio = targetHeight / originalHeight;
    const ratio = Math.min(widthRatio, heightRatio);
    return {
      width: Math.round(originalWidth * ratio),
      height: Math.round(originalHeight * ratio),
    };
  }

  if (targetWidth) {
    return {
      width: targetWidth,
      height: Math.round(targetWidth / aspectRatio),
    };
  }

  if (targetHeight) {
    return {
      width: Math.round(targetHeight * aspectRatio),
      height: targetHeight,
    };
  }

  return { width: originalWidth, height: originalHeight };
}

/**
 * Get dimensions for a specific aspect ratio
 *
 * @param baseWidth - Base width to calculate from
 * @param ratio - Aspect ratio key or custom ratio number
 * @returns Width and height for the aspect ratio
 *
 * @example
 * const { width, height } = getAspectRatioDimensions(1200, 'widescreen');
 * // Returns { width: 1200, height: 675 }
 */
export function getAspectRatioDimensions(
  baseWidth: number,
  ratio: AspectRatioKey | number
): { width: number; height: number } {
  const aspectRatio = typeof ratio === 'number' ? ratio : ASPECT_RATIOS[ratio];
  return {
    width: baseWidth,
    height: Math.round(baseWidth / aspectRatio),
  };
}

/**
 * Generate a custom sizes string based on breakpoint-value pairs
 *
 * @param config - Object mapping breakpoints to sizes
 * @param defaultSize - Default size for smallest screens
 * @returns Sizes attribute string
 *
 * @example
 * const sizes = buildResponsiveSizes(
 *   { lg: '600px', md: '50vw' },
 *   '100vw'
 * );
 * // Returns: '(min-width: 1024px) 600px, (min-width: 768px) 50vw, 100vw'
 */
export function buildResponsiveSizes(
  config: Partial<Record<Breakpoint, string>>,
  defaultSize: string = '100vw'
): string {
  // Sort breakpoints from largest to smallest
  const sortedBreakpoints = (Object.keys(config) as Breakpoint[]).sort(
    (a, b) => BREAKPOINTS[b] - BREAKPOINTS[a]
  );

  const parts = sortedBreakpoints.map((bp) => `(min-width: ${BREAKPOINTS[bp]}px) ${config[bp]}`);

  parts.push(defaultSize);
  return parts.join(', ');
}

/**
 * Image loading priority based on page position
 */
export type LoadingPriority = 'eager' | 'lazy';

/**
 * Determine loading priority based on whether image is above the fold
 *
 * @param isAboveFold - Whether the image is in the initial viewport
 * @returns Loading configuration object
 *
 * @example
 * const { priority, loading } = getLoadingConfig(true);
 * <Image priority={priority} loading={loading} />
 */
export function getLoadingConfig(isAboveFold: boolean): {
  priority: boolean;
  loading: LoadingPriority;
} {
  return {
    priority: isAboveFold,
    loading: isAboveFold ? 'eager' : 'lazy',
  };
}
