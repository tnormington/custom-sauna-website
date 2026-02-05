'use client';

import { forwardRef, type HTMLAttributes } from 'react';
import { Heading } from './Heading';
import { Text } from './Text';
import { Section, type SectionBackground, type SectionPadding } from './Section';

export interface ProcessStep {
  /** Unique identifier */
  id: string;
  /** Step number */
  stepNumber: number;
  /** Step title */
  title: string;
  /** Short description */
  description: string;
  /** Detailed bullet points */
  details: string[];
  /** Icon type */
  icon: 'discuss' | 'design' | 'build';
}

export interface ProcessStepsProps extends HTMLAttributes<HTMLElement> {
  /** Section title */
  title?: string;
  /** Section subtitle */
  subtitle?: string;
  /** Custom steps array (optional - uses defaults if not provided) */
  steps?: ProcessStep[];
  /** Section background variant */
  background?: SectionBackground;
  /** Section padding */
  padding?: SectionPadding;
}

// Default process steps
const defaultSteps: ProcessStep[] = [
  {
    id: 'meet-discuss',
    stepNumber: 1,
    title: 'Meet & Discuss',
    description:
      'We start with an in-depth consultation to understand your vision, space, and requirements.',
    details: [
      'Site visit to assess your space and location',
      'Discussion of your sauna goals and preferences',
      'Review of size, capacity, and layout options',
      'Initial budget and timeline conversation',
      'Material and feature recommendations',
    ],
    icon: 'discuss',
  },
  {
    id: 'design-loops',
    stepNumber: 2,
    title: 'Design Loops',
    description:
      'Through collaborative design iterations, we refine every detail until your sauna is perfect.',
    details: [
      'Custom 3D design renderings of your sauna',
      'Material samples and finish selections',
      'Heater and ventilation system planning',
      'Electrical and installation requirements',
      'Revisions until you are completely satisfied',
    ],
    icon: 'design',
  },
  {
    id: 'finalize-build',
    stepNumber: 3,
    title: 'Finalize & Build',
    description:
      'Once the design is approved, our master craftsmen bring your custom sauna to life.',
    details: [
      'Final design sign-off and contract',
      'Premium material procurement',
      'Expert construction and assembly',
      'Professional installation and testing',
      'Walkthrough and care instructions',
    ],
    icon: 'build',
  },
];

// SVG Icons for each step type
const stepIcons: Record<ProcessStep['icon'], JSX.Element> = {
  discuss: (
    <svg
      className="w-8 h-8"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
      />
    </svg>
  ),
  design: (
    <svg
      className="w-8 h-8"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
      />
    </svg>
  ),
  build: (
    <svg
      className="w-8 h-8"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
      />
    </svg>
  ),
};

/**
 * ProcessSteps component displays the three-step sauna building process
 * with a timeline visualization and progression indicators.
 *
 * @example
 * ```tsx
 * <ProcessSteps
 *   title="Our Process"
 *   subtitle="From consultation to completion"
 *   background="secondary"
 * />
 * ```
 */
export const ProcessSteps = forwardRef<HTMLElement, ProcessStepsProps>(
  (
    {
      title = 'Our Process',
      subtitle = 'From the first conversation to the final build, we guide you through every step of creating your perfect custom sauna.',
      steps = defaultSteps,
      background = 'default',
      padding = 'lg',
      className = '',
      ...props
    },
    ref
  ) => {
    return (
      <Section
        ref={ref}
        background={background}
        padding={padding}
        containerSize="wide"
        className={className}
        {...props}
      >
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <Heading as="h2" size="xl" className="mb-4">
            {title}
          </Heading>
          <Text size="lg" color="secondary" className="max-w-3xl mx-auto" balance>
            {subtitle}
          </Text>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Desktop Timeline Line */}
          <div
            className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-cedar-200 via-cedar-400 to-cedar-200"
            aria-hidden="true"
          />

          {/* Steps Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6">
            {steps.map((step, index) => (
              <StepCard key={step.id} step={step} isLast={index === steps.length - 1} />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 lg:mt-16 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-4 bg-cedar-50 border border-cedar-200 rounded-xl">
            <div className="w-10 h-10 rounded-full bg-cedar-100 flex items-center justify-center">
              <svg
                className="w-5 h-5 text-cedar-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div className="text-left">
              <Text size="sm" weight="semibold" className="text-walnut-800">
                Typical Timeline
              </Text>
              <Text size="xs" color="secondary">
                4-8 weeks from consultation to completion
              </Text>
            </div>
          </div>
        </div>
      </Section>
    );
  }
);

ProcessSteps.displayName = 'ProcessSteps';

/**
 * Individual step card component with timeline indicator
 */
interface StepCardProps {
  step: ProcessStep;
  isLast: boolean;
}

function StepCard({ step, isLast }: StepCardProps) {
  return (
    <div className="relative flex flex-col">
      {/* Mobile Timeline Connector */}
      {!isLast && (
        <div
          className="lg:hidden absolute left-7 top-16 w-0.5 h-8 bg-gradient-to-b from-cedar-400 to-cedar-200"
          aria-hidden="true"
        />
      )}

      {/* Step Number Circle - Timeline Anchor */}
      <div className="relative z-10 mb-6">
        <div className="flex items-center gap-4 lg:flex-col lg:items-center">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cedar-500 to-ember-500 flex items-center justify-center text-cream-50 font-display font-bold text-xl shadow-warm-lg">
            {step.stepNumber}
          </div>
          <Heading as="h3" size="sm" className="text-walnut-800 lg:text-center lg:mt-4">
            {step.title}
          </Heading>
        </div>
      </div>

      {/* Card Content */}
      <div className="flex-1 bg-background rounded-2xl p-6 shadow-warm-md border border-cedar-100 transition-all duration-300 hover:shadow-warm-xl hover:-translate-y-1 ml-0 lg:ml-0">
        {/* Icon */}
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cedar-100 to-ember-100 flex items-center justify-center mb-4 text-cedar-600">
          {stepIcons[step.icon]}
        </div>

        {/* Description */}
        <Text size="sm" color="secondary" className="mb-5 leading-relaxed">
          {step.description}
        </Text>

        {/* Details List */}
        <ul className="space-y-2.5">
          {step.details.map((detail, index) => (
            <li key={index} className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-cedar-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg
                  className="w-3 h-3 text-cedar-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <Text size="sm" color="secondary" as="span" className="leading-snug">
                {detail}
              </Text>
            </li>
          ))}
        </ul>

        {/* Decorative element */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-cedar-50/50 to-transparent rounded-tr-2xl rounded-bl-full opacity-60 pointer-events-none" />
      </div>
    </div>
  );
}

export default ProcessSteps;
