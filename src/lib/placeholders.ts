import type { VideoContent } from './types';

/**
 * Create placeholder video content for design visualization
 * Uses placehold.co for consistent placeholder thumbnails
 */
export function createPlaceholderVideo(
  id: string,
  title: string,
  category: string,
  description?: string
): VideoContent {
  return {
    id: `placeholder-${id}`,
    title,
    description: description || `${title} - Coming soon from AHF Films`,
    thumbnail: {
      url: `https://placehold.co/600x400/1a1a1a/8B1538?text=${encodeURIComponent(title.substring(0, 20))}`,
      alt: title,
    },
    videoUrl: '#', // Placeholder - will be replaced with real YouTube URL
    category,
  };
}
