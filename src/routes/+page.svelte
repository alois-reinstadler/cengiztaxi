<script lang="ts">
	import { UseBreakpoint } from '$lib/hooks/use-breakpoint.svelte';

	const isMobile = new UseBreakpoint('md');
</script>

<header class="fixed top-0 w-full border-b border-border/40 bg-background/65 backdrop-blur">
	<div class="container">
		<div class="flex items-center justify-between">
			<a href="/"> Taxi Cengiz </a>
		</div>
	</div>
</header>

<section class="relative max-h-dvh w-full">
	<div class="isolate grid w-full place-items-center">
		<enhanced:img
			sizes="min(1280px, 100vw)"
			src="./taxi-cars.png"
			alt="Cengiz mit seinen Taxis"
			fetchpriority="high"
			class="min-w-full max-md:h-dvh"
		/>
	</div>
	<div class="absolute inset-0 -z-40 bg-gradient-to-b from-background/0 to-background/100"></div>
</section>
