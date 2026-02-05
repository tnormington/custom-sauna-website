'use client';

import { useState, useEffect } from 'react';
import { updateConsent, getStoredConsent, GA_MEASUREMENT_ID } from '@/lib/analytics';

/**
 * Cookie consent banner component for GDPR/CCPA compliance
 *
 * Features:
 * - Shows banner only when consent hasn't been given
 * - Persists user choice in localStorage
 * - Updates Google Analytics consent mode
 * - Accessible with proper ARIA attributes
 *
 * @example
 * ```tsx
 * // In your layout.tsx
 * <CookieConsent />
 * ```
 */
export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Don't show if no GA is configured
    if (!GA_MEASUREMENT_ID) return;

    // Check if user has already made a choice
    const storedConsent = getStoredConsent();
    if (storedConsent === null) {
      // Small delay for better UX
      const timer = setTimeout(() => {
        setIsVisible(true);
        // Trigger animation after mount
        requestAnimationFrame(() => setIsAnimating(true));
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    updateConsent(true);
    setIsAnimating(false);
    setTimeout(() => setIsVisible(false), 300);
  };

  const handleDecline = () => {
    updateConsent(false);
    setIsAnimating(false);
    setTimeout(() => setIsVisible(false), 300);
  };

  if (!isVisible) return null;

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-description"
      aria-modal="false"
      className={`fixed bottom-0 left-0 right-0 z-50 p-4 transition-transform duration-300 ease-out ${
        isAnimating ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="container-wide">
        <div className="bg-walnut-900 text-cream-50 rounded-xl p-4 md:p-6 shadow-warm-xl">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            {/* Content */}
            <div className="flex-1">
              <h2
                id="cookie-consent-title"
                className="text-lg font-semibold mb-1"
              >
                We value your privacy
              </h2>
              <p
                id="cookie-consent-description"
                className="text-sm text-cream-200"
              >
                We use cookies to enhance your browsing experience and analyze our traffic.
                By clicking &quot;Accept&quot;, you consent to our use of cookies.{' '}
                <a
                  href="/privacy"
                  className="underline hover:text-cedar-300 transition-colors"
                >
                  Learn more
                </a>
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 flex-shrink-0">
              <button
                onClick={handleDecline}
                className="px-5 py-2.5 text-sm font-medium rounded-lg border border-cream-300/30 text-cream-100 hover:bg-walnut-800 transition-colors focus:outline-none focus:ring-2 focus:ring-cedar-400 focus:ring-offset-2 focus:ring-offset-walnut-900"
                aria-label="Decline cookies"
              >
                Decline
              </button>
              <button
                onClick={handleAccept}
                className="px-5 py-2.5 text-sm font-medium rounded-lg bg-cedar-500 text-cream-50 hover:bg-cedar-600 transition-colors focus:outline-none focus:ring-2 focus:ring-cedar-400 focus:ring-offset-2 focus:ring-offset-walnut-900"
                aria-label="Accept cookies"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CookieConsent;
