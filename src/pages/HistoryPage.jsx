import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Calendar, Receipt, QrCode } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HistoryPage() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (user) {
      const allBookings = JSON.parse(localStorage.getItem('padel_bookings') || '[]');
      const myBookings = allBookings.filter(b => b.email === user.email);
      setBookings(myBookings);
    }
  }, [user]);

  const formatIDR = (num) => new Intl.NumberFormat('id-ID', { minimumFractionDigits: 0 }).format(num);

  return (
    <div className="min-h-[80vh] py-24 px-4 md:px-12 max-w-5xl mx-auto font-body bg-primary-light">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-12 text-center md:text-left">
        <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-primary-dark">Tiket Digital</h1>
        <p className="text-gray-500 mt-2 font-medium">Semua reservasi lapangan dan layanan tambahan Anda di satu tempat.</p>
      </motion.div>
      
      {bookings.length === 0 ? (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white border border-gray-100 p-16 super-rounded text-center flex flex-col items-center shadow-sm">
          <Receipt size={48} className="text-gray-300 mb-6" />
          <h2 className="text-xl font-semibold text-primary-dark mb-2 tracking-tight">Perjalanan padel Anda belum dimulai</h2>
          <p className="text-gray-400 text-sm">Kami tidak sabar menyambut permainan pertama Anda. Silakan tekan Pesan Sekarang!</p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {bookings.map((b, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              key={b.id} 
              className="group relative flex flex-col shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              {/* Top part of the ticket */}
              <div className="bg-white rounded-t-[2.5rem] p-8 border-x border-t border-gray-100 relative overflow-hidden">
                <div className="flex justify-between items-start mb-6 relative z-10">
                  <div>
                    <span className="bg-gray-50 border border-gray-100 text-primary-cyan -ml-1 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-3 inline-block">Padel Pekanbaru Center</span>
                    <h3 className="font-semibold text-2xl tracking-tight text-primary-dark">{b.id}</h3>
                  </div>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${b.status === 'LUNAS' ? 'bg-cyan-50 border-cyan-100 text-primary-cyan' : 'bg-red-50 border-red-100 text-red-500'}`}>
                    <Calendar size={20} />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 relative z-10">
                  <div>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-1">Tanggal</p>
                    <p className="font-semibold text-primary-dark">{b.date}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-1">Waktu</p>
                    <p className="font-semibold text-primary-dark">{b.time}</p>
                  </div>
                </div>
              </div>

              {/* Ticket Divider */}
              <div className="h-6 bg-white border-x border-gray-100 relative flex items-center justify-between overflow-hidden">
                <div className="w-6 h-6 rounded-full bg-primary-light border-r border-gray-100 absolute -left-3"></div>
                <div className="flex-1 border-t-2 border-dashed border-gray-100 mx-6"></div>
                <div className="w-6 h-6 rounded-full bg-primary-light border-l border-gray-100 absolute -right-3"></div>
              </div>

              {/* Bottom part of the ticket */}
              <div className="bg-white rounded-b-[2.5rem] p-8 border-x border-b border-gray-100 flex justify-between items-end relative overflow-hidden">
                <div className="relative z-10">
                  <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-1">Total</p>
                  <p className="font-semibold text-2xl text-primary-dark">Rp{formatIDR(b.totalBayar)}</p>
                  <span className={`inline-block mt-3 px-3 py-1 rounded-md text-[9px] font-bold tracking-wider uppercase ${b.status === 'LUNAS' ? 'bg-primary-blue text-white' : 'bg-red-500 text-white'}`}>
                    {b.status === 'LUNAS' ? 'LUNAS' : 'DIBATALKAN'}
                  </span>
                </div>
                <div className="relative z-10 bg-white p-2 rounded-xl border border-gray-100 group-hover:bg-gray-50 transition-colors">
                   <QrCode size={40} className="text-primary-dark" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
