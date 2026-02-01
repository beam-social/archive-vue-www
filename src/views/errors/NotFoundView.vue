<script setup lang="ts">
	import { onMounted } from 'vue';
	import { refreshMe } from '@/stores/session';

	onMounted(async () => {
		await refreshMe();

		document.title = "404 • Beam";
	});
</script>
<template>
	<header class="p-8 space-y-4 md:px-12">
		<h1 class="text-primary text-3xl font-bold sm:text-7xl">On s'est perdu ?</h1>
		<p class="text-lg font-semibold sm:text-2xl">Cette page n'existe pas. Vous pouvez retourner à l'accueil ou trouver des publications susceptibles de vous intéresser !</p>
	</header>
</template>
