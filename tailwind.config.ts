import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    // Path ini memberi tahu Tailwind untuk memindai SEMUA file di dalam folder 'app/'
    // karena semua komponen dan halaman Anda ada di dalam 'app/'
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Menambahkan font kustom Anda ke Tailwind
      fontFamily: {
        'roboto': ['var(--font-roboto)', 'sans-serif'],
        'oswald': ['var(--font-oswald)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;