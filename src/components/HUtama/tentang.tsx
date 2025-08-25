import kerja from "../../assets/kerja.jpeg";
import kgl from "../../assets/Komungamelogo.jpg";
import { useEffect } from "react";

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

  return (
    <>
      {/* Garis putih di atas */}
      <div className="w-full h-6 bg-putih relative drop-shadow-xl z-10">
        <div className="absolute top-0 left-0 right-0 h-2" />
      </div>

      {/* Section Tentang */}
      <section id="tentang" className="scroll-mt-15 bg-seken px-4 py-16 relative overflow-hidden">
        <div className="max-w-6xl mx-auto space-y-20 relative z-10">

          {/* Section 1: Gambar Kiri, Teks Kanan */}
          <div className="flex flex-col lg:flex-row items-center gap-10">
            {/* Gambar */}
            <div className="relative w-[160px] h-[160px] sm:w-[180px] sm:h-[180px] md:w-[250px] md:h-[250px] shrink-0 transition-transform hover:scale-105">
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-[2px] h-6 bg-black z-20" />
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-red-500 rounded-full z-30 shadow-md border-[2px] border-white" />
              <div className="absolute top-4 left-4 w-full h-full bg-white rounded-2xl shadow-md z-0" />
              <div className="relative z-10 w-full h-full overflow-hidden rounded-xl border-[6px] border-white shadow-2xl rotate-[-2deg]">
                <img src={kerja} alt="Gambar" className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Teks */}
            <div className="flex-1 text-primary text-center lg:text-left">
              <h2 className="text-putih text-3xl md:text-3xl font-bold mb-4">
                Selamat Datang Di Komunitas Game BM3
              </h2>
              <p className="text-putih leading-relaxed">
                <span className="font-bold">Komunitas Game BM3</span> adalah tempat berkumpulnya siswa-siswi SMK yang memiliki minat di bidang game. Di sini, para pelajar dapat saling berbagi pengalaman, belajar bersama, dan mengembangkan kemampuan baik dalam bermain game maupun soft skill seperti kerjasama dan komunikasi.
                <br /><br />
                Tujuan utama komunitas ini adalah menciptakan lingkungan positif bagi anak-anak SMK untuk menyalurkan hobi secara sehat, memperluas jaringan pertemanan, serta meningkatkan kreativitas dan prestasi di bidang game. Melalui diskusi, pelatihan. Kami ingin mendukung perkembangan potensi anak-anak SMK BM3 di dunia game.
              </p>
            </div>
          </div>

          {/* Section 2: Teks Kiri, Gambar Kanan */}
          <div className="flex flex-col lg:flex-row-reverse items-center gap-10">
            {/* Gambar */}
            <div className="relative w-[160px] h-[160px] sm:w-[180px] sm:h-[180px] md:w-[250px] md:h-[250px] shrink-0 transition-transform hover:scale-105">
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-[2px] h-6 bg-black z-20" />
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-red-500 rounded-full z-30 shadow-md border-[2px] border-white" />
              <div className="absolute top-4 left-4 w-full h-full bg-white rounded-2xl shadow-md z-0" />
              <div className="relative z-10 w-full h-full overflow-hidden rounded-xl border-[6px] border-white shadow-2xl rotate-[2deg]">
                <img src={kgl} alt="Gambar" className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Teks */}
            <div className="flex-1 text-primary text-center lg:text-left">
              <h2 className="text-putih text-2xl md:text-3xl font-bold mb-4">
                Bahasa Pemrograman & Tools yang Digunakan
              </h2>
              <p className="text-putih leading-relaxed">
                Dalam komunitas ini, kami menggunakan beberapa platform dan bahasa pemrograman yang mudah dipahami oleh pemula, seperti <span className="font-semibold">Godot</span> (engine game open source), <span className="font-semibold">Scratch 2</span> (visual programming untuk pemula), dan <span className="font-semibold">Kodu GameLab</span> (alat pembuatan game visual dari Microsoft). Setiap anggota dapat belajar membuat game dari dasar tanpa perlu pengalaman coding sebelumnya.
                <br /><br />
                Kami membahas konsep dasar pemrograman, logika game, desain level, hingga kolaborasi tim. Semua materi disesuaikan agar mudah diikuti oleh siswa SMK.
                <br /><br />
                <span className="font-semibold">Jadwal komunitas: setiap Jumat, pukul 14.30 WIB.</span>
              </p>
            </div>
          </div>
        </div>

        {/* Hiasan Bulat Putih di Pojok Kanan Bawah */}
        <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-white rounded-full opacity-20 sm:opacity-30 md:opacity-50 z-0"></div>

        {/* Hiasan Bulat Putih dari Arah Kiri Atas */}
        <div className="absolute -top-[120px] -left-[70px] w-[300px] h-[290px] bg-white rounded-full opacity-30 z-0"></div>

        {/* Hiasan Bulat Kuning di Belakang Card “Selamat Datang” */}
        <div className="absolute top-[120px] left-[-90px] w-[200px] h-[215px] bg-yellow-300 rounded-full md:opacity-40 opacity-20 z-0"></div>
      </section>
    </>
  );
}
