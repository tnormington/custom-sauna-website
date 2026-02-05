'use client';

import { forwardRef, useState, useRef, type FormEvent, type HTMLAttributes } from 'react';
import { Button } from './Button';
import {
  trackFormStart,
  trackFormSubmit,
  trackFormError,
  trackQuoteRequest,
} from '@/lib/analytics';

export interface ContactFormProps extends Omit<
  HTMLAttributes<HTMLFormElement>,
  'onSubmit' | 'onError'
> {
  /** Formspree form endpoint ID */
  formspreeId?: string;
  /** Callback fired on successful submission */
  onSubmitSuccess?: () => void;
  /** Callback fired on submission error */
  onSubmitError?: (error: Error) => void;
}

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

interface FormData {
  name: string;
  email: string;
  phone: string;
  projectDetails: string;
  timeline: string;
  contactPreferences: string[];
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  projectDetails?: string;
  timeline?: string;
  contactPreferences?: string;
}

const initialFormData: FormData = {
  name: '',
  email: '',
  phone: '',
  projectDetails: '',
  timeline: '',
  contactPreferences: [],
};

const timelineOptions = [
  { value: '', label: 'Select a timeline' },
  { value: 'immediate', label: 'As soon as possible' },
  { value: '1-3-months', label: '1-3 months' },
  { value: '3-6-months', label: '3-6 months' },
  { value: '6-12-months', label: '6-12 months' },
  { value: 'planning', label: 'Just planning / exploring' },
];

const contactPreferenceOptions = [
  { value: 'phone', label: 'Phone call' },
  { value: 'email', label: 'Email' },
  { value: 'text', label: 'Text message' },
];

/**
 * Validates an email address format
 */
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validates a phone number (allows various formats)
 */
function isValidPhone(phone: string): boolean {
  if (!phone) return true; // Phone is optional
  const phoneRegex = /^[\d\s\-()+ ]{10,}$/;
  return phoneRegex.test(phone);
}

/**
 * Contact form component integrated with Formspree for form handling.
 * Collects name, email, phone, project details, timeline, and contact preferences.
 * Includes client-side validation, error states, loading indicators, and success messaging.
 *
 * @example
 * ```tsx
 * <ContactForm formspreeId="your-formspree-id" />
 * ```
 */
