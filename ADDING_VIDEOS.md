# Adding Real YouTube Videos to AHF Films Website

This guide will help you add real YouTube videos from the AHF channel to your website.

## Quick Start

1. Open the file: [src/lib/data.ts](src/lib/data.ts)
2. Find the category where you want to add a video
3. Copy the template below and paste it into the `videos` array
4. Fill in the video title, YouTube URL, and optional description

## Template

```typescript
createVideo(
  'Video Title Here',
  'https://www.youtube.com/watch?v=VIDEO_ID',
  'category-slug',
  'Optional description that appears on hover (leave empty for auto-generated)'
),
```

## Categories

The site has 6 categories. Find the right one for your video:

### 1. History & Advocacy
**Slug:** `history-advocacy`
**Description:** Documenting our journey and advocacy efforts
**Examples:** World AIDS Day events, campaign stories, global impact

### 2. Safer Sex Medical Parodies
**Slug:** `safer-sex`
**Description:** Making health education fun and memorable
**Examples:** Educational parodies, safer sex campaigns, PrEP education

### 3. Highlights & Events
**Slug:** `highlights`
**Description:** Key moments and events from our campaigns
**Examples:** Conferences, rallies, celebrations, galas

### 4. Empowered Voices & Stories
**Slug:** `voices`
**Description:** Real stories from real people making a difference
**Examples:** Personal narratives, community leaders, advocacy stories

### 5. AHF Response & Action
**Slug:** `response`
**Description:** Our rapid response to global health crises
**Examples:** Ebola response, emergency relief, food programs

### 6. Pharma Greed
**Slug:** `pharma`
**Description:** Fighting for affordable healthcare and exposing pharmaceutical greed
**Examples:** Drug pricing advocacy, patent reform, healthcare access

## Step-by-Step Example

Let's say you want to add a video titled "PrEP Saves Lives" to the Safer Sex category:

1. Go to the YouTube video: `https://www.youtube.com/watch?v=ABC123xyz`
2. Copy the full URL
3. Open [src/lib/data.ts](src/lib/data.ts)
4. Find the "Safer Sex Medical Parodies" section:

```typescript
{
  id: 'safer-sex',
  name: 'Safer Sex Medical Parodies',
  slug: 'safer-sex',
  order: 2,
  description: 'Making health education fun and memorable',
  videos: [
    // TODO: Add your Safer Sex Medical Parodies videos here:
    // createVideo('Video Title', 'https://www.youtube.com/watch?v=VIDEO_ID', 'safer-sex', 'Optional description'),
  ],
},
```

5. Replace the TODO comment with your video:

```typescript
{
  id: 'safer-sex',
  name: 'Safer Sex Medical Parodies',
  slug: 'safer-sex',
  order: 2,
  description: 'Making health education fun and memorable',
  videos: [
    createVideo(
      'PrEP Saves Lives',
      'https://www.youtube.com/watch?v=ABC123xyz',
      'safer-sex',
      'Learn how PrEP can prevent HIV transmission and save lives.'
    ),
    // Add more videos below...
  ],
},
```

6. Save the file
7. The site will automatically:
   - Extract the video ID
   - Fetch the thumbnail from YouTube
   - Display it on the website

## Current Real Videos

As of now, the site has these real videos:

### History & Advocacy
- ✅ 2025 World AIDS Day Global Recap

### AHF Response & Action
- ✅ Food for Health

### Other Categories
- ⏳ TODO: Add more videos from the AHF YouTube channel

## Tips

### Multiple Videos
Add multiple videos by listing them one after another:

```typescript
videos: [
  createVideo(
    'First Video',
    'https://www.youtube.com/watch?v=VIDEO_1',
    'category-slug'
  ),
  createVideo(
    'Second Video',
    'https://www.youtube.com/watch?v=VIDEO_2',
    'category-slug'
  ),
  createVideo(
    'Third Video',
    'https://www.youtube.com/watch?v=VIDEO_3',
    'category-slug'
  ),
],
```

### Description is Optional
If you don't provide a description, the system will auto-generate one:

```typescript
createVideo(
  'Video Title',
  'https://www.youtube.com/watch?v=VIDEO_ID',
  'category-slug'
  // No description - will use: "Video Title - Powerful advocacy content from AHF Films"
),
```

### Finding YouTube URLs

From the AHF YouTube channel (https://www.youtube.com/@aidshealth):
1. Click on any video
2. Copy the URL from the browser address bar
3. Paste it into the template

The URL should look like:
- `https://www.youtube.com/watch?v=_o4mZCnIgbY` ✅ Correct
- `https://youtu.be/_o4mZCnIgbY` ✅ Also works
- `_o4mZCnIgbY` ❌ Just the ID won't work

## Testing Your Changes

After adding videos:

```bash
# Development server (hot reload)
npm run dev

# Production build test
npm run build
```

Then open http://localhost:4321/ to see your changes!

## Hiding Empty Categories

If a category has no videos (empty array), it will still show on the website with no content. To hide empty categories temporarily:

1. Comment out the entire category object:

```typescript
// {
//   id: 'safer-sex',
//   name: 'Safer Sex Medical Parodies',
//   slug: 'safer-sex',
//   order: 2,
//   description: 'Making health education fun and memorable',
//   videos: [],
// },
```

2. Or add at least one video to each category

## Need Help?

If you encounter issues:
1. Check the browser console for errors
2. Verify the YouTube URL is correct
3. Make sure you didn't miss any commas
4. Ensure the category slug matches exactly

## Bulk Adding Videos

If you have many videos to add, you can paste them in this format and I'll help convert them:

```
Category: History & Advocacy
- Video Title 1 | https://www.youtube.com/watch?v=xxxxx
- Video Title 2 | https://www.youtube.com/watch?v=yyyyy

Category: Safer Sex
- Video Title 3 | https://www.youtube.com/watch?v=zzzzz
```

Just share the list and I'll format it for you!
