import { useState, useEffect } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";
import { awardG } from "./gambar/awardG";
import lomba from "../../assets/orglomba.png";

export default function App() {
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

  const items = awardG;

  const next = () => setActiveIndex((prev) => (prev + 1) % items.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + items.length) % items.length);

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isDesktop = screenWidth > 1024;
  const isTabletOrMobile = screenWidth <= 1024;

  return (
    <div className="scroll-mt-20 pb-0 sm:pb-8 md:pb-20" id="award">
      {/* Judul */}
      <div
        id="penghargaan"
        className="scroll-mt-26 w-full h-6 bg-putih relative shadow-[0_-4px_6px_rgba(0,0,0,0.1),0_4px_6px_rgba(0,0,0,0.1)]"
      >
        <div className="absolute top-0 left-0 right-0 h-2 bg-putih" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
          bg-white px-6 py-3 md:px-6 md:py-3 shadow-md rounded-md border border-primary text-utama text-4xl md:text-5xl font-semibold text-center"
        >
          Penghargaan
        </div>
      </div>

      {/* Konten Utama */}
      <div
        className={`flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 py-30 md:py-20 overflow-x-hidden relative ${
          isTabletOrMobile ? "mt-10" : ""
        }`}
      >
        {/* Hiasan */}
        <div className="absolute bottom-0 -left-24 w-[250px] h-[250px] bg-white rounded-full opacity-20 sm:opacity-30 md:opacity-50 z-0"></div>
        <div className="absolute top-10 right-10 w-4 h-4 bg-yellow-300 rounded-full opacity-80 z-0"></div>
        <div className="absolute top-20 right-24 w-2 h-2 bg-white rounded-full opacity-60 z-0"></div>
        <div className="absolute top-32 right-10 w-3 h-3 bg-yellow-200 rounded-full opacity-50 z-0"></div>
        <div className="absolute top-10 left-10 w-2 h-2 bg-white rounded-full opacity-40 z-0"></div>
        <div className="absolute top-32 left-24 w-3 h-3 bg-yellow-300 rounded-full opacity-60 z-0"></div>
        <div className="absolute top-0 left-1/2 w-[300px] h-[300px] bg-white rounded-full blur-3xl opacity-10 z-0"></div>

        {/* Gambar Orang Hanya di Desktop */}
        {isDesktop && (
          <div className="w-[600px] h-[600px] rounded-lg overflow-hidden">
            <img
              src={lomba}
              alt="Orang dengan PC"
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Carousel */}
        <div className="relative w-[90vw] max-w-[500px] z-10">
          <div className="absolute -top-20 -right-20 w-[250px] h-[250px] bg-yellow-300 rounded-full opacity-30 z-0"></div>
          <div className="relative bg-white shadow-xl rounded-3xl border-[6px] border-gray-300 p-6 pt-8 z-10">
            {/* Gambar */}
            <div className="flex justify-center items-center overflow-hidden rounded-xl mb-4 relative h-[200px] md:h-[300px]">
              <img
                key={
                  Array.isArray(items[activeIndex].image)
                    ? items[activeIndex].image.join(",")
                    : items[activeIndex].image
                }
                src={
                  Array.isArray(items[activeIndex].image)
                    ? items[activeIndex].image[0]
                    : items[activeIndex].image
                }
                alt={items[activeIndex].title}
                className="w-full h-full object-cover rounded-xl absolute"
              />
            </div>

            {/* Judul */}
            <h2 className="text-center text-seken text-xl font-bold text-primary">
              {items[activeIndex].title}
            </h2>

            {/* Chevron Kiri */}
            <button
              onClick={prev}
              className="absolute top-1/2 transform -translate-y-1/2 left-2 md:left-[-40px] bg-white p-2 rounded-full shadow-md hover:bg-gray-200 z-20"
            >
              <ChevronLeftIcon className="w-6 h-6 text-primary" />
            </button>

            {/* Chevron Kanan */}
            <button
              onClick={next}
              className="absolute top-1/2 transform -translate-y-1/2 right-2 md:right-[-40px] bg-white p-2 rounded-full shadow-md hover:bg-gray-200 z-20"
            >
              <ChevronRightIcon className="w-6 h-6 text-primary" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
