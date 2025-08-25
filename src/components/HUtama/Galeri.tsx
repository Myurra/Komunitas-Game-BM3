import { useState, useEffect } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";
import { galeriData } from "./gambar/galeriG";

export default function Galeri() {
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

  const [activeIndex, setActiveIndex] = useState(0);
  const [screenWidth, setScreenWidth] = useState<number>(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = screenWidth <= 768;
  const isTablet = screenWidth <= 1024 && screenWidth > 768;

  const prev = () =>
    setActiveIndex((prev) => (prev - 1 + galeriData.length) % galeriData.length);
  const next = () =>
    setActiveIndex((prev) => (prev + 1) % galeriData.length);

  const getDisplayImages = () => {
    if (isMobile || isTablet) {
      return [{ ...galeriData[activeIndex], position: "center" }];
    }
    const prevIndex = (activeIndex - 1 + galeriData.length) % galeriData.length;
    const nextIndex = (activeIndex + 1) % galeriData.length;
    return [
      { ...galeriData[prevIndex], position: "side" },
      { ...galeriData[activeIndex], position: "center" },
      { ...galeriData[nextIndex], position: "side" },
    ];
  };

  return (
    <div className="scroll-mt-20 min-h-[80vh] bg-utama" id="galeri">
      {/* SVG Lengkungan */}
      <div className="relative w-full overflow-hidden">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-32"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            fill="var(--secondary)"
            d="M0,160 C480,320 960,0 1440,160 L1440,0 L0,0 Z"
            style={{ filter: "drop-shadow(0px 40px 40px rgba(0, 0, 0, 0.2))" }}
          />
        </svg>
      </div>

      {/* Judul */}
      <div className="text-center pb-4 md:pb-12 pt-8 md:pt-12">
        <h1 className="text-4xl md:text-5xl text-putih text-primary font-bold">
          Galeri Komunitas
        </h1>
      </div>

      {/* Carousel */}
      <div className="relative w-full flex justify-center items-center py-10">
        {/* Chevron Kiri */}
        <button
          onClick={prev}
          className={`absolute top-1/2 -translate-y-1/2 bg-white text-black p-3 rounded-full shadow-md hover:bg-gray-200 z-30 ${isMobile || isTablet
            ? "left-[calc(50%-48vw)]"
            : "left-[calc(50%-400px)]"
            }`}
        >
          <ChevronLeftIcon className="w-6 h-6 text-primary" />
        </button>

        {/* Gambar Carousel */}
        <div className="relative flex gap-6 items-center justify-center">
          {getDisplayImages().map((item, index) => (
            <div
              key={index}
              className={`relative group rounded-xl overflow-hidden shadow-lg transition-all duration-300 ${item.position === "center"
                ? isMobile
                  ? "w-[90vw] aspect-[16/9]"
                  : isTablet
                    ? screenWidth === 1024
                      ? "w-[95vw] max-w-[850px] aspect-[16/9]"
                      : "w-[90vw] max-w-[600px] aspect-[16/9]"
                    : "w-[720px] aspect-[16/9] hover:scale-105"
                : "w-[250px] aspect-[16/9] opacity-40 blur-sm hidden md:block"
                }`}
            >
              <img
                src={item.image}
                alt={`Gambar ${index}`}
                className="w-full h-full object-cover"
              />
              {item.position === "center" && (
                <>
                  {/* Mobile & Tablet: langsung tampil */}
                  <div className="absolute inset-0 bg-black/30 text-white flex items-center justify-center text-center font-semibold lg:hidden">
                    <p className="px-3 truncate text-xs md:text-base font-semibold">
                      {item.title}
                    </p>
                  </div>

                  {/* Desktop: tampil saat hover */}
                  <div className="absolute inset-0 bg-black/40 text-white hidden lg:flex items-center justify-center text-xl font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="px-6 truncate">{item.title}</p>
                  </div>
                </>
              )}

            </div>
          ))}
        </div>

        {/* Chevron Kanan */}
        <button
          onClick={next}
          className={`absolute top-1/2 -translate-y-1/2 bg-white text-black p-3 rounded-full shadow-md hover:bg-gray-200 z-30 ${isMobile || isTablet
            ? "right-[calc(50%-48vw)]"
            : "right-[calc(50%-400px)]"
            }`}
        >
          <ChevronRightIcon className="w-6 h-6 text-primary" />
        </button>
      </div>
    </div>
  );
}
