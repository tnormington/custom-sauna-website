'use client';

import { forwardRef, type HTMLAttributes } from 'react';
import Link from 'next/link';
import { OptimizedImage } from './OptimizedImage';
import { Heading } from './Heading';
import { Text } from './Text';
import { Button } from './Button';
import { Section } from './Section';

export interface FeaturedProject {
  /** Unique identifier for the project */
  id: string;
  /** Project title */
  title: string;
  /** Brief description of the project */
  description: string;
  /** Image source URL */
  imageSrc: string;
  /** Image alt text */
  imageAlt: string;
  /** Optional link to project details */
  href?: string;
}

export interface FeaturedProjectsProps extends HTMLAttributes<HTMLElement> {
  /** Section title */
  title?: string;
  /** Section subtitle/description */
  subtitle?: string;
  /** Array of featured projects (3-6 recommended) */
  projects: FeaturedProject[];
  /** Link to full gallery */
  galleryHref?: string;
  /** Text for the gallery link button */
  galleryLinkText?: string;
  /** Section background variant */
  background?: 'default' | 'secondary' | 'tertiary';
  /** Section padding */
  padding?: 'sm' | 'md' | 'lg' | 'xl';
}

/**
 * FeaturedProjects component displays a curated selection of project showcases
 * in a responsive grid layout with hover effects.
 *
 * @example
 * ```tsx
 * <FeaturedProjects
 *   title="Our Featured Work"
 *   subtitle="Discover our finest sauna builds"
 *   projects={[
 *     { id: '1', title: 'Mountain Retreat', description: '...', imageSrc: '...', imageAlt: '...' },
 *     // ...more projects
 *   ]}
 *   galleryHref="/gallery"
 * />
 * ```
 */
export const FeaturedProjects = forwardRef<HTMLElement, FeaturedProjectsProps>(
  (
    {
      title = 'Featured Projects',
      subtitle = 'Explore our finest handcrafted sauna builds',
      projects,
      galleryHref = '#gallery',
      galleryLinkText = 'View Full Gallery',
      background = 'secondary',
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
        <div className="text-center mb-12">
          <Heading as="h2" size="xl" className="mb-4">
            {title}
          </Heading>
          <Text size="lg" color="secondary" className="max-w-2xl mx-auto" balance>
            {subtitle}
          </Text>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Gallery Link */}
        {galleryHref && (
          <div className="text-center mt-12">
            <Button
              variant="outline"
              size="lg"
              // @ts-expect-error - Using as prop for link styling
              as="a"
              onClick={() => {
                window.location.href = galleryHref;
              }}
            >
              {galleryLinkText}
            </Button>
          </div>
        )}
      </Section>
    );
  }
);

FeaturedProjects.displayName = 'FeaturedProjects';

/**
 * Individual project card with hover effects
 */
interface ProjectCardProps {
  project: FeaturedProject;
}

function ProjectCard({ project }: ProjectCardProps) {
  const cardClassName =
    'group relative block overflow-hidden rounded-2xl bg-background shadow-warm-md transition-all duration-300 hover:shadow-warm-xl hover:-translate-y-1';

  const cardContent = (
    <>
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <OptimizedImage
          src={project.imageSrc}
          alt={project.imageAlt}
          fill
          sizes="card"
          quality="standard"
          placeholderColor="cedar"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-walnut-900/80 via-walnut-900/20 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80" />
      </div>

      {/* Content Overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-6 text-cream-50">
        <Heading
          as="h3"
          size="sm"
          className="text-cream-50 mb-2 transition-transform duration-300 group-hover:translate-y-0 translate-y-0"
        >
          {project.title}
        </Heading>
        <Text
          size="sm"
          className="text-cream-100/90 line-clamp-2 transition-opacity duration-300 opacity-80 group-hover:opacity-100"
        >
          {project.description}
        </Text>

        {/* Hover Indicator */}
        {project.href && (
          <div className="mt-3 flex items-center gap-2 text-cedar-300 opacity-0 transform translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
            <span className="text-sm font-medium">View Project</span>
            <svg
              className="w-4 h-4 transform transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </div>
        )}
      </div>
    </>
  );

  if (project.href) {
    return (
      <Link href={project.href} className={cardClassName}>
        {cardContent}
      </Link>
    );
  }

  return <div className={cardClassName}>{cardContent}</div>;
}

export default FeaturedProjects;
