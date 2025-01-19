<script lang="ts">
	import CengizAvatar from '$lib/img/cengiz-avatar.jpeg';
	import CengizBanner from '$lib/img/cengiz-banner.jpg';
</script>

<section class="">
	<div class="container mx-auto flex flex-col px-5 py-24">
		<div class="mx-auto lg:w-4/6">
			<div class="h-64 overflow-hidden rounded-lg">
				<img
					alt="Cengiz Akyol mit seinem Fuhrpark"
					class="h-full w-full object-cover object-center brightness-50"
					src={CengizBanner}
					style="--size: 80px"
				/>
			</div>
			<div class="mt-10 flex flex-col sm:flex-row">
				<div class="text-center sm:w-1/3 sm:py-8 sm:pr-8">
					<div
						class="inline-flex h-20 w-20 items-center justify-center rounded-full bg-gray-200 text-gray-400"
					>
						<img
							src={CengizAvatar}
							alt="Cengiz Akyol Portrait"
							class="size-full rounded-full object-cover"
						/>
						<svg
							fill="none"
							stroke="currentColor"
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							class="h-10 w-10"
							viewBox="0 0 24 24"
						>
							<path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"></path>
							<circle cx="12" cy="7" r="4"></circle>
						</svg>
					</div>
					<div class="flex flex-col items-center justify-center text-center">
						<h2 class="title-font mt-4 text-lg font-medium">Cengiz Akyol</h2>
						<div class="mb-4 mt-2 h-1 w-12 rounded bg-yellow-400"></div>
						<p class="text-base text-muted-foreground">
							Cengiz ist seit über 20 Jahren als erfahrener Taxifahrer in Telfs, Tirol, tätig und
							kennt die Region wie kein anderer.
						</p>
					</div>
				</div>
				<div
					class="mt-4 border-t border-border pt-4 text-center sm:mt-0 sm:w-2/3 sm:border-l sm:border-t-0 sm:py-8 sm:pl-8 sm:text-left"
				>
					<p class="mb-4 text-lg leading-relaxed text-muted-foreground">
						Als zuverlässiger Taxifahrer ist Cengiz seit Jahren ein fester Bestandteil des Alltags
						in der Region. Mit seiner freundlichen und hilfsbereiten Art kennt er nicht nur jede
						Straße und Abkürzung, sondern auch die besten Tipps für Besucher und Einheimische
						gleichermaßen. Mit einem offenen Ohr für die Geschichten seiner Fahrgäste sorgt er
						dafür, dass jede Fahrt ein kleines Stück mehr zu einem angenehmen Erlebnis wird. Egal,
						ob bei Tag oder Nacht, bei ihm fühlt man sich immer in guten Händen - ein wahrer Profi,
						der den Alltag in Tirol mit seinen Fahrten ein Stück weit bunter macht.
					</p>
				</div>
			</div>
		</div>
	</div>
</section>
