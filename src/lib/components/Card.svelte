<script lang="ts">
	let {
		title = 'Manga Title',
		imageUrl = 'https://via.placeholder.com/150x220',
		chapter = 'Chapter X'
	} = $props<{
		title?: string;
		imageUrl?: string;
		chapter?: string;
	}>();
</script>

<div
	class="rounded-lg p-2.5 text-center w-[150px] inline-block m-2.5 bg-gray-800"
>
	<img class="max-w-full h-auto rounded mx-auto" src={imageUrl} alt={title} />
	<h3 class="text-base mt-2.5 mb-1 whitespace-nowrap overflow-hidden text-ellipsis">{title}</h3>
	<p class="text-sm text-gray-400">{chapter}</p>
</div>