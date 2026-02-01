/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    "./src/**/*.{html;vue,js,ts}"
  ],
  theme: {
    extend: {
      colors: {
        'background': {
			'primary': 'var(--color-bg)',
			'surface': 'var(--color-bg-surface)'
		},
        'text': {
			'primary': 'var(--color-text)',
			'secondary': 'var(--color-text-secondary)',
			'surface': 'var(--color-text-surface)',
		},
        'primary': '#555BFF',
      },
    },
  },
  plugins: [],
}
