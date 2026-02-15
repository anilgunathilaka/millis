export default {
  content: ["./index.html","./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Oswald", "system-ui", "sans-serif"],
        "open-sans": ["Open Sans", "system-ui", "sans-serif"]
      },
      colors: {
        primary: "#FBBF24",
        dark: "#1A202C",
        "dark-card": "#2D3748",
        "about-bg": "#0a0f1a",
        "card-dark": "#111623",
        "card-border": "#333C4F",
        "icon-amber": "#B07C27",
        "card-blue": "#313C7B",
        "card-orange": "#FF9C01",
        "tag-brown": "#8c512d"
      }
    }
  },
  plugins: []
};