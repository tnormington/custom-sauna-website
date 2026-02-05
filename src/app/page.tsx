import {
  Footer,
  Header,
  Hero,
  FeaturedProjects,
  ContactForm,
  HealthBenefits,
  MaterialsShowcase,
} from '@/components/ui';
import { getFeaturedProjects } from '@/data/featured-projects';
import {
  generateServiceSchema,
  generateFAQSchema,
  generateAllProductSchemas,
} from '@/lib/seo';
import { JsonLdMultiple } from '@/components/seo';

// Generate service schema for the home page
const serviceSchema = generateServiceSchema({
  name: 'Custom Outdoor Sauna Construction',
  description:
    'Professional custom outdoor dry sauna design, construction, and installation services. Handcrafted with premium western red cedar for authentic Finnish sauna experience.',
  image:
    'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop',
});

// Home page FAQs
const HOME_FAQS = [
  {
    question: 'What type of saunas do you build?',
    answer:
      'We specialize in custom outdoor dry saunas, including traditional Finnish-style saunas, barrel saunas, and fully custom designs. All our saunas are handcrafted using premium western red cedar.',
  },
  {
    question: 'How much does a custom sauna cost?',
    answer:
      'Our custom saunas typically range from $8,000 to $50,000 depending on size, design complexity, and features. We offer free consultations to provide accurate quotes based on your specific requirements.',
  },
  {
    question: 'What areas do you serve?',
    answer:
      'We proudly serve Dover, NH and the entire Seacoast region, including Portsmouth, Rochester, Exeter, Hampton, and surrounding communities in New Hampshire and southern Maine.',
  },
  {
    question: 'How long does it take to build a custom sauna?',
    answer:
      'Most projects take 4-8 weeks from initial consultation to completion. This includes design, material sourcing, construction, and professional installation.',
  },
];

