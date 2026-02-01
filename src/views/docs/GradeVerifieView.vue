<script setup lang="ts">
	import { onMounted } from 'vue';

	onMounted(async () => {
		document.title = "Grade vérifié • Beam";
	});
</script>

<template>
	<header class="bg-primary p-8 lg:px-0 lg:py-16">
		<div class="lg:w-1/2 lg:mx-auto">
			<h1 class="text-white text-5xl font-bold">Grade « vérifié »</h1>
			<p class="text-white mt-4">Règlement et conditions d’attribution</p>
			<p class="text-white italic">Des règles claires, sans bullshit juridique</p>
		</div>
	</header>

	<main class="p-8 space-y-8 lg:px-0 lg:py-16">
		<section id="objet">
			<h2 class="text-3xl font-bold mb-2">1. Objet</h2>
			<p>La présente page décrit les règles d’attribution, d’utilisation et de retrait du grade « vérifié » et du badge associé sur la plateforme Beam.</p>
			<p>Ces dispositifs visent à permettre l’identification de comptes authentiques et notoires, sans constituer une validation éditoriale des contenus publiés.</p>
		</section>

		<section id="comptes_eligibles" class="space-y-4">
			<h2 class="text-3xl font-bold mb-2">2. Comptes éligibles au grade</h2>
			<p>Le grade « vérifié » peut être accordé à deux catégories de comptes :</p>

			<ul class="list-disc list-inside ml-4">
				<li>
					<strong>Comptes opérés par Beam</strong>, sans rôle de modération, notamment :
					<ul class="list-[circle] list-inside ml-8">
						<li>mascottes officielles,</li>
						<li>comptes dédiés à des concours,</li>
						<li>comptes utilisés pour des campagnes ou communications initiées par la plateforme.</li>
					</ul>
				</li>
				<li>
					<strong>Comptes publics officiels</strong>, tels que :
					<ul class="list-[circle] list-inside ml-8">
						<li>journalistes identifiés,</li>
						<li>médias établis,</li>
						<li>créateurs de contenu reconnus,</li>
						<li>célébrités ou personnalités disposant d’une notoriété avérée.</li>
					</ul>
				</li>
			</ul>
		</section>

		<section id="avantages_du_grade" class="space-y-4">
			<h2 class="text-3xl font-bold mb-2">3. Avantages du grade</h2>
			<p>Le grade « vérifié » ouvre l’accès aux avantages suivants :</p>

			<ul class="list-disc list-inside ml-4">
				<li>publication de contenus jusqu’à <strong>2 000 caractères</strong> par post (au lieu de 500),</li>
				<li>mise en avant accrue des contenus dans les fils d’actualité,</li>
				<li>association possible à un badge visuel d’identification.</li>
			</ul>
		</section>

		<section id="badge_et_grade" class="space-y-4">
			<h2 class="text-3xl font-bold mb-2">4. Badge et grade : distinction</h2>
			<p>Le badge visuel est <strong>indépendant</strong> du grade « vérifié ».</p>

			<ul class="list-disc list-inside ml-4">
				<li>Un badge peut être attribué sans octroi du grade, dans certains cas spécifiques.</li>
				<li>Dans ce cas, le badge sert uniquement à identifier un compte authentique, sans avantage fonctionnel.</li>
				<li>Le retrait ou la désactivation volontaire du badge n’entraîne pas la perte des avantages liés au grade.</li>
			</ul>
		</section>

		<section id="conditions_badge" class="space-y-4">
			<h2 class="text-3xl font-bold mb-2">5. Conditions d’obtention du badge</h2>
			<p>Le badge a pour objectif d’indiquer qu’un compte est <strong>authentique</strong> et représente bien la personne, l’entité ou le média qu’il prétend incarner.</p>

			<p>Pour être éligible au badge, un compte doit notamment :</p>

			<ul class="list-disc list-inside ml-4">
				<li>être un <strong>compte officiel</strong>, et non une simple page déclarative ou opportuniste,</li>
				<li>justifier de l’identité réelle de la personne ou de la structure représentée,</li>
				<li>fournir des éléments permettant de prouver cette identité (présence officielle ailleurs, communication publique cohérente, moyens de contact vérifiables, etc.).</li>
			</ul>

			<p>Un compte récemment créé, sans historique, sans audience significative ou diffusant des informations approximatives ou non vérifiées n’est pas considéré comme éligible.</p>
			<p>Le nombre d’abonnés n’est pas un critère unique, mais un compte personnel ou marginal ne saurait être assimilé à une célébrité, un média ou une figure publique.</p>
		</section>

		<section id="conditions_acces_grade" class="space-y-4">
			<h2 class="text-3xl font-bold mb-2">6. Conditions d’accès au grade (comptes publics)</h2>
			<p>L’attribution du grade « vérifié » fait l’objet d’une évaluation.
			Les critères suivants sont indicatifs et non exhaustifs :</p>

			<ul class="list-disc list-inside ml-4">
				<li>absence de désinformation volontaire, passée ou présente, sur Beam ou ailleurs,</li>
				<li>exclusion automatique des comptes ayant mené des campagnes de désinformation avérées,</li>
				<li>toute condamnation judiciaire liée à la désinformation ou au cyberharcèlement entraîne une inéligibilité,</li>
				<li>respect strict des CGU, de la loi française et des textes applicables.</li>
			</ul>
		</section>

		<section id="retrait">
			<h2 class="text-3xl font-bold mb-2">7. Retrait du badge ou du grade</h2>
			<p>La plateforme se réserve le droit de retirer à tout moment le badge et/ou le grade « vérifié » si le compte :</p>

			<ul class="list-disc list-inside ml-4">
				<li>ne respecte plus les conditions d’attribution,</li>
				<li>diffuse des informations trompeuses ou nuisibles,</li>
				<li>enfreint les CGU ou la législation applicable.</li>
			</ul>

			<p>Le retrait peut être temporaire ou définitif, et intervenir indépendamment d’autres mesures de modération.</p>
		</section>

		<section id="a_lire_aussi">
			<h2 class="text-3xl font-bold mb-2">À lire aussi</h2>
			<RouterLink
				to="/legal/cgu"
				class="text-primary underline decoration-[1.5px] decoration-transparent duration-300 hover:decoration-primary-hovered"
			>
				Conditions Générales d’Utilisation
			</RouterLink>
		</section>
	</main>
</template>
