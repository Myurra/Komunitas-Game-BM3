import cloudimage from '../../assets/cloudimage.png';
import { projects } from './gambar/KaryaG';

export default function Karya() {
  return (
    <div className="relative">
      {/* Awan Background */}
      <img
        src={cloudimage}
        alt="Awan"
        className="w-full object-cover rotate-180 absolute top-0 left-0 z-30 pointer-events-none"
      />

      <section className="pt-20 md:pt-70 pb-16 text-center bg-hitam relative z-20">
        <h2
          id="karya"
          className="scroll-mt-20 text-3xl md:text-5xl text-putih font-bold mb-3 mt-6 md:mt-[50px] pt-6 md:pt-[30px]"
        >
          Karya Komunitas Game BM3
        </h2>

        <p className="text-sm text-yellow-300 mb-10 italic">
          ⚠️ Peringatan! Beberapa game mungkin tidak sepenuhnya kompatibel di perangkat seluler.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <a
              key={index}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-800 rounded-lg overflow-hidden shadow-lg cursor-pointer group transform transition-transform duration-300 hover:scale-105"
            >
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transform transition-transform duration-500 ease-in-out group-hover:scale-110"
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-white">
                  {project.title}
                </h3>
              </div>
            </a>
          ))}
        </div>

        {/* Tombol Opsional */}
        <a
          href="https://bm3gamehouse.my.id/"
          target="_blank"
          rel="noopener noreferrer"
        >
            <button className="text-putih mt-10 px-6 py-2 bg-button font-semibold rounded z-20 relative transition-transform duration-300 hover:scale-105 active:scale-95 focus:scale-100">
            Lihat Lainnya
            </button>
        </a>
      </section>
    </div>
  );
}
