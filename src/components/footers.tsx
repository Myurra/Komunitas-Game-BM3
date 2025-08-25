import { SparklesIcon } from "@heroicons/react/24/solid";

export function Footers() {
  return (
    <footer className="text-center py-4 bg-seken relative shadow-[0_-4px_10px_rgba(0,0,0,0.2)]">
      <div className="flex flex-col md:flex-row items-center justify-center gap-1 text-putih text-sm md:text-base font-semibold px-4 text-center">
        <span className="text-putih">
          © {new Date().getFullYear()} Komunitas Game BM3 | Created by
        </span>

        {/* Bagian credit creator */}
        <span className="flex items-center gap-1 text-[#eeff05]">
          <span className="hover:underline hover:text-yellow-200 transition duration-300">
            ANGKODE Dev
          </span>
          <SparklesIcon className="w-4 h-4 animate-pulse text-[#dae910]" />
          <span className="text-red-500 animate-pulse">❤️</span>
        </span>
      </div>
    </footer>
  );
}

export default Footers;
