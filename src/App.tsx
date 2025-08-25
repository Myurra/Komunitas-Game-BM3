import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css';
import Navbar from './components/Navbar.tsx';
import Footers from './components/footers.tsx';

// Halaman
import Beranda from './components/beranda.tsx';
import Partners from './components/tim.tsx';
import Portofolio from './components/Karya.tsx';
import IsiBerita from './components/HLanjut/isiberita.tsx';
import DetailBerita from './components/HLanjut/berita/berita1.tsx';

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Beranda />} />
        <Route path="/tim-kolaborator" element={<Partners />} />
        <Route path="/portfolio" element={<Portofolio />} />
        <Route path="/berita" element={<IsiBerita />} />
        <Route path="/berita/:judul" element={<DetailBerita />} />
      </Routes>
      <Footers />
    </Router>
  );
}
