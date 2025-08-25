import React, { useEffect, useState } from "react";
import gate from "../../assets/gatea.png";
import building from "../../assets/building.png";
import morning from "../../assets/morning.png";
import evening from "../../assets/evening.png";
import night from "../../assets/night.png";

const backgrounds = [morning, evening, night];

const Hero: React.FC = () => {
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const now = new Date();
    const utcHour = now.getUTCHours(); // Waktu UTC
    const wibHour = (utcHour + 7) % 24; // Konversi ke WIB

    if (wibHour >= 6 && wibHour < 16) {
      setBgIndex(0); // morning
    } else if (wibHour >= 16 && wibHour < 19) {
      setBgIndex(1); // evening
    } else {
      setBgIndex(2); // night
    }
  }, []); // hanya dijalankan sekali saat halaman dimuat

  return (
    <div id="beranda" className="scroll-mt-24">
      <section className="relative w-full h-[45vh] md:h-screen overflow-hidden bg-black text-white flex items-end justify-center">
        {/* Background Dinamis */}
        <img
          key={bgIndex}
          src={backgrounds[bgIndex]}
          alt="Background"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />

        {/* Gedung */}
        <img
          src={building}
          alt="Building"
          className="absolute z-10 left-1/2 -translate-x-1/2 bottom-0 w-full max-h-[35vh] md:max-h-[105vh] object-contain"
        />

        {/* Gerbang */}
        <img
          src={gate}
          alt="Gate"
          className="absolute z-20 left-1/2 -translate-x-1/2 bottom-[-1vh] md:bottom-[-3vh] w-screen max-w-none h-auto max-h-[18vh] md:max-h-[47vh]"
        />
      </section>
    </div>
  );
};

export default Hero;
