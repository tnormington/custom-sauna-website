import Image from 'next/image';
import { Footer, Header, Section } from '@/components/ui';
import { ProcessSteps } from '@/components/ui/ProcessSteps';
import { generatePageMetadata, generateBreadcrumbSchema, generateFAQSchema } from '@/lib/seo';
import { JsonLdMultiple } from '@/components/seo';

export const metadata = generatePageMetadata({
  title: 'Our Process',
  description:
    'Learn about our three-step process for building your custom sauna: Meet & Discuss, Design Loops, and Finalize & Build. From consultation to completion.',
  path: '/process',
  keywords: ['sauna process', 'custom build', 'sauna construction', 'design process'],
});

// Timeline milestones with typical durations
const TIMELINE_MILESTONES = [
  {
    phase: 'Consultation',
    duration: '1-2 days',
    description: 'Initial meeting and site assessment',
  },
  {
    phase: 'Design',
    duration: '1-2 weeks',
    description: 'Custom design iterations and approvals',
  },
  {
    phase: 'Materials',
    duration: '1-2 weeks',
    description: 'Premium material sourcing and procurement',
  },
  {
    phase: 'Construction',
    duration: '2-3 weeks',
    description: 'Expert craftsmanship and assembly',
  },
  {
    phase: 'Installation',
    duration: '2-3 days',
    description: 'On-site installation and testing',
  },
];

// FAQ items about the process
const PROCESS_FAQS = [
  {
    question: 'How long does the entire process take?',
    answer:
      'From the initial consultation to completion, most projects take 4-8 weeks. The timeline depends on design complexity, material availability, and your specific requirements.',
  },
  {
    question: 'Can I make changes during the design phase?',
    answer:
      'Absolutely! Our Design Loops phase is specifically designed for collaboration. We encourage feedback and revisions until the design is exactly what you envision.',
  },
  {
    question: 'Do you handle all permits and inspections?',
    answer:
      'Yes, we manage all necessary permits and coordinate inspections as part of our comprehensive service. We ensure your sauna meets all local building codes and safety requirements.',
  },
  {
    question: 'What warranty do you provide?',
    answer:
      'We stand behind our craftsmanship with a comprehensive warranty covering structural elements, heater systems, and installation quality. Specific terms are discussed during the consultation.',
  },
];

// Arrow icon for decorative elements
const ArrowIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M17 8l4 4m0 0l-4 4m4-4H3"
    />
  </svg>
);

// Check icon for list items
const CheckIcon = () => (
  <svg
    className="w-5 h-5 text-cedar-600"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
  </svg>
);

const breadcrumbSchema = generateBreadcrumbSchema([
  { name: 'Home', url: '/' },
  { name: 'Our Process', url: '/process' },
]);

const faqSchema = generateFAQSchema(PROCESS_FAQS);

