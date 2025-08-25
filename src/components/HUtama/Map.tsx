import Mapbg from "../../assets/mapbg.png";
import { useEffect } from "react";

export default function MapSection() {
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
    <div className=" relative bg-putih" >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center w-full h-full"
        style={{ backgroundImage: `url(${Mapbg})` }}
      ></div>

      {/* Tali Gantung */}
      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 z-0 flex gap-24 md:gap-40">
        <div className="w-[2px] h-[60px] md:h-[100px] bg-[#2a2154]" />
        <div className="w-[2px] h-[60px] md:h-[100px] bg-[#2a2154]" />
      </div>

      {/* Garis Putih */}
      <div className="w-full h-6 bg-putih relative z-10 shadow-[0_-4px_6px_rgba(0,0,0,0.1),0_4px_6px_rgba(0,0,0,0.1)]">
        <div className="absolute top-0 left-0 right-0 h-2 bg-putih" />
      </div>

      {/* Papan Gantung */}
      <div id="lokasi" className="scroll-mt-25 relative z-10 flex flex-col items-center mt-[60px] md:mt-[100px] mb-4">
        <div className="bg-white px-4 py-2 md:px-6 md:py-3 rounded-xl shadow-md border-2 border-primary text-center">
          <h2 className="text-lg md:text-3xl font-bold text-[#2c2c2c]">
            Lokasi Komunitas Game BM3!
          </h2>
        </div>
      </div>

      {/* Map dengan shadow */}
      <div className="relative px-4 pt-6 pb-12 z-10 flex flex-col items-center">
        <div className="relative w-full max-w-6xl">
          {/* Shadow */}
          <div className="absolute top-3 left-3 w-full h-full rounded-3xl bg-seken opacity-60 z-0" />
          <div className="relative z-10 aspect-[16/9] w-full rounded-3xl overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.3781801059676!2d106.96344307568713!3d-6.209722493774152!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f12!3m3!1m2!1s0x2e6995d20156e367%3A0x5b7cd089c3c57813!2sSMK%20Bina%20Mandiri%20Multimedia%20Cileungsi!5e0!3m2!1sid!2sid!4v1747534491815!5m2!1sid!2sid"
              className="w-full h-full"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi SMK BM3"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
