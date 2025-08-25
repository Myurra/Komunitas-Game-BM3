import { useState } from "react";
import logokomun from "../assets/komungamelogos1.png";
import {
  ChevronDownIcon,
  ChevronUpIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/solid";
import { FaWhatsapp } from "react-icons/fa";

interface DropdownItem {
  label: string;
  href: string;
}

interface DropdownProps {
  title: string;
  items: DropdownItem[];
}

const Dropdown = ({ title, items }: DropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <li
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button className="text-white font-semibold transition duration-300 flex items-center gap-1 px-3 py-2 rounded-md hover:bg-white/10 w-full">
        {title}
        {isOpen ? (
          <ChevronUpIcon className="w-5 h-5" />
        ) : (
          <ChevronDownIcon className="w-5 h-5" />
        )}
      </button>

      {isOpen && (
        <ul className="absolute top-full left-0 mt-0 bg-white shadow-xl rounded-lg z-50 py-2 min-w-[180px]">
          {items.map((item, index) => (
            <li key={index}>
              <a
                href={item.href}
                className="flex items-center gap-2 px-4 py-2 text-black rounded-md transition duration-200 hover:bg-gray-300"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};

interface MobileDropdownProps {
  title: string;
  items: DropdownItem[];
  isOpen: boolean;
  onToggle: () => void;
  onCloseSidebar: () => void;
}

const MobileDropdown = ({
  title,
  items,
  isOpen,
  onToggle,
  onCloseSidebar,
}: MobileDropdownProps) => (
  <li>
    <button
      className="flex items-center justify-between w-full px-4 py-2 rounded-md bg-white/10 text-white font-semibold hover:bg-white/20 transition"
      onClick={onToggle}
    >
      <span>{title}</span>
      {isOpen ? (
        <ChevronUpIcon className="w-5 h-5" />
      ) : (
        <ChevronDownIcon className="w-5 h-5" />
      )}
    </button>
    {isOpen && (
      <ul className="mt-2 ml-2 space-y-1">
        {items.map((item, idx) => (
          <li key={idx}>
            <a
              href={item.href}
              onClick={onCloseSidebar}
              className="block px-4 py-2 rounded-md bg-white text-black hover:bg-gray-300 transition"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    )}
  </li>
);

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const toggleDropdown = (title: string) => {
    setOpenDropdown((prev) => (prev === title ? null : title));
  };

  const closeSidebar = () => {
    setMenuOpen(false);
    setOpenDropdown(null);
  };

  const whatsappLink =
    "https://wa.me/6285183053038?text=Halo%20permisi%2C%20saya%20tertarik%20untuk%20masuk%20ke%20Komunitas%20Game%2C%20dan%20saya%20menunggu%20informasi%20tentang%20selanjutnya.%20Terimakasih%20%F0%9F%99%8F";

  return (
    <>
      {!menuOpen && (
        <header className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md text-white shadow-md rounded-b-2xl px-6 py-3">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <a href="/#beranda" className="flex items-center gap-3 hover:opacity-90 transition">
              <img src={logokomun} alt="Logo" className="h-10 w-10 object-contain" />
              <p className="text-xl font-bold leading-tight">
                Komunitas <br /> Game BM3
              </p>
            </a>


            <div className="lg:hidden">
              <button onClick={() => setMenuOpen(true)}>
                <Bars3Icon className="w-6 h-6" />
              </button>
            </div>

            <nav className="hidden lg:flex items-center space-x-6">
              <ul className="flex items-center space-x-6">
                <Dropdown
                  title="Beranda"
                  items={[
                    { label: "Beranda", href: "/#beranda" },
                    { label: "Tentang", href: "/#tentang" },
                    { label: "Penghargaan", href: "/#penghargaan" },
                    { label: "Berita", href: "/#berita" },
                    { label: "Galeri", href: "/#galeri" },
                    { label: "Lokasi", href: "/#lokasi" },
                  ]}
                />
                <Dropdown
                  title="Tim & Kolaborator"
                  items={[
                    { label: "Tim", href: "/tim-kolaborator#tim" },
                    { label: "Kolaborator", href: "/tim-kolaborator#kolaborator" },
                  ]}
                />
                <Dropdown title="Karya" items={[{ label: "Karya", href: "/portfolio#karya" }]} />
                <li>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-button2 text-white px-4 py-2 rounded-md font-semibold flex items-center gap-2 transition"
                  >
                    Daftar
                    <FaWhatsapp className="text-[#00ff5e] w-5 h-5" />
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </header>
      )}

      {/* Sidebar Mobile/Tablet */}
      <div
        className={`lg:hidden fixed top-0 right-0 h-full w-[85%] md:w-[400px] bg-black/80 backdrop-blur-md text-white z-50 transform transition-transform duration-300 ${menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        <div className="h-full w-full flex flex-col gap-6 relative px-6 py-6 overflow-y-auto">
          <button className="absolute top-4 right-4" onClick={closeSidebar}>
            <XMarkIcon className="w-6 h-6 text-white" />
          </button>

          <div className="flex flex-col items-center mt-6">
            <img src={logokomun} alt="Logo" className="h-10 w-10 object-contain" />
            <p className="text-center text-lg font-semibold mt-2">Komunitas Game BM3</p>
          </div>

          <ul className="space-y-4 mt-6">
            {[
              {
                title: "Beranda",
                items: [
                  { label: "Beranda", href: "/#beranda" },
                  { label: "Tentang", href: "/#tentang" },
                  { label: "Penghargaan", href: "/#penghargaan" },
                  { label: "Berita", href: "/#berita" },
                  { label: "Galeri", href: "/#galeri" },
                  { label: "Lokasi", href: "/#lokasi" },
                ],
              },
              {
                title: "Tim & Kolaborator",
                items: [
                  { label: "Tim", href: "/tim-kolaborator#tim" },
                  { label: "Kolaborator", href: "/tim-kolaborator#kolaborator" },
                ],
              },
              {
                title: "Karya",
                items: [{ label: "Karya", href: "/portfolio#karya" }],
              },
            ].map((dropdown, idx) => (
              <MobileDropdown
                key={idx}
                title={dropdown.title}
                items={dropdown.items}
                isOpen={openDropdown === dropdown.title}
                onToggle={() => toggleDropdown(dropdown.title)}
                onCloseSidebar={closeSidebar}
              />
            ))}

            <li>
              <a
                href={whatsappLink}
                onClick={closeSidebar}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-button2 text-white px-4 py-2 rounded-md font-semibold flex items-center justify-center gap-2 transition"
              >
                Daftar
                <FaWhatsapp className="text-[#25D366] w-5 h-5" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Navbar;
