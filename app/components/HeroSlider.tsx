// Ini adalah Komponen Server, tidak perlu 'use client'
export default function HeroSlider() {
  
  // Daftar gambar untuk slider
  const slides = [
    { id: 1, image: "/kn-1.jpg" },
    { id: 2, image: "/kn-2.jpg" }, // Pastikan Anda punya file /public/kn-2.jpg
    { id: 3, image: "/kn-3.jpg" }, // Pastikan Anda punya file /public/kn-3.jpg
  ];

  return (
    <section className="h-[70vh] w-full overflow-hidden relative">
      {/* Pastikan Anda sudah menambahkan @keyframes slide di globals.css */}
      <div className="flex h-full w-[300%] animate-slide">
        {slides.map((slide) => (
          <div 
            key={slide.id}
            className="w-full h-full flex-shrink-0 bg-cover bg-center" 
            style={{ backgroundImage: `url('${slide.image}')` }}
          ></div>
        ))}
      </div>
    </section>
  );
}