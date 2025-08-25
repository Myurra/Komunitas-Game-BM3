import { useRef, useState, useEffect } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";
import bgImage from "../../assets/Summer8.png";
import { mentors, leaders } from "./gambar/TimG";

export default function Tim() {
  const visibleCount = 4;
  const scrollRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(leaders.length);
  const tripledLeaders = [...leaders, ...leaders, ...leaders];
  const middleIndex = leaders.length;

  const getCardWidth = () =>
    cardRef.current ? cardRef.current.offsetWidth + 16 : 200;

  const scrollToIndex = (index: number, smooth = true) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTo({
      left: index * getCardWidth(),
      behavior: smooth ? "smooth" : "auto",
    });
  };

  const handleMobileNext = () => {
    const next = mobileIndex + 1;
    setMobileIndex(next);
    scrollToIndex(next);
  };

  const handleMobilePrev = () => {
    const prev = mobileIndex - 1;
    setMobileIndex(prev);
    scrollToIndex(prev);
  };

  const debouncedHandleScroll = () => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current);

    debounceTimer.current = setTimeout(() => {
      if (!scrollRef.current || !cardRef.current) return;
      const container = scrollRef.current;
      const cardWidth = getCardWidth();
      const indexNow = Math.round(container.scrollLeft / cardWidth);

      // Reset scroll jika terlalu kiri/kanan
      if (indexNow <= leaders.length / 2 || indexNow >= leaders.length * 2 + 1) {
        const resetIndex = middleIndex + (indexNow % leaders.length);
        scrollToIndex(resetIndex, false);
        setMobileIndex(resetIndex);
      } else {
        setMobileIndex(indexNow);
      }
    }, 150); // tunggu scroll selesai (150ms)
  };

  useEffect(() => {
    if (window.innerWidth < 768 && scrollRef.current) {
      scrollToIndex(middleIndex, false);
    }
  }, []);

  const handleNext = () =>
    setCurrentIndex((prev) => (prev + 1) % leaders.length);
  const handlePrev = () =>
    setCurrentIndex((prev) => (prev - 1 + leaders.length) % leaders.length);

  const getVisibleLeaders = () =>
    Array.from({ length: visibleCount }, (_, i) =>
      leaders[(currentIndex + i) % leaders.length]
    );

  return (
    <section
      id="tim"
      className="bg-gradient-to-b from-[#F0EAD2] to-[#DDE5B6] min-h-screen py-10 px-4 flex flex-col items-center bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <h2 className="mt-12 text-4xl font-bold text-center mb-2 text-putih">
        Struktur Komunitas Game BM3
      </h2>
      <p className="text-center text-putih mb-10">
        Berikut ini merupakan pembina dan para ketua serta wakil ketua komunitas.
      </p>

      {/* Mentors */}
      <div className="grid grid-cols-2 gap-6 mb-12">
        {mentors.map((mentor, i) => (
          <div
            key={i}
            className="bg-white shadow-xl rounded-xl overflow-hidden w-full max-w-xs mx-auto transform transition duration-300 hover:scale-105"
          >
            <div className="relative w-full aspect-[3/4] overflow-hidden rounded-t-xl group">
              <img
                src={mentor.image}
                alt={mentor.name}
                className="w-full h-full object-cover rounded-t-xl transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/10 flex items-end justify-center">
                <h3 className="text-white text-base font-bold text-center w-full pb-3">
                  {mentor.name}
                </h3>
              </div>
            </div>
            <div className="p-4 text-center">
              <p className="text-sm font-medium text-black border-t border-gray-300 pt-2">
                {mentor.role}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Carousel */}
      <div className="relative w-full max-w-7xl">
        {/* Chevron Desktop */}
        <button
          onClick={handlePrev}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-md hover:bg-gray-200 z-30 hidden md:block"
        >
          <ChevronLeftIcon className="w-6 h-6 text-primary" />
        </button>

        {/* Chevron Mobile */}
        <button
          onClick={handleMobilePrev}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-30 md:hidden"
        >
          <ChevronLeftIcon className="w-6 h-6 text-white" />
        </button>

        {/* Desktop Carousel */}
        <div className="md:grid md:grid-cols-4 gap-6 px-12 hidden">
          {getVisibleLeaders().map((leader, i) => (
            <div
              key={i}
              className="bg-white shadow-xl rounded-xl overflow-hidden w-full max-w-xs mx-auto transform transition duration-300 hover:scale-105"
            >
              <div className="relative w-full aspect-[3/4] overflow-hidden rounded-t-xl group">
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-full h-full object-cover rounded-t-xl transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/10 flex items-end justify-center">
                  <h3 className="text-white text-base font-bold text-center w-full pb-3">
                    {leader.name}
                  </h3>
                </div>
              </div>
              <div className="p-4 text-center">
                <p className="text-sm font-medium text-black border-t border-gray-300 pt-2">
                  {leader.role}
                </p>
                <p className="text-xs text-gray-600">{leader.gen}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div
          ref={scrollRef}
          onScroll={debouncedHandleScroll}
          className="md:hidden flex gap-4 px-6 overflow-x-auto scrollbar-hide scroll-snap-x snap-x snap-mandatory py-4"
        >
          {tripledLeaders.map((leader, i) => (
            <div
              key={i}
              ref={i === 0 ? cardRef : null}
              className="snap-center shrink-0 w-[80%] bg-white shadow-xl rounded-xl overflow-hidden transform transition duration-300 hover:scale-105"
            >
              <div className="relative w-full aspect-[3/4] overflow-hidden rounded-t-xl group">
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-full h-full object-cover rounded-t-xl transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/10 flex items-end justify-center">
                  <h3 className="text-white text-base font-bold text-center w-full pb-3">
                    {leader.name}
                  </h3>
                </div>
              </div>
              <div className="p-4 text-center">
                <p className="text-sm font-medium text-black border-t border-gray-300 pt-2">
                  {leader.role}
                </p>
                <p className="text-xs text-gray-600">{leader.gen}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Chevron Desktop */}
        <button
          onClick={handleNext}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-md hover:bg-gray-200 z-30 hidden md:block"
        >
          <ChevronRightIcon className="w-6 h-6 text-primary" />
        </button>

        {/* Chevron Mobile */}
        <button
          onClick={handleMobileNext}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-30 md:hidden"
        >
          <ChevronRightIcon className="w-6 h-6 text-white" />
        </button>
      </div>
    </section>
  );
}
