'use client';

import { forwardRef, useState, type HTMLAttributes } from 'react';
import { GalleryImage } from './GalleryImage';
import { GalleryModal, type GalleryImage as GalleryImageType } from './GalleryModal';

export type GalleryColumns = 1 | 2 | 3 | 4 | 5 | 6;
export type GalleryGap = 'none' | 'sm' | 'md' | 'lg';
export type GalleryAspectRatio = 'square' | 'photo' | 'widescreen' | 'portrait' | 'auto';

export interface GalleryItem {
  /** Image source URL */
  src: string;
  /** Alt text for the image */
  alt: string;
  /** Image width */
  width: number;
  /** Image height */
  height: number;
  /** Optional caption */
  caption?: string;
}

export interface GalleryProps extends HTMLAttributes<HTMLDivElement> {
  /** Array of images to display */
  images: GalleryItem[];
  /** Number of columns at different breakpoints */
  columns?: {
    default?: GalleryColumns;
    sm?: GalleryColumns;
    md?: GalleryColumns;
    lg?: GalleryColumns;
    xl?: GalleryColumns;
  };
  /** Gap between images */
  gap?: GalleryGap;
  /** Aspect ratio for images */
  aspectRatio?: GalleryAspectRatio;
  /** Whether to enable lightbox functionality */
  enableLightbox?: boolean;
  /** Show image counter in lightbox */
  showCounter?: boolean;
  /** Enable swipe gestures in lightbox */
  enableSwipe?: boolean;
}

const gapStyles: Record<GalleryGap, string> = {
  none: 'gap-0',
  sm: 'gap-2',
  md: 'gap-4',
  lg: 'gap-6',
};

/**
 * Build responsive grid column classes
 */
function buildGridColumns(columns: GalleryProps['columns'] = {}): string {
  const { default: defaultCols = 2, sm = 2, md = 3, lg = 4, xl = 4 } = columns;

  const colClasses: Record<number, string[]> = {
    1: ['grid-cols-1'],
    2: ['grid-cols-2'],
    3: ['grid-cols-3'],
    4: ['grid-cols-4'],
    5: ['grid-cols-5'],
    6: ['grid-cols-6'],
  };

  const classes: string[] = [];

  // Default columns
  classes.push(colClasses[defaultCols][0]);

  // Responsive breakpoints
  if (sm !== defaultCols) {
    classes.push(`sm:grid-cols-${sm}`);
  }
  if (md !== sm) {
    classes.push(`md:grid-cols-${md}`);
  }
  if (lg !== md) {
    classes.push(`lg:grid-cols-${lg}`);
  }
  if (xl !== lg) {
    classes.push(`xl:grid-cols-${xl}`);
  }

  return classes.join(' ');
}

/**
 * Gallery component with responsive grid layout and lightbox functionality.
 * Supports lazy loading, keyboard navigation, and accessibility.
 *
 * @example
 * ```tsx
 * // Basic usage
 * <Gallery
 *   images={[
 *     { src: '/image1.jpg', alt: 'Image 1', width: 800, height: 600 },
 *     { src: '/image2.jpg', alt: 'Image 2', width: 800, height: 600 },
 *   ]}
 * />
 *
 * @example
 * // Custom grid layout
 * <Gallery
 *   images={images}
 *   columns={{ default: 1, sm: 2, md: 3, lg: 4 }}
 *   gap="lg"
 *   aspectRatio="square"
 * />
 * ```
 */
export const Gallery = forwardRef<HTMLDivElement, GalleryProps>(
  (
    {
      images,
      columns,
      gap = 'md',
      aspectRatio = 'photo',
      enableLightbox = true,
      showCounter = true,
      enableSwipe = true,
      className = '',
      ...props
    },
    ref
  ) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    const handleImageClick = (index: number) => {
      if (enableLightbox) {
        setCurrentIndex(index);
        setIsModalOpen(true);
      }
    };

    const handleCloseModal = () => {
      setIsModalOpen(false);
    };

    const handleIndexChange = (index: number) => {
      setCurrentIndex(index);
    };

    const gridColumnsClass = buildGridColumns(columns);
    const gapClass = gapStyles[gap];

    const combinedClassName = ['gallery', 'grid', gridColumnsClass, gapClass, className]
      .filter(Boolean)
      .join(' ');

    // Convert GalleryItem[] to GalleryImageType[] for the modal
    const modalImages: GalleryImageType[] = images.map((img) => ({
      src: img.src,
      alt: img.alt,
      width: img.width,
      height: img.height,
    }));

    return (
      <>
        <div
          ref={ref}
          className={combinedClassName}
          role="region"
          aria-label="Image gallery"
          {...props}
        >
          {images.map((image, index) => (
            <GalleryImage
              key={`${image.src}-${index}`}
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              index={index}
              onClick={handleImageClick}
              aspectRatio={aspectRatio}
            />
          ))}
        </div>

        {enableLightbox && (
          <GalleryModal
            images={modalImages}
            currentIndex={currentIndex}
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            onIndexChange={handleIndexChange}
            showCounter={showCounter}
            enableSwipe={enableSwipe}
          />
        )}
      </>
    );
  }
);

Gallery.displayName = 'Gallery';

export default Gallery;
