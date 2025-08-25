import bgImage from "../../assets/bgtim.png";
import { partners, akustik } from "./gambar/PartnersG";
import { useEffect } from "react";

export default function PartnerSection() {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        // Delay agar memastikan komponen sudah dirender
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, []);

  return (
    <section id="kolaborator"
      className="scroll-mt-10 relative pt-48 pb-12 px-6 min-h-screen flex flex-col items-center bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* SVG Lengkung Hijau */}
      <div className="absolute top-0 left-0 w-full h-30 md:h-38 overflow-hidden z-0">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            fill="#667a3f"
            d="M0,160 C480,470 960,0 1440,250 L1440,0 L0,0 Z"
            style={{
              filter: "drop-shadow(0px 50px 15px rgba(0, 0, 0, 0.2))",
            }}
          />
        </svg>
      </div>

      {/* Papan Nama */}
      <div className="absolute top-10 left-1/2 transform -translate-x-1/2 bg-white shadow-2xl px-4 py-3 rounded-md md:rounded-full md:px-16 md:py-6 z-10 text-center w-[75%] md:max-w-[700px]">
        <h2 className="text-base md:text-4xl text-judul font-bold">
          Kolaborator Kami
        </h2>
        <p className="text-xs md:text-sm font-semibold text-subjudul mt-1 md:mt-2">
          Kami juga melakukan kolaborator antar Komunitas/Ekstrakulikuler lainnya seperti :
        </p>
      </div>

      {/* Konten Mitra */}
      <div className="flex flex-col gap-y-6 md:gap-y-10 max-w-5xl w-full z-10 mt-2 md:mt-16  text-xl md:text-2xl">
        {/* Tampilan Desktop */}
        <div className="hidden md:flex md:flex-col gap-y-10">
          <div className="flex justify-between">
            <StaticCard {...partners[0]} />
            <StaticCard {...partners[1]} />
          </div>
          <div className="flex justify-between">
            <StaticCard {...partners[2]} />
            <StaticCard {...partners[3]} />
          </div>
        </div>

        {/* Tampilan Mobile */}
        <div className="flex flex-col items-center gap-6 md:hidden">
          {partners.map((item, index) => (
            <StaticCard key={index} {...item} />
          ))}
        </div>

        {/* Tengah Bawah */}
        <div className="flex justify-between items-center bg-yellow-400 font-semibold px-6 rounded-lg shadow-md h-[100px] w-full md:w-[45%] mx-auto overflow-visible relative transition-all transform hover:scale-105 hover:shadow-2xl">
          <span className="z-10 pl-6 text-base md:text-lg transition-transform duration-300 hover:scale-105">
            {akustik.textLeft}
          </span>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 hover:scale-105">
            <img
              src={akustik.img}
              alt="Akustik"
              className="w-[80px] h-[80px] md:w-[100px] md:h-[100px] lg:w-[145px] lg:h-[145px] object-contain"
            />
          </div>
          <span className="z-10 pr-6 text-base md:text-lg transition-transform duration-300 hover:scale-105">
            {akustik.textRight}
          </span>
        </div>
      </div>
    </section>
  );
}

function StaticCard({
  img,
  text,
  left = false,
}: {
  img: string;
  text: string;
  left?: boolean;
}) {
  return (
    <div
      className={`bg-yellow-400 font-semibold py-5 px-6 rounded-lg shadow-md flex items-center gap-4 w-full md:w-[45%] h-[100px] overflow-visible relative transition-all transform hover:scale-105 hover:shadow-2xl ${left
        ? "pl-40 pr-6"
        : "pr-40 pl-6 justify-between text-right"
        }`}
    >
      {left ? (
        <>
          <div className="absolute top-1/2 left-3 -translate-y-1/2 transition-transform duration-300 hover:scale-110">
            <img
              src={img}
              alt={text}
              className="w-[80px] h-[80px] md:w-[110px] md:h-[110px] lg:w-[120px] lg:h-[120px] object-contain"
            />
          </div>
          <span className="text-center md:text-left text-xl md:text-lg w-full transition-transform duration-300 hover:scale-105">
            {text}
          </span>
        </>
      ) : (
        <>
          <span className="text-center md:text-right text-xl md:text-lg w-full transition-transform duration-300 hover:scale-105">
            {text}
          </span>
          <div className="absolute top-1/2 right-3 -translate-y-1/2 transition-transform duration-300 hover:scale-110">
            <img
              src={img}
              alt={text}
              className="w-[80px] h-[80px] md:w-[110px] md:h-[110px] lg:w-[130px] lg:h-[130px] object-contain"
            />
          </div>
        </>
      )}
    </div>
  );
}
