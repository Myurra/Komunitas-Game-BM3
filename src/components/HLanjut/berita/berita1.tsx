// src/pages/berita/DetailBerita.tsx
import { useParams } from "react-router-dom";
import { berita } from "../../HUtama/gambar/beritaG";

export default function DetailBerita() {
    const { judul } = useParams(); // SESUAI DENGAN path="/berita/:judul"
    const data = berita.find((b) => b.link === judul); // COCOKKAN DENGAN 'link' bukan 'id'

    if (!data) {
        return <p className="text-white p-10">Berita tidak ditemukan.</p>;
    }

    return (
        <section className="mt-15 md:mt-10 bg-utama min-h-screen text-white px-4 py-8 md:p-16 relative overflow-hidden">
            {/* Hiasan lingkaran */}
            <div className="absolute inset-0 z-0">
                {[...Array(25)].map((_, i) => (
                    <div
                        key={i}
                        className={`absolute w-10 h-10 rounded-full opacity-20 ${i % 2 === 0 ? "bg-yellow-300" : "bg-white"
                            }`}
                        style={{
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                        }}
                    />
                ))}
            </div>

            {/* Card Putih */}
            <div className="bg-white text-gray-800 p-6 rounded-xl shadow-lg max-w-3xl mx-auto relative z-10 w-full">
                <h1 className="text-2xl md:text-4xl font-bold mb-4">{data.title}</h1>
                <p className="text-sm text-gray-600 mb-6">
                    Oleh <span className="text-black font-semibold">Admin</span> • {data.tanggal}
                </p>

                {/* Gambar dengan aspect ratio 16:9 */}
                <div className="w-full aspect-video mb-6 overflow-hidden rounded-lg">
                    <img
                        src={data.image}
                        alt={data.title}
                        className="w-full h-full object-cover"
                    />
                </div>

                <p className="text-lg leading-relaxed whitespace-pre-line">{data.isi}</p>
            </div>
        </section>
    );
}
