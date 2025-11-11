// File: app/page.tsx

// DIUBAH: Impor sekarang menggunakan './'
// Ini adalah path yang benar untuk struktur baru Anda
import Header from "./components/Header";
import HeroSlider from "./components/HeroSlider";
import MottoSection from "./components/MottoSection";
import AboutSection from "./components/AboutSection";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSlider />
      <MottoSection />
      <AboutSection />
      {/* Tambahkan komponen lain di sini nanti */}
    </main>
  );
}