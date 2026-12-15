/** Colors sampled from the Kontent Shala logo (deep royal blue + navy on white) */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ks: {
          navy: '#0A1247',   // "Kontent" wordmark / dark sections
          royal: '#0A1E9E',  // logo border + "Shala" - primary
          blue: '#2F55F0',   // lighter accent for hovers/highlights
          mist: '#E8EDFF',   // soft tint backgrounds
          ice: '#F5F7FF',    // page tint
        },
      },
      fontFamily: {
        display: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: { soft: '0 20px 50px -20px rgba(10,30,158,.35)' },
    },
  },
  plugins: [],
}
