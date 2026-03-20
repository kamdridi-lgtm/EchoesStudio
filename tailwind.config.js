/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050816",
        panel: "#0f172a",
        line: "rgba(148, 163, 184, 0.18)",
        glow: "#42d6ff",
        ember: "#ff8a3d"
      },
      boxShadow: {
        panel: "0 24px 80px rgba(5, 8, 22, 0.55)",
        glow: "0 0 0 1px rgba(66, 214, 255, 0.18), 0 24px 80px rgba(9, 14, 28, 0.55)"
      },
      backgroundImage: {
        aura: "radial-gradient(circle at top, rgba(66,214,255,0.18), transparent 36%), radial-gradient(circle at 80% 10%, rgba(255,138,61,0.14), transparent 28%), linear-gradient(180deg, #040814 0%, #071120 52%, #04060d 100%)"
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        pulsebar: "pulsebar 1.6s ease-in-out infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        },
        pulsebar: {
          "0%, 100%": { opacity: "0.45", transform: "scaleX(0.98)" },
          "50%": { opacity: "1", transform: "scaleX(1)" }
        }
      }
    }
  },
  plugins: []
};
