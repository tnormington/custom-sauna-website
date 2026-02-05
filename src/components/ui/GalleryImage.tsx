'use client';

import { forwardRef, useState, type HTMLAttributes, type KeyboardEvent } from 'react';
import { OptimizedImage, type OptimizedImageProps } from './OptimizedImage';

export interface GalleryImageProps extends Omit<HTMLAttributes<HTMLButtonElement>, 'onClick'> {
  /** Image source URL */
  src: string;
  /** Alt text for the image */
  alt: string;
  /** Image width */
  width: number;
  /** Image height */
  height: number;
  /** Index of image in gallery */
  index: number;
  /** Click handler for opening lightbox */
  onClick?: (index: number) => void;
  /** OptimizedImage props to pass through */
  imageProps?: Partial<Omit<OptimizedImageProps, 'src' | 'alt' | 'width' | 'height'>>;
  /** Aspect ratio for the image container */
  aspectRatio?: 'square' | 'photo' | 'widescreen' | 'portrait' | 'auto';
}

const aspectRatioStyles: Record<string, string> = {
  square: 'aspect-square',
  photo: 'aspect-[4/3]',
  widescreen: 'aspect-video',
  portrait: 'aspect-[3/4]',
  auto: '',
};

/**
 * GalleryImage component for individual gallery items.
 * Supports lazy loading and click-to-open functionality.
 *
 * @example
 * ```tsx
 * <GalleryImage
 *   src="/sauna1.jpg"
 *   alt="Sauna interior"
 *   width={800}
 *   height={600}
 *   index={0}
 *   onClick={(index) => openLightbox(index)}
 * />
 * ```
 */
export const GalleryImage = forwardRef<HTMLButtonElement, GalleryImageProps>(
  (
    {
      src,
      alt,
      width,
      height,
      index,
      onClick,
      imageProps = {},
      aspectRatio = 'photo',
      className = '',
      ...props
    },
    ref
  ) => {
    const [isLoaded, setIsLoaded] = useState(false);

    const handleClick = () => {
      onClick?.(index);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onClick?.(index);
      }
    };

    const aspectClass = aspectRatioStyles[aspectRatio];

    const combinedClassName = [
      'gallery-image',
      'group relative overflow-hidden rounded-lg',
      'cursor-pointer',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
      'transition-all duration-300',
      'hover:shadow-lg hover:scale-[1.02]',
      aspectClass,
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <button
        ref={ref}
        type="button"
        className={combinedClassName}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        aria-label={`View ${alt} in fullscreen`}
        {...props}
      >
        <OptimizedImage
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="thumbnail"
          quality="standard"
          className={[
            'object-cover w-full h-full',
            'transition-all duration-500',
            'group-hover:scale-105',
            isLoaded ? 'opacity-100' : 'opacity-0',
          ].join(' ')}
          onLoad={() => setIsLoaded(true)}
          {...imageProps}
        />
        {!isLoaded && (
          <div className="absolute inset-0 bg-muted animate-pulse" aria-hidden="true" />
        )}
        {/* Overlay on hover */}
        <div
          className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"
          aria-hidden="true"
        />
        {/* Expand icon on hover */}
        <div
          className="absolute bottom-2 right-2 p-2 bg-white/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          aria-hidden="true"
        >
          <svg
            className="w-4 h-4 text-foreground"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
            />
          </svg>
        </div>
      </button>
    );
  }
);

GalleryImage.displayName = 'GalleryImage';

export default GalleryImage;
