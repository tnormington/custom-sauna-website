/**
 * Google Analytics 4 utility functions for event tracking
 * Provides type-safe methods for tracking pageviews, custom events, and conversions
 */

// Type declarations for gtag
declare global {
  interface Window {
    gtag: (
      command: 'config' | 'event' | 'consent' | 'js' | 'set',
      targetIdOrEventName: string | Date,
      config?: Record<string, unknown>
    ) => void;
    dataLayer: unknown[];
  }
}

/** GA4 Measurement ID from environment */
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

/**
 * Checks if Google Analytics is available and consent has been given
 */
export function isAnalyticsEnabled(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.gtag === 'function' &&
    !!GA_MEASUREMENT_ID
  );
}

/**
 * Track a pageview event
 * @param url - The URL of the page being viewed
 * @param title - Optional page title
 */
export function trackPageview(url: string, title?: string): void {
  if (!isAnalyticsEnabled()) return;

  window.gtag('config', GA_MEASUREMENT_ID!, {
    page_path: url,
    page_title: title,
  });
}

/**
 * Generic event tracking function
 * @param eventName - Name of the event
 * @param eventParams - Additional event parameters
 */
export function trackEvent(
  eventName: string,
  eventParams?: Record<string, unknown>
): void {
  if (!isAnalyticsEnabled()) return;

  window.gtag('event', eventName, eventParams);
}

// ============================================
// Form Tracking Events
// ============================================

/**
 * Track when a form is started (first interaction)
 * @param formName - Name/identifier of the form
 */
export function trackFormStart(formName: string): void {
  trackEvent('form_start', {
    form_name: formName,
    event_category: 'engagement',
  });
}

/**
 * Track successful form submission
 * @param formName - Name/identifier of the form
 * @param additionalParams - Optional additional parameters
 */
export function trackFormSubmit(
  formName: string,
  additionalParams?: Record<string, unknown>
): void {
  trackEvent('form_submit', {
    form_name: formName,
    event_category: 'conversion',
    ...additionalParams,
  });
}

/**
 * Track form submission errors
 * @param formName - Name/identifier of the form
 * @param errorMessage - The error message
 */
export function trackFormError(formName: string, errorMessage: string): void {
  trackEvent('form_error', {
    form_name: formName,
    error_message: errorMessage,
    event_category: 'engagement',
  });
}

// ============================================
// CTA Click Tracking Events
// ============================================

/**
 * Track CTA button clicks
 * @param ctaName - Name/label of the CTA
 * @param ctaLocation - Where the CTA is located (e.g., 'hero', 'header', 'footer')
 * @param ctaDestination - Optional destination URL or action
 */
export function trackCtaClick(
  ctaName: string,
  ctaLocation: string,
  ctaDestination?: string
): void {
  trackEvent('cta_click', {
    cta_name: ctaName,
    cta_location: ctaLocation,
    cta_destination: ctaDestination,
    event_category: 'engagement',
  });
}

/**
 * Track navigation link clicks
 * @param linkText - Text of the link
 * @param linkUrl - URL of the link
 * @param linkLocation - Where the link is located
 */
export function trackNavigationClick(
  linkText: string,
  linkUrl: string,
  linkLocation: string
): void {
  trackEvent('navigation_click', {
    link_text: linkText,
    link_url: linkUrl,
    link_location: linkLocation,
    event_category: 'engagement',
  });
}

// ============================================
// E-commerce / Lead Generation Events
// ============================================

/**
 * Track when a user requests a quote
 * @param quoteType - Type of quote requested
 * @param value - Optional estimated value
 */
export function trackQuoteRequest(
  quoteType: string,
  value?: number
): void {
  trackEvent('generate_lead', {
    currency: 'USD',
    value: value ?? 0,
    lead_type: quoteType,
    event_category: 'conversion',
  });
}

// ============================================
// Consent Management
// ============================================

/**
 * Update analytics consent state
 * @param consentGranted - Whether consent is granted
 */
export function updateConsent(consentGranted: boolean): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;

  const consentState = consentGranted ? 'granted' : 'denied';

  window.gtag('consent', 'update', {
    analytics_storage: consentState,
    ad_storage: consentState,
    ad_user_data: consentState,
    ad_personalization: consentState,
  });

  // Store preference in localStorage
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem('cookie_consent', consentGranted ? 'granted' : 'denied');
  }
}

/**
 * Get stored consent preference
 * @returns The stored consent state or null if not set
 */
export function getStoredConsent(): 'granted' | 'denied' | null {
  if (typeof localStorage === 'undefined') return null;
  const stored = localStorage.getItem('cookie_consent');
  if (stored === 'granted' || stored === 'denied') return stored;
  return null;
}

/**
 * Initialize consent state based on stored preference
 */
export function initializeConsent(): void {
  const storedConsent = getStoredConsent();
  if (storedConsent) {
    updateConsent(storedConsent === 'granted');
  }
}
