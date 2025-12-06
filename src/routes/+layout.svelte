<script>
  import favicon from '$lib/assets/favicon.svg';
  import Footer from '$lib/Footer.svelte';
  import Nav from '$lib/Nav.svelte';
  import '../styles/styles.css';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Home Chef | Browse Hundreds of Recipes!</title>
</svelte:head>


<Nav />

{@render children()}

<Footer />