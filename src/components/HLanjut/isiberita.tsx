import { useState } from "react";
import { berita } from "../HUtama/gambar/beritaG";
import newsHeader from "../../assets/news2.png";
import { Link } from "react-router-dom";

type BeritaItem = {
  title: string;
  image: string[];
  href: string;
  tanggal?: string;
};

const ITEMS_PER_PAGE = 6;

const IsiBerita = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(berita.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;

  const currentItems: BeritaItem[] = berita.slice(startIndex, endIndex).map(item => ({
    title: item.title,
    image: Array.isArray(item.image) ? item.image : [item.image],
    href: `/berita/${item.link}`, // gunakan "link" dari data
    tanggal: item.tanggal,
  }));

  const renderPagination = () => {
    const pages: (number | "...")[] = [];

    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push("...");

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) pages.push(i);

      if (currentPage < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }

    return pages.map((page, i) =>
      typeof page === "number" ? (
        <button
          key={i}
          onClick={() => setCurrentPage(page)}
          className={`px-4 py-2 rounded-md text-sm font-semibold transition ${
            currentPage === page
              ? "bg-button2 text-white"
              : "bg-white text-gray-800 hover:bg-gray-300"
          }`}
        >
          {page}
        </button>
      ) : (
        <span key={i} className="px-2 text-white">
          ...
        </span>
      )
    );
  };

  return (
    <section className="bg-utama min-h-screen py-12 px-4 mt-10 relative overflow-hidden">
      {/* === Hiasan Lingkaran === */}
      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-white rounded-full opacity-20 sm:opacity-30 md:opacity-50 z-0" />
      <div className="absolute -top-[120px] -left-[70px] w-[300px] h-[290px] bg-white rounded-full opacity-30 z-0" />
      <div className="absolute top-[120px] left-[-90px] w-[200px] h-[215px] bg-yellow-300 rounded-full md:opacity-40 opacity-20 z-0" />
      <div className="absolute top-[20%] left-[15%] w-4 h-4 bg-white rounded-full opacity-30 z-0" />
      <div className="absolute top-[35%] left-[5%] w-3 h-3 bg-yellow-300 rounded-full opacity-40 z-0" />
      <div className="absolute top-[50%] left-[25%] w-3 h-3 bg-white rounded-full opacity-25 z-0" />
      <div className="absolute top-[70%] left-[10%] w-2 h-2 bg-yellow-300 rounded-full opacity-40 z-0" />
      <div className="absolute top-[80%] right-[15%] w-3 h-3 bg-white rounded-full opacity-20 z-0" />
      <div className="absolute top-[60%] right-[8%] w-4 h-4 bg-yellow-300 rounded-full opacity-30 z-0" />
      <div className="absolute top-[30%] right-[20%] w-3 h-3 bg-white rounded-full opacity-30 z-0" />

      <div className="max-w-6xl mx-auto text-center relative z-10">
        <h1 className="text-3xl lg:text-4xl md:text-4xl xl:text-5xl font-bold text-putih mb-6">
          Berita Komunitas Game
        </h1>

        <div className="relative mb-10">
          <img
            src={newsHeader}
            alt="Header Berita"
            className="mx-auto w-full max-w-md md:max-w-xl object-cover rounded-lg z-10 relative"
          />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-screen h-[6px] bg-white shadow-[0_2px_4px_rgba(0,0,0,0.15),0_-2px_4px_rgba(0,0,0,0.15)]" />
        </div>

        {/* Grid Card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentItems.map((item, index) => (
            <Link
              to={item.href}
              key={index}
              className="bg-white rounded-lg shadow-md border border-gray-300 overflow-hidden flex flex-col transform transition duration-300 hover:scale-105"
            >
              <img
                src={item.image[0]}
                alt={item.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 flex flex-col flex-grow">
                <h2 className="text-lg font-semibold text-gray-800 mb-2 truncate">
                  {item.title}
                </h2>
                <p className="text-sm text-gray-500 mb-4">
                  Postingan tanggal : {item.tanggal ?? "Tanggal tidak tersedia"}
                </p>
                <span className="mt-auto inline-block bg-button2 text-white px-4 py-2 rounded-md text-sm font-semibold text-center transform transition duration-300 hover:scale-105 active:scale-95 hover:bg-opacity-90">
                  Baca Selengkapnya
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-10 flex justify-center items-center gap-2 flex-wrap">
            {renderPagination()}
          </div>
        )}
      </div>
    </section>
  );
};

export default IsiBerita;
