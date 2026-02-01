<script setup lang="ts">
	import PostWidget from '@/components/widgets/PostWidget.vue';

	import { ref } from 'vue';

	import { Post, User } from 'beamsocial';
	import type { Client, Notification, NotificationPost, NotificationSingle } from 'beamsocial';

	import { deltatime } from '@/utils/time';

	const props = defineProps<{
		notif: Notification
		client: Client
	}>();

	const author = ref<User | null>(null);
	const post = ref<Post | null>(null)

	switch (props.notif.type) {
		case 'like':
			props.client.getPost((props.notif as NotificationPost).target)
				.then(
					data => {
						post.value = data
					}
				)

			break;

		case 'repost':
			props.client.getPost((props.notif as NotificationPost).target)
				.then(
					data => {
						post.value = data
					}
				)

			break;
	}
</script>
<template>
	<div
		v-if="notif.type == 'like'"
		class="flex flex-col bg-background-surface text-text-surface border-2 border-border-surface rounded-3xl p-4 gap-2"
	>
		<div class="flex items-center gap-2">
			<p class="text-subtext text-sm">❤️</p>
			<p class="text-text-primary"><RouterLink class="font-bold" :to="'/@' + (notif.author?.name || 'beam')">{{ notif.author?.display_name || notif.author?.name || 'Utilisateur Inconnu' }}</RouterLink> a kiffé votre publication.</p>
			<p class="text-subtext text-sm">{{ deltatime(new Date(notif.date)) }}</p>
		</div>
		<PostWidget :data=post :me="undefined" />
	</div>

	<div
		v-else-if="notif.type == 'repost'"
		class="flex flex-col bg-background-surface text-text-surface border-2 border-border-surface rounded-3xl p-4 gap-2"
	>
		<div class="flex items-center gap-2">
			<p class="text-subtext text-sm">🔁</p>
			<p class="text-text-primary"><RouterLink class="font-bold" :to="'/@' + (notif.author?.name || 'beam')">{{ notif.author?.display_name || notif.author?.name || 'Utilisateur Inconnu' }}</RouterLink> vous a mentionné(e) dans une publication.</p>
			<p class="text-subtext text-sm">{{ deltatime(new Date(notif.date)) }}</p>
		</div>
		<PostWidget :data=post :me="undefined" />
	</div>

	<div
		v-else-if="notif.type == 'follow'"
		class="flex flex-col bg-background-surface text-text-surface border-2 border-border-surface rounded-3xl p-4 gap-2"
	>
		<div class="flex items-center gap-2">
			<p class="text-subtext text-sm">👥</p>
			<p class="text-text-primary"><RouterLink class="font-bold" :to="'/@' + (notif.author?.name || 'beam')">{{ notif.author?.display_name || notif.author?.name || 'Utilisateur Inconnu' }}</RouterLink> a commencé à vous suivre.</p>
			<p class="text-subtext text-sm">{{ deltatime(new Date(notif.date)) }}</p>
		</div>
	</div>

	<div
		v-else-if="notif.type == 'accept_follow'"
		class="flex flex-col bg-background-surface text-text-surface border-2 border-border-surface rounded-3xl p-4 gap-2"
	>
		<div class="flex items-center gap-2">
			<p class="text-subtext text-sm">👥</p>
			<p class="text-text-primary"><RouterLink class="font-bold" :to="'/@' + (notif.author?.name || 'beam')">{{ notif.author?.display_name || notif.author?.name || 'Utilisateur Inconnu' }}</RouterLink> a accepté votre demande de suivi.</p>
			<p class="text-subtext text-sm">{{ deltatime(new Date(notif.date)) }}</p>
		</div>
	</div>
</template>
