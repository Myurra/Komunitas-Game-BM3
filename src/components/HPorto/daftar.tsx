import { FaWhatsapp } from "react-icons/fa";
import cloudimage from "../../assets/cloudimage.png";

export default function Career() {
  const whatsappLink =
    "https://wa.me/6285183053038?text=Halo%20permisi%2C%20saya%20tertarik%20untuk%20masuk%20ke%20Komunitas%20Game%2C%20dan%20saya%20menunggu%20informasi%20tentang%20selanjutnya.%20Terimakasih%20%F0%9F%99%8F";

  return (
    <section className="py-16 text-center bg-hitam relative min-h-screen">
      {/* Background Awan */}
      <img
        src={cloudimage}
        alt="Awan"
        className="w-full object-cover absolute bottom-0 left-0 z-10 pointer-events-none"
      />

      {/* Judul */}
      <h2 className="text-4xl md:text-5xl font-bold mb-6 text-yellow-300 relative z-20">
        Tertarik Dengan Komunitas Game?
      </h2>

      {/* Paragraf */}
      <p className="max-w-3xl mx-auto px-4 mb-6 text-white relative z-20">
        Apakah kamu memiliki minat dalam pengembangan game? Komunitas Game BM3 membuka kesempatan bagi kamu yang ingin belajar, berkembang, dan berkarya bersama. Kami mencari individu yang antusias, kreatif, dan ingin berkontribusi dalam menciptakan pengalaman bermain yang edukatif dan menyenangkan. Ayo bergabung dan jadi bagian dari perjalanan seru ini!
      </p>

      {/* Tombol WhatsApp */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-button text-white font-semibold px-6 py-2 rounded hover:scale-105 transition-transform duration-300 relative z-20"
      >
        <FaWhatsapp className="text-[#00ff5e] w-5 h-5" />
        Daftar Sekarang
      </a>
    </section>
  );
}
