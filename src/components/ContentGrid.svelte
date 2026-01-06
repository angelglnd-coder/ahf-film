<script lang="ts">
  import type { VideoContent } from '../lib/types';
  import VideoCard from './VideoCard.svelte';
  import HorizontalVideoRail from './HorizontalVideoRail.svelte';

  interface Props {
    videos: VideoContent[];
    showViewMore?: boolean;
    layout?: 'grid' | 'rail';
  }

  let { videos, showViewMore = false, layout = 'grid' }: Props = $props();
  let displayLimit = $state(4);

  const displayedVideos = $derived(
    showViewMore ? videos.slice(0, displayLimit) : videos
  );

  const hasMore = $derived(displayLimit < videos.length);

  function loadMore() {
    displayLimit += 4;
  }
</script>

{#if layout === 'rail'}
  <!-- Desktop/Tablet: Horizontal Rail -->
  <div class="hidden md:block">
    <HorizontalVideoRail videos={displayedVideos} />
  </div>

  <!-- Mobile: Vertical Grid -->
  <div class="md:hidden grid grid-cols-1 gap-4">
    {#each displayedVideos as video (video.id)}
      <VideoCard {video} variant="grid" />
    {/each}
  </div>
{:else}
  <!-- Original Grid Layout -->
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
    {#each displayedVideos as video (video.id)}
      <VideoCard {video} variant="grid" />
    {/each}
  </div>
{/if}

{#if showViewMore && hasMore}
  <div class="mt-8 text-center">
    <button
      onclick={loadMore}
      class="px-8 py-3 bg-ahf-red text-white font-bold rounded hover:bg-ahf-red-dark transition-colors"
    >
      View More
    </button>
  </div>
{/if}
