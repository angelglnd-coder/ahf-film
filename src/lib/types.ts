export interface VideoContent {
  id: string;
  title: string;
  description: string;
  thumbnail: {
    url: string;
    alt: string;
  };
  videoUrl: string;
  category: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  order: number;
  description?: string;
  videos: VideoContent[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}
