/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {50:"#faf8fe",100:"#f3effc",200:"#e6defa",300:"#d2c3f4",400:"#b49de8",500:"#7c5fc2",600:"#6a4fae",700:"#583f93",800:"#473377",900:"#382a5c",950:"#22193a"},
        indigo: {50:"#faf8fe",100:"#f3effc",200:"#e6defa",300:"#d2c3f4",400:"#b49de8",500:"#7c5fc2",600:"#6a4fae",700:"#583f93",800:"#473377",900:"#382a5c",950:"#22193a"},
        violet: {50:"#faf8fe",100:"#f3effc",200:"#e6defa",300:"#d2c3f4",400:"#b49de8",500:"#7c5fc2",600:"#6a4fae",700:"#583f93",800:"#473377",900:"#382a5c",950:"#22193a"},
        purple: {50:"#faf8fe",100:"#f3effc",200:"#e6defa",300:"#d2c3f4",400:"#b49de8",500:"#7c5fc2",600:"#6a4fae",700:"#583f93",800:"#473377",900:"#382a5c",950:"#22193a"},
        blue: {50:"#faf8fe",100:"#f3effc",200:"#e6defa",300:"#d2c3f4",400:"#b49de8",500:"#7c5fc2",600:"#6a4fae",700:"#583f93",800:"#473377",900:"#382a5c",950:"#22193a"},
        sky: {50:"#faf8fe",100:"#f3effc",200:"#e6defa",300:"#d2c3f4",400:"#b49de8",500:"#7c5fc2",600:"#6a4fae",700:"#583f93",800:"#473377",900:"#382a5c",950:"#22193a"},
        cyan: {50:"#faf8fe",100:"#f3effc",200:"#e6defa",300:"#d2c3f4",400:"#b49de8",500:"#7c5fc2",600:"#6a4fae",700:"#583f93",800:"#473377",900:"#382a5c",950:"#22193a"},
        pink: {50:"#faf8fe",100:"#f3effc",200:"#e6defa",300:"#d2c3f4",400:"#b49de8",500:"#7c5fc2",600:"#6a4fae",700:"#583f93",800:"#473377",900:"#382a5c",950:"#22193a"},
        amber: {50:"#faf7f0",100:"#f3ecdc",200:"#e6d7b8",300:"#d3bb8a",400:"#bb9c62",500:"#a3834a",600:"#87693a",700:"#6b5330",800:"#55432a",900:"#463826",950:"#281f14"},
        yellow: {50:"#faf7f0",100:"#f3ecdc",200:"#e6d7b8",300:"#d3bb8a",400:"#bb9c62",500:"#a3834a",600:"#87693a",700:"#6b5330",800:"#55432a",900:"#463826",950:"#281f14"},
        orange: {50:"#faf7f0",100:"#f3ecdc",200:"#e6d7b8",300:"#d3bb8a",400:"#bb9c62",500:"#a3834a",600:"#87693a",700:"#6b5330",800:"#55432a",900:"#463826",950:"#281f14"},
        emerald: {50:"#f3f6f3",100:"#e4ebe4",200:"#c9d7ca",300:"#a2baa5",400:"#769579",500:"#56775a",600:"#435f47",700:"#374c3a",800:"#2d3e30",900:"#263329",950:"#131c15"},
        green: {50:"#f3f6f3",100:"#e4ebe4",200:"#c9d7ca",300:"#a2baa5",400:"#769579",500:"#56775a",600:"#435f47",700:"#374c3a",800:"#2d3e30",900:"#263329",950:"#131c15"},
        teal: {50:"#f3f6f3",100:"#e4ebe4",200:"#c9d7ca",300:"#a2baa5",400:"#769579",500:"#56775a",600:"#435f47",700:"#374c3a",800:"#2d3e30",900:"#263329",950:"#131c15"},
        red: {50:"#faf4f2",100:"#f4e6e2",200:"#e8ccc4",300:"#d6a69a",400:"#bd7a6b",500:"#a35a4b",600:"#8a473a",700:"#723b31",800:"#5f332c",900:"#512e29",950:"#2c1512"},
        rose: {50:"#faf4f2",100:"#f4e6e2",200:"#e8ccc4",300:"#d6a69a",400:"#bd7a6b",500:"#a35a4b",600:"#8a473a",700:"#723b31",800:"#5f332c",900:"#512e29",950:"#2c1512"},
        surface: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          800: "#1e2433",
          850: "#181f2e",
          900: "#111827",
          950: "#0a0f1a",
        },
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        sans: ["'Manrope'", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-up": "fadeUp 0.5s ease forwards",
        "fade-in": "fadeIn 0.4s ease forwards",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
        "spin-slow": "spin 3s linear infinite",
      },
      keyframes: {
        fadeUp: { from: { opacity: 0, transform: "translateY(20px)" }, to: { opacity: 1, transform: "translateY(0)" } },
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        float: { "0%,100%": { transform: "translateY(0px)" }, "50%": { transform: "translateY(-12px)" } },
        shimmer: { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } },
      },
    },
  },
  plugins: [],
};
