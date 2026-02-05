import { forwardRef, type HTMLAttributes } from 'react';

export type SectionPadding = 'none' | 'sm' | 'md' | 'lg' | 'xl';
export type SectionBackground =
  | 'default'
  | 'secondary'
  | 'tertiary'
  | 'primary'
  | 'accent'
  | 'muted';

export type SectionElement = 'section' | 'div' | 'article' | 'aside' | 'header' | 'footer';

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  /** Vertical padding size */
  padding?: SectionPadding;
  /** Background color variant */
  background?: SectionBackground;
  /** Whether to include container inside */
  containerSize?: 'narrow' | 'default' | 'wide' | 'full' | 'none';
  /** HTML element to render */
  as?: SectionElement;
}

const paddingStyles: Record<SectionPadding, string> = {
  none: '',
  sm: 'py-8 md:py-12',
  md: 'py-12 md:py-16 lg:py-20',
  lg: 'py-16 md:py-24 lg:py-32',
  xl: 'py-24 md:py-32 lg:py-40',
};

const backgroundStyles: Record<SectionBackground, string> = {
  default: 'bg-background',
  secondary: 'bg-background-secondary',
  tertiary: 'bg-background-tertiary',
  primary: 'bg-primary text-primary-foreground',
  accent: 'bg-accent text-accent-foreground',
  muted: 'bg-muted',
};

const containerStyles: Record<string, string> = {
  narrow: 'max-w-[65ch] mx-auto px-4 sm:px-6 lg:px-8',
  default: 'max-w-5xl mx-auto px-4 sm:px-6 lg:px-8',
  wide: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
  full: 'w-full px-4 sm:px-6 lg:px-8',
  none: '',
};

/**
 * Section component for page sections with consistent spacing and backgrounds.
 * Optionally includes a container wrapper for content width control.
 *
 * @example
 * ```tsx
 * <Section padding="lg" background="secondary" containerSize="wide">
 *   <h2>Section Title</h2>
 *   <p>Section content goes here</p>
 * </Section>
 * ```
 */
export const Section = forwardRef<HTMLElement, SectionProps>(
  (
    {
      padding = 'md',
      background = 'default',
      containerSize = 'default',
      as: Component = 'section',
      className = '',
      children,
      ...props
    },
    ref
  ) => {
    const paddingClass = paddingStyles[padding];
    const backgroundClass = backgroundStyles[background];

    const sectionClassName = [paddingClass, backgroundClass, className].filter(Boolean).join(' ');

    const containerClass = containerStyles[containerSize];

    return (
      <Component ref={ref as React.Ref<HTMLDivElement>} className={sectionClassName} {...props}>
        {containerSize !== 'none' ? <div className={containerClass}>{children}</div> : children}
      </Component>
    );
  }
);

Section.displayName = 'Section';

export default Section;
