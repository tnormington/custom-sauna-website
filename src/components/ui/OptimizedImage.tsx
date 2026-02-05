'use client';

import Image, { type ImageProps } from 'next/image';
import { forwardRef, useMemo } from 'react';
import {
  getImageSizes,
  getImageQuality,
  getLoadingConfig,
  type ImageSizeKey,
  type QualityPreset,
} from '@/utils/image';
import {
  getBlurPlaceholder,
  createBlurPlaceholder,
  type BlurPlaceholderKey,
  type PlaceholderColor,
} from '@/utils/blur-placeholder';

/**
 * Props for the OptimizedImage component
 */
export interface OptimizedImageProps extends Omit<ImageProps, 'sizes' | 'quality'> {
  /**
   * Responsive sizes preset or custom sizes string
   * @default 'fullWidth'
   */
  sizes?: ImageSizeKey | string;

  /**
   * Image quality preset or number (1-100)
   * @default 'standard'
   */
  quality?: QualityPreset | number;

  /**
   * Whether the image is above the fold (visible on initial load)
   * Sets priority and loading attributes automatically
   * @default false
   */
  aboveFold?: boolean;

  /**
   * Predefined blur placeholder type
   * Takes precedence over placeholderColor if both are provided
   */
  placeholderType?: BlurPlaceholderKey;

  /**
   * Custom placeholder color (brand color key or hex)
   * Only used if placeholderType is not provided
   */
  placeholderColor?: PlaceholderColor | string;

  /**
   * Disable blur placeholder entirely
   * @default false
   */
  noPlaceholder?: boolean;

  /**
   * Additional CSS classes for the image container
   */
  containerClassName?: string;
}

/**
 * OptimizedImage component
 *
 * A wrapper around Next.js Image component that integrates with our
 * image optimization utilities for consistent usage across the site.
 *
 * Features:
 * - Predefined responsive sizes based on layout roles
 * - Quality presets for different use cases
 * - Automatic blur placeholders matching brand colors
 * - Smart priority/loading based on above-fold position
 *
 * @example
 * // Basic usage with defaults
 * <OptimizedImage
 *   src="/sauna.jpg"
 *   alt="Sauna interior"
 *   width={1200}
 *   height={800}
 * />
 *
 * @example
 * // Hero image with high quality and priority loading
 * <OptimizedImage
 *   src="/hero.jpg"
 *   alt="Hero banner"
 *   fill
 *   sizes="hero"
 *   quality="high"
 *   aboveFold
 *   placeholderType="hero"
 * />
 *
 * @example
 * // Card image with custom placeholder
 * <OptimizedImage
 *   src="/product.jpg"
 *   alt="Product"
 *   width={400}
 *   height={300}
 *   sizes="card"
 *   placeholderColor="cedar"
 * />
 */
export const OptimizedImage = forwardRef<HTMLImageElement, OptimizedImageProps>(
  (
    {
      sizes = 'fullWidth',
      quality = 'standard',
      aboveFold = false,
      placeholderType,
      placeholderColor,
      noPlaceholder = false,
      placeholder,
      blurDataURL,
      priority,
      loading,
      alt,
      ...props
    },
    ref
  ) => {
    // Compute responsive sizes string
    const computedSizes = useMemo(() => getImageSizes(sizes), [sizes]);

    // Compute quality value
    const computedQuality = useMemo(() => getImageQuality(quality), [quality]);

    // Compute loading configuration based on above-fold position
    const loadingConfig = useMemo(() => getLoadingConfig(aboveFold), [aboveFold]);

    // Compute blur placeholder
    const computedBlurDataURL = useMemo(() => {
      // If explicitly provided, use that
      if (blurDataURL) return blurDataURL;

      // If placeholder is disabled, return undefined
      if (noPlaceholder) return undefined;

      // If placeholder type is provided, use predefined
      if (placeholderType) return getBlurPlaceholder(placeholderType);

      // If placeholder color is provided, create custom
      if (placeholderColor) return createBlurPlaceholder(placeholderColor);

      // Default to light placeholder
      return getBlurPlaceholder('light');
    }, [blurDataURL, noPlaceholder, placeholderType, placeholderColor]);

    // Determine placeholder setting
    const computedPlaceholder = useMemo(() => {
      if (placeholder) return placeholder;
      if (noPlaceholder) return 'empty';
      return 'blur';
    }, [placeholder, noPlaceholder]);

    return (
      <Image
        ref={ref}
        alt={alt}
        sizes={computedSizes}
        quality={computedQuality}
        priority={priority ?? loadingConfig.priority}
        loading={loading ?? loadingConfig.loading}
        placeholder={computedPlaceholder}
        blurDataURL={computedBlurDataURL}
        {...props}
      />
    );
  }
);

OptimizedImage.displayName = 'OptimizedImage';

export default OptimizedImage;
