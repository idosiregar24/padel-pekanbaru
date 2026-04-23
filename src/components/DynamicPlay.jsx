import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

export default function DynamicPlay() {
  return (
    <section className="py-20 bg-primary-light">
      <div className="container max-w-[1200px]">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative w-full aspect-video md:aspect-[21/9] mega-rounded overflow-hidden group shadow-lg"
        >
          <img 
            src="/images/padel_court_topdown_1776363113505.png" 
            alt="Padel Pekanbaru Center Top Down" 
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-primary-cyan/30 group-hover:bg-primary-cyan/20 transition-colors duration-500 flex items-center justify-center">
            
            <button className="w-20 h-20 md:w-24 md:h-24 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center text-primary-dark group-hover:scale-110 transition-transform duration-300 drop-shadow-2xl">
              <Play size={32} className="ml-2" />
            </button>

          </div>
          <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12">
            <span className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-white text-xs font-semibold mb-3 inline-block shadow-sm">Video Tour</span>
            <h2 className="title-section text-white mb-6">
            Padel Pekanbaru Center. <br/> Lihat Aksi di Lapangan.
          </h2>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
