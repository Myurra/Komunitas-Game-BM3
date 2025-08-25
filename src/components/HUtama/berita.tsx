import news from "../../assets/news.png";
import { berita } from "./gambar/beritaG";
import { useEffect } from "react";

function toSlug(text: string) {
  return text.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]+/g, "");
}

export default function BeritaSection() {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, []);

  const totalBerita = [...berita].slice(-5).reverse();

  return (
    <div className="bg-utama pt-0">
      {/* Wave Transisi */}
      <div className="-mt-16 relative w-full overflow-hidden">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-32"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            fill="var(--secondary)"
            d="M0,160 C480,0 960,320 1440,160 L1440,320 L0,320 Z"
            style={{
              filter: "drop-shadow(0px -20px 40px rgba(0, 0, 0, 0.2))",
            }}
          />
        </svg>
        <div className="absolute bottom-0 left-0 w-full h-6 bg-seken" />
      </div>

      <div className="bg-seken px-4 pb-6 md:pb-12 flex justify-center flex-col">
        <div id="berita" className="scroll-mt-25 max-w-5xl w-full mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-center text-putih mb-8">
            Berita Terbaru
          </h1>

          <div className="flex flex-col lg:flex-row gap-8 justify-center">
            {/* Kiri: daftar berita */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Berita utama */}
              <div className="md:col-span-2 text-primarys">
                <a href={`/berita/${toSlug(totalBerita[0].title)}`}>
                  <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden shadow-lg cursor-pointer transition hover:scale-[1.02] border border-gray-300">
                    <img
                      src={
                        Array.isArray(totalBerita[0].image)
                          ? totalBerita[0].image[0]
                          : totalBerita[0].image
                      }
                      className="w-full h-full object-cover"
                      alt={totalBerita[0].title}
                      loading="lazy"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-white py-2 px-4 text-center text-primary font-semibold text-lg truncate">
                      {totalBerita[0].title}
                    </div>
                  </div>
                </a>
              </div>

              {/* 4 Berita lainnya */}
              {totalBerita.slice(1).map((item, i) => {
                const slug = toSlug(item.title);
                return (
                  <div key={i}>
                    {/* Desktop */}
                    <a
                      href={`/berita/${slug}`}
                      className="hidden md:block text-primarys relative aspect-[16/9] rounded-xl overflow-hidden shadow-md cursor-pointer transition hover:scale-[1.02] border border-gray-300"
                    >
                      <img
                        src={Array.isArray(item.image) ? item.image[0] : item.image}
                        className="w-full h-full object-cover"
                        alt={item.title}
                        loading="lazy"
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-white py-2 px-4 text-center text-primary font-semibold text-sm truncate">
                        {item.title}
                      </div>
                    </a>

                    {/* Mobile */}
                    <a
                      href={`/berita/${slug}`}
                      className="md:hidden flex gap-3 bg-white p-2 rounded-lg shadow items-center border border-gray-300"
                    >
                      <div className="aspect-[16/9] w-1/2 rounded-md overflow-hidden flex-shrink-0">
                        <img
                          src={Array.isArray(item.image) ? item.image[0] : item.image}
                          className="w-full h-full object-cover"
                          alt={item.title}
                          loading="lazy"
                        />
                      </div>
                      <div className="flex-1 text-primary font-medium text-sm text-center truncate">
                        {item.title}
                      </div>
                    </a>
                  </div>
                );
              })}
            </div>

            {/* Ilustrasi samping */}
            <div className="hidden lg:flex w-1/2 justify-center items-center">
              <div className="h-[500px] w-full rounded-xl overflow-hidden">
                <img
                  src={news}
                  alt="Ilustrasi Berita"
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* Tombol Lihat Lainnya */}
          <div className="text-center mt-8">
            <a href="/berita">
              <button className="bg-button text-white px-6 py-2 rounded-lg shadow transition hover:scale-[1.05] active:scale-95">
                Lihat Berita Lainnya
              </button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
