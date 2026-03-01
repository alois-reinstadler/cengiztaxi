<script lang="ts">
	import HeroBanner from '$lib/img/hero-banner.jpeg';
</script>

<div class="relative flex h-dvh w-full overflow-hidden">
	<img
		src={HeroBanner}
		alt="Cengiz Taxi mit seinem Fuhrpark in den Bergen"
		class="w-full object-cover"
		fetchpriority="high"
	/>
	<div class="absolute inset-0 flex flex-col items-center justify-center bg-black/80">
		<div class="max-w-3xl px-4 py-24">
			<h1 class="text-5xl font-bold text-white sm:text-6xl">
				Schneller & zuverlässiger <span class="whitespace-nowrap text-yellow-400">Taxi Service</span
				>
			</h1>
			<p class="mt-6 text-xl leading-relaxed text-white/80">
				Unser engagiertes Team von erfahrenen Fahrern steht bereit, um dich sicher und bequem zu
				deinem Ziel zu bringen, sei es eine kurze Fahrt durch die Stadt oder ein Transfer zum
				Flughafen. Wir legen größten Wert auf Kundenzufriedenheit und Qualität und setzen alles
				daran, deine Erwartungen zu übertreffen..
			</p>
		</div>
	</div>
</div>
