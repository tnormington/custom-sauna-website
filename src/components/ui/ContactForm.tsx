'use client';

import { forwardRef, useState, type FormEvent, type HTMLAttributes } from 'react';
import { Button } from './Button';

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
  message: string;
}

const initialFormData: FormData = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

/**
 * Contact form component integrated with Formspree for form handling.
 * Includes success/error messaging and loading states.
 *
 * @example
 * ```tsx
 * <ContactForm formspreeId="your-formspree-id" />
 * ```
 */
export const ContactForm = forwardRef<HTMLFormElement, ContactFormProps>(
  ({ formspreeId, onSubmitSuccess, onSubmitError, className = '', ...props }, ref) => {
    const [formData, setFormData] = useState<FormData>(initialFormData);
    const [status, setStatus] = useState<FormStatus>('idle');
    const [errorMessage, setErrorMessage] = useState<string>('');

    const endpoint = formspreeId || process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();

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
          body: JSON.stringify(formData),
        });

        if (response.ok) {
          setStatus('success');
          setFormData(initialFormData);
          onSubmitSuccess?.();
        } else {
          const data = await response.json();
          throw new Error(data.error || 'Failed to submit form');
        }
      } catch (err) {
        setStatus('error');
        const error = err instanceof Error ? err : new Error('An unexpected error occurred');
        setErrorMessage(error.message);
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
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-medium text-walnut-700 mb-1.5"
            >
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="contact-name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              disabled={isSubmitting}
              className="input"
              placeholder="Your full name"
              autoComplete="name"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-medium text-walnut-700 mb-1.5"
            >
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="contact-email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              disabled={isSubmitting}
              className="input"
              placeholder="your@email.com"
              autoComplete="email"
            />
          </div>

          <div>
            <label
              htmlFor="contact-phone"
              className="block text-sm font-medium text-walnut-700 mb-1.5"
            >
              Phone
            </label>
            <input
              type="tel"
              id="contact-phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              disabled={isSubmitting}
              className="input"
              placeholder="(555) 123-4567"
              autoComplete="tel"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-sm font-medium text-walnut-700 mb-1.5"
            >
              Message <span className="text-red-500">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              required
              disabled={isSubmitting}
              rows={4}
              className="input min-h-[120px] resize-y"
              placeholder="Tell us about your project..."
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            isLoading={isSubmitting}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Sending...' : 'Send Message'}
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
