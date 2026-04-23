import { motion } from 'framer-motion';

export default function CoachesPage() {
  const coaches = [
    { name: "Andi Saputra", role: "Pelatih Kepala (Elite)", exp: "10 Tahun", img: "https://i.pravatar.cc/150?img=11" },
    { name: "Siska Wijaya", role: "Pelatih Menengah", exp: "5 Tahun", img: "https://i.pravatar.cc/150?img=5" },
    { name: "Budi Santoso", role: "Spesialis Junior", exp: "3 Tahun", img: "https://i.pravatar.cc/150?img=12" },
    { name: "Rina Amelia", role: "Pelatih Pemula", exp: "4 Tahun", img: "https://i.pravatar.cc/150?img=9" },
  ];

  return (
    <div className="pt-24 pb-24 min-h-[80vh] bg-primary-light">
      <div className="container max-w-[1200px]">
        {/* Header Section */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-16 text-center md:text-left">
          <span className="text-sm font-semibold text-primary-blue mb-4 block uppercase tracking-widest">Divisi Pelatihan</span>
          <h1 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-primary-dark mb-4">100+ Pelatih Profesional.</h1>
          <p className="text-gray-500 font-medium max-w-2xl leading-relaxed">
            Tenaga profesional yang siap mengasah pukulan pertama Anda hingga taktik turnamen tingkat lanjut. Kami mengatur ekosistem pembinaan pelatih terkuat di kawasan Sumatera.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content: Coach Roster */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {coaches.map((coach, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 * idx }} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-6 group hover:border-primary-blue/30 transition-colors">
                <div className="w-20 h-20 bg-blue-50 rounded-full overflow-hidden shrink-0">
                  <img src={coach.img} alt={coach.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl text-primary-dark tracking-tight">{coach.name}</h3>
                  <p className="text-xs font-bold text-primary-blue mb-2 mt-1">{coach.role}</p>
                  <p className="text-xs text-gray-400 font-medium tracking-widest uppercase">Pengalaman: {coach.exp}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Sidebar Stats */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-white border border-gray-100 rounded-3xl p-8 flex flex-col shadow-sm h-full">
            <h3 className="font-display text-5xl font-medium text-primary-dark mb-1">98%</h3>
            <p className="text-sm font-semibold text-primary-dark mb-2">Tingkat Kepuasan</p>
            <p className="text-xs text-gray-500 mb-auto pr-4">Distribusi spesialisasi jajaran pelatih terdaftar Padel Center.</p>
            
            <div className="space-y-4 mt-8">
              {[
                { label: 'Sertifikasi Pemula', val: 12, max: 12, num: 65 },
                { label: 'Sertifikasi Menengah', val: 8, max: 12, num: 40 },
                { label: 'Elite / Turnamen', val: 5, max: 12, num: 15 }
              ].map(stat => (
                <div key={stat.label} className="grid grid-cols-[110px_1fr_20px] items-center gap-3">
                  <span className="text-xs text-gray-600 font-medium">{stat.label}</span>
                  <div className="flex items-center gap-1">
                    {Array.from({length: stat.max}).map((_, i) => (
                      <div key={i} className={`w-1.5 h-1.5 rounded-full ${i < stat.val ? 'bg-primary-blue' : 'bg-primary-blue/10'}`}></div>
                    ))}
                  </div>
                  <span className="text-[10px] text-gray-400 font-medium text-right">{stat.num}</span>
                </div>
              ))}
            </div>
            
            <button className="w-full mt-10 bg-primary-dark text-white py-3 rounded-full text-sm font-semibold hover:bg-black transition-colors" onClick={() => window.scrollTo(0,0)}>
              Konsultasi Pelatih
            </button>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
