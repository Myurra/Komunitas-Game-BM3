import testingdummy from '../../assets/testindummy.mp4';

export default function Mukaporto() {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={testingdummy} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay hitam transparan */}
      <div className="absolute inset-0 bg-black/25 z-10"></div>

      {/* Konten Hero */}
      <div className="relative z-20 h-full flex items-center px-6 md:px-20">
        <div className="text-left max-w-xl text-white">
          <h1 className="text-3xl md:text-5xl font-bold">
            Hasil Karya Komunitas Game BM3
          </h1>
          <p className="mt-4 text-lg md:text-xl font-semibold">
            Beragam hasil karya kreatif dari komunitas Game BM3, mulai dari game, aset,
            hingga inovasi yang menunjukkan semangat kolaborasi dan dedikasi anggota komunitas.
          </p>

          <button
            className="mt-6 px-6 py-2 bg-button text-putih rounded-md font-semibold flex items-center gap-2 shadow-lg hover:scale-105 transition-transform duration-300"
            onClick={() => {
              const karyaSection = document.getElementById('karya');
              if (karyaSection) {
                karyaSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            Ayo Lihat
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 animate-bounce"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
