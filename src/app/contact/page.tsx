import { Footer, Header, ContactForm, Section } from '@/components/ui';
import { generatePageMetadata, generateBreadcrumbSchema, generateFAQSchema } from '@/lib/seo';
import { JsonLdMultiple } from '@/components/seo';

export const metadata = generatePageMetadata({
  title: 'Contact Us',
  description:
    'Get in touch with Custom Sauna Co. for your custom sauna project. Free consultations and personalized quotes. Serving Dover, NH and the Seacoast region.',
  path: '/contact',
  keywords: ['contact', 'quote', 'consultation', 'sauna quote', 'free estimate'],
});

// Contact information constants
const CONTACT_INFO = {
  phone: '(603) 555-0123',
  email: 'info@customsauna.com',
  address: 'Dover, NH 03820',
  hours: [
    { days: 'Monday - Friday', time: '8:00 AM - 6:00 PM' },
    { days: 'Saturday', time: '9:00 AM - 4:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
};

// Service areas list
const SERVICE_AREAS = [
  { name: 'Dover', state: 'NH', primary: true },
  { name: 'Portsmouth', state: 'NH', primary: false },
  { name: 'Rochester', state: 'NH', primary: false },
  { name: 'Durham', state: 'NH', primary: false },
  { name: 'Exeter', state: 'NH', primary: false },
  { name: 'Hampton', state: 'NH', primary: false },
  { name: 'Newmarket', state: 'NH', primary: false },
  { name: 'Somersworth', state: 'NH', primary: false },
  { name: 'Stratham', state: 'NH', primary: false },
  { name: 'Rye', state: 'NH', primary: false },
  { name: 'Newington', state: 'NH', primary: false },
  { name: 'Greenland', state: 'NH', primary: false },
  { name: 'Kittery', state: 'ME', primary: false },
  { name: 'York', state: 'ME', primary: false },
  { name: 'Ogunquit', state: 'ME', primary: false },
];

// SVG Icons
const PhoneIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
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
    width="24"
    height="24"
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
    width="24"
    height="24"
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

const ClockIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

interface ContactInfoItemProps {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}

const ContactInfoItem = ({ icon, title, children }: ContactInfoItemProps) => (
  <div className="flex items-start gap-4">
    <div className="w-12 h-12 rounded-full bg-cedar-100 flex items-center justify-center flex-shrink-0 text-cedar-600">
      {icon}
    </div>
    <div>
      <h3 className="font-semibold text-walnut-800 text-lg">{title}</h3>
      <div className="text-stone-600 mt-1">{children}</div>
    </div>
  </div>
);

// Contact page FAQs
const CONTACT_FAQS = [
  {
    question: 'How do I get a quote for a custom sauna?',
    answer:
      'Simply fill out our contact form, call us at (603) 555-0123, or email info@customsauna.com. We offer free consultations where we discuss your vision, assess your space, and provide a detailed quote.',
  },
  {
    question: 'Do you offer free consultations?',
    answer:
      'Yes! We provide free initial consultations for all potential projects. This includes a discussion of your needs, site assessment, and preliminary design ideas.',
  },
  {
    question: 'What is your service area?',
    answer:
      'We serve Dover, NH and the greater Seacoast region, including Portsmouth, Rochester, Durham, Exeter, Hampton, and surrounding communities. We also serve parts of southern Maine including Kittery, York, and Ogunquit.',
  },
  {
    question: 'What are your business hours?',
    answer:
      'We are open Monday through Friday from 8:00 AM to 6:00 PM, and Saturday from 9:00 AM to 4:00 PM. We are closed on Sundays.',
  },
];

const breadcrumbSchema = generateBreadcrumbSchema([
  { name: 'Home', url: '/' },
  { name: 'Contact', url: '/contact' },
]);

const faqSchema = generateFAQSchema(CONTACT_FAQS);

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <JsonLdMultiple data={[breadcrumbSchema, faqSchema]} />
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <Section padding="lg" background="secondary" className="pt-8 md:pt-12">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-display-lg md:text-display-xl text-walnut-900 mb-4">
              Get In Touch
            </h1>
            <p className="text-body-lg text-stone-600">
              Ready to start your custom sauna project? We&apos;d love to hear from you. Contact us
              for a free consultation and personalized quote.
            </p>
          </div>
        </Section>

        {/* Contact Form & Info Section */}
        <Section padding="lg" background="default">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Contact Information */}
            <div className="order-2 lg:order-1">
              <h2 className="text-display-sm text-walnut-900 mb-8">Contact Information</h2>

              <div className="space-y-8">
                {/* Phone */}
                <ContactInfoItem icon={<PhoneIcon />} title="Phone">
                  <a
                    href={`tel:${CONTACT_INFO.phone.replace(/[^0-9+]/g, '')}`}
                    className="hover:text-cedar-600 transition-colors"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </ContactInfoItem>

                {/* Email */}
                <ContactInfoItem icon={<EmailIcon />} title="Email">
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="hover:text-cedar-600 transition-colors"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </ContactInfoItem>

                {/* Address */}
                <ContactInfoItem icon={<MapPinIcon />} title="Location">
                  <p>{CONTACT_INFO.address}</p>
                  <p className="text-sm text-stone-500 mt-1">Serving the Seacoast Region</p>
                </ContactInfoItem>

                {/* Business Hours */}
                <ContactInfoItem icon={<ClockIcon />} title="Business Hours">
                  <div className="space-y-1">
                    {CONTACT_INFO.hours.map((schedule) => (
                      <div key={schedule.days} className="flex justify-between gap-4">
                        <span className="text-stone-600">{schedule.days}</span>
                        <span className="font-medium text-walnut-800">{schedule.time}</span>
                      </div>
                    ))}
                  </div>
                </ContactInfoItem>
              </div>
            </div>

            {/* Contact Form */}
            <div className="order-1 lg:order-2">
              <h2 className="text-display-sm text-walnut-900 mb-6">Send Us a Message</h2>
              <ContactForm />
            </div>
          </div>
        </Section>

        {/* Service Areas Section */}
        <Section padding="lg" background="secondary">
          <div className="text-center mb-10">
            <h2 className="text-display-sm text-walnut-900 mb-4">Service Areas</h2>
            <p className="text-body-lg text-stone-600 max-w-2xl mx-auto">
              We proudly serve Dover, NH and the surrounding Seacoast communities. Our team provides
              custom sauna design, construction, and installation throughout the region.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {SERVICE_AREAS.map((area) => (
              <div
                key={`${area.name}-${area.state}`}
                className={`rounded-lg p-4 text-center transition-all ${
                  area.primary
                    ? 'bg-cedar-100 border-2 border-cedar-400'
                    : 'bg-cream-50 border border-walnut-200 hover:border-cedar-300 hover:bg-cedar-50'
                }`}
              >
                <span
                  className={`font-medium ${area.primary ? 'text-cedar-700' : 'text-walnut-700'}`}
                >
                  {area.name}
                </span>
                <span className="text-stone-500 text-sm ml-1">{area.state}</span>
              </div>
            ))}
          </div>

          <p className="text-center text-stone-500 text-sm mt-6">
            Don&apos;t see your area? Contact us - we may still be able to help!
          </p>
        </Section>

        {/* Google Maps Section */}
        <Section padding="lg" background="default">
          <div className="text-center mb-8">
            <h2 className="text-display-sm text-walnut-900 mb-4">Find Us</h2>
            <p className="text-body-md text-stone-600">
              Located in Dover, NH - serving the entire Seacoast region
            </p>
          </div>

          <div className="rounded-xl overflow-hidden shadow-warm-lg border border-walnut-200">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d92812.82082095!2d-70.95680774021484!3d43.19799849999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e2a0789cdd16a9%3A0x3f9f2b2a3e4e1f8b!2sDover%2C%20NH!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Map showing Dover, NH service area"
              className="w-full"
            />
          </div>

          <div className="mt-8 text-center">
            <a
              href="https://www.google.com/maps/place/Dover,+NH"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-cedar-600 hover:text-cedar-700 font-medium transition-colors"
            >
              <MapPinIcon />
              <span>Get Directions</span>
            </a>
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
              Whether you have questions about our services, want to discuss your dream sauna, or
              are ready to get a quote, we&apos;re here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`tel:${CONTACT_INFO.phone.replace(/[^0-9+]/g, '')}`}
                className="btn btn-primary px-8 py-3"
              >
                Call Us Now
              </a>
              <a href="#contact-form" className="btn btn-outline px-8 py-3">
                Send a Message
              </a>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
