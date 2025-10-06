/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Cyberpunk Color Palette
        primary: {
          DEFAULT: '#00FFFF', // Cyan
          dark: '#00CCCC',
          light: '#33FFFF',
        },
        secondary: {
          DEFAULT: '#FF0080', // Hot Pink
          dark: '#CC0066',
          light: '#FF33AA',
        },
        accent: {
          DEFAULT: '#00FF00', // Matrix Green
          dark: '#00CC00',
          light: '#33FF33',
        },
        warning: '#FFD700', // Gold
        danger: '#FF0040', // Red
        success: '#00FF41', // Neon Green
        
        // Dark Theme (Cyberpunk)
        dark: {
          bg: '#0A0A0A', // Deep Black
          card: '#111111', // Card Black
          border: '#333333', // Border Gray
          text: '#FFFFFF', // White Text
          muted: '#888888', // Muted Text
        },
        
        // Light Theme (Cyberpunk Light)
        light: {
          bg: '#F0F8FF', // Alice Blue
          card: '#FFFFFF', // Pure White
          border: '#E0E0E0', // Light Gray
          text: '#000000', // Black Text
          muted: '#666666', // Muted Text
        },
        
        // Neon Colors
        neon: {
          cyan: '#00FFFF',
          pink: '#FF0080',
          green: '#00FF00',
          yellow: '#FFFF00',
          purple: '#8000FF',
          orange: '#FF8000',
        },
      },
      fontFamily: {
        sans: ['Orbitron', 'Exo 2', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Orbitron', 'Exo 2', 'sans-serif'],
      },
      animation: {
        'gradient': 'gradient 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'pulse-neon': 'pulseNeon 1.5s ease-in-out infinite',
        'matrix': 'matrix 20s linear infinite',
        'scan': 'scan 3s ease-in-out infinite',
        'glitch': 'glitch 0.3s ease-in-out',
        'hologram': 'hologram 2s ease-in-out infinite',
        'cyber-flicker': 'cyberFlicker 0.15s ease-in-out infinite',
        'neon-pulse': 'neonPulse 2s ease-in-out infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { 
            boxShadow: '0 0 5px #00FFFF, 0 0 10px #00FFFF, 0 0 15px #00FFFF',
            textShadow: '0 0 5px #00FFFF, 0 0 10px #00FFFF'
          },
          '100%': { 
            boxShadow: '0 0 10px #00FFFF, 0 0 20px #00FFFF, 0 0 30px #00FFFF',
            textShadow: '0 0 10px #00FFFF, 0 0 20px #00FFFF'
          },
        },
        pulseNeon: {
          '0%, 100%': { 
            opacity: '1',
            filter: 'brightness(1)'
          },
          '50%': { 
            opacity: '0.8',
            filter: 'brightness(1.2)'
          },
        },
        matrix: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        scan: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100vw)' },
        },
        glitch: {
          '0%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
          '100%': { transform: 'translate(0)' },
        },
        hologram: {
          '0%, 100%': { 
            opacity: '1',
            filter: 'hue-rotate(0deg)'
          },
          '25%': { 
            opacity: '0.8',
            filter: 'hue-rotate(90deg)'
          },
          '50%': { 
            opacity: '0.9',
            filter: 'hue-rotate(180deg)'
          },
          '75%': { 
            opacity: '0.7',
            filter: 'hue-rotate(270deg)'
          },
        },
        cyberFlicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        neonPulse: {
          '0%, 100%': { 
            boxShadow: '0 0 5px currentColor, 0 0 10px currentColor, 0 0 15px currentColor',
            transform: 'scale(1)'
          },
          '50%': { 
            boxShadow: '0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor',
            transform: 'scale(1.05)'
          },
        },
      },
      backgroundImage: {
        'cyber-grid': 'linear-gradient(rgba(0,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.1) 1px, transparent 1px)',
        'neon-gradient': 'linear-gradient(45deg, #00FFFF, #FF0080, #00FF00)',
        'matrix-bg': 'radial-gradient(circle at 20% 50%, rgba(0,255,0,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(0,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 40% 80%, rgba(255,0,128,0.1) 0%, transparent 50%)',
        'cyber-mesh': 'radial-gradient(circle at 25% 25%, rgba(0,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(255,0,128,0.1) 0%, transparent 50%)',
      },
      backdropBlur: {
        'cyber': '10px',
      },
      boxShadow: {
        'neon': '0 0 5px currentColor, 0 0 10px currentColor, 0 0 15px currentColor',
        'neon-lg': '0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor',
        'cyber': '0 0 20px rgba(0,255,255,0.5), inset 0 0 20px rgba(0,255,255,0.1)',
        'cyber-lg': '0 0 30px rgba(0,255,255,0.6), inset 0 0 30px rgba(0,255,255,0.2)',
      },
      textShadow: {
        'neon': '0 0 5px currentColor, 0 0 10px currentColor, 0 0 15px currentColor',
        'neon-lg': '0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor',
      },
    },
  },
  plugins: [],
}