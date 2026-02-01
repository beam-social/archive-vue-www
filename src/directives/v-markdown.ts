import type { Directive } from 'vue';
import { renderMMarkdown } from 'mmi-md';
import DOMPurify from 'dompurify';

interface MarkdownBinding {
	value: string;
}


async function renderMarkdownOnly(src: string): Promise<string> {
	const parsed = renderMMarkdown(src ?? '');
	return DOMPurify.sanitize(parsed);
}

const vMarkdown: Directive<HTMLElement, string> = {
	async mounted(el, binding: MarkdownBinding) {
		if (binding.value) {
			el.innerHTML = await renderMarkdownOnly(binding.value);
		} else {
			el.innerHTML = '';
		}
	},

	async updated(el, binding: MarkdownBinding) {
		if (binding.value) {
			el.innerHTML = await renderMarkdownOnly(binding.value);
		} else {
			el.innerHTML = '';
		}
	}
};

export default vMarkdown;
