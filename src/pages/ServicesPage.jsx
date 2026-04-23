import { motion } from 'framer-motion';

export default function ServicesPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-primary-light">
       <div className="container max-w-[1200px]">
          
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
             
             {/* Left Text Box */}
             <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="w-full lg:w-5/12">
                <span className="inline-block border border-gray-200 text-gray-500 font-medium text-xs px-3 py-1 rounded-full mb-8">Layanan & Fasilitas</span>
                <h1 className="text-3xl md:text-4xl text-primary-dark font-medium leading-snug mb-10">
                  Jelajahi seluruh ragam pelatihan, penyewaan raket, dan fasilitas padel premium kami. Dari pemula hingga pro, semua tersedia.
                </h1>
                <button className="bg-primary-dark text-white px-6 py-2.5 rounded-full font-medium text-sm flex items-center gap-2 hover:bg-gray-800 transition-colors shadow-lg shadow-gray-200 group">
                  Lihat Selengkapnya <span className="opacity-60 italic group-hover:translate-x-1 transition-transform">↗</span>
                </button>
             </motion.div>

             {/* Right Cards */}
             <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="w-full lg:w-7/12 grid grid-cols-1 md:grid-cols-2 gap-4">
               
               {/* Card 1 */}
               <div className="bg-orange-100 super-rounded p-2 relative overflow-hidden h-[400px] shadow-sm group">
                 <img src="https://images.unsplash.com/photo-1599586120429-48281b6f0ece?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Training" className="w-full h-full object-cover super-rounded group-hover:scale-105 transition-transform duration-700"/>
                 <div className="absolute inset-x-0 top-6 px-6">
                    <span className="bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-semibold px-4 py-2 rounded-full drop-shadow-md">Kelas & Latihan Pribadi</span>
                 </div>
                 <div className="absolute inset-x-0 bottom-6 px-6">
                    <p className="text-white font-medium text-sm drop-shadow-md w-3/4">Program dirancang fleksibel untuk usia dan semua jenjang mahir.</p>
                 </div>
                 <div className="absolute bottom-6 right-6 w-8 h-8 rounded-full bg-black/20 flex items-center justify-center text-white backdrop-blur-md">
                    <span className="text-xs">↗</span>
                 </div>
               </div>

               {/* Card 2 & Info */}
               <div className="flex flex-col gap-4 h-[400px]">
                 <div className="bg-green-100 super-rounded p-2 relative overflow-hidden h-3/5 shadow-sm group">
                   <img src="https://images.unsplash.com/photo-1622285149646-cdec8a9de9ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Balls" className="w-full h-full object-cover super-rounded group-hover:scale-105 transition-transform duration-700"/>
                   <div className="absolute inset-x-0 top-6 px-6">
                      <span className="bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-semibold px-4 py-2 rounded-full drop-shadow-md">Akses Lapangan Bebas</span>
                   </div>
                   <div className="absolute inset-x-0 bottom-6 px-6">
                      <p className="text-white font-semibold text-sm drop-shadow-md">Penyewaan Lapangan per Jam</p>
                   </div>
                 </div>
                 
                 {/* Mini bottom info */}
                 <div className="bg-white super-rounded p-6 shadow-sm h-2/5 flex flex-col justify-between">
                    <p className="text-sm text-gray-500 font-medium leading-relaxed">Melangkahlah ke rumput bersertifikasi tinggi. Arena pertarungan sejati menanti.</p>
                    <div className="flex gap-2 text-gray-400">
                      <span>←</span><span>→</span>
                    </div>
                 </div>
               </div>

             </motion.div>
          </div>

          {/* Pro Membership Banner */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-white rounded-[3rem] p-4 lg:p-12 shadow-sm border border-gray-100">
             
             <div className="bg-blue-400 super-rounded p-10 text-white relative overflow-hidden h-full flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                <div>
                  <span className="bg-white/20 text-xs font-semibold px-3 py-1 rounded-full mb-4 inline-block">Paket Paling Diminati</span>
                  <h3 className="text-3xl font-display font-semibold mb-2">Membership Premium</h3>
                </div>
                
                <div className="mt-12 flex items-end justify-between border-t border-white/20 pt-6">
                   <div className="flex gap-4 text-[10px] font-medium uppercase tracking-wider opacity-80 flex-wrap">
                      <span>• 8 Sesi Bermain Reguler</span>
                      <span>• Akses Loker Khusus</span>
                      <span>• Diskon Event VVIP</span>
                   </div>
                   <div className="text-right">
                     <span className="text-4xl font-semibold">1,5 JT</span>
                     <span className="opacity-70 text-xs text-white"> / bln</span>
                   </div>
                </div>
             </div>

             <div className="p-4 md:p-8">
               <span className="text-gray-400 text-xs uppercase tracking-widest font-semibold mb-6 block">KEANGGOTAAN KLUB</span>
               <h3 className="text-2xl md:text-3xl font-medium text-primary-dark leading-tight mb-4">Tiga rancangan komprehensif — temukan yang pas untuk Anda.</h3>
               <p className="text-gray-500 text-sm leading-relaxed mb-8">Pilih di antara langganan Starter, Pro, hingga Unlimited. Fasilitas eksklusif dijamin tidak mengecewakan. Potensi permainan tanpa batas.</p>
               <button className="text-primary-dark font-medium border-b border-primary-dark pb-1 text-sm hover:opacity-70 transition-opacity">
                 Buka rincian PDF
               </button>
             </div>
          </motion.div>

       </div>
    </div>
  );
}
