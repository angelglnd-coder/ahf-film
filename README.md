# AHF Films Website

A modern, responsive website for AIDS Healthcare Foundation Films built with Astro, Svelte, and Tailwind CSS.

## Features

- **Modern Stack**: Built with Astro 5, Svelte 5, TypeScript (strict mode), and Tailwind CSS
- **Responsive Design**: Mobile-first design that works beautifully on all devices
- **Performance Optimized**: Static site generation with partial hydration for optimal performance
- **CMS Ready**: Structured for integration with Sanity.io (or other headless CMS)
- **Interactive Components**: Smooth animations and transitions using Svelte
- **Accessibility**: WCAG AA compliant with semantic HTML and ARIA labels

## Project Structure

```text
ahf-film/
├── public/               # Static assets
├── src/
│   ├── components/      # Astro and Svelte components
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── Hero.astro
│   │   ├── CategorySection.astro
│   │   ├── VideoCard.svelte
│   │   └── ContentGrid.svelte
│   ├── layouts/         # Page layouts
│   │   └── Layout.astro
│   ├── lib/            # Utilities and data
│   │   ├── types.ts
│   │   └── data.ts
│   ├── pages/          # Route pages
│   │   └── index.astro
│   └── styles/         # Global styles
│       └── global.css
├── astro.config.mjs    # Astro configuration
├── tailwind.config.js  # Tailwind configuration
└── tsconfig.json       # TypeScript configuration
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ahf-film
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The site will be available at [http://localhost:4321/](http://localhost:4321/)

## Commands

| Command | Action |
|---------|--------|
| `npm install` | Install dependencies |
| `npm run dev` | Start development server at `localhost:4321` |
| `npm run build` | Build production site to `./dist/` |
| `npm run preview` | Preview production build locally |
| `npm run astro ...` | Run Astro CLI commands |

## Content Management

### Current Setup (Static Data)

The site currently uses static data defined in [src/lib/data.ts](src/lib/data.ts). This includes:

- **Categories**: History & Advocacy, Safer Sex Medical Parodies, Highlights & Events, etc.
- **Video Content**: Placeholder videos with external YouTube/Vimeo links
- **Sample Data**: Using placeholder images and lorem ipsum descriptions

### Migrating to CMS (Sanity.io)

To integrate with Sanity CMS:

1. Create a Sanity account and project at [sanity.io](https://www.sanity.io/)

2. Set up environment variables (copy `.env.example` to `.env`):
```bash
SANITY_PROJECT_ID=your-project-id
SANITY_DATASET=production
SANITY_API_VERSION=2024-01-01
SANITY_TOKEN=your-read-token
```

3. Create schemas in Sanity Studio for:
   - Category (name, slug, order, description)
   - VideoContent (title, description, thumbnail, videoUrl, category)

4. Create [src/lib/cms.ts](src/lib/cms.ts) with Sanity client:
```typescript
import { createClient } from '@sanity/client';

export const client = createClient({
  projectId: import.meta.env.SANITY_PROJECT_ID,
  dataset: import.meta.env.SANITY_DATASET,
  apiVersion: import.meta.env.SANITY_API_VERSION,
  useCdn: true,
  token: import.meta.env.SANITY_TOKEN,
});
```

5. Update [src/pages/index.astro](src/pages/index.astro) to fetch from CMS instead of static data

## Customization

### Brand Colors

Update brand colors in [tailwind.config.js](tailwind.config.js):
```javascript
colors: {
  ahf: {
    red: '#8B1538',
    'red-dark': '#6B0F2A',
  },
}
```

### Content Sections

Edit or add categories in [src/lib/data.ts](src/lib/data.ts) to customize content sections.

### Styling

Global styles are in [src/styles/global.css](src/styles/global.css). Component-specific styles use Tailwind utility classes.

## Deployment

### Recommended Platforms

- **Vercel**: Zero-config deployment for Astro
- **Netlify**: Easy setup with continuous deployment
- **Cloudflare Pages**: Fast global CDN

### Build for Production

```bash
npm run build
```

The production-ready site will be in the `dist/` directory.

## Technology Stack

- **Framework**: Astro 5.x
- **UI Components**: Svelte 5.x
- **Styling**: Tailwind CSS 3.x
- **Language**: TypeScript (strict mode)
- **CMS**: Sanity.io (planned)
- **Package Manager**: npm

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

Copyright © 2026 AIDS Healthcare Foundation. All rights reserved.
