import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Coffee, Wifi, ShowerHead, Car, Bike, Utensils, 
  ShoppingBag, Waves, Droplets, MapPin, 
  CalendarClock, Ban, Info, CheckCircle2, ChevronRight
} from 'lucide-react';

export default function About() {
  const [activeTab, setActiveTab] = useState(0);
  const facilityGroups = [
    { 
      title: 'Elite Arena', 
      desc: '5 Lapangan Standar World Padel Tour dengan pencahayaan LED premium.',
      img: '/images/facility_courts.png',
      color: 'cyan',
      items: ['5 International Courts', 'LED Lighting', 'Panoramic Glass']
    },
    { 
      title: 'Social Lounge', 
      desc: 'Area istirahat nyaman dengan pilihan menu healthy dan gourmet coffee.',
      img: '/images/facility_lounge.png',
      color: 'lime',
      items: ['Gourmet Cafe', 'Healthy Snacks', 'Free Wi-Fi']
    },
    { 
      title: 'Padel Pro Shop', 
      desc: 'Peralatan padel terlengkap dari brand global ternama.',
      img: '/images/facility_proshop.png',
      color: 'cyan',
      items: ['Premium Rackets', 'Apparel', 'Accessories']
    },
    { 
      title: 'Wellness Zone', 
      desc: 'Fasilitas kebersihan standar hotel berbintang untuk kenyamanan maksimal.',
      img: '/images/facility_wellness.png',
      color: 'lime',
      items: ['Hot Shower', 'Changing Room', 'Toilet']
    },
    { 
      title: 'Spirit Corner', 
      desc: 'Ruang ibadah yang tenang dan bersih untuk mendukung kenyamanan spiritual Anda.',
      img: '/images/facility_musholla.png',
      color: 'cyan',
      items: ['Musholla', 'Wudhu Area', 'Air Conditioned']
    },
    { 
      title: 'Premium Parking', 
      desc: 'Area parkir luas dan aman untuk mobil dan motor Anda.',
      img: '/images/facility_parking.png',
      color: 'lime',
      items: ['Car Parking', 'Motorcycle Area', '24/7 Security']
    }
  ];

  const rules = [
    "Pemain harus datang tepat waktu, waktu berjalan sesuai jadwal.",
    "Wajib menggunakan sepatu di dalam lapangan.",
    "Dilarang makan permen karet, merokok, meludah serta membawa makanan dan minuman ke dalam lapangan.",
    "Pemain diharapkan menjaga barang bawaan masing-masing.",
    "Customer yang akan bermain wajib dalam keadaan sehat.",
    "Reservasi tidak dapat dibatalkan / refund."
  ];

  return (
    <section id="about" className="py-24 bg-primary-light relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-cyan/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-lime/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container relative z-10">
        
        {/* Header Text */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-20 gap-12">
          <div className="w-full md:w-1/4">
            <span className="text-sm font-bold text-primary-cyan tracking-[0.2em] uppercase">Tentang Kami</span>
            <div className="h-1 w-12 bg-primary-lime mt-2 rounded-full" />
          </div>
          <div className="w-full md:w-3/4 max-w-4xl">
            <h2 className="text-3xl md:text-5xl text-primary-dark font-bold tracking-tight leading-[1.1] mb-8">
              Pusat <span className="text-primary-cyan italic">Padel</span> Terbesar di Jantung Kota Pekanbaru.
            </h2>
            <p className="text-lg text-gray-500 leading-relaxed font-medium">
              Padel Pekanbaru menawarkan pengalaman bermain kelas dunia untuk semua level. 
              Menyediakan 5 lapangan berstandar internasional dengan 3 varian warna ikonik: 
              <span className="text-orange-500 font-bold px-1">Orange</span>, 
              <span className="text-primary-cyan font-bold px-1">Biru</span>, dan 
              <span className="text-pink-500 font-bold px-1">Pink</span>.
            </p>
          </div>
        </div>

        {/* Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-24">
          
          {/* Rules Card */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="lg:col-span-7 bg-white p-10 super-rounded shadow-premium border border-gray-100 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Info size={120} />
            </div>
            <h3 className="text-2xl font-bold text-primary-dark mb-8 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-primary-cyan/10 flex items-center justify-center text-primary-cyan">
                <Info size={18} />
              </span>
              Aturan Venue
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {rules.map((rule, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="shrink-0 w-6 h-6 rounded-full bg-primary-lime/10 text-primary-lime flex items-center justify-center text-xs font-bold mt-0.5 group-hover:bg-primary-lime group-hover:text-white transition-colors">
                    {i + 1}
                  </div>
                  <p className="text-sm text-gray-500 font-medium leading-relaxed">{rule}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Stats Card */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="lg:col-span-5 bg-primary-dark p-10 super-rounded shadow-2xl text-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-cyan/20 rounded-full blur-2xl" />
            <h3 className="text-2xl font-bold mb-8">Eksosistem Kami</h3>
            <div className="space-y-8">
              <div>
                <span className="text-5xl font-bold text-primary-cyan">1,2k+</span>
                <p className="text-gray-400 text-sm mt-2 font-medium tracking-wide">Pemain Aktif Bulanan</p>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-2xl font-bold text-primary-lime">89%</span>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">Retensi</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-2xl font-bold text-primary-cyan">125+</span>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">Turnamen</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Facility Interactive Slider */}
          <div className="lg:col-span-12 mt-12 mb-16">
            <div className="text-center mb-16">
              <span className="text-primary-cyan font-bold tracking-widest text-xs uppercase block mb-3">Immersive Experience</span>
              <h3 className="text-4xl font-bold text-primary-dark">Eksplorasi Fasilitas Kami.</h3>
            </div>

            <div className="bg-white super-rounded shadow-premium border border-gray-100 overflow-hidden flex flex-col lg:flex-row min-h-[500px] lg:min-h-[600px]">
              
              {/* Left Info */}
              <div className="w-full lg:w-2/5 p-8 md:p-16 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-gray-50">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.5 }}
                  >
                    <span className={`text-[10px] font-bold uppercase tracking-[0.3em] text-primary-${facilityGroups[activeTab].color} mb-4 block`}>
                      Zona {activeTab + 1}
                    </span>
                    <h4 className="text-3xl md:text-4xl font-bold text-primary-dark mb-4 md:group-hover:mb-6 tracking-tight transition-all">
                      {facilityGroups[activeTab].title}
                    </h4>
                    <p className="text-gray-500 font-medium leading-relaxed mb-6 md:mb-10 text-base md:text-lg">
                      {facilityGroups[activeTab].desc}
                    </p>

                    <div className="space-y-3 mb-8 md:mb-12">
                      {facilityGroups[activeTab].items.map((item, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full bg-primary-${facilityGroups[activeTab].color}`} />
                          <span className="text-sm font-bold text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Tab Navigation */}
                <div className="flex flex-wrap gap-2 mt-auto pt-8 border-t border-gray-50">
                  {facilityGroups.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveTab(i)}
                      className={`h-2 transition-all duration-500 rounded-full ${activeTab === i ? 'w-12 bg-primary-cyan' : 'w-2 bg-gray-200 hover:bg-gray-300'}`}
                    />
                  ))}
                </div>
              </div>

              {/* Right Visual */}
              <div className="w-full h-[350px] md:h-[500px] lg:h-auto lg:w-3/5 relative bg-primary-dark overflow-hidden group">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="absolute inset-0"
                  >
                    <img 
                      src={facilityGroups[activeTab].img} 
                      alt={facilityGroups[activeTab].title} 
                      className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/40 to-transparent" />
                  </motion.div>
                </AnimatePresence>

                {/* Overlays */}
                <div className="absolute bottom-10 right-10 z-20 flex gap-4">
                  <button 
                    onClick={() => setActiveTab((prev) => (prev > 0 ? prev - 1 : facilityGroups.length - 1))}
                    className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-primary-dark transition-all"
                  >
                    <ChevronRight className="rotate-180" size={20} />
                  </button>
                  <button 
                    onClick={() => setActiveTab((prev) => (prev < facilityGroups.length - 1 ? prev + 1 : 0))}
                    className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-primary-dark transition-all"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>

                <div className="absolute top-10 left-10 z-20">
                   <div className="bg-primary-cyan/20 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">
                      <span className="text-white text-xs font-bold uppercase tracking-widest">3D Visual Experience</span>
                   </div>
                </div>
              </div>

            </div>
          </div>

          {/* Policy Card */}
          <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 bg-accent-lime/50 rounded-[2rem] border border-primary-lime/10 flex items-start gap-5">
              <div className="w-12 h-12 rounded-xl bg-primary-lime/20 flex items-center justify-center text-primary-lime shrink-0">
                <CalendarClock size={24} />
              </div>
              <div>
                <h4 className="font-bold text-primary-dark mb-2">Kebijakan Reschedule</h4>
                <p className="text-sm text-gray-600 font-medium">Bebas mengatur ulang jadwal hingga 2 hari sebelum waktu sewa. Berlaku untuk 1 kali kesempatan.</p>
              </div>
            </div>
            <div className="p-8 bg-red-50 rounded-[2rem] border border-red-100 flex items-start gap-5">
              <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center text-red-500 shrink-0">
                <Ban size={24} />
              </div>
              <div>
                <h4 className="font-bold text-primary-dark mb-2">Kebijakan Pembatalan</h4>
                <p className="text-sm text-gray-600 font-medium">Reservasi bersifat final. Tidak dapat dibatalkan atau direfund dalam bentuk apa pun.</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

