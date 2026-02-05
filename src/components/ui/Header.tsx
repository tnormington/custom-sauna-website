'use client';

import { forwardRef, useState, useEffect, useCallback, type HTMLAttributes } from 'react';
import { Button } from './Button';

export interface NavItem {
  /** Display label for the navigation item */
  label: string;
  /** Target href (section ID with #, or URL) */
  href: string;
}

export interface HeaderProps extends HTMLAttributes<HTMLElement> {
  /** Company/brand name */
  brandName?: string;
  /** Navigation items */
  navItems?: NavItem[];
  /** CTA button text */
  ctaText?: string;
  /** CTA button href */
  ctaHref?: string;
  /** Scroll offset for sticky behavior (in pixels) */
  stickyOffset?: number;
}

const defaultNavItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Process', href: '/process' },
  { label: 'Products', href: '/#products' },
  { label: 'Gallery', href: '/#gallery' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/contact' },
];

// SVG Icons
const MenuIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </svg>
);

const CloseIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

/**
 * Responsive header component with desktop navigation and mobile hamburger menu.
 * Features sticky behavior on scroll, smooth scrolling to sections,
 * and active state highlighting for the current section.
 *
 * @example
 * ```tsx
 * <Header
 *   brandName="Custom Sauna Co."
 *   navItems={[
 *     { label: 'Home', href: '#home' },
 *     { label: 'Products', href: '#products' },
 *   ]}
 *   ctaText="Get Quote"
 *   ctaHref="#contact"
 * />
 * ```
 */
