/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#f0f7ff',
                    100: '#e0efff',
                    200: '#b9dfff',
                    300: '#7cc4ff',
                    400: '#36a5ff',
                    500: '#0c87f2',
                    600: '#006acf',
                    700: '#0054a8',
                    800: '#04478a',
                    900: '#0a3d72',
                    950: '#06264b',
                },
                surface: {
                    50: '#fafafa',
                    100: '#f5f5f5',
                    200: '#e5e5e5',
                    300: '#d4d4d4',
                    400: '#a3a3a3',
                    500: '#737373',
                    600: '#525252',
                    700: '#404040',
                    800: '#262626',
                    900: '#171717',
                    950: '#0a0a0a',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
                mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
                display: ['Inter', 'system-ui', 'sans-serif'],
            },
            fontSize: {
                '2xs': ['0.625rem', { lineHeight: '0.875rem' }],
            },
            spacing: {
                '18': '4.5rem',
                '88': '22rem',
                '112': '28rem',
                '128': '32rem',
            },
            maxWidth: {
                '8xl': '88rem',
            },
            borderRadius: {
                '4xl': '2rem',
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-out',
                'fade-in-up': 'fadeInUp 0.6s ease-out',
                'fade-in-down': 'fadeInDown 0.4s ease-out',
                'slide-in-right': 'slideInRight 0.3s ease-out',
                'scale-in': 'scaleIn 0.3s ease-out',
                'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                fadeInUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                fadeInDown: {
                    '0%': { opacity: '0', transform: 'translateY(-10px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                slideInRight: {
                    '0%': { opacity: '0', transform: 'translateX(20px)' },
                    '100%': { opacity: '1', transform: 'translateX(0)' },
                },
                scaleIn: {
                    '0%': { opacity: '0', transform: 'scale(0.95)' },
                    '100%': { opacity: '1', transform: 'scale(1)' },
                },
                pulseSoft: {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.7' },
                },
            },
            typography: ({ theme }) => ({
                DEFAULT: {
                    css: {
                        '--tw-prose-body': theme('colors.surface.700'),
                        '--tw-prose-headings': theme('colors.surface.900'),
                        '--tw-prose-links': theme('colors.primary.600'),
                        '--tw-prose-bold': theme('colors.surface.900'),
                        '--tw-prose-code': theme('colors.primary.700'),
                        '--tw-prose-quotes': theme('colors.surface.600'),
                        '--tw-prose-quote-borders': theme('colors.primary.300'),
                        maxWidth: 'none',
                        a: {
                            textDecoration: 'underline',
                            textUnderlineOffset: '3px',
                            textDecorationColor: theme('colors.primary.300'),
                            fontWeight: '500',
                            '&:hover': {
                                textDecorationColor: theme('colors.primary.600'),
                            },
                        },
                        'h2, h3, h4': {
                            scrollMarginTop: '6rem',
                        },
                        code: {
                            backgroundColor: theme('colors.surface.100'),
                            borderRadius: theme('borderRadius.md'),
                            padding: '0.15em 0.35em',
                            fontWeight: '500',
                            fontSize: '0.875em',
                        },
                        'code::before': { content: 'none' },
                        'code::after': { content: 'none' },
                        'pre code': {
                            backgroundColor: 'transparent',
                            padding: '0',
                        },
                        pre: {
                            backgroundColor: theme('colors.surface.900'),
                            borderRadius: theme('borderRadius.xl'),
                            border: `1px solid ${theme('colors.surface.200')}`,
                        },
                        blockquote: {
                            fontStyle: 'italic',
                            borderLeftWidth: '3px',
                            borderLeftColor: theme('colors.primary.400'),
                            backgroundColor: theme('colors.primary.50'),
                            padding: '1rem 1.25rem',
                            borderRadius: `0 ${theme('borderRadius.lg')} ${theme('borderRadius.lg')} 0`,
                        },
                        img: {
                            borderRadius: theme('borderRadius.xl'),
                        },
                        table: {
                            fontSize: '0.875rem',
                        },
                        'thead th': {
                            backgroundColor: theme('colors.surface.50'),
                            fontWeight: '600',
                        },
                    },
                },
                invert: {
                    css: {
                        '--tw-prose-body': theme('colors.surface.300'),
                        '--tw-prose-headings': theme('colors.surface.50'),
                        '--tw-prose-links': theme('colors.primary.400'),
                        '--tw-prose-bold': theme('colors.surface.100'),
                        '--tw-prose-code': theme('colors.primary.300'),
                        '--tw-prose-quotes': theme('colors.surface.400'),
                        '--tw-prose-quote-borders': theme('colors.primary.600'),
                        code: {
                            backgroundColor: theme('colors.surface.800'),
                        },
                        pre: {
                            backgroundColor: theme('colors.surface.950'),
                            borderColor: theme('colors.surface.700'),
                        },
                        blockquote: {
                            borderLeftColor: theme('colors.primary.500'),
                            backgroundColor: 'rgba(12, 135, 242, 0.08)',
                        },
                        'thead th': {
                            backgroundColor: theme('colors.surface.800'),
                        },
                    },
                },
            }),
        },
    },
    plugins: [
        require('@tailwindcss/typography'),
    ],
};
