'use client';

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { OptimizedImage } from './OptimizedImage';
import { Button } from './Button';
import { trackCtaClick } from '@/lib/analytics';

export interface HeroProps extends HTMLAttributes<HTMLElement> {
  /** Main headline text */
  headline: ReactNode;
  /** Supporting subtext/description */
  subtext?: string;
  /** Primary CTA button configuration */
  primaryCta?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
  /** Secondary CTA button configuration */
  secondaryCta?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
  /** Background image source */
  backgroundImage?: string;
  /** Alternative text for background image */
  backgroundAlt?: string;
  /** Overlay opacity (0-100) */
  overlayOpacity?: number;
  /** Vertical alignment of content */
  contentAlign?: 'start' | 'center' | 'end';
  /** Horizontal alignment of content */
  textAlign?: 'left' | 'center' | 'right';
  /** Minimum height of the hero */
  minHeight?: 'screen' | 'large' | 'medium' | 'small';
}

const minHeightStyles: Record<string, string> = {
  screen: 'min-h-screen',
  large: 'min-h-[80vh]',
  medium: 'min-h-[60vh]',
  small: 'min-h-[40vh]',
};

const contentAlignStyles: Record<string, string> = {
  start: 'justify-start pt-24 md:pt-32',
  center: 'justify-center',
  end: 'justify-end pb-24 md:pb-32',
};

const textAlignStyles: Record<string, string> = {
  left: 'text-left items-start',
  center: 'text-center items-center',
  right: 'text-right items-end',
};

/**
 * Hero section component with full-width background image support.
 * Optimized for both mobile and desktop viewing with Next.js Image optimization.
 *
 * @example
 * ```tsx
 * <Hero
 *   headline={<>Your Custom <span className="gradient-text">Outdoor Sauna</span></>}
 *   subtext="Experience the warmth of authentic craftsmanship"
 *   primaryCta={{ label: "Get Your Quote", href: "#contact" }}
 *   secondaryCta={{ label: "View Gallery", href: "#gallery" }}
 *   backgroundImage="/images/hero-sauna.jpg"
 * />
 * ```
 */
export const Hero = forwardRef<HTMLElement, HeroProps>(
  (
    {
      headline,
      subtext,
      primaryCta,
      secondaryCta,
      backgroundImage,
      backgroundAlt = 'Hero background',
      overlayOpacity = 50,
      contentAlign = 'center',
      textAlign = 'center',
      minHeight = 'large',
      className = '',
      ...props
    },
    ref
  ) => {
    const minHeightClass = minHeightStyles[minHeight];
    const contentAlignClass = contentAlignStyles[contentAlign];
    const textAlignClass = textAlignStyles[textAlign];

    const handleCtaClick = (
      cta: { label: string; href?: string; onClick?: () => void },
      _isPrimary: boolean
    ) => {
      // Track CTA click
      trackCtaClick(cta.label, 'hero', cta.href);

      if (cta.onClick) {
        cta.onClick();
      } else if (cta.href) {
        // Handle hash-only links for in-page scrolling
        if (cta.href.startsWith('#')) {
          const element = document.querySelector(cta.href);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            return;
          }
        }
        // Handle regular navigation (including absolute paths and external URLs)
        window.location.href = cta.href;
      }
    };

    return (
      <section
        ref={ref}
        className={`relative w-full overflow-hidden ${minHeightClass} ${className}`}
        {...props}
      >
        {/* Background Image */}
        {backgroundImage && (
          <div className="absolute inset-0 z-0">
            <OptimizedImage
              src={backgroundImage}
              alt={backgroundAlt}
              fill
              sizes="hero"
              quality="high"
              aboveFold
              placeholderType="hero"
              className="object-cover object-center"
            />
          </div>
        )}

        {/* Gradient Overlay */}
        <div
          className="absolute inset-0 z-10"
          style={{
            background: `linear-gradient(
              to bottom,
              rgba(47, 31, 26, ${(overlayOpacity / 100) * 0.95}) 0%,
              rgba(47, 31, 26, ${(overlayOpacity / 100) * 0.7}) 40%,
              rgba(47, 31, 26, ${(overlayOpacity / 100) * 0.85}) 100%
            )`,
          }}
        />

        {/* Content Container */}
        <div
          className={`relative z-20 flex flex-col ${contentAlignClass} ${textAlignClass} w-full h-full ${minHeightClass} px-4 sm:px-6 lg:px-8`}
        >
          <div className="max-w-4xl mx-auto w-full">
            {/* Headline */}
            <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-cream-50 leading-tight tracking-tight mb-4 sm:mb-6 animate-fade-in">
              {headline}
            </h1>

            {/* Subtext */}
            {subtext && (
              <p className="text-lg sm:text-xl md:text-2xl text-cream-200 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed animate-fade-in [animation-delay:200ms]">
                {subtext}
              </p>
            )}

            {/* CTA Buttons */}
            {(primaryCta || secondaryCta) && (
              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in [animation-delay:400ms]">
                {primaryCta && (
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={() => handleCtaClick(primaryCta, true)}
                    className="shadow-warm-lg hover:shadow-warm-xl transition-shadow"
                  >
                    {primaryCta.label}
                  </Button>
                )}
                {secondaryCta && (
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => handleCtaClick(secondaryCta, false)}
                    className="border-cream-300 text-cream-100 hover:bg-cream-100/10 hover:border-cream-200"
                  >
                    {secondaryCta.label}
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Scroll Indicator (optional, only shown when centered) */}
        {contentAlign === 'center' && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
            <div className="w-6 h-10 border-2 border-cream-300/50 rounded-full flex items-start justify-center p-1">
              <div className="w-1.5 h-3 bg-cream-300/70 rounded-full animate-pulse" />
            </div>
          </div>
        )}
      </section>
    );
  }
);

Hero.displayName = 'Hero';

export default Hero;
