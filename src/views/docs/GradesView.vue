<script setup lang="ts">
	import { onMounted } from 'vue';

	onMounted(async () => {
		document.title = "Les grades sur Beam";
	});
</script>
<template>
	<header class="bg-primary p-8 lg:px-0 lg:py-16">
		<div class="lg:w-1/2 lg:mx-auto">
			<h1 class="text-white text-5xl font-bold">Les grades sur Beam</h1>
		</div>
	</header>
	<main class="p-8 space-y-8 lg:px-0 lg:py-16">
		<section id="what-are-grades">
			<h2 class="text-3xl font-bold mb-2">Qu'est-ce que les grades ?</h2>
			<p>Les grades sont des niveaux de reconnaissance attribués aux utilisateurs en fonction de leur activité, de leur engagement et/ou de leur rôle au sein de la plateforme Beam. Ils permettent de récompenser les membres les plus actifs et de favoriser une communauté dynamique. Afin de mieux les reconnaître, ils seront souvent accompagnés d'un badge qui leur sera spécifique.</p>
		</section>
		<section id="maintener">
			<h2 class="flex items-center gap-1 text-3xl font-bold mb-2">Fondateurs</h2>
			<p>Les fondateurs sont les créateurs de la plateforme Beam. Ils ont un rôle central dans la direction stratégique de la communauté et peuvent accéder à des fonctionnalités avancées pour gérer les aspects techniques et organisationnels du site.</p>
		</section>
		<section id="team" class="space-y-4">
			<h2 class="flex items-center gap-1 text-3xl font-bold mb-2">Équipe</h2>
			<p>Les membres de l'équipe sont les collaborateurs actifs de la plateforme Beam. Ils contribuent à son développement, à son maintien et à son amélioration continue.</p>
		</section>
		<section id="moderator" class="space-y-4">
			<h2 class="flex items-center gap-1 text-3xl font-bold mb-2">Modérateurs</h2>
			<p>Les modérateurs sont responsables de la supervision du contenu et de l'application des règles de la communauté. Ils assurent un environnement sûr et respectueux pour tous les utilisateurs.</p>
		</section>
		<section id="verified" class="space-y-4">
			<h2 class="flex items-center gap-1 text-3xl font-bold mb-2">Compte certifié</h2>
			<p>Les comptes certifiés sont des organismes ou utilisateurs officiels reconnus par Beam pour leur légitimité. Afin d'éviter les usurpations et la désinformation, ce badge est attribué après une vérification stricte pour garantir l'authenticité des comptes et de leurs contenus.</p>
		</section>
		<section id="premium" class="space-y-4">
			<h2 class="flex items-center gap-1 text-3xl font-bold mb-2">Premium</h2>
			<p>Les abonnés bénéficient de privilèges spécifiques et sont reconnus comme des contributeurs de valeur. Ils peuvent accéder à des fonctionnalités exclusives et participer activement à l'évolution de la plateforme.</p>
		</section>
	</main>
</template>
