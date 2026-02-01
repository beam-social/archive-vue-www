import { ref, reactive } from 'vue';

import { Client } from 'beamsocial';
import type { Session } from 'beamsocial';

export const me = ref<Session | null>(null);

export function setMe(session: Session | null) {
	if (!session) {
		me.value = null;
	} else {
		me.value = reactive(session as any);
	}
}

export async function refreshMe(callback?: () => void) {
	const apiUrl = import.meta.env.VITE_API_URL;
	const client = new Client(apiUrl);

	return client.me().then((session) => {
		setMe(session);

		if (callback && !session) {
			callback();
		}
	});
}

export function clearMe() {
	me.value = null;
}

export function useSession() {
	return { me, setMe, refreshMe, clearMe };
}
