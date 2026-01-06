<script lang="ts">
  import type { VideoContent } from '../lib/types';
  import VideoCard from './VideoCard.svelte';

  interface Props {
    videos: VideoContent[];
  }

  let { videos }: Props = $props();

  // State management
  let scrollContainer = $state<HTMLElement | null>(null);
  let canScrollLeft = $state(false);
  let canScrollRight = $state(true);
  let isHovered = $state(false);

  // Update scroll state based on current scroll position
  function updateScrollState() {
    if (!scrollContainer) return;

    canScrollLeft = scrollContainer.scrollLeft > 0;
    canScrollRight =
      scrollContainer.scrollLeft <
      scrollContainer.scrollWidth - scrollContainer.clientWidth - 1;
  }

  // Scroll functions - scroll by ~80% of container width to show partial cards
  function scrollLeft() {
    if (!scrollContainer) return;
    const scrollAmount = scrollContainer.clientWidth * 0.8;
    scrollContainer.scrollBy({
      left: -scrollAmount,
      behavior: 'smooth'
    });
  }

  function scrollRight() {
    if (!scrollContainer) return;
    const scrollAmount = scrollContainer.clientWidth * 0.8;
    scrollContainer.scrollBy({
      left: scrollAmount,
      behavior: 'smooth'
    });
  }

  // Keyboard navigation handler
  function handleKeyDown(event: KeyboardEvent) {
    if (!scrollContainer) return;

    switch(event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        scrollLeft();
        break;
      case 'ArrowRight':
        event.preventDefault();
        scrollRight();
        break;
      case 'Home':
        event.preventDefault();
        scrollContainer.scrollTo({ left: 0, behavior: 'smooth' });
        break;
      case 'End':
        event.preventDefault();
        scrollContainer.scrollTo({
          left: scrollContainer.scrollWidth,
          behavior: 'smooth'
        });
        break;
    }
  }

  // Effect to attach scroll listener
  $effect(() => {
    if (!scrollContainer) return;

    const handleScroll = () => updateScrollState();
    scrollContainer.addEventListener('scroll', handleScroll);

    // Initial check
    updateScrollState();

    return () => {
      scrollContainer?.removeEventListener('scroll', handleScroll);
    };
  });

  // Effect to handle resize
  $effect(() => {
    if (!scrollContainer) return;

    const handleResize = () => updateScrollState();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  });
</script>

<div
  class="relative group"
  onmouseenter={() => isHovered = true}
  onmouseleave={() => isHovered = false}
  role="region"
  aria-label="Video carousel"
>
  <!-- Left Arrow -->
  {#if canScrollLeft}
    <button
      class="arrow arrow-left"
      class:show-arrow={isHovered}
      onclick={scrollLeft}
      aria-label="Scroll left"
      aria-disabled={!canScrollLeft}
    >
      <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
      </svg>
    </button>
  {/if}

  <!-- Scroll Container -->
  <div
    bind:this={scrollContainer}
    class="rail-scroll-container"
    onkeydown={handleKeyDown}
    tabindex="0"
    role="list"
  >
    {#each videos as video (video.id)}
      <VideoCard {video} variant="rail" />
    {/each}
  </div>

  <!-- Right Arrow -->
  {#if canScrollRight}
    <button
      class="arrow arrow-right"
      class:show-arrow={isHovered}
      onclick={scrollRight}
      aria-label="Scroll right"
      aria-disabled={!canScrollRight}
    >
      <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
      </svg>
    </button>
  {/if}
</div>

<style>
  .rail-scroll-container {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(240px, 1fr);
    gap: 0.5rem;
    overflow-x: auto;
    overflow-y: visible;
    scroll-snap-type: x proximity;
    scroll-behavior: smooth;
    scrollbar-width: none;
    -ms-overflow-style: none;
    padding: 0.5rem 3rem;
    position: relative;
  }

  .rail-scroll-container::-webkit-scrollbar {
    display: none;
  }

  .rail-scroll-container > :global(*) {
    scroll-snap-align: start;
  }

  .arrow {
    position: absolute;
    top: 0;
    bottom: 0;
    z-index: 20;
    background: rgba(0, 0, 0, 0.5);
    border: none;
    width: 4rem;
    cursor: pointer;
    opacity: 0;
    transition: opacity 300ms ease, background-color 200ms ease;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .arrow:hover {
    background: rgba(0, 0, 0, 0.7);
  }

  .arrow.show-arrow {
    opacity: 1;
  }

  .arrow-left {
    left: 0;
    background: linear-gradient(to right, rgba(0, 0, 0, 0.7), transparent);
  }

  .arrow-left:hover {
    background: linear-gradient(to right, rgba(0, 0, 0, 0.85), transparent);
  }

  .arrow-right {
    right: 0;
    background: linear-gradient(to left, rgba(0, 0, 0, 0.7), transparent);
  }

  .arrow-right:hover {
    background: linear-gradient(to left, rgba(0, 0, 0, 0.85), transparent);
  }

  /* Only show arrows on devices with hover capability */
  @media (hover: none) {
    .arrow {
      display: none;
    }
  }

  /* Tablet */
  @media (min-width: 768px) {
    .rail-scroll-container {
      grid-auto-columns: minmax(260px, 1fr);
      gap: 0.625rem;
    }
  }

  /* Desktop */
  @media (min-width: 1024px) {
    .rail-scroll-container {
      grid-auto-columns: minmax(280px, 1fr);
      gap: 0.75rem;
    }
  }

  /* Large Desktop */
  @media (min-width: 1440px) {
    .rail-scroll-container {
      grid-auto-columns: minmax(300px, 1fr);
      gap: 0.75rem;
    }
  }
</style>
