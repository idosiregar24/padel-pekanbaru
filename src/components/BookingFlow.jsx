import { useState, useMemo, useEffect } from 'react';
import { X, Calendar, ChevronRight, CheckCircle, Tag, PackageSearch, Activity, FileText, QrCode, Circle, Users, Camera, Zap, XCircle, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';

const DATES = [
  { day: 'Jum', date: '17 Apr' }, { day: 'Sab', date: '18 Apr' }, { day: 'Min', date: '19 Apr' },
  { day: 'Sen', date: '20 Apr' }, { day: 'Sel', date: '21 Apr' }, { day: 'Rab', date: '22 Apr' },
];

const TIME_SLOTS = [
  { time: '07:00 - 08:00', status: 'booked', oldPrice: 0, price: 0 },
  { time: '08:00 - 09:00', status: 'booked', oldPrice: 0, price: 0 },
  { time: '09:00 - 10:00', status: 'booked', oldPrice: 0, price: 0 },
  { time: '10:00 - 11:00', status: 'available', oldPrice: 450000, price: 350000 },
  { time: '11:00 - 12:00', status: 'available', oldPrice: 450000, price: 350000 },
  { time: '12:00 - 13:00', status: 'available', oldPrice: 450000, price: 350000 },
  { time: '13:00 - 14:00', status: 'available', oldPrice: 450000, price: 350000 },
  { time: '14:00 - 15:00', status: 'available', oldPrice: 450000, price: 350000 },
  { time: '15:00 - 16:00', status: 'available', oldPrice: 450000, price: 350000 },
  { time: '16:00 - 17:00', status: 'booked', oldPrice: 0, price: 0 },
  { time: '18:00 - 19:00', status: 'available', oldPrice: 450000, price: 350000 },
  { time: '19:00 - 20:00', status: 'available', oldPrice: 450000, price: 350000 },
];

const ADDON_CATEGORIES = ['Bola', 'Coach', 'Fotografi', 'Sewa Raket'];

const ALL_VARIANTS = {
  'Bola': [
    { id: 'b1', name: 'Bola Standar Turnamen', desc: '1 tube (3 pcs)', price: 150000, status: 'available', img: <Circle className="text-primary-cyan" /> },
    { id: 'b2', name: 'Bola Pro Reguler', desc: 'Latihan standar', price: 130000, status: 'available', img: <Circle className="text-primary-cyan"/> },
    { id: 'b3', name: 'Bola Latihan Dasar', desc: 'Pemula', price: 100000, status: 'sold_out', img: <XCircle className="text-gray-300"/> },
  ],
  'Coach': [
    { id: 'c1', name: 'Pelatih Elite Padel', desc: 'Sertifikat Internasional (1 Jam)', price: 350000, status: 'available', img: <Users className="text-primary-cyan"/> },
    { id: 'c2', name: 'Partner Tanding', desc: 'Sparring level pro (1 Jam)', price: 200000, status: 'available', img: <Users className="text-primary-cyan"/> },
    { id: 'c3', name: 'Pelatih Junior', desc: 'Untuk pemula', price: 150000, status: 'sold_out', img: <XCircle className="text-gray-300"/> },
  ],
  'Fotografi': [
    { id: 'f1', name: 'Paket Basic Foto', desc: '1 Jam DSLR', price: 250000, status: 'available', img: <Camera className="text-primary-cyan"/> },
    { id: 'f2', name: 'Paket Drone Premium', desc: '1 Jam Drone + Video', price: 650000, status: 'available', img: <Camera className="text-primary-cyan"/> },
  ],
  'Sewa Raket': [
    { id: 'r1', name: 'Raket Tipe Agresif', desc: 'Premium daya', price: 75000, status: 'available', img: <Zap className="text-primary-cyan"/> },
    { id: 'r2', name: 'Raket Tipe Kontrol', desc: 'Premium akurasi', price: 75000, status: 'available', img: <Zap className="text-primary-cyan"/> },
  ]
};

const FLAT_VARIANTS = Object.values(ALL_VARIANTS).flat();

export default function BookingFlow({ isOpen, onClose, onAuthRequired }) {
  const { user } = useAuth();
  const [pendingAuthForCheckout, setPendingAuthForCheckout] = useState(false);

  useEffect(() => {
    if (user && pendingAuthForCheckout) {
      setStep(3);
      setPendingAuthForCheckout(false);
    }
  }, [user, pendingAuthForCheckout]);

  const [step, setStep] = useState(1);
  const [date, setDate] = useState(DATES[0]);
  const [time, setTime] = useState(null);
  
  const [addonCat, setAddonCat] = useState(null);
  const [variantModalOpen, setVariantModalOpen] = useState(false);
  const [activeVariantList, setActiveVariantList] = useState([]);
  const [selectedVariants, setSelectedVariants] = useState([]);

  const formatIDR = (num) => new Intl.NumberFormat('id-ID', { minimumFractionDigits: 0 }).format(num);

  const totalBayar = useMemo(() => {
    let total = 0;
    if (time) {
      const slot = TIME_SLOTS.find(t => t.time === time);
      if (slot) total += slot.price;
    }
    selectedVariants.forEach(v => {
      const item = FLAT_VARIANTS.find(b => b.id === v);
      if (item) total += item.price;
    });
    return total;
  }, [time, selectedVariants]);

  if (!isOpen) return null;

  const handleTimeSelect = (slot) => {
    if (slot.status === 'booked') return;
    setTime(slot.time);
  };

  const openCategory = (cat) => {
    setAddonCat(cat);
    setActiveVariantList(ALL_VARIANTS[cat] || []);
    setVariantModalOpen(true);
  };

  const handleVariantToggle = (vid) => {
    if (selectedVariants.includes(vid)) {
      setSelectedVariants(selectedVariants.filter(v => v !== vid));
    } else {
      setSelectedVariants([...selectedVariants, vid]);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-primary-dark/60 backdrop-blur-sm"
      />

      {/* Modal Container */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative bg-white w-full max-w-5xl h-full max-h-[85vh] super-rounded shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 px-10 border-b border-gray-100 bg-white shrink-0">
          <div>
            <h2 className="text-xl font-bold text-primary-dark flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-primary-cyan/10 flex items-center justify-center text-primary-cyan text-sm">{step}</span>
              {step === 1 ? 'Pilih Lapangan' : step === 2 ? 'Layanan Tambahan' : step === 3 ? 'Pembayaran' : 'Konfirmasi Tiket'}
            </h2>
            <p className="text-xs text-gray-400 font-medium mt-1 ml-10">Padel Pekanbaru • Selesaikan pesanan Anda</p>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-black rounded-full bg-gray-50 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-10 bg-gray-50/50">
          <AnimatePresence mode="wait">
            
            {/* STEP 1 */}
            {step === 1 && (
              <motion.div key="s1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-8">
                
                {/* Date Selection */}
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                  {DATES.map((d, i) => (
                    <button 
                      key={i} 
                      onClick={() => setDate(d)}
                      className={`flex flex-col items-center justify-center min-w-[90px] p-4 rounded-[1.5rem] border transition-all ${
                        date.date === d.date 
                          ? 'bg-primary-cyan border-primary-cyan text-white shadow-lg shadow-cyan-500/20 translate-y-[-2px]' 
                          : 'bg-white border-gray-100 text-gray-500 hover:border-gray-200'
                      }`}
                    >
                      <span className="text-[10px] font-bold uppercase tracking-widest mb-1 opacity-70">{d.day}</span>
                      <span className="text-base font-bold">{d.date}</span>
                    </button>
                  ))}
                </div>

                <div className="flex flex-col lg:flex-row gap-10">
                  {/* Left: Court Info */}
                  <div className="lg:w-1/3 shrink-0">
                    <div className="relative rounded-[2rem] overflow-hidden mb-6 shadow-premium border border-white">
                      <img src="https://images.unsplash.com/photo-1622285149646-cdec8a9de9ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Court" className="w-full aspect-[4/3] object-cover" />
                      <div className="absolute top-4 left-4">
                        <span className="bg-primary-cyan text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">Indoor</span>
                      </div>
                    </div>
                    <h3 className="font-bold text-2xl tracking-tight mb-2 text-primary-dark">Pro Court Alpha</h3>
                    <p className="text-gray-500 text-sm mb-6 leading-relaxed">Lapangan dengan rumput sintetis premium, pencahayaan standar turnamen, dan dinding kaca panoramik.</p>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex items-center gap-2 p-3 bg-white border border-gray-100 rounded-xl">
                        <Tag size={14} className="text-primary-cyan"/>
                        <span className="text-[11px] font-bold text-gray-600">Padel</span>
                      </div>
                      <div className="flex items-center gap-2 p-3 bg-white border border-gray-100 rounded-xl">
                        <CheckCircle size={14} className="text-primary-lime"/>
                        <span className="text-[11px] font-bold text-gray-600">Pro Grade</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Slots */}
                  <div className="lg:w-2/3 grid grid-cols-2 md:grid-cols-3 gap-3">
                    {TIME_SLOTS.map((slot, idx) => (
                      <button 
                        key={idx}
                        disabled={slot.status === 'booked'}
                        onClick={() => handleTimeSelect(slot)}
                        className={`flex flex-col justify-center items-center py-6 rounded-2xl border text-sm transition-all
                          ${slot.status === 'booked' 
                            ? 'border-gray-50 text-gray-300 bg-gray-50/50 cursor-not-allowed opacity-60' 
                            : time === slot.time 
                              ? 'border-primary-cyan bg-cyan-50 text-primary-cyan shadow-lg shadow-cyan-500/10 ring-1 ring-primary-cyan translate-y-[-2px]'
                              : 'border-white bg-white text-gray-700 hover:border-primary-cyan/30 shadow-sm hover:shadow-md'
                          }
                        `}
                      >
                        <span className="text-[10px] uppercase opacity-40 mb-2 tracking-widest font-black">60 Min</span>
                        <span className="font-bold text-lg mb-1">{slot.time}</span>
                        {slot.status === 'booked' ? (
                          <span className="mt-2 text-[10px] font-black text-gray-400 tracking-widest uppercase">TERISI</span>
                        ) : (
                          <div className="mt-2 flex flex-col items-center">
                            <span className="text-[11px] line-through opacity-30 mb-0.5">Rp{formatIDR(slot.oldPrice)}</span>
                            <span className={`font-bold text-base ${time === slot.time ? 'text-primary-cyan' : 'text-primary-dark'}`}>Rp{formatIDR(slot.price)}</span>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <motion.div key="s2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-4xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
                  <div>
                    <h3 className="text-3xl font-bold text-primary-dark tracking-tight">Layanan Tambahan</h3>
                    <p className="text-sm text-gray-400 font-medium mt-1">Lengkapi sesi bermain Anda dengan peralatan terbaik.</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                  {ADDON_CATEGORIES.map(cat => (
                    <button 
                      key={cat}
                      onClick={() => openCategory(cat)}
                      className={`p-6 rounded-[2rem] border-2 transition-all flex flex-col items-center gap-3 ${addonCat === cat ? 'border-primary-cyan bg-cyan-50 text-primary-cyan shadow-xl shadow-cyan-500/10' : 'border-white bg-white text-gray-400 hover:border-gray-100 hover:text-gray-600 shadow-sm'}`}
                    >
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${addonCat === cat ? 'bg-primary-cyan text-white' : 'bg-gray-50 text-gray-400'}`}>
                        {cat === 'Bola' ? <Circle /> : cat === 'Coach' ? <Users /> : cat === 'Fotografi' ? <Camera /> : <Zap />}
                      </div>
                      <span className="text-xs font-bold uppercase tracking-widest">{cat}</span>
                    </button>
                  ))}
                </div>

                {selectedVariants.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-16 bg-white rounded-[2.5rem] border border-gray-100 shadow-premium text-center px-6">
                    <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-300 mb-6">
                      <PackageSearch size={32} />
                    </div>
                    <h3 className="font-bold text-lg mb-2 text-primary-dark">Belum Ada Tambahan</h3>
                    <p className="text-sm text-gray-400 max-w-xs mx-auto">Pilih kategori di atas untuk menyewa raket, bola, atau jasa pelatih profesional.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <h3 className="font-bold text-gray-400 mb-4 uppercase tracking-widest text-[10px]">Item Terpilih:</h3>
                    {selectedVariants.map(v => {
                      const item = FLAT_VARIANTS.find(b => b.id === v);
                      return (
                        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} key={v} className="flex justify-between items-center p-5 bg-white border border-gray-100 shadow-sm rounded-2xl group">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-primary-cyan/5 rounded-xl flex items-center justify-center text-primary-cyan">{item.img}</div>
                            <div>
                              <p className="font-bold text-primary-dark text-sm mb-0.5">{item.name}</p>
                              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Rp{formatIDR(item.price)}</p>
                            </div>
                          </div>
                          <button className="text-red-500 hover:bg-red-50 p-2 rounded-xl transition-colors" onClick={() => handleVariantToggle(v)}><X size={18}/></button>
                        </motion.div>
                      )
                    })}
                  </div>
                )}
              </motion.div>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <motion.div key="s3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="max-w-xl mx-auto text-center py-4">
                <div className="w-16 h-16 bg-primary-cyan/10 rounded-2xl flex items-center justify-center text-primary-cyan mx-auto mb-6">
                  <QrCode size={32} />
                </div>
                <h2 className="text-3xl font-bold text-primary-dark tracking-tight mb-2">Selesaikan Pembayaran</h2>
                <p className="text-gray-400 mb-8 text-sm font-medium">Scan kode QRIS di bawah ini untuk mengonfirmasi pesanan Anda.</p>
                
                <div className="bg-white p-8 rounded-[2.5rem] mb-8 flex flex-col items-center justify-center relative shadow-premium border border-gray-100 group">
                  <div className="relative p-4 bg-white rounded-3xl border-2 border-gray-50">
                    <QrCode size={200} className="text-primary-dark" strokeWidth={1.5} />
                    <div className="absolute inset-0 flex items-center justify-center bg-white/90 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-[10px] font-bold text-primary-cyan tracking-[0.2em] uppercase">Padel Pekanbaru</span>
                    </div>
                  </div>
                  <p className="text-primary-dark font-black text-xs mt-6 tracking-[0.3em] uppercase">Scan QRIS</p>
                </div>

                <div className="bg-white p-6 border border-gray-100 rounded-2xl shadow-sm text-left">
                  <div className="flex justify-between font-bold text-primary-dark text-lg pb-4 border-b border-gray-50 mb-4">
                    <span>TOTAL TAGIHAN</span>
                    <span className="text-primary-cyan">Rp{formatIDR(totalBayar)}</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-gray-400 text-[10px] font-bold uppercase tracking-widest"><span>Transfer Bank (BCA)</span><span className="text-primary-dark">8123-4567-890</span></div>
                    <div className="flex justify-between text-gray-400 text-[10px] font-bold uppercase tracking-widest"><span>Atas Nama</span><span className="text-primary-dark">Padel Pekanbaru Center</span></div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 4 */}
            {step === 4 && (
              <motion.div key="s4" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-xl mx-auto text-center py-8">
                <div className="w-20 h-20 bg-primary-lime/10 rounded-[2rem] flex items-center justify-center text-primary-lime mx-auto mb-8">
                  <CheckCircle size={48} />
                </div>
                <h2 className="text-4xl font-bold text-primary-dark tracking-tight mb-4">Pemesanan Berhasil!</h2>
                <p className="text-gray-400 mb-10 max-w-md mx-auto font-medium">Tiket Anda telah aktif. Detail jadwal dapat dilihat pada menu Riwayat Tiket.</p>
                
                <div className="bg-white p-10 border border-gray-100 rounded-[3rem] shadow-premium text-left relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary-lime/5 rounded-full blur-3xl" />
                  <div className="flex justify-between mb-6 items-center">
                    <span className="text-gray-400 font-bold text-[10px] uppercase tracking-widest">Waktu Terpilih</span>
                    <span className="font-bold text-primary-cyan bg-cyan-50 px-4 py-2 rounded-xl text-sm">{date.date} • {time}</span>
                  </div>
                  <div className="pt-6 border-t border-gray-50 flex justify-between items-end">
                    <div>
                      <p className="text-gray-400 font-bold text-[10px] uppercase tracking-widest mb-1">Status</p>
                      <p className="text-primary-lime font-bold">LUNAS TERBAYAR</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-400 font-bold text-[10px] uppercase tracking-widest mb-1">Total</p>
                      <p className="text-2xl font-bold text-primary-dark">Rp{formatIDR(totalBayar)}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Footer Bar */}
        <div className="p-6 px-10 bg-white border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-6 shrink-0">
          {step < 4 ? (
            <>
              <div className="flex items-center gap-6">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Bayar</span>
                  <span className="text-2xl font-bold text-primary-dark">Rp{formatIDR(totalBayar)}</span>
                </div>
                {time && (
                  <div className="h-10 w-[1px] bg-gray-100 hidden sm:block" />
                )}
                {time && (
                  <div className="hidden sm:flex flex-col">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Jadwal</span>
                    <span className="text-sm font-bold text-gray-600">{date.date} • {time}</span>
                  </div>
                )}
              </div>

              <div className="flex gap-3 w-full sm:w-auto">
                {step > 1 && step < 3 && (
                  <button 
                    onClick={() => setStep(step - 1)}
                    className="px-8 py-4 bg-gray-50 text-gray-600 rounded-full font-bold text-sm hover:bg-gray-100 transition-all flex-1 sm:flex-none"
                  >
                    Kembali
                  </button>
                )}
                
                {step === 1 ? (
                  <button 
                    disabled={!time}
                    onClick={() => setStep(2)}
                    className={`px-12 py-4 rounded-full font-bold text-sm transition-all flex-1 sm:flex-none ${time ? 'bg-primary-dark text-white hover:bg-primary-cyan shadow-xl shadow-cyan-500/10' : 'bg-gray-100 text-gray-300 cursor-not-allowed'}`}
                  >
                    Lanjutkan
                  </button>
                ) : step === 2 ? (
                  <button 
                    onClick={() => { if (!user) { setPendingAuthForCheckout(true); onAuthRequired(); } else { setStep(3); } }}
                    className="px-12 py-4 bg-primary-dark text-white rounded-full font-bold text-sm transition-all shadow-xl hover:bg-primary-cyan shadow-cyan-500/10 flex-1 sm:flex-none"
                  >
                    Checkout
                  </button>
                ) : (
                  <button 
                    onClick={() => {
                      const newBooking = { id: 'PDL-' + Date.now().toString().slice(-6), date: date.date, time: time, email: user?.email || 'Guest', totalBayar, status: 'LUNAS', timestamp: new Date().toISOString() };
                      const existing = JSON.parse(localStorage.getItem('padel_bookings') || '[]');
                      localStorage.setItem('padel_bookings', JSON.stringify([newBooking, ...existing]));
                      setStep(4);
                    }}
                    className="px-12 py-4 bg-primary-cyan text-white rounded-full font-bold text-sm transition-all shadow-xl shadow-cyan-500/30 flex-1 sm:flex-none"
                  >
                    Konfirmasi Bayar
                  </button>
                )}
              </div>
            </>
          ) : (
            <button onClick={onClose} className="w-full py-4 bg-primary-dark text-white rounded-full font-bold text-sm hover:bg-primary-cyan transition-all shadow-xl">
              Selesai & Tutup
            </button>
          )}
        </div>
      </motion.div>

      {/* Variant Selection Modal (Over the Booking Modal) */}
      <AnimatePresence>
        {variantModalOpen && step === 2 && addonCat && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
             <motion.div 
               initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
               onClick={() => setVariantModalOpen(false)}
               className="absolute inset-0 bg-primary-dark/40 backdrop-blur-sm"
             />
             <motion.div 
               className="relative bg-white w-full max-w-lg rounded-[2.5rem] flex flex-col shadow-2xl overflow-hidden max-h-[80vh]"
               initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
             >
               <div className="p-6 px-8 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 shrink-0">
                 <h3 className="font-bold text-xl text-primary-dark tracking-tight">Pilih {addonCat}</h3>
                 <button onClick={() => setVariantModalOpen(false)} className="text-gray-400 hover:text-black transition-colors bg-white w-8 h-8 rounded-full flex items-center justify-center shadow-sm border border-gray-200"><X size={16}/></button>
               </div>
               
               <div className="overflow-y-auto p-6 space-y-3 bg-white">
                 {activeVariantList.map(v => (
                   <div key={v.id} onClick={(e) => { e.preventDefault(); if(v.status !== 'sold_out') handleVariantToggle(v.id); }} className={`flex items-center gap-4 p-5 rounded-2xl border transition-all cursor-pointer ${v.status === 'sold_out' ? 'opacity-50 cursor-not-allowed bg-gray-50 border-gray-100' : selectedVariants.includes(v.id) ? 'border-primary-cyan bg-cyan-50/50 shadow-sm' : 'border-gray-100 hover:border-gray-200 bg-white'}`}>
                     <div className="text-2xl shrink-0 p-3 bg-white border border-gray-100 shadow-sm rounded-xl text-primary-cyan">{v.img}</div>
                     <div className="flex-1">
                       <h4 className="font-bold text-primary-dark text-sm">{v.name}</h4>
                       <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">{v.desc}</p>
                       <p className="text-sm font-bold text-primary-cyan mt-2">Rp{formatIDR(v.price)}</p>
                     </div>
                     <div className="shrink-0">
                       {v.status === 'sold_out' ? (
                          <span className="text-[9px] bg-gray-100 text-gray-400 font-black px-2 py-1 rounded text-center block uppercase tracking-widest">Habis</span>
                       ) : (
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${selectedVariants.includes(v.id) ? 'border-primary-cyan bg-primary-cyan' : 'border-gray-200'}`}>
                            {selectedVariants.includes(v.id) && <CheckCircle size={14} className="text-white" />}
                          </div>
                       )}
                     </div>
                   </div>
                 ))}
               </div>

               <div className="p-6 border-t border-gray-100 bg-white shrink-0">
                 <button onClick={() => setVariantModalOpen(false)} className="w-full bg-primary-dark text-white font-bold text-sm py-4 rounded-full hover:bg-primary-cyan transition-all shadow-xl">
                    Simpan Pilihan
                 </button>
               </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

