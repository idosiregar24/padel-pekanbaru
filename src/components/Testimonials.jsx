import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    { 
      name: "Bima Arya", 
      role: "Pemain Reguler", 
      text: "Fasilitas padel terbaik di Pekanbaru sejauh ini. Lapangannya empuk, pencahayaan sangat memadai di malam hari. Pasti akan langganan terus!",
      size: "large" 
    },
    { 
      name: "Siska Saraswati", 
      role: "Beginner", 
      text: "Awalnya sekadar coba-coba, tapi pelatih di sini sangat sabar. Ekosistemnya mendukung buat pemain baru.",
      size: "small"
    },
    { 
      name: "Rizky Firmansyah", 
      role: "Atlet Amatir", 
      text: "Bisa pesan via website dengan sangat mudah, dan fitur QR digital tiketnya sangat mulus dan modern.",
      size: "medium"
    },
    { 
      name: "Andi Wijaya", 
      role: "Tournament Player", 
      text: "Vibe di sini gila sih. Community-nya solid banget, sering ada sparring partner yang levelnya seimbang.",
      size: "small"
    }
  ];

  return (
    <section className="py-32 bg-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary-cyan/5 rounded-full blur-[120px] -translate-x-1/2" />
      
      <div className="container max-w-[1200px] relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold text-primary-cyan mb-4 block uppercase tracking-[0.3em]">Testimonials</span>
            <h2 className="text-4xl md:text-6xl font-bold text-primary-dark tracking-tighter leading-none">
              Diakui Oleh <br />
              <span className="text-primary-cyan italic">Komunitas</span> Padel Riau.
            </h2>
          </div>
          <p className="text-gray-400 font-medium max-w-xs text-sm leading-relaxed">
            Bergabunglah dengan ratusan pemain yang telah bertransformasi bersama Padel Pekanbaru Center.
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {reviews.map((rev, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10, rotateZ: i % 2 === 0 ? 1 : -1 }}
              className="break-inside-avoid bg-primary-light super-rounded p-10 border border-gray-100 shadow-premium relative group cursor-default"
            >
              <div className="absolute top-8 right-8 text-primary-cyan/10 group-hover:text-primary-cyan/20 transition-colors">
                <Quote size={40} />
              </div>
              
              <div className="flex gap-1 mb-8">
                {[1,2,3,4,5].map(star => (
                  <Star key={star} size={14} fill="currentColor" className="text-primary-lime" />
                ))}
              </div>

              <p className="text-gray-700 font-semibold leading-relaxed text-lg mb-10 relative z-10">
                "{rev.text}"
              </p>

              <div className="flex items-center gap-4 border-t border-gray-100 pt-8">
                <div className="w-12 h-12 rounded-2xl bg-white shadow-md overflow-hidden border-2 border-white group-hover:border-primary-cyan transition-colors">
                  <img src={`https://i.pravatar.cc/150?u=${rev.name}`} alt={rev.name} className="w-full h-full object-cover"/>
                </div>
                <div>
                  <h4 className="font-bold text-primary-dark text-sm">{rev.name}</h4>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">{rev.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