const faqSchema = generateFAQSchema(HOME_FAQS);
const productSchemas = generateAllProductSchemas();

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <JsonLdMultiple data={[serviceSchema, faqSchema, ...productSchemas]} />
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero
          id="home"
          headline={
            <>
              Handcrafted{' '}
              <span className="bg-gradient-to-r from-cedar-400 to-ember-400 bg-clip-text text-transparent">
                Outdoor Dry Saunas
              </span>
            </>
          }
          subtext="Experience the authentic warmth of Finnish craftsmanship. Our custom-built outdoor saunas bring the tradition of wellness to your backyard, built with naturally sourced cedar and designed to last generations."
          primaryCta={{ label: 'Get Your Free Quote', href: '/contact' }}
          secondaryCta={{ label: 'View Our Work', href: '#gallery' }}
          backgroundImage="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop"
          backgroundAlt="Beautiful outdoor wooden sauna in a natural forest setting"
          overlayOpacity={60}
          minHeight="large"
        />

        {/* Featured Projects Section */}
        <FeaturedProjects
          id="featured-projects"
          title="Our Finest Builds"
          subtitle="Explore a selection of our handcrafted saunas, each designed with precision and built to last generations."
          projects={getFeaturedProjects(6)}
          galleryHref="#gallery"
          galleryLinkText="View Full Gallery"
          background="secondary"
          padding="lg"
        />

        {/* Health Benefits Section */}
        <HealthBenefits
          id="health-benefits"
          title="Transform Your Well-Being"
          subtitle="Discover the science-backed health benefits of regular dry sauna use. From cardiovascular improvements to stress relief, our handcrafted saunas deliver authentic Finnish wellness to your home."
          background="default"
          padding="lg"
        />

        {/* Materials Showcase Section */}
        <MaterialsShowcase
          id="materials"
          title="Premium Materials & Craftsmanship"
          subtitle="We source only the finest materials for your custom sauna. Each component is carefully selected for quality, durability, and the authentic sauna experience you deserve."
          background="secondary"
          padding="lg"
        />

        {/* Color Palette Demo */}
        <section id="products" className="section-padding">
          <div className="container-wide">
            <h2 className="text-display-sm mb-8">Design System Colors</h2>

            {/* Cedar Colors */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4 text-walnut-800">Cedar (Primary)</h3>
              <div className="flex flex-wrap gap-2">
                <div
                  className="w-20 h-20 rounded-lg bg-cedar-50 shadow-warm-sm"
                  title="cedar-50"
                ></div>
                <div className="w-20 h-20 rounded-lg bg-cedar-100" title="cedar-100"></div>
                <div className="w-20 h-20 rounded-lg bg-cedar-200" title="cedar-200"></div>
                <div className="w-20 h-20 rounded-lg bg-cedar-300" title="cedar-300"></div>
                <div className="w-20 h-20 rounded-lg bg-cedar-400" title="cedar-400"></div>
                <div className="w-20 h-20 rounded-lg bg-cedar-500" title="cedar-500"></div>
                <div className="w-20 h-20 rounded-lg bg-cedar-600" title="cedar-600"></div>
                <div className="w-20 h-20 rounded-lg bg-cedar-700" title="cedar-700"></div>
                <div className="w-20 h-20 rounded-lg bg-cedar-800" title="cedar-800"></div>
                <div className="w-20 h-20 rounded-lg bg-cedar-900" title="cedar-900"></div>
                <div className="w-20 h-20 rounded-lg bg-cedar-950" title="cedar-950"></div>
              </div>
            </div>

            {/* Walnut Colors */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4 text-walnut-800">Walnut (Secondary)</h3>
              <div className="flex flex-wrap gap-2">
                <div
                  className="w-20 h-20 rounded-lg bg-walnut-50 shadow-warm-sm"
                  title="walnut-50"
                ></div>
                <div className="w-20 h-20 rounded-lg bg-walnut-100" title="walnut-100"></div>
                <div className="w-20 h-20 rounded-lg bg-walnut-200" title="walnut-200"></div>
                <div className="w-20 h-20 rounded-lg bg-walnut-300" title="walnut-300"></div>
                <div className="w-20 h-20 rounded-lg bg-walnut-400" title="walnut-400"></div>
                <div className="w-20 h-20 rounded-lg bg-walnut-500" title="walnut-500"></div>
                <div className="w-20 h-20 rounded-lg bg-walnut-600" title="walnut-600"></div>
                <div className="w-20 h-20 rounded-lg bg-walnut-700" title="walnut-700"></div>
                <div className="w-20 h-20 rounded-lg bg-walnut-800" title="walnut-800"></div>
                <div className="w-20 h-20 rounded-lg bg-walnut-900" title="walnut-900"></div>
                <div className="w-20 h-20 rounded-lg bg-walnut-950" title="walnut-950"></div>
              </div>
            </div>

            {/* Ember Colors */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4 text-walnut-800">Ember (Accent)</h3>
              <div className="flex flex-wrap gap-2">
                <div
                  className="w-20 h-20 rounded-lg bg-ember-50 shadow-warm-sm"
                  title="ember-50"
                ></div>
                <div className="w-20 h-20 rounded-lg bg-ember-100" title="ember-100"></div>
                <div className="w-20 h-20 rounded-lg bg-ember-200" title="ember-200"></div>
                <div className="w-20 h-20 rounded-lg bg-ember-300" title="ember-300"></div>
                <div className="w-20 h-20 rounded-lg bg-ember-400" title="ember-400"></div>
                <div className="w-20 h-20 rounded-lg bg-ember-500" title="ember-500"></div>
                <div className="w-20 h-20 rounded-lg bg-ember-600" title="ember-600"></div>
                <div className="w-20 h-20 rounded-lg bg-ember-700" title="ember-700"></div>
                <div className="w-20 h-20 rounded-lg bg-ember-800" title="ember-800"></div>
                <div className="w-20 h-20 rounded-lg bg-ember-900" title="ember-900"></div>
                <div className="w-20 h-20 rounded-lg bg-ember-950" title="ember-950"></div>
              </div>
            </div>

            {/* Forest Colors */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4 text-walnut-800">Forest (Nature)</h3>
              <div className="flex flex-wrap gap-2">
                <div
                  className="w-20 h-20 rounded-lg bg-forest-50 shadow-warm-sm"
                  title="forest-50"
                ></div>
                <div className="w-20 h-20 rounded-lg bg-forest-100" title="forest-100"></div>
                <div className="w-20 h-20 rounded-lg bg-forest-200" title="forest-200"></div>
                <div className="w-20 h-20 rounded-lg bg-forest-300" title="forest-300"></div>
                <div className="w-20 h-20 rounded-lg bg-forest-400" title="forest-400"></div>
                <div className="w-20 h-20 rounded-lg bg-forest-500" title="forest-500"></div>
                <div className="w-20 h-20 rounded-lg bg-forest-600" title="forest-600"></div>
                <div className="w-20 h-20 rounded-lg bg-forest-700" title="forest-700"></div>
                <div className="w-20 h-20 rounded-lg bg-forest-800" title="forest-800"></div>
                <div className="w-20 h-20 rounded-lg bg-forest-900" title="forest-900"></div>
                <div className="w-20 h-20 rounded-lg bg-forest-950" title="forest-950"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Typography Demo */}
        <section id="gallery" className="section-padding bg-cream-100">
          <div className="container-wide">
            <h2 className="text-display-sm mb-8">Typography Scale</h2>
            <div className="space-y-4">
              <p className="text-display-2xl">Display 2XL (4.5rem)</p>
              <p className="text-display-xl">Display XL (3.75rem)</p>
              <p className="text-display-lg">Display LG (3rem)</p>
              <p className="text-display-md">Display MD (2.25rem)</p>
              <p className="text-display-sm">Display SM (1.875rem)</p>
              <p className="text-body-xl text-stone-600">Body XL (1.25rem)</p>
              <p className="text-body-lg text-stone-600">Body LG (1.125rem)</p>
              <p className="text-body-md text-stone-600">Body MD (1rem)</p>
              <p className="text-body-sm text-stone-500">Body SM (0.875rem)</p>
              <p className="text-body-xs text-stone-500">Body XS (0.75rem)</p>
            </div>
          </div>
        </section>

        {/* Components Demo */}
        <section id="about" className="section-padding">
          <div className="container-wide">
            <h2 className="text-display-sm mb-8">Components</h2>

            {/* Buttons */}
            <div className="mb-12">
              <h3 className="text-xl font-semibold mb-4 text-walnut-800">Buttons</h3>
              <div className="flex flex-wrap gap-4">
                <button className="btn btn-primary">Primary</button>
                <button className="btn btn-secondary">Secondary</button>
                <button className="btn btn-outline">Outline</button>
                <button className="btn btn-ghost">Ghost</button>
                <button className="btn btn-primary" disabled>
                  Disabled
                </button>
              </div>
            </div>

            {/* Cards */}
            <div className="mb-12">
              <h3 className="text-xl font-semibold mb-4 text-walnut-800">Cards</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card card-hover p-6">
                  <h4 className="text-lg font-semibold mb-2">Cedar Sauna</h4>
                  <p className="text-body-sm text-muted-foreground">
                    Premium western red cedar construction with natural aromatics.
                  </p>
                </div>
                <div className="card card-hover p-6">
                  <h4 className="text-lg font-semibold mb-2">Barrel Sauna</h4>
                  <p className="text-body-sm text-muted-foreground">
                    Traditional barrel design with efficient heat circulation.
                  </p>
                </div>
                <div className="card card-hover p-6">
                  <h4 className="text-lg font-semibold mb-2">Custom Build</h4>
                  <p className="text-body-sm text-muted-foreground">
                    Fully customized sauna tailored to your exact specifications.
                  </p>
                </div>
              </div>
            </div>

            {/* Inputs */}
            <div className="mb-12">
              <h3 className="text-xl font-semibold mb-4 text-walnut-800">Form Inputs</h3>
              <div className="max-w-md space-y-4">
                <input type="text" className="input" placeholder="Enter your name" />
                <input type="email" className="input" placeholder="Enter your email" />
                <textarea className="input min-h-[100px]" placeholder="Your message"></textarea>
              </div>
            </div>

            {/* Shadows */}
            <div className="mb-12">
              <h3 className="text-xl font-semibold mb-4 text-walnut-800">Warm Shadows</h3>
              <div className="flex flex-wrap gap-8">
                <div className="w-24 h-24 bg-cream-50 rounded-xl shadow-warm-sm flex items-center justify-center text-body-xs text-stone-500">
                  SM
                </div>
                <div className="w-24 h-24 bg-cream-50 rounded-xl shadow-warm flex items-center justify-center text-body-xs text-stone-500">
                  Base
                </div>
                <div className="w-24 h-24 bg-cream-50 rounded-xl shadow-warm-md flex items-center justify-center text-body-xs text-stone-500">
                  MD
                </div>
                <div className="w-24 h-24 bg-cream-50 rounded-xl shadow-warm-lg flex items-center justify-center text-body-xs text-stone-500">
                  LG
                </div>
                <div className="w-24 h-24 bg-cream-50 rounded-xl shadow-warm-xl flex items-center justify-center text-body-xs text-stone-500">
                  XL
                </div>
                <div className="w-24 h-24 bg-cream-50 rounded-xl shadow-warm-2xl flex items-center justify-center text-body-xs text-stone-500">
                  2XL
                </div>
              </div>
            </div>

            {/* Animations */}
            <div>
              <h3 className="text-xl font-semibold mb-4 text-walnut-800">Animations</h3>
              <div className="flex flex-wrap gap-4">
                <div className="w-24 h-24 bg-cedar-500 rounded-xl animate-warm-pulse flex items-center justify-center text-cream-50 text-body-xs">
                  Glow
                </div>
                <div className="w-24 h-24 bg-walnut-500 rounded-xl animate-fade-in flex items-center justify-center text-cream-50 text-body-xs">
                  Fade In
                </div>
                <div className="w-24 h-24 bg-ember-500 rounded-xl animate-scale-in flex items-center justify-center text-cream-50 text-body-xs">
                  Scale In
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="section-padding bg-gradient-to-b from-cream-100 to-walnut-100"
        >
          <div className="container-wide">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Contact Info */}
              <div>
                <h2 className="text-display-md mb-4">Get Your Custom Quote</h2>
                <p className="text-body-lg text-stone-600 mb-8">
                  Ready to experience the warmth of a handcrafted sauna? Contact us today for a free
                  consultation and personalized quote.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-cedar-100 flex items-center justify-center flex-shrink-0">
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
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-walnut-800">Phone</h3>
                      <a href="tel:+16035550123" className="text-stone-600 hover:text-cedar-600">
                        (603) 555-0123
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-cedar-100 flex items-center justify-center flex-shrink-0">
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
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-walnut-800">Email</h3>
                      <a
                        href="mailto:info@customsauna.com"
                        className="text-stone-600 hover:text-cedar-600"
                      >
                        info@customsauna.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-cedar-100 flex items-center justify-center flex-shrink-0">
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
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-walnut-800">Location</h3>
                      <p className="text-stone-600">Dover, NH 03820</p>
                      <p className="text-sm text-stone-500">Serving the Seacoast Region</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
