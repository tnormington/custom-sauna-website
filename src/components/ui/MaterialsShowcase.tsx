'use client';

import { forwardRef, type HTMLAttributes, useState } from 'react';
import Image from 'next/image';
import { Heading } from './Heading';
import { Text } from './Text';
import { Section, type SectionBackground, type SectionPadding } from './Section';

export interface MaterialFeature {
  /** Feature text */
  text: string;
}

export interface Material {
  /** Unique identifier */
  id: string;
  /** Material name */
  name: string;
  /** Category for tab grouping */
  category: 'wood' | 'heating';
  /** Short description */
  description: string;
  /** List of quality/durability benefits */
  features: MaterialFeature[];
  /** Image URL */
  image: string;
  /** Image alt text */
  imageAlt: string;
}

export interface MaterialsShowcaseProps extends HTMLAttributes<HTMLElement> {
  /** Section title */
  title?: string;
  /** Section subtitle */
  subtitle?: string;
  /** Custom materials array (optional - uses defaults if not provided) */
  materials?: Material[];
  /** Section background variant */
  background?: SectionBackground;
  /** Section padding */
  padding?: SectionPadding;
}

// Default materials data with quality and durability benefits
const defaultMaterials: Material[] = [
  {
    id: 'western-red-cedar',
    name: 'Western Red Cedar',
    category: 'wood',
    description:
      'The gold standard for sauna construction. Western Red Cedar is prized for its natural beauty, aromatic properties, and exceptional resistance to moisture, decay, and insects.',
    features: [
      { text: 'Naturally resistant to rot, decay, and insect damage' },
      { text: 'Low thermal conductivity - stays cool to the touch' },
      { text: 'Rich aromatic scent that enhances the sauna experience' },
      { text: 'Dimensional stability - minimal warping or shrinking' },
      { text: 'Beautiful grain patterns with warm reddish-brown tones' },
      { text: 'Sustainably harvested from managed forests' },
    ],
    image:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2070&auto=format&fit=crop',
    imageAlt: 'Close-up of premium Western Red Cedar wood grain',
  },
  {
    id: 'hemlock',
    name: 'Canadian Hemlock',
    category: 'wood',
    description:
      'A premium softwood choice known for its clean, light appearance and hypoallergenic properties. Hemlock is ideal for those who prefer a more subtle aesthetic or have sensitivity to aromatic woods.',
    features: [
      { text: 'Hypoallergenic - no strong natural oils or scents' },
      { text: 'Uniform, fine grain with minimal knots' },
      { text: 'Excellent heat resistance and low conductivity' },
      { text: 'Light cream color creates a bright, clean interior' },
      { text: 'Strong and durable with good structural integrity' },
      { text: 'More affordable than cedar without sacrificing quality' },
    ],
    image:
      'https://images.unsplash.com/photo-1541123603104-512919d6a96c?q=80&w=2070&auto=format&fit=crop',
    imageAlt: 'Premium Canadian Hemlock wood panels',
  },
  {
    id: 'electric-heaters',
    name: 'Electric Heaters',
    category: 'heating',
    description:
      'Modern electric sauna heaters offer precise temperature control, easy installation, and consistent performance. Perfect for residential use with minimal maintenance requirements.',
    features: [
      { text: 'Precise digital temperature controls' },
      { text: 'Quick heat-up times (20-40 minutes)' },
      { text: 'Low maintenance - no fuel storage or chimney needed' },
      { text: 'Safe for indoor and outdoor installations' },
      { text: 'Available in various power ratings for any sauna size' },
      { text: 'UL-listed and meets all safety standards' },
    ],
    image:
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop',
    imageAlt: 'Modern electric sauna heater with stones',
  },
  {
    id: 'wood-burning',
    name: 'Wood-Burning Stoves',
    category: 'heating',
    description:
      'Experience authentic Finnish sauna tradition with a wood-burning stove. The crackling fire and natural heat create an unmatched atmosphere and deeper, more penetrating warmth.',
    features: [
      { text: 'Authentic Finnish sauna experience' },
      { text: 'Soft, enveloping heat that penetrates deeply' },
      { text: 'No electricity required - perfect for off-grid locations' },
      { text: 'Beautiful ambiance from the fire glow' },
      { text: 'Higher temperatures possible (up to 220°F)' },
      { text: 'Cast iron construction for decades of durability' },
    ],
    image:
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?q=80&w=2070&auto=format&fit=crop',
    imageAlt: 'Traditional wood-burning sauna stove with fire',
  },
];

type TabCategory = 'all' | 'wood' | 'heating';

interface TabConfig {
  id: TabCategory;
  label: string;
}

const tabs: TabConfig[] = [
  { id: 'all', label: 'All Materials' },
  { id: 'wood', label: 'Premium Woods' },
  { id: 'heating', label: 'Heating Systems' },
];

