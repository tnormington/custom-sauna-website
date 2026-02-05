import type { FeaturedProject } from '@/components/ui/FeaturedProjects';

/**
 * Sample featured projects data showcasing the best sauna builds.
 * Replace with actual project data and images.
 */
export const featuredProjects: FeaturedProject[] = [
  {
    id: 'mountain-retreat',
    title: 'Mountain Retreat Sauna',
    description:
      'A stunning cedar cabin sauna nestled in the Colorado mountains, featuring panoramic windows and a traditional wood-burning stove.',
    imageSrc:
      'https://images.unsplash.com/photo-1612390151377-82ee3ee14cfa?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Cedar sauna cabin with mountain views through panoramic windows',
    href: '#gallery',
  },
  {
    id: 'lakeside-barrel',
    title: 'Lakeside Barrel Sauna',
    description:
      'Classic barrel sauna positioned on a private dock, perfect for year-round lakeside relaxation with easy cold plunge access.',
    imageSrc:
      'https://images.unsplash.com/photo-1595844730298-b960ff98fee0?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Traditional barrel sauna on a wooden dock by a serene lake',
    href: '#gallery',
  },
  {
    id: 'modern-backyard',
    title: 'Modern Backyard Oasis',
    description:
      'Contemporary design meets Finnish tradition in this sleek backyard sauna with minimalist cedar interior and smart temperature controls.',
    imageSrc:
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Modern sauna with clean lines and warm cedar wood interior',
    href: '#gallery',
  },
  {
    id: 'forest-cabin',
    title: 'Forest Cabin Retreat',
    description:
      'Rustic yet refined, this woodland sauna features hand-hewn logs and a green roof that blends seamlessly with the surrounding forest.',
    imageSrc:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Rustic log sauna cabin surrounded by tall pine trees',
    href: '#gallery',
  },
  {
    id: 'spa-luxury',
    title: 'Private Spa Suite',
    description:
      'An elegant indoor sauna room designed for a luxury home spa, featuring custom lighting, heated bench seats, and Himalayan salt walls.',
    imageSrc:
      'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Luxurious indoor sauna with ambient lighting and premium finishes',
    href: '#gallery',
  },
  {
    id: 'nordic-traditional',
    title: 'Nordic Traditional Build',
    description:
      'Authentic Finnish design with premium thermally modified wood, traditional löyly stove, and a covered relaxation deck.',
    imageSrc:
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?q=80&w=800&auto=format&fit=crop',
    imageAlt: 'Traditional Nordic sauna with wooden deck and natural surroundings',
    href: '#gallery',
  },
];

/**
 * Get a subset of featured projects for display
 * @param count Number of projects to return (default: 6)
 */
export function getFeaturedProjects(count: number = 6): FeaturedProject[] {
  return featuredProjects.slice(0, count);
}
