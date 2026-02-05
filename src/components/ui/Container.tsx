import { forwardRef, type HTMLAttributes } from 'react';

export type ContainerSize = 'narrow' | 'default' | 'wide' | 'full';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  /** Maximum width of the container */
  size?: ContainerSize;
  /** Whether to center the container horizontally */
  centered?: boolean;
  /** HTML element to render */
  as?: 'div' | 'section' | 'article' | 'main' | 'aside';
}

const sizeStyles: Record<ContainerSize, string> = {
  narrow: 'max-w-[65ch]',
  default: 'max-w-5xl',
  wide: 'max-w-7xl',
  full: 'max-w-full',
};

/**
 * Container component for constraining content width.
 * Provides consistent horizontal padding and max-width options.
 *
 * @example
 * ```tsx
 * <Container size="wide" centered>
 *   <p>Content with consistent width constraints</p>
 * </Container>
 * ```
 */
export const Container = forwardRef<HTMLDivElement, ContainerProps>(
  (
    {
      size = 'default',
      centered = true,
      as: Component = 'div',
      className = '',
      children,
      ...props
    },
    ref
  ) => {
    const sizeClass = sizeStyles[size];
    const centeredClass = centered ? 'mx-auto' : '';
    const paddingClass = 'px-4 sm:px-6 lg:px-8';

    const combinedClassName = [sizeClass, centeredClass, paddingClass, className]
      .filter(Boolean)
      .join(' ');

    return (
      <Component ref={ref} className={combinedClassName} {...props}>
        {children}
      </Component>
    );
  }
);

Container.displayName = 'Container';

export default Container;
