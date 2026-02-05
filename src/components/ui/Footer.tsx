import { forwardRef, type HTMLAttributes } from 'react';

export interface FooterProps extends HTMLAttributes<HTMLElement> {
  /** Company name for copyright */
  companyName?: string;
  /** Phone number */
  phone?: string;
  /** Email address */
  email?: string;
  /** Physical address */
  address?: string;
}

interface FooterLinkProps {
  href: string;
  children: React.ReactNode;
}

const FooterLink = ({ href, children }: FooterLinkProps) => (
  <a
    href={href}
    className="text-stone-400 hover:text-cream-100 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cedar-400 focus-visible:ring-offset-2 focus-visible:ring-offset-walnut-900 rounded"
  >
    {children}
  </a>
);

interface SocialLinkProps {
  href: string;
  label: string;
  icon: React.ReactNode;
}

const SocialLink = ({ href, label, icon }: SocialLinkProps) => (
  <a
    href={href}
    aria-label={label}
    className="w-10 h-10 flex items-center justify-center rounded-full bg-walnut-800 text-stone-400 hover:bg-cedar-600 hover:text-cream-50 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cedar-400 focus-visible:ring-offset-2 focus-visible:ring-offset-walnut-900"
  >
    {icon}
  </a>
);

// SVG Icons
const PhoneIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const EmailIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const MapPinIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const FacebookIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const InstagramIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const PinterestIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
  </svg>
);

const navigationLinks = [
  { href: '#', label: 'Home' },
  { href: '#products', label: 'Products' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#about', label: 'About Us' },
  { href: '#contact', label: 'Contact' },
];

const serviceLinks = [
  { href: '#custom-saunas', label: 'Custom Saunas' },
  { href: '#barrel-saunas', label: 'Barrel Saunas' },
  { href: '#indoor-saunas', label: 'Indoor Saunas' },
  { href: '#outdoor-saunas', label: 'Outdoor Saunas' },
  { href: '#installation', label: 'Installation' },
];

const serviceAreas = [
  'Dover, NH',
  'Portsmouth, NH',
  'Rochester, NH',
  'Durham, NH',
  'Exeter, NH',
  'Hampton, NH',
  'Seacoast Region',
];

/**
 * Footer component with company contact information, service areas,
 * navigation links, social media icons, and copyright.
 *
 * @example
 * ```tsx
 * <Footer
 *   companyName="Custom Sauna Co."
 *   phone="(603) 555-0123"
 *   email="info@customsauna.com"
 *   address="123 Cedar Lane, Dover, NH 03820"
 * />
 * ```
 */
export const Footer = forwardRef<HTMLElement, FooterProps>(
  (
    {
      companyName = 'Custom Sauna Co.',
      phone = '(603) 555-0123',
      email = 'info@customsauna.com',
      address = 'Dover, NH 03820',
      className = '',
      ...props
    },
    ref
  ) => {
    const currentYear = new Date().getFullYear();

    return (
      <footer
        ref={ref}
        className={`bg-walnut-900 text-cream-100 ${className}`}
        role="contentinfo"
        aria-label="Site footer"
        {...props}
      >
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Company Info & Contact */}
            <div className="space-y-4">
              <h2 className="font-display text-xl font-semibold text-cream-50">
                {companyName}
              </h2>
              <p className="text-stone-400 text-sm leading-relaxed">
                Handcrafted custom saunas designed with natural materials and
                built to last. Serving the Seacoast region with quality
                craftsmanship.
              </p>
              <address className="not-italic space-y-3 text-sm">
                <a
                  href={`tel:${phone.replace(/[^0-9+]/g, '')}`}
                  className="flex items-center gap-3 text-stone-400 hover:text-cream-100 transition-colors group"
                  aria-label={`Call us at ${phone}`}
                >
                  <span className="text-cedar-400 group-hover:text-cedar-300">
                    <PhoneIcon />
                  </span>
                  {phone}
                </a>
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-3 text-stone-400 hover:text-cream-100 transition-colors group"
                  aria-label={`Email us at ${email}`}
                >
                  <span className="text-cedar-400 group-hover:text-cedar-300">
                    <EmailIcon />
                  </span>
                  {email}
                </a>
                <div className="flex items-start gap-3 text-stone-400">
                  <span className="text-cedar-400 mt-0.5">
                    <MapPinIcon />
                  </span>
                  <span>{address}</span>
                </div>
              </address>
            </div>

            {/* Quick Navigation */}
            <nav aria-label="Footer navigation">
              <h3 className="font-display text-lg font-semibold text-cream-50 mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2">
                {navigationLinks.map((link) => (
                  <li key={link.label}>
                    <FooterLink href={link.href}>{link.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Services */}
            <nav aria-label="Footer services">
              <h3 className="font-display text-lg font-semibold text-cream-50 mb-4">
                Our Services
              </h3>
              <ul className="space-y-2">
                {serviceLinks.map((link) => (
                  <li key={link.label}>
                    <FooterLink href={link.href}>{link.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Service Areas */}
            <div>
              <h3 className="font-display text-lg font-semibold text-cream-50 mb-4">
                Service Areas
              </h3>
              <ul className="space-y-2 text-sm text-stone-400" aria-label="Areas we serve">
                {serviceAreas.map((area) => (
                  <li key={area} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cedar-500" aria-hidden="true" />
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Social Media */}
          <div className="mt-12 pt-8 border-t border-walnut-800">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-2">
                <span className="text-sm text-stone-400">Follow us:</span>
                <div className="flex gap-3" role="list" aria-label="Social media links">
                  <SocialLink
                    href="https://facebook.com"
                    label="Follow us on Facebook"
                    icon={<FacebookIcon />}
                  />
                  <SocialLink
                    href="https://instagram.com"
                    label="Follow us on Instagram"
                    icon={<InstagramIcon />}
                  />
                  <SocialLink
                    href="https://pinterest.com"
                    label="Follow us on Pinterest"
                    icon={<PinterestIcon />}
                  />
                </div>
              </div>

              {/* Newsletter signup hint */}
              <p className="text-sm text-stone-500">
                Subscribe to our newsletter for updates and special offers
              </p>
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="bg-walnut-950 py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stone-500">
              <p>
                &copy; {currentYear} {companyName}. All rights reserved.
              </p>
              <div className="flex gap-4">
                <FooterLink href="#privacy">Privacy Policy</FooterLink>
                <FooterLink href="#terms">Terms of Service</FooterLink>
              </div>
            </div>
          </div>
        </div>
      </footer>
    );
  }
);

Footer.displayName = 'Footer';

export default Footer;
