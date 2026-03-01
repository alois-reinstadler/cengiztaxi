<script lang="ts">
	import * as Card from '$lib/components/ui/card/index.js';
	import { site, icons } from '$lib/config';

	let mapStyle = $state('filter: grayscale(1) contrast(1.2) opacity(0.4);');

	const onMouseEnter = () => {
		mapStyle = 'filter: grayscale(0) contrast(1) opacity(1);';
	};

	const onMouseLeave = () => {
		mapStyle = 'filter: grayscale(1) contrast(1.2) opacity(0.4);';
	};

	let cardRef: HTMLElement | null = null;

	$effect(() => {
		if (cardRef) {
			cardRef.addEventListener('mouseenter', onMouseEnter);
			cardRef.addEventListener('mouseleave', onMouseLeave);
		}

		return () => {
			if (cardRef) {
				cardRef.removeEventListener('mouseenter', onMouseEnter);
				cardRef.removeEventListener('mouseleave', onMouseLeave);
			}
		};
	});
</script>

<section class="relative">
	<div class="absolute inset-0 bg-gray-300">
		<iframe
			src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2704.880799328813!2d11.087959477075358!3d47.31666717116461!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x479d1a17ced91579%3A0xd88eecb090ec19bf!2sAm%20Fuchsb%C3%BChel%201%2C%206410%20Telfs!5e0!3m2!1sde!2sat!4v1737035803643!5m2!1sde!2sat"
			width="100%"
			height="100%"
			frameborder="0"
			class="border-0 transition-all duration-300"
			style={mapStyle}
			marginheight="0"
			marginwidth="0"
			title="map"
			scrolling="no"
			loading="lazy"
			referrerpolicy="no-referrer-when-downgrade"
		></iframe>
	</div>
	<div class="container mx-auto flex px-5 py-24">
		<Card.Root
			bind:ref={cardRef}
			class="relative z-10 mt-10 flex w-full flex-col rounded-lg shadow-2xl md:ml-auto md:mt-0 md:w-1/2 lg:w-1/3"
		>
			<Card.Header>
				<Card.Title>Taxi Cengiz</Card.Title>
				<Card.Description>Seit über 20 Jahren in Telfs</Card.Description>
			</Card.Header>
			<Card.Content class="flex flex-col gap-3">
				<div class="flex items-center gap-3">
					<icons.MapPin class="h-5 w-5" />
					<p>{site.address}</p>
				</div>
				<div class="flex items-center gap-3">
					<icons.Mail class="h-5 w-5" />
					<a href="mailto:{site.email}" class="hover:underline">{site.email}</a>
				</div>
				<div class="flex items-center gap-3">
					<icons.Phone class="h-5 w-5" />
					<a href="tel:{site.phoneNumber}" class="hover:underline">{site.phoneNumberText}</a>
				</div>
				<div class="flex items-center gap-3">
					<icons.Clock class="h-5 w-5" />
					<p>{site.openingHours}</p>
				</div>
			</Card.Content>
		</Card.Root>
	</div>
</section>

<footer>
	<div class="container mx-auto flex items-center justify-between px-4 py-6">
		<div class="flex items-center gap-2 text-sm text-muted-foreground">
			<span>© {new Date().getFullYear()} Taxi Cengiz</span>
			<span>|</span>
			<span
				><a href="/impressum" class="text-muted-foreground hover:text-primary">Impressum</a></span
			>
		</div>

		<div class="flex items-center gap-2">
			<span class="mt-4 inline-flex justify-center sm:ml-auto sm:mt-0 sm:justify-start">
				<a
					class="text-muted-foreground hover:text-primary"
					aria-label="Facebook"
					href={site.socials.facebook}
				>
					<svg
						fill="currentColor"
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						class="h-5 w-5"
						viewBox="0 0 24 24"
					>
						<path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
					</svg>
				</a>

				<a
					class="ml-3 text-muted-foreground hover:text-primary"
					aria-label="Instagram"
					href={site.socials.instagram}
				>
					<svg
						fill="none"
						stroke="currentColor"
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						class="h-5 w-5"
						viewBox="0 0 24 24"
					>
						<rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
						<path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01"></path>
					</svg>
				</a>
			</span>
		</div>
	</div>
</footer>
