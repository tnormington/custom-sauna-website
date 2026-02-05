'use client';

import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
} from 'react';
import { createPortal } from 'react-dom';
import { OptimizedImage } from './OptimizedImage';

export interface GalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface GalleryModalProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClose'> {
  /** Array of images to display */
  images: GalleryImage[];
  /** Currently active image index */
  currentIndex: number;
  /** Whether the modal is open */
  isOpen: boolean;
  /** Callback when modal should close */
  onClose: () => void;
  /** Callback when image changes */
  onIndexChange?: (index: number) => void;
  /** Show navigation arrows */
  showNavigation?: boolean;
  /** Show image counter */
  showCounter?: boolean;
  /** Enable swipe gestures on mobile */
  enableSwipe?: boolean;
}

/**
 * GalleryModal component for fullscreen image viewing.
 * Supports keyboard navigation, swipe gestures, and accessibility.
 *
 * @example
 * ```tsx
 * <GalleryModal
 *   images={images}
 *   currentIndex={activeIndex}
 *   isOpen={isModalOpen}
 *   onClose={() => setIsModalOpen(false)}
 *   onIndexChange={setActiveIndex}
 * />
 * ```
 */
export const GalleryModal = forwardRef<HTMLDivElement, GalleryModalProps>(
  (
    {
      images,
      currentIndex,
      isOpen,
      onClose,
      onIndexChange,
      showNavigation = true,
      showCounter = true,
      enableSwipe = true,
      className = '',
      ...props
    },
    ref
  ) => {
    const [isLoading, setIsLoading] = useState(true);
    const [touchStart, setTouchStart] = useState<number | null>(null);
    const [touchEnd, setTouchEnd] = useState<number | null>(null);
    const modalRef = useRef<HTMLDivElement>(null);
    const closeButtonRef = useRef<HTMLButtonElement>(null);

    const currentImage = images[currentIndex];

    const goToNext = useCallback(() => {
      if (currentIndex < images.length - 1) {
        setIsLoading(true);
        onIndexChange?.(currentIndex + 1);
      }
    }, [currentIndex, images.length, onIndexChange]);

    const goToPrevious = useCallback(() => {
      if (currentIndex > 0) {
        setIsLoading(true);
        onIndexChange?.(currentIndex - 1);
      }
    }, [currentIndex, onIndexChange]);

    // Keyboard navigation
    useEffect(() => {
      if (!isOpen) return;

      const handleKeyDown = (e: KeyboardEvent) => {
        switch (e.key) {
          case 'Escape':
            onClose();
            break;
          case 'ArrowLeft':
            e.preventDefault();
            goToPrevious();
            break;
          case 'ArrowRight':
            e.preventDefault();
            goToNext();
            break;
          case 'Home':
            e.preventDefault();
            setIsLoading(true);
            onIndexChange?.(0);
            break;
          case 'End':
            e.preventDefault();
            setIsLoading(true);
            onIndexChange?.(images.length - 1);
            break;
        }
      };

      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose, goToNext, goToPrevious, onIndexChange, images.length]);

    // Prevent body scroll when modal is open
    useEffect(() => {
      if (isOpen) {
        const scrollY = window.scrollY;
        document.body.style.position = 'fixed';
        document.body.style.top = `-${scrollY}px`;
        document.body.style.width = '100%';
        document.body.style.overflow = 'hidden';

        return () => {
          document.body.style.position = '';
          document.body.style.top = '';
          document.body.style.width = '';
          document.body.style.overflow = '';
          window.scrollTo(0, scrollY);
        };
      }
    }, [isOpen]);

    // Focus management
    useEffect(() => {
      if (isOpen && closeButtonRef.current) {
        closeButtonRef.current.focus();
      }
    }, [isOpen]);

    // Touch/swipe handling
    const minSwipeDistance = 50;

    const onTouchStart = (e: React.TouchEvent) => {
      if (!enableSwipe) return;
      setTouchEnd(null);
      setTouchStart(e.targetTouches[0].clientX);
    };

    const onTouchMove = (e: React.TouchEvent) => {
      if (!enableSwipe) return;
      setTouchEnd(e.targetTouches[0].clientX);
    };

    const onTouchEnd = () => {
      if (!enableSwipe || !touchStart || !touchEnd) return;
      const distance = touchStart - touchEnd;
      const isLeftSwipe = distance > minSwipeDistance;
      const isRightSwipe = distance < -minSwipeDistance;

      if (isLeftSwipe) {
        goToNext();
      } else if (isRightSwipe) {
        goToPrevious();
      }
    };

    // Click outside to close
    const handleBackdropClick = (e: React.MouseEvent) => {
      if (e.target === modalRef.current) {
        onClose();
      }
    };

    if (!isOpen) return null;

    const modalContent = (
      <div
        ref={modalRef}
        className={[
          'fixed inset-0 z-[var(--z-modal)] flex items-center justify-center',
          'bg-black/90 backdrop-blur-sm',
          'animate-in fade-in duration-200',
          className,
        ].join(' ')}
        onClick={handleBackdropClick}
        role="dialog"
        aria-modal="true"
        aria-label="Image gallery lightbox"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        {...props}
      >
        {/* Close button */}
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className={[
            'absolute top-4 right-4 z-10',
            'p-3 rounded-full',
            'bg-white/10 hover:bg-white/20',
            'text-white',
            'transition-colors duration-200',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white',
          ].join(' ')}
          aria-label="Close gallery"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Previous button */}
        {showNavigation && currentIndex > 0 && (
          <button
            type="button"
            onClick={goToPrevious}
            className={[
              'absolute left-4 top-1/2 -translate-y-1/2 z-10',
              'p-3 rounded-full',
              'bg-white/10 hover:bg-white/20',
              'text-white',
              'transition-colors duration-200',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white',
            ].join(' ')}
            aria-label="Previous image"
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
        )}

        {/* Next button */}
        {showNavigation && currentIndex < images.length - 1 && (
          <button
            type="button"
            onClick={goToNext}
            className={[
              'absolute right-4 top-1/2 -translate-y-1/2 z-10',
              'p-3 rounded-full',
              'bg-white/10 hover:bg-white/20',
              'text-white',
              'transition-colors duration-200',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white',
            ].join(' ')}
            aria-label="Next image"
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        )}

        {/* Image counter */}
        {showCounter && images.length > 1 && (
          <div
            className={[
              'absolute bottom-4 left-1/2 -translate-x-1/2 z-10',
              'px-4 py-2 rounded-full',
              'bg-white/10 backdrop-blur-sm',
              'text-white text-sm font-medium',
            ].join(' ')}
            aria-live="polite"
          >
            {currentIndex + 1} / {images.length}
          </div>
        )}

        {/* Main image container */}
        <div
          ref={ref}
          className="relative max-w-[90vw] max-h-[85vh] flex items-center justify-center"
        >
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin" />
            </div>
          )}
          {currentImage && (
            <OptimizedImage
              src={currentImage.src}
              alt={currentImage.alt}
              width={currentImage.width}
              height={currentImage.height}
              sizes="fullWidth"
              quality="high"
              className={[
                'max-w-full max-h-[85vh] object-contain',
                'transition-opacity duration-300',
                isLoading ? 'opacity-0' : 'opacity-100',
              ].join(' ')}
              onLoad={() => setIsLoading(false)}
              aboveFold
              noPlaceholder
            />
          )}
        </div>

        {/* Alt text for screen readers */}
        {currentImage && (
          <div className="sr-only" aria-live="polite">
            {currentImage.alt}
          </div>
        )}

        {/* Keyboard hint (visible on larger screens) */}
        <div
          className={[
            'absolute bottom-4 right-4 z-10',
            'hidden md:flex items-center gap-2',
            'px-3 py-1.5 rounded-lg',
            'bg-white/10 backdrop-blur-sm',
            'text-white/70 text-xs',
          ].join(' ')}
          aria-hidden="true"
        >
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-white/20 rounded text-[10px]">Esc</kbd>
            <span>close</span>
          </span>
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-white/20 rounded text-[10px]">&larr;</kbd>
            <kbd className="px-1.5 py-0.5 bg-white/20 rounded text-[10px]">&rarr;</kbd>
            <span>navigate</span>
          </span>
        </div>
      </div>
    );

    // Use portal to render modal at document body level
    if (typeof document !== 'undefined') {
      return createPortal(modalContent, document.body);
    }

    return null;
  }
);

GalleryModal.displayName = 'GalleryModal';

export default GalleryModal;
