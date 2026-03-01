<script lang="ts">
	import '../app.css';

	import Header from './header.svelte';
	import Footer from './footer.svelte';

	import { ModeWatcher } from 'mode-watcher';

	let { children } = $props();
</script>

<ModeWatcher defaultMode="dark" />

<!-- <Header /> -->
{@render children()}
<Footer />
