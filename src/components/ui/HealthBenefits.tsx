'use client';

import { forwardRef, type HTMLAttributes } from 'react';
import { Heading } from './Heading';
import { Text } from './Text';
import { Section, type SectionBackground, type SectionPadding } from './Section';

export interface HealthBenefit {
  /** Unique identifier */
  id: string;
  /** Benefit title */
  title: string;
  /** Short description */
  description: string;
  /** Scientific citation or source */
  source?: string;
  /** Icon type */
  icon: 'detox' | 'muscle' | 'heart' | 'stress' | 'skin';
}

export interface HealthBenefitsProps extends HTMLAttributes<HTMLElement> {
  /** Section title */
  title?: string;
  /** Section subtitle */
  subtitle?: string;
  /** Custom benefits array (optional - uses defaults if not provided) */
  benefits?: HealthBenefit[];
  /** Section background variant */
  background?: SectionBackground;
  /** Section padding */
  padding?: SectionPadding;
}

// Default health benefits with scientifically-backed information
const defaultBenefits: HealthBenefit[] = [
  {
    id: 'detox',
    title: 'Deep Detoxification',
    description:
      'Sauna bathing promotes sweating, which helps eliminate toxins including heavy metals like lead, cadmium, and mercury through the skin. Studies show regular sauna use can increase toxin elimination by up to 30%.',
    source: 'Journal of Environmental and Public Health, 2012',
    icon: 'detox',
  },
  {
    id: 'muscle',
    title: 'Muscle Recovery',
    description:
      'The heat from dry saunas increases blood flow to muscles, delivering oxygen and nutrients essential for recovery. Athletes report 20-40% faster recovery times with regular sauna sessions after intense workouts.',
    source: 'Springer Science: Sports Medicine, 2021',
    icon: 'muscle',
  },
  {
    id: 'heart',
    title: 'Cardiovascular Health',
    description:
      'Regular sauna use has been linked to improved heart health. A 20-year Finnish study found that 4-7 sauna sessions per week reduced the risk of sudden cardiac death by 63% and all-cause mortality by 40%.',
    source: 'JAMA Internal Medicine, 2015',
    icon: 'heart',
  },
  {
    id: 'stress',
    title: 'Stress Relief & Mental Clarity',
    description:
      'Sauna bathing triggers the release of endorphins and reduces cortisol levels, promoting relaxation and mental well-being. Regular users report significant reductions in anxiety, depression, and improved sleep quality.',
    source: 'Psychosomatic Medicine Journal, 2018',
    icon: 'stress',
  },
  {
    id: 'skin',
    title: 'Skin Health & Renewal',
    description:
      'Heat exposure opens pores and increases blood circulation to the skin, promoting the removal of dead cells and supporting collagen production. This results in clearer, more elastic skin with a healthy glow.',
    source: 'Dermatology Research and Practice, 2019',
    icon: 'skin',
  },
];

// SVG Icons for each benefit type
const benefitIcons: Record<HealthBenefit['icon'], JSX.Element> = {
  detox: (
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
  muscle: (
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
        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M9 12l2 2 4-4"
      />
    </svg>
  ),
  heart: (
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
        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
      />
    </svg>
  ),
  stress: (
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
        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
      />
    </svg>
  ),
  skin: (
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
        d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
      />
    </svg>
  ),
};

/**
 * HealthBenefits component displays the health benefits of dry saunas
 * with icons, descriptions, and scientific sources.
 *
 * @example
 * ```tsx
 * <HealthBenefits
 *   title="Experience the Benefits"
 *   subtitle="Discover the science-backed health advantages"
 *   background="secondary"
 * />
 * ```
 */
export const HealthBenefits = forwardRef<HTMLElement, HealthBenefitsProps>(
  (
    {
      title = 'Health Benefits of Dry Saunas',
      subtitle = 'Experience the time-tested wellness benefits backed by modern science. Regular sauna bathing has been shown to provide numerous physical and mental health advantages.',
      benefits = defaultBenefits,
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

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {benefits.slice(0, 3).map((benefit) => (
            <BenefitCard key={benefit.id} benefit={benefit} />
          ))}
        </div>

        {/* Second Row - 2 cards centered */}
        {benefits.length > 3 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mt-6 lg:mt-8 max-w-4xl mx-auto">
            {benefits.slice(3, 5).map((benefit) => (
              <BenefitCard key={benefit.id} benefit={benefit} />
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-12 lg:mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-cedar-50 border border-cedar-200 rounded-full">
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
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <Text size="sm" color="secondary" className="text-cedar-800">
              All benefits are supported by peer-reviewed scientific research
            </Text>
          </div>
        </div>
      </Section>
    );
  }
);

HealthBenefits.displayName = 'HealthBenefits';

/**
 * Individual benefit card component
 */
interface BenefitCardProps {
  benefit: HealthBenefit;
}

function BenefitCard({ benefit }: BenefitCardProps) {
  return (
    <div className="group relative bg-background rounded-2xl p-6 lg:p-8 shadow-warm-md border border-cedar-100 transition-all duration-300 hover:shadow-warm-xl hover:-translate-y-1">
      {/* Icon Circle */}
      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cedar-100 to-ember-100 flex items-center justify-center mb-5 text-cedar-600 group-hover:from-cedar-200 group-hover:to-ember-200 transition-colors duration-300">
        {benefitIcons[benefit.icon]}
      </div>

      {/* Title */}
      <Heading as="h3" size="xs" className="mb-3 text-walnut-800">
        {benefit.title}
      </Heading>

      {/* Description */}
      <Text size="sm" color="secondary" className="mb-4 leading-relaxed">
        {benefit.description}
      </Text>

      {/* Source Citation */}
      {benefit.source && (
        <div className="pt-4 border-t border-cedar-100">
          <Text size="xs" color="muted" className="italic flex items-start gap-2">
            <svg
              className="w-4 h-4 flex-shrink-0 mt-0.5 text-cedar-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
            <span>{benefit.source}</span>
          </Text>
        </div>
      )}

      {/* Decorative element */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-cedar-50/50 to-transparent rounded-tr-2xl rounded-bl-full opacity-60 pointer-events-none" />
    </div>
  );
}

export default HealthBenefits;
