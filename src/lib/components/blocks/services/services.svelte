<script lang="ts">
	import { Car, Ambulance, Plane } from '$lib/config/icons';
</script>

<section class="">
	<div class="container mx-auto px-5 py-24">
		<div class="mb-20 text-center">
			<h1 class="title-font mb-4 text-3xl font-medium sm:text-4xl">Unsere Leistungen</h1>
			<p class="mx-auto text-lg leading-relaxed text-muted-foreground lg:w-3/4 xl:w-2/4">
				Seit über 20 Jahren sind wir stolz darauf, einen erstklassigen Service anzubieten und
				zahlreiche zufriedene Kunden zu bedienen.
			</p>
			<div class="mt-6 flex justify-center">
				<div class="inline-flex h-1 w-16 rounded-full bg-yellow-400"></div>
			</div>
		</div>
		<div class="-mx-4 -mb-10 -mt-4 flex flex-wrap space-y-6 sm:-m-4 md:space-y-0">
			<div class="flex flex-col items-center p-4 text-center md:w-1/3">
				<div
					class="mb-5 inline-flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-full bg-yellow-100 text-yellow-400"
				>
					<Car class="h-10 w-10" />
				</div>
				<div class="flex-grow">
					<h2 class="title-font mb-3 text-xl font-medium">Reguläre Taxifahrten</h2>
					<p class="text-lg leading-relaxed text-muted-foreground">
						Wir bringen Sie von A nach B und sorgen dafür, dass Sie sicher und bequem am Ziel
						ankommen.
					</p>
				</div>
			</div>
			<div class="flex flex-col items-center p-4 text-center md:w-1/3">
				<div
					class="mb-5 inline-flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-full bg-yellow-100 text-yellow-400"
				>
					<Ambulance class="h-10 w-10" />
				</div>
				<div class="flex-grow">
					<h2 class="title-font mb-3 text-xl font-medium">Krankentransporte</h2>
					<p class="text-lg leading-relaxed text-muted-foreground">
						Krankentransporte, die Sie sicher und zuverlässig zu medizinischen Terminen oder
						Behandlungen bringen.
					</p>
				</div>
			</div>
			<div class="flex flex-col items-center p-4 text-center md:w-1/3">
				<div
					class="mb-5 inline-flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-full bg-yellow-100 text-yellow-400"
				>
					<Plane class="h-10 w-10" />
				</div>
				<div class="flex-grow">
					<h2 class="title-font mb-3 text-xl font-medium">Flughafentransfers</h2>
					<p class="text-lg leading-relaxed text-muted-foreground">
						Wir bieten zuverlässige Flughafentransfers und stellen sicher, dass Sie Ihren Flug nicht
						verpassen.
					</p>
				</div>
			</div>
		</div>
	</div>
</section>
