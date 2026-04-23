import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="home" className="pt-2 pb-12 px-4 selection:bg-primary-cyan selection:text-white">
      <div className="max-w-[1400px] mx-auto w-full h-[70vh] min-h-[600px] mega-rounded overflow-hidden relative group">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary-dark/40 via-primary-dark/20 to-primary-dark/60 z-10"></div>
        <img 
          src="/images/court_surface.png" 
          alt="Padel Court Landscape" 
          className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-[20s] ease-out z-0"
        />
        
        {/* Main Content Overlay */}
        <div className="absolute inset-0 z-20 flex flex-col items-center pt-24 px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-7xl font-display text-white text-center font-medium tracking-tight leading-tight max-w-4xl drop-shadow-lg"
          >
            Bangkitkan Semangat <span className="text-primary-lime">Juaramu</span>.<br/>
            Semua Dalam <span className="text-primary-cyan italic">Satu Tempat</span>.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white/90 text-center mt-6 mb-8 max-w-xl text-lg font-medium drop-shadow-md"
          >
            Fasilitas padel standar World Padel Tour pertama di Pekanbaru. Paduan performa, komunitas, dan fasilitas premium kelas dunia.
          </motion.p>
          
          <motion.button 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="bg-gradient-to-r from-primary-cyan to-primary-lime text-white px-10 py-4 rounded-full font-bold hover:scale-105 transition-all shadow-xl shadow-cyan-500/20 cursor-pointer"
            onClick={() => document.querySelector('.btn-primary').click()}
          >
            Mulai Perjalanan Anda
          </motion.button>
        </div>

        {/* Bottom Small Profiles */}
        <div className="absolute bottom-8 left-12 z-20 flex items-center gap-4 hidden md:flex">
          <p className="text-white text-xs font-semibold max-w-[120px] leading-tight drop-shadow-md">Dilatih oleh profesional. Dapatkan hasil maksimal.</p>
          <div className="flex -space-x-2">
            <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-300 overflow-hidden"><img src="https://i.pravatar.cc/100?img=1" alt="p1"/></div>
            <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-300 overflow-hidden"><img src="https://i.pravatar.cc/100?img=2" alt="p2"/></div>
            <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-300 overflow-hidden"><img src="https://i.pravatar.cc/100?img=3" alt="p3"/></div>
          </div>
        </div>

        {/* Bottom Right Socials */}
        <div className="absolute bottom-8 right-12 z-20 flex items-center gap-6">
           <a href="#" className="text-white text-xs font-medium hover:underline drop-shadow-md">Instagram</a>
           <a href="#" className="text-white text-xs font-medium hover:underline drop-shadow-md">Facebook</a>
           <a href="#" className="text-white text-xs font-medium hover:underline drop-shadow-md">TikTok ↗</a>
        </div>
      </div>
    </section>
  );
}
