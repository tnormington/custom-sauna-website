'use client';

import Script from 'next/script';
import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, Suspense } from 'react';
import { GA_MEASUREMENT_ID, trackPageview, initializeConsent, getStoredConsent } from '@/lib/analytics';

/**
 * Inner component that handles pageview tracking
 * Separated to use Suspense for useSearchParams
 */
function PageviewTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!pathname) return;

    // Construct full URL with search params
    const url = searchParams?.toString()
      ? `${pathname}?${searchParams.toString()}`
      : pathname;

    trackPageview(url);
  }, [pathname, searchParams]);

  return null;
}

/**
 * Google Analytics 4 component using gtag.js
 *
 * Features:
 * - Loads GA4 script with proper consent mode defaults
 * - Automatically tracks pageviews on route changes
 * - Respects user consent preferences
 *
 * @example
 * ```tsx
 * // In your layout.tsx
 * <GoogleAnalytics />
 * ```
 */
export function GoogleAnalytics() {
  // Don't render if no measurement ID is configured
  if (!GA_MEASUREMENT_ID) {
    return null;
  }

  // Get initial consent state
  const initialConsent = typeof window !== 'undefined' ? getStoredConsent() : null;
  const consentState = initialConsent === 'granted' ? 'granted' : 'denied';

  return (
    <>
      {/* Google Analytics Script */}
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            // Set default consent state (denied until user accepts)
            gtag('consent', 'default', {
              'analytics_storage': '${consentState}',
              'ad_storage': '${consentState}',
              'ad_user_data': '${consentState}',
              'ad_personalization': '${consentState}',
              'wait_for_update': 500
            });

            gtag('config', '${GA_MEASUREMENT_ID}', {
              page_path: window.location.pathname,
              send_page_view: true
            });
          `,
        }}
      />

      {/* Pageview tracker with Suspense boundary */}
      <Suspense fallback={null}>
        <PageviewTracker />
      </Suspense>
    </>
  );
}

export default GoogleAnalytics;