export default function ProcessPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <JsonLdMultiple data={[breadcrumbSchema, faqSchema]} />
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <Section padding="lg" background="secondary" className="pt-8 md:pt-12">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-cedar-600 font-medium mb-3 text-sm uppercase tracking-wider">
              How We Work
            </p>
            <h1 className="text-display-lg md:text-display-xl text-walnut-900 mb-4">
              Our{' '}
              <span className="bg-gradient-to-r from-cedar-400 to-ember-400 bg-clip-text text-transparent">
                Build Process
              </span>
            </h1>
            <p className="text-body-lg text-stone-600 mb-8">
              Every custom sauna begins with a conversation and ends with a masterpiece. Our proven
              three-step process ensures your vision becomes reality with precision, quality, and
              care.
            </p>

            {/* Quick Process Overview - Mobile Horizontal Scroll, Desktop Inline */}
            <div className="flex justify-center gap-2 md:gap-4 flex-wrap md:flex-nowrap">
              {['Meet & Discuss', 'Design Loops', 'Finalize & Build'].map((step, index) => (
                <div key={step} className="flex items-center gap-2 md:gap-4">
                  <div className="flex items-center gap-2 px-4 py-2 bg-cream-50 rounded-full border border-cedar-200">
                    <span className="w-6 h-6 rounded-full bg-cedar-500 text-cream-50 text-sm font-semibold flex items-center justify-center">
                      {index + 1}
                    </span>
                    <span className="text-sm font-medium text-walnut-800 whitespace-nowrap">
                      {step}
                    </span>
                  </div>
                  {index < 2 && (
                    <div className="hidden md:block text-cedar-400">
                      <ArrowIcon />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Main Process Steps Section */}
        <ProcessSteps
          id="process-steps"
          title="Three Steps to Your Dream Sauna"
          subtitle="We've refined our process over years of crafting custom saunas. Each step is designed to ensure your complete satisfaction and a sauna that exceeds your expectations."
          background="default"
          padding="lg"
        />

        {/* Timeline Section */}
        <Section padding="lg" background="secondary">
          <div className="text-center mb-10">
            <h2 className="text-display-sm text-walnut-900 mb-4">Project Timeline</h2>
            <p className="text-body-lg text-stone-600 max-w-2xl mx-auto">
              Understanding our typical timeline helps you plan accordingly. Each phase is carefully
              managed to ensure quality without unnecessary delays.
            </p>
          </div>

          {/* Timeline Visual */}
          <div className="relative max-w-4xl mx-auto">
            {/* Timeline Line */}
            <div
              className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cedar-400 via-cedar-500 to-ember-400 md:transform md:-translate-x-1/2"
              aria-hidden="true"
            />

            {/* Timeline Items */}
            <div className="space-y-8">
              {TIMELINE_MILESTONES.map((milestone, index) => (
                <div
                  key={milestone.phase}
                  className={`relative flex items-center gap-6 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-cedar-500 border-4 border-cream-50 shadow-warm md:transform md:-translate-x-1/2 z-10" />

                  {/* Content Card */}
                  <div
                    className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${
                      index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left'
                    }`}
                  >
                    <div className="bg-cream-50 rounded-xl p-5 shadow-warm-md border border-cedar-100 hover:shadow-warm-lg transition-shadow">
                      <div
                        className={`flex items-center gap-3 mb-2 ${
                          index % 2 === 0 ? 'md:flex-row-reverse' : ''
                        }`}
                      >
                        <span className="text-lg font-semibold text-walnut-800">
                          {milestone.phase}
                        </span>
                        <span className="px-2 py-0.5 text-xs font-medium bg-cedar-100 text-cedar-700 rounded-full">
                          {milestone.duration}
                        </span>
                      </div>
                      <p className="text-sm text-stone-600">{milestone.description}</p>
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block md:w-[calc(50%-2rem)]" />
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* What to Expect Section */}
        <Section padding="lg" background="default">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <h2 className="text-display-sm text-walnut-900 mb-6">What to Expect</h2>
              <p className="text-body-lg text-stone-600 mb-8">
                Working with Custom Sauna means a seamless, stress-free experience from start to
                finish. Here&apos;s what sets us apart:
              </p>

              <ul className="space-y-4">
                {[
                  'Dedicated project manager for clear communication',
                  'Regular updates and progress photos throughout',
                  'Flexible scheduling to minimize disruption',
                  'Clean and respectful work on your property',
                  'Thorough walkthrough and training upon completion',
                  'Ongoing support and maintenance guidance',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-cedar-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckIcon />
                    </div>
                    <span className="text-stone-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Image/Visual */}
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-warm-xl relative">
                <Image
                  src="https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=800&auto=format&fit=crop"
                  alt="Custom sauna construction in progress"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {/* Floating Stats Card */}
              <div className="absolute -bottom-6 -left-6 bg-cream-50 rounded-xl p-5 shadow-warm-lg border border-cedar-100">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cedar-500 to-ember-500 flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-cream-50"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-walnut-900">100%</p>
                    <p className="text-sm text-stone-600">Client Satisfaction</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* FAQ Section */}
        <Section padding="lg" background="secondary">
          <div className="text-center mb-10">
            <h2 className="text-display-sm text-walnut-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-body-md text-stone-600 max-w-2xl mx-auto">
              Have questions about our process? Here are answers to the most common inquiries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {PROCESS_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="bg-cream-50 rounded-xl p-6 shadow-warm-md border border-cedar-100"
              >
                <h3 className="text-lg font-semibold text-walnut-800 mb-3">{faq.question}</h3>
                <p className="text-stone-600 text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* CTA Section */}
        <Section
          padding="lg"
          background="default"
          className="bg-gradient-to-b from-walnut-100 to-cream-100"
        >
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-display-sm text-walnut-900 mb-4">Ready to Get Started?</h2>
            <p className="text-body-lg text-stone-600 mb-8">
              The first step is simple - reach out for a free consultation. Let&apos;s discuss your
              vision and create your dream sauna together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn btn-primary px-8 py-4 text-base">
                Schedule Consultation
              </a>
              <a href="/#featured-projects" className="btn btn-outline px-8 py-4 text-base">
                View Our Work
              </a>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