/**
 * MaterialsShowcase component displays premium materials used in sauna construction
 * with tabbed navigation for different material categories.
 *
 * @example
 * ```tsx
 * <MaterialsShowcase
 *   title="Premium Materials"
 *   subtitle="Only the finest materials for your custom sauna"
 *   background="secondary"
 * />
 * ```
 */
export const MaterialsShowcase = forwardRef<HTMLElement, MaterialsShowcaseProps>(
  (
    {
      title = 'Premium Materials & Craftsmanship',
      subtitle = 'We source only the finest materials for your custom sauna. Each component is carefully selected for quality, durability, and the authentic sauna experience you deserve.',
      materials = defaultMaterials,
      background = 'secondary',
      padding = 'lg',
      className = '',
      ...props
    },
    ref
  ) => {
    const [activeTab, setActiveTab] = useState<TabCategory>('all');

    const filteredMaterials =
      activeTab === 'all' ? materials : materials.filter((m) => m.category === activeTab);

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
        <div className="text-center mb-10 lg:mb-14">
          <Heading as="h2" size="xl" className="mb-4">
            {title}
          </Heading>
          <Text size="lg" color="secondary" className="max-w-3xl mx-auto" balance>
            {subtitle}
          </Text>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-background rounded-full p-1.5 shadow-warm-md border border-cedar-100">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300
                  ${
                    activeTab === tab.id
                      ? 'bg-cedar-600 text-white shadow-warm-sm'
                      : 'text-walnut-600 hover:text-cedar-700 hover:bg-cedar-50'
                  }
                `}
                aria-pressed={activeTab === tab.id}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Materials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredMaterials.map((material) => (
            <MaterialCard key={material.id} material={material} />
          ))}
        </div>

        {/* Quality Guarantee Badge */}
        <div className="mt-12 lg:mt-16 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-cedar-50 to-ember-50 border border-cedar-200 rounded-2xl shadow-warm-sm">
            <div className="w-12 h-12 rounded-full bg-cedar-100 flex items-center justify-center flex-shrink-0">
              <svg
                className="w-6 h-6 text-cedar-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                />
              </svg>
            </div>
            <div className="text-left">
              <Text size="sm" weight="semibold" className="text-cedar-800">
                Quality Guarantee
              </Text>
              <Text size="xs" color="secondary" className="text-walnut-600">
                All materials backed by our lifetime craftsmanship warranty
              </Text>
            </div>
          </div>
        </div>
      </Section>
    );
  }
);

MaterialsShowcase.displayName = 'MaterialsShowcase';

/**
 * Individual material card component
 */
interface MaterialCardProps {
  material: Material;
}

function MaterialCard({ material }: MaterialCardProps) {
  return (
    <div className="group relative bg-background rounded-2xl overflow-hidden shadow-warm-md border border-cedar-100 transition-all duration-300 hover:shadow-warm-xl">
      {/* Image */}
      <div className="relative h-56 lg:h-64 overflow-hidden">
        <Image
          src={material.image}
          alt={material.imageAlt}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-walnut-900/60 via-transparent to-transparent" />

        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span
            className={`
            inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium
            ${
              material.category === 'wood'
                ? 'bg-forest-100 text-forest-800 border border-forest-200'
                : 'bg-ember-100 text-ember-800 border border-ember-200'
            }
          `}
          >
            {material.category === 'wood' ? (
              <>
                <svg
                  className="w-3.5 h-3.5 mr-1.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                  />
                </svg>
                Premium Wood
              </>
            ) : (
              <>
                <svg
                  className="w-3.5 h-3.5 mr-1.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z"
                  />
                </svg>
                Heating
              </>
            )}
          </span>
        </div>

        {/* Material Name Overlay */}
        <div className="absolute bottom-4 left-4 right-4">
          <Heading as="h3" size="sm" className="text-white drop-shadow-lg">
            {material.name}
          </Heading>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Description */}
        <Text size="sm" color="secondary" className="mb-5 leading-relaxed">
          {material.description}
        </Text>

        {/* Features List */}
        <div className="space-y-2.5">
          <Text size="xs" weight="semibold" className="text-walnut-700 uppercase tracking-wide">
            Quality Benefits
          </Text>
          <ul className="grid grid-cols-1 gap-2">
            {material.features.map((feature, index) => (
              <li key={index} className="flex items-start gap-2">
                <svg
                  className="w-4 h-4 text-cedar-500 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <Text size="xs" color="secondary" as="span">
                  {feature.text}
                </Text>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Decorative corner accent */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-cedar-100/30 to-transparent pointer-events-none" />
    </div>
  );
}

export default MaterialsShowcase;
