/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    theme: {
        extend: {
            colors: {
                primary: 'var(--primary)',
                secondary: 'var(--secondary)',
                accent: 'var(--accent)',
                tertiary: 'var(--tertiary)',
                dark: 'var(--dark)',
                light: 'var(--light)',
                background: 'var(--background)',
                star: 'var(--star)',
                cream: 'var(--cream)',
            },
            fontFamily: {
                heading: ['var(--font-heading)', 'sans-serif'],
                body: ['var(--font-body)', 'sans-serif'],
                display: ['var(--font-display)', 'cursive'],
            },
            boxShadow: {
                'arctic': '0 12px 24px rgba(14, 165, 233, 0.15)',
                'cosmic': '0 0 20px rgba(99, 102, 241, 0.4)',
                'tropical': '0 8px 24px rgba(20, 184, 166, 0.3)',
                'vintage': '4px 4px 0 rgba(194, 65, 12, 0.2)',
            }
        },
    },
    plugins: [],
};
