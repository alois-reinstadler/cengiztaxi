<script lang="ts">
	import { site } from '$lib/config';
</script>

<section class="relative bg-yellow-400 text-black">
	<div class="container mx-auto px-4 py-24 text-center">
		<h3 class="title-font mb-4 text-2xl font-bold">
			Immer da für Sie, egal wann Sie uns brauchen.
		</h3>
		<h2 class="title-font text-4xl font-bold tracking-tighter sm:text-7xl">
			<a href="tel:{site.phoneNumber}" class="hover:underline">{site.phoneNumberText}</a>
		</h2>
	</div>
</section>
