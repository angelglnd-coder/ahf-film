import type { Category, VideoContent } from './types';
import { extractYouTubeId, getYouTubeThumbnail } from './youtube';
import { createPlaceholderVideo } from './placeholders';

/**
 * Create a video content object from YouTube URL
 * @param title - Video title
 * @param youtubeUrl - Full YouTube URL (e.g., https://www.youtube.com/watch?v=VIDEO_ID)
 * @param category - Category slug
 * @param description - Optional custom description
 */
const createVideo = (
  title: string,
  youtubeUrl: string,
  category: string,
  description?: string
): VideoContent => {
  const videoId = extractYouTubeId(youtubeUrl);

  if (!videoId) {
    console.error(`Invalid YouTube URL: ${youtubeUrl}`);
    // Fallback to placeholder
    return {
      id: `placeholder-${Date.now()}`,
      title,
      description: description || `${title} - Powerful advocacy content from AHF Films`,
      thumbnail: {
        url: `https://placehold.co/600x400/1a1a1a/8B1538?text=${encodeURIComponent(title.substring(0, 20))}`,
        alt: title,
      },
      videoUrl: youtubeUrl,
      category,
    };
  }

  return {
    id: videoId,
    title,
    description: description || `${title} - Powerful advocacy content from AHF Films`,
    thumbnail: {
      url: getYouTubeThumbnail(videoId, 'maxresdefault'),
      alt: title,
    },
    videoUrl: youtubeUrl,
    category,
  };
};

