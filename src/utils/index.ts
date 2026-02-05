// Utility functions
// Example: formatters, validators, helpers, etc.

// Image optimization utilities
export {
  BREAKPOINTS,
  IMAGE_SIZES,
  ASPECT_RATIOS,
  QUALITY_PRESETS,
  getImageSizes,
  getImageQuality,
  calculateDimensions,
  getAspectRatioDimensions,
  buildResponsiveSizes,
  getLoadingConfig,
  type Breakpoint,
  type ImageSizeKey,
  type AspectRatioKey,
  type QualityPreset,
  type LoadingPriority,
} from './image';

// Blur placeholder utilities
export {
  PLACEHOLDER_COLORS,
  BLUR_PLACEHOLDERS,
  createBlurPlaceholder,
  createGradientPlaceholder,
  createShimmerPlaceholder,
  getBlurPlaceholder,
  type PlaceholderColor,
  type BlurPlaceholderKey,
} from './blur-placeholder';
