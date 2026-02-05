import { forwardRef, type HTMLAttributes } from 'react';

export type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
export type HeadingSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';
export type HeadingColor = 'default' | 'primary' | 'secondary' | 'muted' | 'accent';

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Semantic heading level (h1-h6) */
  as?: HeadingLevel;
  /** Visual size (can differ from semantic level) */
  size?: HeadingSize;
  /** Text color variant */
  color?: HeadingColor;
  /** Whether to use gradient text effect */
  gradient?: boolean;
  /** Whether to apply text-balance for better wrapping */
  balance?: boolean;
}

const sizeStyles: Record<HeadingSize, string> = {
  xs: 'text-lg',
  sm: 'text-xl md:text-2xl',
  md: 'text-2xl md:text-3xl',
  lg: 'text-3xl md:text-4xl',
  xl: 'text-4xl md:text-5xl',
  '2xl': 'text-5xl md:text-6xl',
  '3xl': 'text-6xl md:text-7xl',
  '4xl': 'text-display-xl md:text-display-2xl',
};

const colorStyles: Record<HeadingColor, string> = {
  default: 'text-foreground',
  primary: 'text-primary',
  secondary: 'text-secondary',
  muted: 'text-foreground-muted',
  accent: 'text-accent',
};

// Default sizes for each semantic level
const defaultSizes: Record<HeadingLevel, HeadingSize> = {
  h1: '3xl',
  h2: '2xl',
  h3: 'xl',
  h4: 'lg',
  h5: 'md',
  h6: 'sm',
};

/**
 * Heading component with semantic HTML and visual size control.
 * Uses the display font from the design system.
 *
 * @example
 * ```tsx
 * <Heading as="h1" size="4xl" gradient>Hero Title</Heading>
 * <Heading as="h2" color="primary">Section Title</Heading>
 * <Heading as="h3" size="xl" balance>Subsection with balanced text</Heading>
 * ```
 */
export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(
  (
    {
      as: Component = 'h2',
      size,
      color = 'default',
      gradient = false,
      balance = false,
      className = '',
      children,
      ...props
    },
    ref
  ) => {
    // Use provided size or default based on semantic level
    const resolvedSize = size || defaultSizes[Component];

    const baseClass = 'font-display font-semibold leading-tight tracking-tight';
    const sizeClass = sizeStyles[resolvedSize];
    const colorClass = gradient ? '' : colorStyles[color];
    const gradientClass = gradient ? 'gradient-text' : '';
    const balanceClass = balance ? 'text-balance' : '';

    const combinedClassName = [
      baseClass,
      sizeClass,
      colorClass,
      gradientClass,
      balanceClass,
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <Component ref={ref} className={combinedClassName} {...props}>
        {children}
      </Component>
    );
  }
);

Heading.displayName = 'Heading';

export default Heading;
