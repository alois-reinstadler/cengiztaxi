<script lang="ts">
	import { BorderShine } from '$lib/components/ui/border-shine';
	import { Button } from '$lib/components/ui/button';
	import { site, icons } from '$lib/config';
</script>

<header class="fixed z-50 w-full border-b border-border/60 bg-background/60 backdrop-blur-sm">
	<div class="container mx-auto flex items-center justify-between px-4 py-6">
		<div class="flex items-center gap-4">
			<a href="/">
				<h1 class="text-2xl font-bold">
					<span class="rounded-md bg-yellow-400 px-3 py-1 leading-none text-primary-foreground"
						>Taxi</span
					> Cengiz
				</h1>
			</a>
		</div>

		<div class="flex items-center gap-2">
			<Button href="tel:{site.phoneNumber}" class="bg-yellow-400 hover:bg-yellow-500">
				<icons.Phone class="size-5" />
				<span class="font-semibold">Jetzt anrufen</span>
			</Button>
		</div>
	</div>
</header>
