// Ini adalah Komponen Server
export default function AboutSection() {
  return (
    <section className="container mx-auto pb-16 md:pb-24 p-4">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className={`font-oswald text-3xl md:text-4xl font-bold mb-6 text-gray-900`}>
          TENTANG KN FITNESS
        </h2>
        <p className="text-lg text-gray-700 mb-8">
          KN Fitness bukan sekadar gym, kami adalah komunitas. Berdiri sejak 2023, kami berdedikasi untuk membantu Anda menemukan kekuatan sejati Anda melalui fasilitas terbaik dan bimbingan personal trainer profesional.
        </p>
      </div>
    </section>
  );
}