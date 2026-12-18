module.exports = {
  content: ['./src.html'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'] },
      colors: {
        rd: { DEFAULT: '#B91C1C', dark: '#991B1B', tint: '#FEF2F2' },
        gr: { DEFAULT: '#16A34A', dark: '#15803D', tint: '#F0FDF4' },
        ink: '#1F2937', mute: '#6B7280', line: '#E5E7EB', soft: '#F9FAFB',
      },
    },
  },
};
