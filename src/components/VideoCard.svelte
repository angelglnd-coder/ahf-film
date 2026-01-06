<script lang="ts">
  import type { VideoContent } from '../lib/types';

  interface Props {
    video: VideoContent;
    variant?: 'grid' | 'rail';
  }

  let { video, variant = 'grid' }: Props = $props();
  let isHovered = $state(false);

  function handleClick() {
    window.open(video.videoUrl, '_blank', 'noopener,noreferrer');
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleClick();
    }
  }
</script>

<div
  class="group relative overflow-hidden rounded-lg cursor-pointer bg-gray-900 aspect-video"
  class:scale-hover={variant === 'rail' && isHovered}
  role="button"
  tabindex="0"
  onmouseenter={() => isHovered = true}
  onmouseleave={() => isHovered = false}
  onclick={handleClick}
  onkeydown={handleKeyDown}
  aria-label={`Watch ${video.title}`}
>
  <!-- Thumbnail -->
  <img
    src={video.thumbnail.url}
    alt={video.thumbnail.alt}
    class="w-full h-full object-cover transition-transform duration-300"
    class:scale-110={isHovered}
    loading="lazy"
  />

  <!-- Overlay -->
  <div
    class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4"
  >
    <h3 class="text-white font-bold text-lg mb-1">{video.title}</h3>
    {#if video.description}
      <p class="text-gray-200 text-sm line-clamp-2">{video.description}</p>
    {/if}

    <!-- Play Icon -->
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      <div class="w-16 h-16 bg-ahf-red rounded-full flex items-center justify-center">
        <svg class="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
          <path d="M8 5v14l11-7z" />
        </svg>
      </div>
    </div>
  </div>

  <!-- Title always visible on mobile (only for grid variant) -->
  {#if variant === 'grid'}
    <div class="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/90 to-transparent md:opacity-0 group-hover:opacity-100">
      <h3 class="text-white font-semibold text-sm md:text-base">{video.title}</h3>
    </div>
  {/if}
</div>

<style>
  .scale-hover {
    transform: scale(1.08);
    z-index: 10;
    transition: transform 400ms cubic-bezier(0.5, 0, 0.1, 1);
  }
</style>
