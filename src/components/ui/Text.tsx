import { forwardRef, type HTMLAttributes } from 'react';

export type TextSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type TextColor =
  | 'default'
  | 'secondary'
  | 'muted'
  | 'primary'
  | 'accent'
  | 'success'
  | 'error'
  | 'warning';
export type TextWeight = 'normal' | 'medium' | 'semibold' | 'bold';
export type TextElement = 'p' | 'span' | 'div' | 'label' | 'small' | 'strong' | 'em';

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /** Text size */
  size?: TextSize;
  /** Text color variant */
  color?: TextColor;
  /** Font weight */
  weight?: TextWeight;
  /** HTML element to render */
  as?: TextElement;
  /** Whether to use lead/intro paragraph styling */
  lead?: boolean;
  /** Whether to apply text-balance for better wrapping */
  balance?: boolean;
  /** Whether to truncate text with ellipsis */
  truncate?: boolean;
  /** Number of lines before truncating (requires truncate=true) */
  lineClamp?: 1 | 2 | 3 | 4 | 5 | 6;
}

const sizeStyles: Record<TextSize, string> = {
  xs: 'text-body-xs',
  sm: 'text-body-sm',
  md: 'text-body-md',
  lg: 'text-body-lg',
  xl: 'text-body-xl',
};

const colorStyles: Record<TextColor, string> = {
  default: 'text-foreground',
  secondary: 'text-foreground-secondary',
  muted: 'text-foreground-muted',
  primary: 'text-primary',
  accent: 'text-accent',
  success: 'text-success',
  error: 'text-error',
  warning: 'text-warning',
};

const weightStyles: Record<TextWeight, string> = {
  normal: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
};

const lineClampStyles: Record<number, string> = {
  1: 'line-clamp-1',
  2: 'line-clamp-2',
  3: 'line-clamp-3',
  4: 'line-clamp-4',
  5: 'line-clamp-5',
  6: 'line-clamp-6',
};

/**
 * Text component for body text with size, color, and weight variants.
 * Uses the body font from the design system.
 *
 * @example
 * ```tsx
 * <Text size="lg" color="secondary">Regular paragraph text</Text>
 * <Text as="span" size="sm" color="muted">Small inline text</Text>
 * <Text lead balance>Lead paragraph with balanced text wrapping</Text>
 * <Text truncate lineClamp={2}>Long text that will be truncated...</Text>
 * ```
 */
export const Text = forwardRef<HTMLElement, TextProps>(
  (
    {
      size = 'md',
      color = 'default',
      weight = 'normal',
      as: Component = 'p',
      lead = false,
      balance = false,
      truncate = false,
      lineClamp,
      className = '',
      children,
      ...props
    },
    ref
  ) => {
    const baseClass = 'font-body';
    const sizeClass = lead ? 'text-body-xl leading-relaxed' : sizeStyles[size];
    const colorClass = colorStyles[color];
    const weightClass = weightStyles[weight];
    const balanceClass = balance ? 'text-balance' : '';
    const truncateClass = truncate && !lineClamp ? 'truncate' : '';
    const lineClampClass = lineClamp ? lineClampStyles[lineClamp] : '';

    const combinedClassName = [
      baseClass,
      sizeClass,
      colorClass,
      weightClass,
      balanceClass,
      truncateClass,
      lineClampClass,
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      // @ts-expect-error - Component is a valid HTML element
      <Component ref={ref} className={combinedClassName} {...props}>
        {children}
      </Component>
    );
  }
);

Text.displayName = 'Text';

export default Text;
