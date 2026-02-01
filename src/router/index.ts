import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import DiscoverView from '@/views/DiscoverView.vue'

import LoginView from '@/views/account/LoginView.vue'
import RegisterView from '@/views/account/RegisterView.vue'
import LogoutView from '@/views/account/LogoutView.vue'
import PasswordResetView from '@/views/account/PasswordResetView.vue'
import EmailResetView from '@/views/account/EmailResetView.vue'
import SudoView from '@/views/account/SudoView.vue'
import DeleteAccountView from '@/views/account/DeleteAccountView.vue'

import InboxView from '@/views/account/InboxView.vue'
import SettingsView from '@/views/account/SettingsView.vue'

import ProfileView from '@/views/ProfileView.vue'

import WritePostView from '@/views/WritePostView.vue'
import PostView from '@/views/PostView.vue'

import CGUView from '@/views/docs/CGUView.vue'
import GradesView from '@/views/docs/GradesView.vue'
import GradeVerifieView from '@/views/docs/GradeVerifieView.vue'

import NotFoundView from '@/views/errors/NotFoundView.vue'


const router = createRouter({
	history: createWebHistory(import.meta.env.BASE_URL),
	routes: [
		{
			path: '/',
			name: 'home',
			component: HomeView,
		},
		{
			path: '/discover',
			name: 'discover',
			component: DiscoverView,
		},
		{
			path: '/login',
			name: 'login',
			component: LoginView,
		},
		{
			path: '/join',
			name: 'join',
			component: RegisterView,
		},
		{
			path: '/logout',
			name: 'logout',
			component: LogoutView,
		},
		{
			path: '/inbox',
			component: InboxView,
		},
		{
			path: '/settings',
			component: SettingsView,
		},
		{
			path: '/account/sudo',
			component: SudoView,
		},
		{
			path: '/account/password-reset',
			component: PasswordResetView,
		},
		{
			path: '/account/email-reset',
			component: EmailResetView,
		},
		{
			path: '/account/delete',
			component: DeleteAccountView,
		},
		{
			path: '/write',
			name: 'write_post',
			component: WritePostView,
		},
		{
			path: '/@:username',
			name: 'profile',
			component: ProfileView
		},
		{
			path: '/post/:id',
			name: 'post',
			component: PostView
		},
		{
			path: '/post/:id/quote',
			name: 'repost',
			component: WritePostView
		},
		{
			path: '/terms',
			name: 'CGU',
			component: CGUView,
		},
		{
			path: '/help/grades',
			name: 'grades',
			component: GradesView,
		},
		{
			path: '/help/verification',
			name: 'verification',
			component: GradeVerifieView,
		},
		{
			path: '/:pathMatch(.*)*',
			name: 'NotFound',
			component: NotFoundView
		}
	],
})

export default router
