/* Runs before first paint: dark is default, light only if the visitor chose it */
try { if (localStorage.getItem('theme') === 'light') document.documentElement.classList.remove('dark'); } catch (e) {}

tailwind.config = { theme: { extend: { fontFamily: {
  sans: ['Inter','sans-serif'], heading: ['Outfit','sans-serif'], mono: ['JetBrains Mono','monospace'] } } } };
