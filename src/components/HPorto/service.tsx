import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";

const services = [
  {
    title: "Lorem ipsum dolor sit amet",
    description: "Lorem ipsum dolor sit amet",
    image: "./src/assets/karya3.jpg",
  },
  {
    title: "Lorem ipsum dolor sit amet",
    description: "Lorem ipsum dolor sit amet",
    image: "./src/assets/karya1.jpg",
  },
  {
    title: "Lorem ipsum dolor sit amet",
    description: "Lorem ipsum dolor sit amet",
    image: "./src/assets/karya2.jpg",
  },
];

export default function Services() {
  const buttonControls = useAnimation();
  const titleControls = useAnimation();

  useEffect(() => {
    titleControls.start({ opacity: 1, y: 0, transition: { duration: 0.6 } });
    buttonControls.start({ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.4 } });
  }, [titleControls, buttonControls]);

  return (
    <div className="relative bg-dark py-12 px-4 text-center overflow-hidden bg-hitam">
      {/* Gambar Awan */}
      <img
        src="./src/assets/awan1.png"
        className="absolute w-screen right-1 pb-10 z-0 pointer-events-none"
        alt="Awan"
      />

      {/* Judul dengan animasi */}
      <motion.h2
        className="text-5xl font-bold text-yellow-400 mb-12 relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={titleControls}
      >
        Our Services
      </motion.h2>

      {/* Container */}
      <div className="relative mx-auto max-w-6xl flex flex-col items-center z-10">
        {/* Card putih di bawah konten */}
        <div className="absolute top-1/2 left-0 w-full h-[225px] bg-white rounded-t-xl z-0"></div>

        {/* Gambar dan isi */}
        <div className="relative z-10 flex flex-col md:flex-row justify-center items-start gap-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="w-full md:w-1/3 flex flex-col items-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <motion.img
                src={service.image}
                alt={`Service ${index}`}
                className="h-96 w-52 object-cover rounded-xl shadow-lg"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              />

              <div className="mt-4 text-left">
                <h3 className="font-bold text-xl mb-10">{service.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA Button */}
      <motion.button
        className="z-20 mt-12 bg-yellow-400 text-blues font-semibold px-6 py-3 rounded-xl shadow relative"
        initial={{ opacity: 0, y: 20 }}
        animate={buttonControls}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        Tertarik dengan layanan Kami? Klik disini!
      </motion.button>
    </div>
  );
}


// bawah lumayn sih tapi yang atas kurang tahu

// const services = [
//     {
//       title: 'Pembuatan Game',
//       description: 'Kami menawarkan jasa pembuatan game untuk berbagai platform.',
//       image: '/services/service1.png',
//     },
//     {
//       title: 'Pelatihan Developer',
//       description: 'Pelatihan intensif untuk calon developer game.',
//       image: '/services/service2.png',
//     },
//     {
//       title: 'Konsultasi Game',
//       description: 'Dukungan dan konsultasi pengembangan game.',
//       image: '/services/service3.png',
//     },
//   ];
  
//   export default function Service() {
//     return (
//       <section className="py-16 text-center bg-[#1a1a2e] text-yellow-400">
//         <h2 className="text-3xl font-bold mb-10">Our Services</h2>
//         <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto px-4 text-white">
//           {services.map((service, index) => (
//             <div key={index} className="bg-gray-800 rounded-lg overflow-hidden shadow-lg">
//               <img src={service.image} alt={service.title} className="w-full h-40 object-cover" />
//               <div className="p-4">
//                 <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
//                 <p>{service.description}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>
//     );
//   }
  