export const ContactForm = forwardRef<HTMLFormElement, ContactFormProps>(
  ({ formspreeId, onSubmitSuccess, onSubmitError, className = '', ...props }, ref) => {
    const [formData, setFormData] = useState<FormData>(initialFormData);
    const [errors, setErrors] = useState<FormErrors>({});
    const [touched, setTouched] = useState<Record<string, boolean>>({});
    const [status, setStatus] = useState<FormStatus>('idle');
    const [errorMessage, setErrorMessage] = useState<string>('');
    const hasTrackedFormStart = useRef(false);

    const endpoint = formspreeId || process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

    /**
     * Validates a single field and returns error message if invalid
     */
    const validateField = (name: keyof FormData, value: string | string[]): string | undefined => {
      switch (name) {
        case 'name':
          if (!value || (typeof value === 'string' && value.trim().length === 0)) {
            return 'Name is required';
          }
          if (typeof value === 'string' && value.trim().length < 2) {
            return 'Name must be at least 2 characters';
          }
          return undefined;

        case 'email':
          if (!value || (typeof value === 'string' && value.trim().length === 0)) {
            return 'Email is required';
          }
          if (typeof value === 'string' && !isValidEmail(value)) {
            return 'Please enter a valid email address';
          }
          return undefined;

        case 'phone':
          if (typeof value === 'string' && value && !isValidPhone(value)) {
            return 'Please enter a valid phone number';
          }
          return undefined;

        case 'projectDetails':
          if (!value || (typeof value === 'string' && value.trim().length === 0)) {
            return 'Please tell us about your project';
          }
          if (typeof value === 'string' && value.trim().length < 20) {
            return 'Please provide at least 20 characters about your project';
          }
          return undefined;

        case 'timeline':
          if (!value || (typeof value === 'string' && value.trim().length === 0)) {
            return 'Please select a timeline';
          }
          return undefined;

        case 'contactPreferences':
          if (Array.isArray(value) && value.length === 0) {
            return 'Please select at least one contact preference';
          }
          return undefined;

        default:
          return undefined;
      }
    };

    /**
     * Validates all fields and returns errors object
     */
    const validateForm = (): FormErrors => {
      const newErrors: FormErrors = {};

      (Object.keys(formData) as Array<keyof FormData>).forEach((field) => {
        const error = validateField(field, formData[field]);
        if (error) {
          newErrors[field] = error;
        }
      });

      return newErrors;
    };

    const handleInputChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));

      // Track form start on first interaction
      if (!hasTrackedFormStart.current) {
        hasTrackedFormStart.current = true;
        trackFormStart('contact_form');
      }

      // Validate on change if field has been touched
      if (touched[name]) {
        const error = validateField(name as keyof FormData, value);
        setErrors((prev) => ({ ...prev, [name]: error }));
      }
    };

    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { value, checked } = e.target;
      setFormData((prev) => ({
        ...prev,
        contactPreferences: checked
          ? [...prev.contactPreferences, value]
          : prev.contactPreferences.filter((p) => p !== value),
      }));

      // Validate on change if field has been touched
      if (touched.contactPreferences) {
        const newPrefs = checked
          ? [...formData.contactPreferences, value]
          : formData.contactPreferences.filter((p) => p !== value);
        const error = validateField('contactPreferences', newPrefs);
        setErrors((prev) => ({ ...prev, contactPreferences: error }));
      }
    };

    const handleBlur = (
      e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
      const { name, value } = e.target;
      setTouched((prev) => ({ ...prev, [name]: true }));
      const error = validateField(name as keyof FormData, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    };

    const handleCheckboxBlur = () => {
      setTouched((prev) => ({ ...prev, contactPreferences: true }));
      const error = validateField('contactPreferences', formData.contactPreferences);
      setErrors((prev) => ({ ...prev, contactPreferences: error }));
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      // Mark all fields as touched
      const allTouched: Record<string, boolean> = {};
      Object.keys(formData).forEach((key) => {
        allTouched[key] = true;
      });
      setTouched(allTouched);

      // Validate all fields
      const validationErrors = validateForm();
      setErrors(validationErrors);

      // If there are errors, don't submit
      if (Object.keys(validationErrors).length > 0) {
        // Focus the first field with an error
        const firstErrorField = Object.keys(validationErrors)[0];
        const element = document.getElementById(`contact-${firstErrorField}`);
        element?.focus();
        return;
      }

      if (!endpoint) {
        setStatus('error');
        setErrorMessage('Form endpoint not configured. Please contact us directly.');
        return;
      }

      setStatus('submitting');
      setErrorMessage('');

      try {
        const response = await fetch(`https://formspree.io/f/${endpoint}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            ...formData,
            contactPreferences: formData.contactPreferences.join(', '),
          }),
        });

        if (response.ok) {
          setStatus('success');
          setFormData(initialFormData);
          setErrors({});
          setTouched({});
          hasTrackedFormStart.current = false;

          // Track successful form submission
          trackFormSubmit('contact_form', {
            timeline: formData.timeline,
            contact_preferences: formData.contactPreferences.join(', '),
          });

          // Track as lead generation event
          trackQuoteRequest('custom_sauna_quote');

          onSubmitSuccess?.();
        } else {
          const data = await response.json();
          throw new Error(data.error || 'Failed to submit form');
        }
      } catch (err) {
        setStatus('error');
        const error = err instanceof Error ? err : new Error('An unexpected error occurred');
        setErrorMessage(error.message);

        // Track form error
        trackFormError('contact_form', error.message);

        onSubmitError?.(error);
      }
    };

    const isSubmitting = status === 'submitting';

    if (status === 'success') {
      return (
        <div
          className={`card p-8 text-center ${className}`}
          role="alert"
          aria-live="polite"
          data-testid="contact-form-success"
        >
          <div className="mb-4">
            <svg
              className="w-16 h-16 mx-auto text-forest-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-walnut-800 mb-2">Thank You!</h3>
          <p className="text-stone-600 mb-6">
            Your message has been sent successfully. We&apos;ll get back to you within 24-48 hours.
          </p>
          <Button variant="outline" onClick={() => setStatus('idle')} type="button">
            Send Another Message
          </Button>
        </div>
      );
    }

    return (
      <form
        ref={ref}
        onSubmit={handleSubmit}
        className={`card p-6 md:p-8 ${className}`}
        noValidate
        data-testid="contact-form"
        {...props}
      >
        {status === 'error' && (
          <div
            className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700"
            role="alert"
            aria-live="assertive"
            data-testid="contact-form-error"
          >
            <div className="flex items-start gap-3">
              <svg
                className="w-5 h-5 flex-shrink-0 mt-0.5"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
              <div>
                <p className="font-medium">Something went wrong</p>
                <p className="text-sm mt-1">{errorMessage}</p>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-5">
          {/* Name Field */}
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-medium text-walnut-700 mb-1.5"
            >
              Name{' '}
              <span className="text-red-500" aria-hidden="true">
                *
              </span>
              <span className="sr-only">(required)</span>
            </label>
            <input
              type="text"
              id="contact-name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              onBlur={handleBlur}
              required
              disabled={isSubmitting}
              aria-required="true"
              aria-invalid={touched.name && !!errors.name}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              className={`input ${touched.name && errors.name ? 'input-error' : ''}`}
              placeholder="Your full name"
              autoComplete="name"
            />
            {touched.name && errors.name && (
              <p id="contact-name-error" className="mt-1.5 text-sm text-red-600" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          {/* Email Field */}
          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-medium text-walnut-700 mb-1.5"
            >
              Email{' '}
              <span className="text-red-500" aria-hidden="true">
                *
              </span>
              <span className="sr-only">(required)</span>
            </label>
            <input
              type="email"
              id="contact-email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              onBlur={handleBlur}
              required
              disabled={isSubmitting}
              aria-required="true"
              aria-invalid={touched.email && !!errors.email}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              className={`input ${touched.email && errors.email ? 'input-error' : ''}`}
              placeholder="your@email.com"
              autoComplete="email"
            />
            {touched.email && errors.email && (
              <p id="contact-email-error" className="mt-1.5 text-sm text-red-600" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          {/* Phone Field */}
          <div>
            <label
              htmlFor="contact-phone"
              className="block text-sm font-medium text-walnut-700 mb-1.5"
            >
              Phone <span className="text-stone-400">(optional)</span>
            </label>
            <input
              type="tel"
              id="contact-phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              onBlur={handleBlur}
              disabled={isSubmitting}
              aria-invalid={touched.phone && !!errors.phone}
              aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
              className={`input ${touched.phone && errors.phone ? 'input-error' : ''}`}
              placeholder="(555) 123-4567"
              autoComplete="tel"
            />
            {touched.phone && errors.phone && (
              <p id="contact-phone-error" className="mt-1.5 text-sm text-red-600" role="alert">
                {errors.phone}
              </p>
            )}
          </div>

          {/* Project Details Field */}
          <div>
            <label
              htmlFor="contact-projectDetails"
              className="block text-sm font-medium text-walnut-700 mb-1.5"
            >
              Project Details{' '}
              <span className="text-red-500" aria-hidden="true">
                *
              </span>
              <span className="sr-only">(required)</span>
            </label>
            <textarea
              id="contact-projectDetails"
              name="projectDetails"
              value={formData.projectDetails}
              onChange={handleInputChange}
              onBlur={handleBlur}
              required
              disabled={isSubmitting}
              rows={4}
              aria-required="true"
              aria-invalid={touched.projectDetails && !!errors.projectDetails}
              aria-describedby={
                errors.projectDetails
                  ? 'contact-projectDetails-error contact-projectDetails-hint'
                  : 'contact-projectDetails-hint'
              }
              className={`input min-h-[120px] resize-y ${touched.projectDetails && errors.projectDetails ? 'input-error' : ''}`}
              placeholder="Tell us about your dream sauna project. What size? Indoor or outdoor? Any special features?"
            />
            <p id="contact-projectDetails-hint" className="mt-1 text-xs text-stone-500">
              Include details like desired size, location, features, or inspiration.
            </p>
            {touched.projectDetails && errors.projectDetails && (
              <p
                id="contact-projectDetails-error"
                className="mt-1 text-sm text-red-600"
                role="alert"
              >
                {errors.projectDetails}
              </p>
            )}
          </div>

          {/* Timeline Field */}
          <div>
            <label
              htmlFor="contact-timeline"
              className="block text-sm font-medium text-walnut-700 mb-1.5"
            >
              Project Timeline{' '}
              <span className="text-red-500" aria-hidden="true">
                *
              </span>
              <span className="sr-only">(required)</span>
            </label>
            <select
              id="contact-timeline"
              name="timeline"
              value={formData.timeline}
              onChange={handleInputChange}
              onBlur={handleBlur}
              required
              disabled={isSubmitting}
              aria-required="true"
              aria-invalid={touched.timeline && !!errors.timeline}
              aria-describedby={errors.timeline ? 'contact-timeline-error' : undefined}
              className={`input ${touched.timeline && errors.timeline ? 'input-error' : ''}`}
            >
              {timelineOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {touched.timeline && errors.timeline && (
              <p id="contact-timeline-error" className="mt-1.5 text-sm text-red-600" role="alert">
                {errors.timeline}
              </p>
            )}
          </div>

          {/* Contact Preferences Field */}
          <fieldset>
            <legend className="block text-sm font-medium text-walnut-700 mb-2">
              Preferred Contact Method{' '}
              <span className="text-red-500" aria-hidden="true">
                *
              </span>
              <span className="sr-only">(required, select at least one)</span>
            </legend>
            <div
              className="space-y-2"
              role="group"
              aria-describedby={
                errors.contactPreferences ? 'contact-contactPreferences-error' : undefined
              }
            >
              {contactPreferenceOptions.map((option) => (
                <label key={option.value} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    name="contactPreferences"
                    value={option.value}
                    checked={formData.contactPreferences.includes(option.value)}
                    onChange={handleCheckboxChange}
                    onBlur={handleCheckboxBlur}
                    disabled={isSubmitting}
                    className="w-4 h-4 rounded border-walnut-300 text-cedar-600 focus:ring-cedar-500 focus:ring-offset-0"
                  />
                  <span className="text-sm text-walnut-700 group-hover:text-walnut-900">
                    {option.label}
                  </span>
                </label>
              ))}
            </div>
            {touched.contactPreferences && errors.contactPreferences && (
              <p
                id="contact-contactPreferences-error"
                className="mt-2 text-sm text-red-600"
                role="alert"
              >
                {errors.contactPreferences}
              </p>
            )}
          </fieldset>

          {/* Submit Button */}
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            isLoading={isSubmitting}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Sending...' : 'Get Your Free Quote'}
          </Button>

          <p className="text-xs text-stone-500 text-center mt-4">
            By submitting this form, you agree to our{' '}
            <a href="#privacy" className="underline hover:text-cedar-600">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </form>
    );
  }
);

ContactForm.displayName = 'ContactForm';

export default ContactForm;
