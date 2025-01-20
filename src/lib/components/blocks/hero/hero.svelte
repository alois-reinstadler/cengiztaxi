<script lang="ts">
	import { ChevronRight } from 'lucide-svelte';
	import { Phone } from 'lucide-svelte';
	import { cn } from '$lib/utils';

	export let title = 'Ta';
	export let subtitle = {
		regular: 'Schneller & zuverlässiger ',
		gradient: 'Taxi Service'
	};
	export let description = `Unser erfahrenes Team bringt Sie sicher und komfortabel ans Ziel - ob Stadtfahrt oder Flughafentransfer. Ihre Zufriedenheit steht für uns an erster Stelle.`;
	export let ctaText = 'Jetzt anrufen';
	export let ctaHref = '#';

	export let className = '';
</script>

<div class={cn('relative', className)}>
	<section class="z-1 relative mx-auto max-w-full bg-background">
		<div class="z-10 mx-auto max-w-screen-xl gap-12 px-4 py-28 md:px-8">
			<div class="leading-0 mx-auto max-w-3xl space-y-5 text-center lg:leading-5">
				<h1
					class="font-geist group mx-auto w-fit rounded-3xl border-[2px] border-black/5 bg-gradient-to-tr from-zinc-300/20 via-gray-400/20 to-transparent px-5 py-2 text-sm text-gray-600 dark:border-white/5 dark:from-zinc-300/5 dark:via-gray-400/5 dark:text-gray-400"
				>
					{title}
					<ChevronRight class="ml-2 inline h-4 w-4 duration-300 group-hover:translate-x-1" />
				</h1>
				<h2
					class="font-geist mx-auto bg-[linear-gradient(180deg,_#000_0%,_rgba(0,_0,_0,_0.75)_100%)] bg-clip-text text-4xl tracking-tighter text-transparent dark:bg-[linear-gradient(180deg,_#FFF_0%,_rgba(255,_255,_255,_0.00)_202.08%)] md:text-6xl"
				>
					{subtitle.regular}
					<span
						class="whitespace-nowrap bg-gradient-to-r from-yellow-600 to-yellow-500 bg-clip-text text-transparent dark:from-yellow-300 dark:to-orange-200"
					>
						{subtitle.gradient}
					</span>
				</h2>
				<p class="mx-auto max-w-2xl text-muted-foreground">
					{description}
				</p>
				<div class="items-center justify-center gap-x-3 space-y-3 sm:flex sm:space-y-0">
					<span class="relative inline-block overflow-hidden rounded-full p-[1.5px]">
						<span
							class="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#FFE5B4_0%,#B2A039_50%,#FFE5B4_100%)]"
						></span>
						<div
							class="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-white text-sm font-medium backdrop-blur-3xl dark:bg-gray-950"
						>
							<a
								href={ctaHref}
								class="group inline-flex w-full items-center justify-center rounded-full border-[1px] border-input bg-gradient-to-tr from-zinc-300/20 via-yellow-400/30 to-transparent px-10 py-4 text-center text-gray-900 transition-all duration-300 hover:bg-gradient-to-tr hover:from-zinc-300/30 hover:via-yellow-400/40 hover:to-transparent dark:from-zinc-300/5 dark:via-yellow-400/20 dark:text-white dark:hover:from-zinc-300/10 dark:hover:via-yellow-400/30 sm:w-auto"
							>
								{ctaText}
								<Phone
									class="ml-2 inline h-3 w-3 fill-current duration-300 group-hover:translate-x-1"
								/>
							</a>
						</div>
					</span>
				</div>
			</div>
		</div>
	</section>
</div>
