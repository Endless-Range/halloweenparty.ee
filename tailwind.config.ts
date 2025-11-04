import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx,astro}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				// Halloween Theme Colors
				halloween: {
					orange: 'hsl(var(--halloween-orange))',
					purple: 'hsl(var(--halloween-purple))',
					green: 'hsl(var(--halloween-green))',
					pink: 'hsl(var(--halloween-pink))',
					gold: 'hsl(var(--halloween-gold))',
				}
			},
			backgroundImage: {
				'gradient-hero': 'var(--gradient-hero)',
				'gradient-card': 'var(--gradient-card)',
				'gradient-accent': 'var(--gradient-accent)',
				'gradient-spooky': 'var(--gradient-spooky)',
			},
			boxShadow: {
				'orange-glow': 'var(--shadow-orange-glow)',
				'purple-glow': 'var(--shadow-purple-glow)',
				'green-glow': 'var(--shadow-green-glow)',
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'float-spooky': {
					'0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
					'50%': { transform: 'translateY(-10px) rotate(2deg)' }
				},
				'glow-pulse': {
					'0%, 100%': { boxShadow: 'var(--shadow-orange-glow)' },
					'50%': { boxShadow: 'var(--shadow-purple-glow)' }
				},
				'bounce-halloween': {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-5px)' }
				},
				'fade-in-up': {
					'from': {
						opacity: '0',
						transform: 'translateY(30px)'
					},
					'to': {
						opacity: '1',
						transform: 'translateY(0)'
					}
				}
			},
			animation: {
				'float-spooky': 'float-spooky 3s ease-in-out infinite',
				'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
				'bounce-halloween': 'bounce-halloween 1s ease-in-out infinite',
				'fade-in-up': 'fade-in-up 0.6s ease-out',
			},
			fontFamily: {
				'spooky': ['Creepster', 'cursive'],
				'halloween': ['Griffy', 'cursive'],
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
