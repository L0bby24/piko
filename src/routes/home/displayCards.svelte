<script lang="ts">
	import Card from "$lib/components/Card.svelte";

	// Updated import path for Card
	 // Use $lib alias
  
	// Placeholder data - replace with actual data fetching later
	const popularManga = [
	  { title: 'Popular Manga 1', chapter: 'Chapter 150', imageUrl: 'https://via.placeholder.com/150x220/FF0000/FFFFFF?text=Popular+1' },
	  { title: 'Popular Manga 2', chapter: 'Chapter 100', imageUrl: 'https://via.placeholder.com/150x220/00FF00/000000?text=Popular+2' },
	  { title: 'Popular Manga 3', chapter: 'Chapter 200', imageUrl: 'https://via.placeholder.com/150x220/0000FF/FFFFFF?text=Popular+3' },
	  { title: 'Popular Manga 4', chapter: 'Chapter 50', imageUrl: 'https://via.placeholder.com/150x220/FFFF00/000000?text=Popular+4' },
	];
  
	const recentUpdates = [
	  { title: 'Recent Update 1', chapter: 'Chapter 10', imageUrl: 'https://via.placeholder.com/150x220/FFA500/000000?text=Recent+1' },
	  { title: 'Recent Update 2', chapter: 'Chapter 5', imageUrl: 'https://via.placeholder.com/150x220/800080/FFFFFF?text=Recent+2' },
	  { title: 'Recent Update 3', chapter: 'Chapter 12', imageUrl: 'https://via.placeholder.com/150x220/00FFFF/000000?text=Recent+3' },
	  { title: 'Recent Update 4', chapter: 'Chapter 8', imageUrl: 'https://via.placeholder.com/150x220/FFC0CB/000000?text=Recent+4' },
	  { title: 'Recent Update 5', chapter: 'Chapter 15', imageUrl: 'https://via.placeholder.com/150x220/A52A2A/FFFFFF?text=Recent+5' },
	];
  </script>
  
  <!-- Removed the H1 "Home" title as it's now the root page -->
  
  <section class="mb-8">
	<h2 class="text-xl font-semibold border-b border-gray-700 pb-2 mb-4 text-gray-100">Popular Manga</h2>
	<div class="flex flex-wrap gap-4">
	  {#each popularManga as manga}
		<Card title={manga.title} chapter={manga.chapter} imageUrl={manga.imageUrl} />
	  {/each}
	</div>
  </section>
  
  <section class="mb-8">
	<h2 class="text-xl font-semibold border-b border-gray-700 pb-2 mb-4 text-gray-100">Recent Updates</h2>
	<div class="flex flex-wrap gap-4">
	  {#each recentUpdates as manga}
		<Card title={manga.title} chapter={manga.chapter} imageUrl={manga.imageUrl} />
	  {/each}
	</div>
  </section>
  