export const categories: Category[] = [
  {
    id: 'history-advocacy',
    name: 'History & Advocacy',
    slug: 'history-advocacy',
    order: 1,
    description: 'Documenting our journey and advocacy efforts',
    videos: [
      createVideo(
        '2025 World AIDS Day Global Recap',
        'https://www.youtube.com/watch?v=_o4mZCnIgbY',
        'history-advocacy',
        'A comprehensive look at World AIDS Day 2025 events and advocacy efforts around the globe.'
      ),
      createPlaceholderVideo('h1', 'Campaign Stories', 'history-advocacy', 'Documenting our advocacy campaigns and their impact'),
      createPlaceholderVideo('h2', 'Global Outreach Programs', 'history-advocacy', 'AHF\'s worldwide health initiatives'),
      createPlaceholderVideo('h3', 'Community Impact', 'history-advocacy', 'Real stories of change in communities we serve'),
      createPlaceholderVideo('h4', 'Healthcare for All', 'history-advocacy', 'Fighting for universal healthcare access'),
      createPlaceholderVideo('h5', 'Patient Advocacy', 'history-advocacy', 'Standing up for patient rights worldwide'),
      createPlaceholderVideo('h6', 'Global Partnerships', 'history-advocacy', 'Building alliances for better health'),
      createPlaceholderVideo('h7', 'Legislative Victories', 'history-advocacy', 'Celebrating policy wins for public health'),
      createPlaceholderVideo('h8', 'Community Organizing', 'history-advocacy', 'Grassroots movements making change'),
      createPlaceholderVideo('h9', 'History of AHF', 'history-advocacy', 'From founding to global impact'),
      createPlaceholderVideo('h10', 'Advocacy Training', 'history-advocacy', 'Empowering the next generation of advocates'),
    ],
  },
  {
    id: 'safer-sex',
    name: 'Safer Sex Medical Parodies',
    slug: 'safer-sex',
    order: 2,
    description: 'Making health education fun and memorable',
    videos: [
      createPlaceholderVideo('s1', 'Safer Sex Only', 'safer-sex', 'Fun parody promoting safe sex practices'),
      createPlaceholderVideo('s2', 'Super Condom', 'safer-sex', 'Creative take on condom usage awareness'),
      createPlaceholderVideo('s3', 'PrEP Education', 'safer-sex', 'Informative content about PrEP accessibility'),
      createPlaceholderVideo('s4', 'We Are Not That Stupid', 'safer-sex', 'Empowering messages about health choices'),
      createPlaceholderVideo('s5', 'Testing Made Easy', 'safer-sex', 'Breaking down barriers to HIV testing'),
      createPlaceholderVideo('s6', 'Know Your Status', 'safer-sex', 'Encouraging regular testing'),
      createPlaceholderVideo('s7', 'Protection Parody', 'safer-sex', 'Making safe sex fun and relatable'),
      createPlaceholderVideo('s8', 'Sexual Health 101', 'safer-sex', 'Educational content with humor'),
      createPlaceholderVideo('s9', 'Consent Matters', 'safer-sex', 'Promoting healthy relationships'),
      createPlaceholderVideo('s10', 'STI Awareness', 'safer-sex', 'Breaking stigma around sexual health'),
    ],
  },
  {
    id: 'highlights',
    name: 'Highlights & Events',
    slug: 'highlights',
    order: 3,
    description: 'Key moments and events from our campaigns',
    videos: [
      createVideo(
        'Playing It Safe - EP 1 (WeHo Pride)',
        'https://www.youtube.com/watch?v=tCo7qFbhNwQ',
        'highlights',
        'AHF\'s presence at West Hollywood Pride promoting safer sex and health awareness.'
      ),
      createPlaceholderVideo('e1', 'World AIDS Conference', 'highlights', 'Key moments from the global AIDS conference'),
      createPlaceholderVideo('e2', 'Healthcare Rally', 'highlights', 'Advocacy for accessible healthcare'),
      createPlaceholderVideo('e3', 'Annual Gala', 'highlights', 'Celebrating achievements and supporters'),
      createPlaceholderVideo('e4', 'Pride Month Celebrations', 'highlights', 'AHF at pride events worldwide'),
      createPlaceholderVideo('e5', 'Community Health Fair', 'highlights', 'Free testing and resources'),
      createPlaceholderVideo('e6', 'Policy Summit', 'highlights', 'Leading healthcare policy discussions'),
      createPlaceholderVideo('e7', 'Volunteer Appreciation', 'highlights', 'Honoring our community heroes'),
      createPlaceholderVideo('e8', 'International Day Against Homophobia', 'highlights', 'Standing for equality'),
      createPlaceholderVideo('e9', 'Fundraising Gala Highlights', 'highlights', 'Supporting our mission'),
      createPlaceholderVideo('e10', 'Youth Leadership Summit', 'highlights', 'Empowering young activists'),
    ],
  },
  {
    id: 'voices',
    name: 'Empowered Voices & Stories',
    slug: 'voices',
    order: 4,
    description: 'Real stories from real people making a difference',
    videos: [
      createPlaceholderVideo('v1', 'Girls', 'voices', 'Empowering young women through education'),
      createPlaceholderVideo('v2', 'Born Human', 'voices', 'Human rights advocacy and dignity'),
      createPlaceholderVideo('v3', 'Community Leaders', 'voices', 'Stories from healthcare advocates'),
      createPlaceholderVideo('v4', 'SEEP', 'voices', 'Social entrepreneurship empowerment program'),
      createPlaceholderVideo('v5', 'Living Positively', 'voices', 'Inspiring stories of living with HIV'),
      createPlaceholderVideo('v6', 'Youth Activists', 'voices', 'Young people changing the world'),
      createPlaceholderVideo('v7', 'Caregiver Chronicles', 'voices', 'Heroes supporting loved ones'),
      createPlaceholderVideo('v8', 'Survivor Stories', 'voices', 'Overcoming stigma and discrimination'),
      createPlaceholderVideo('v9', 'Healthcare Heroes', 'voices', 'Frontline workers making a difference'),
      createPlaceholderVideo('v10', 'Community Voices', 'voices', 'Grassroots perspectives on health'),
    ],
  },
  {
    id: 'response',
    name: 'AHF Response & Action',
    slug: 'response',
    order: 5,
    description: 'Our rapid response to global health crises',
    videos: [
      createVideo(
        'Food for Health',
        'https://www.youtube.com/watch?v=vNAVC-81r4A',
        'response',
        'AHF\'s commitment to food security and health programs for communities in need.'
      ),
      createPlaceholderVideo('r1', 'Ebola Response', 'response', 'Emergency response to the Ebola crisis'),
      createPlaceholderVideo('r2', 'Matter of Urgency', 'response', 'Addressing critical health emergencies'),
      createPlaceholderVideo('r3', '#PoweredByPeople', 'response', 'Community-driven health initiatives'),
      createPlaceholderVideo('r4', 'COVID-19 Response', 'response', 'Fighting the pandemic on the frontlines'),
      createPlaceholderVideo('r5', 'Disaster Relief', 'response', 'Healthcare in crisis zones'),
      createPlaceholderVideo('r6', 'Mobile Clinics', 'response', 'Bringing care to remote communities'),
      createPlaceholderVideo('r7', 'Emergency Testing', 'response', 'Rapid response testing programs'),
      createPlaceholderVideo('r8', 'Crisis Intervention', 'response', 'Mental health support during emergencies'),
      createPlaceholderVideo('r9', 'Vaccine Campaigns', 'response', 'Immunization outreach programs'),
      createPlaceholderVideo('r10', 'Global Health Security', 'response', 'Preparing for future pandemics'),
    ],
  },
  {
    id: 'pharma',
    name: 'Pharma Greed',
    slug: 'pharma',
    order: 6,
    description: 'Fighting for affordable healthcare and exposing pharmaceutical greed',
    videos: [
      createPlaceholderVideo('p1', 'Drugs: The Real Story', 'pharma', 'Exposing pharmaceutical pricing practices'),
      createPlaceholderVideo('p2', 'Patent Reform', 'pharma', 'Advocating for accessible medication patents'),
      createPlaceholderVideo('p3', 'Affordable Medicine', 'pharma', 'Fighting for fair drug pricing'),
      createPlaceholderVideo('p4', 'Healthcare Access', 'pharma', 'Breaking down barriers to treatment'),
      createPlaceholderVideo('p5', 'Price Gouging Exposed', 'pharma', 'Investigating unfair drug pricing'),
      createPlaceholderVideo('p6', 'Generic Drug Advocacy', 'pharma', 'Promoting affordable alternatives'),
      createPlaceholderVideo('p7', 'Big Pharma Accountability', 'pharma', 'Holding corporations responsible'),
      createPlaceholderVideo('p8', 'Medication Access Crisis', 'pharma', 'The human cost of high prices'),
      createPlaceholderVideo('p9', 'Healthcare Justice', 'pharma', 'Fighting for equitable access'),
      createPlaceholderVideo('p10', 'Prescription Reform', 'pharma', 'Policy solutions for affordability'),
    ],
  },
];

// Function to get all categories sorted by order
export function getAllCategories(): Category[] {
  return categories.sort((a, b) => a.order - b.order);
}

// Function to get category by slug
export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((cat) => cat.slug === slug);
}
