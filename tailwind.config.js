module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Ultra-Premium B2B Color Palette
        teak: '#6B4423', // Deep, rich teak - more sophisticated
        'teak-dark': '#4A2C17', // Even deeper for contrast
        'teak-light': '#E8DCC0', // Warm, luxurious cream
        gold: '#C9A96E', // Antique gold - more refined
        'gold-dark': '#8B6914', // Richer gold for accents
        'gold-light': '#F4E4BC', // Subtle gold highlights
        platinum: '#E5E4E2', // Platinum for luxury accents
        charcoal: '#0F0F0F', // Deepest charcoal for sophistication
        'charcoal-light': '#1A1A1A', // Premium dark gray
        ivory: '#FFFFF0', // Purest ivory
        cream: '#F8F6F0', // Ultra-luxury cream
        sage: '#708238', // Sophisticated sage green
        'sage-dark': '#4A5D23', // Deeper sage
        // B2B Luxury Palette
        'luxury-black': '#000000',
        'luxury-white': '#FFFFFF',
        'luxury-gray': '#F5F5F5',
        'luxury-beige': '#F0EDE6',
        'metallic-silver': '#C0C0C0',
        'deep-navy': '#1B1F3B',
        'burgundy': '#722F37',
        'emerald': '#004D40'
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        'luxury-soft': '0 4px 20px rgba(0, 0, 0, 0.08)',
        'luxury-medium': '0 8px 32px rgba(0, 0, 0, 0.12)',
        'luxury-strong': '0 16px 48px rgba(0, 0, 0, 0.15)',
        'gold-glow': '0 0 20px rgba(212, 175, 55, 0.3)',
        'elevated-lg': '0 16px 40px rgba(8, 8, 10, 0.12)'
      },
      borderRadius: {
        'xl-2': '1.25rem',
        '3xl': '1.75rem',
        'luxury': '2rem'
      },
      letterSpacing: {
        'wide-loose': '0.02em',
        'luxury-tight': '-0.01em'
      },
      fontSize: {
        'hero-5xl': ['4.5rem', { lineHeight: '1.03', letterSpacing: '-0.02em' }],
        'luxury-xl': ['1.375rem', { lineHeight: '1.6', letterSpacing: '0.01em' }]
      },
      backgroundImage: {
        'luxury-gradient': 'linear-gradient(135deg, #F5F5DC 0%, #F4E4BC 50%, #FFFFF0 100%)',
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)',
        'charcoal-gradient': 'linear-gradient(135deg, #1C1C1C 0%, #2D2D2D 100%)'
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography')({
      className: 'prose',
      theme: {
        extend: {
          typography: {
            DEFAULT: {
              css: {
                fontFamily: 'var(--font-inter), system-ui, sans-serif',
                h1: {
                  fontFamily: 'var(--font-playfair), serif',
                },
                h2: {
                  fontFamily: 'var(--font-playfair), serif',
                },
                h3: {
                  fontFamily: 'var(--font-playfair), serif',
                },
                h4: {
                  fontFamily: 'var(--font-playfair), serif',
                },
              },
            },
          },
        },
      },
    }),
  ],
}
