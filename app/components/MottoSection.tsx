// Ini adalah Komponen Server
export default function MottoSection() {
  return (
    <section className="container mx-auto py-12 md:py-16 text-center">
      <h2 className={`font-oswald text-4xl md:text-6xl font-bold uppercase mb-4`}>
        Find Your Fire
      </h2>
      <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto mb-8">
        Motto kami adalah menemukan api semangat dalam diri Anda.
      </p>
      <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 justify-center">
        {/* Tombol Merah Api (Aksen) */}
        <a href="#" className="bg-red-600 text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-red-700 transition-colors duration-200">
          Mulai Perjalananmu
        </a>
        {/* Tombol Hijau (Outline) */}
        <a href="#" className="border-2 border-emerald-600 text-emerald-600 px-8 py-3 rounded-full font-bold text-lg hover:bg-emerald-600 hover:text-white transition-colors duration-200">
          Tour Our Gym
        </a>
      </div>
    </section>
  );
}