export const Header = forwardRef<HTMLElement, HeaderProps>(
  (
    {
      brandName = 'Custom Sauna',
      navItems = defaultNavItems,
      ctaText = 'Get Quote',
      ctaHref = '#contact',
      stickyOffset = 50,
      className = '',
      ...props
    },
    ref
  ) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSticky, setIsSticky] = useState(false);
    const [activeSection, setActiveSection] = useState<string>('');

    // Handle scroll for sticky behavior
    useEffect(() => {
      const handleScroll = () => {
        setIsSticky(window.scrollY > stickyOffset);
      };

      window.addEventListener('scroll', handleScroll, { passive: true });
      handleScroll(); // Check initial state

      return () => window.removeEventListener('scroll', handleScroll);
    }, [stickyOffset]);

    // Handle active section detection with Intersection Observer
    useEffect(() => {
      const sectionIds = navItems
        .filter((item) => item.href.startsWith('#'))
        .map((item) => item.href.slice(1));

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(`#${entry.target.id}`);
            }
          });
        },
        {
          rootMargin: '-20% 0px -70% 0px',
          threshold: 0,
        }
      );

      sectionIds.forEach((id) => {
        const element = document.getElementById(id);
        if (element) {
          observer.observe(element);
        }
      });

      return () => observer.disconnect();
    }, [navItems]);

    // Handle smooth scroll navigation
    const handleNavClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      // Handle pure hash links for in-page scrolling
      if (href.startsWith('#')) {
        e.preventDefault();
        const targetId = href.slice(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
          const headerHeight = 80; // Approximate header height
          const targetPosition =
            targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth',
          });

          setActiveSection(href);
        }
      }
      // Handle links with hash on same page (e.g., /#products when already on /)
      else if (href.includes('#') && typeof window !== 'undefined') {
        const [path, hash] = href.split('#');
        const currentPath = window.location.pathname;

        // If we're on the same page, scroll to the section
        if (path === currentPath || (path === '/' && currentPath === '/')) {
          e.preventDefault();
          const targetElement = document.getElementById(hash);

          if (targetElement) {
            const headerHeight = 80;
            const targetPosition =
              targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;

            window.scrollTo({
              top: targetPosition,
              behavior: 'smooth',
            });

            setActiveSection(`#${hash}`);
          }
        }
        // Otherwise, let the browser handle navigation
      }
      setIsMenuOpen(false);
    }, []);

    // Close menu on escape key
    useEffect(() => {
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setIsMenuOpen(false);
        }
      };

      if (isMenuOpen) {
        document.addEventListener('keydown', handleEscape);
        // Prevent body scroll when menu is open
        document.body.style.overflow = 'hidden';
      }

      return () => {
        document.removeEventListener('keydown', handleEscape);
        document.body.style.overflow = '';
      };
    }, [isMenuOpen]);

    const stickyClasses = isSticky
      ? 'bg-cream-50/95 backdrop-blur-md shadow-warm-md'
      : 'bg-transparent';

    return (
      <>
        <header
          ref={ref}
          className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${stickyClasses} ${className}`}
          role="banner"
          {...props}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 md:h-20">
              {/* Brand/Logo */}
              <a
                href="/"
                className="flex items-center gap-2 font-display text-xl md:text-2xl font-semibold text-walnut-900 hover:text-cedar-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cedar-400 focus-visible:ring-offset-2 rounded"
              >
                <span className="gradient-text">{brandName}</span>
              </a>

              {/* Desktop Navigation */}
              <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cedar-400 focus-visible:ring-offset-2 ${
                      activeSection === item.href
                        ? 'text-cedar-600 bg-cedar-50'
                        : 'text-stone-600 hover:text-cedar-600 hover:bg-stone-100'
                    }`}
                    aria-current={activeSection === item.href ? 'page' : undefined}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              {/* Desktop CTA */}
              <div className="hidden lg:flex items-center gap-4">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={(e) => {
                    e.preventDefault();
                    const target = document.getElementById(ctaHref.slice(1));
                    if (target) {
                      const headerHeight = 80;
                      window.scrollTo({
                        top: target.getBoundingClientRect().top + window.scrollY - headerHeight,
                        behavior: 'smooth',
                      });
                    }
                  }}
                >
                  {ctaText}
                </Button>
              </div>

              {/* Mobile Menu Button */}
              <button
                type="button"
                className="lg:hidden p-2 rounded-lg text-stone-600 hover:text-cedar-600 hover:bg-stone-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cedar-400 focus-visible:ring-offset-2"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
                aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              >
                {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Menu Overlay */}
        <div
          className={`fixed inset-0 bg-walnut-950/50 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300 ${
            isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          aria-hidden="true"
          onClick={() => setIsMenuOpen(false)}
        />

        {/* Mobile Menu Panel */}
        <nav
          id="mobile-menu"
          className={`fixed top-0 right-0 bottom-0 w-full max-w-sm bg-cream-50 z-50 lg:hidden transform transition-transform duration-300 ease-out shadow-2xl ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          aria-label="Mobile navigation"
          aria-hidden={!isMenuOpen}
        >
          <div className="flex flex-col h-full">
            {/* Mobile Menu Header */}
            <div className="flex items-center justify-between p-4 border-b border-walnut-200">
              <span className="font-display text-xl font-semibold gradient-text">{brandName}</span>
              <button
                type="button"
                className="p-2 rounded-lg text-stone-600 hover:text-cedar-600 hover:bg-stone-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cedar-400 focus-visible:ring-offset-2"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close menu"
              >
                <CloseIcon />
              </button>
            </div>

            {/* Mobile Menu Links */}
            <div className="flex-1 overflow-y-auto py-4">
              <ul className="space-y-1 px-4">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`block px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cedar-400 focus-visible:ring-offset-2 ${
                        activeSection === item.href
                          ? 'text-cedar-600 bg-cedar-50'
                          : 'text-stone-700 hover:text-cedar-600 hover:bg-stone-100'
                      }`}
                      aria-current={activeSection === item.href ? 'page' : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Mobile Menu CTA */}
            <div className="p-4 border-t border-walnut-200">
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={(e) => {
                  e.preventDefault();
                  const target = document.getElementById(ctaHref.slice(1));
                  if (target) {
                    const headerHeight = 80;
                    window.scrollTo({
                      top: target.getBoundingClientRect().top + window.scrollY - headerHeight,
                      behavior: 'smooth',
                    });
                  }
                  setIsMenuOpen(false);
                }}
              >
                {ctaText}
              </Button>
            </div>
          </div>
        </nav>

        {/* Spacer to prevent content from being hidden under fixed header */}
        <div className="h-16 md:h-20" aria-hidden="true" />
      </>
    );
  }
);

Header.displayName = 'Header';

export default Header;
