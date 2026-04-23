import { useState, useEffect } from 'react';
import { Edit2, Trash2, Search, Table, DollarSign, Users, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AdminPage() {
  const [bookings, setBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const allBookings = JSON.parse(localStorage.getItem('padel_bookings') || '[]');
    setBookings(allBookings);
  }, []);

  const saveBookings = (newData) => {
    setBookings(newData);
    localStorage.setItem('padel_bookings', JSON.stringify(newData));
  };

  const handleDelete = (id) => {
    if (window.confirm('Yakin ingin menghapus pesanan ini secara permanen?')) {
      const filtered = bookings.filter(b => b.id !== id);
      saveBookings(filtered);
    }
  };

  const toggleStatus = (id) => {
    const updated = bookings.map(b => {
      if (b.id === id) {
        return { ...b, status: b.status === 'LUNAS' ? 'DIBATALKAN' : 'LUNAS' };
      }
      return b;
    });
    saveBookings(updated);
  };

  const formatIDR = (num) => new Intl.NumberFormat('id-ID', { minimumFractionDigits: 0 }).format(num);

  const filtered = bookings.filter(b => 
    b.email.toLowerCase().includes(searchTerm.toLowerCase()) || 
    b.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalRev = bookings.filter(b => b.status === 'LUNAS').reduce((acc, curr) => acc + curr.totalBayar, 0);

  return (
    <div className="min-h-screen p-4 md:p-8 lg:p-12 max-w-[1600px] mx-auto font-body flex flex-col xl:flex-row gap-8 bg-primary-light pt-24">

      {/* Sidebar / Stats */}
      <div className="w-full xl:w-80 space-y-6 shrink-0 relative z-10">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="mb-10">
          <h1 className="font-display text-4xl font-bold tracking-tight mb-1"><span className="text-primary-cyan">Padel</span><br/><span className="text-primary-lime">Admin.</span></h1>
          <p className="text-xs text-gray-400 font-medium tracking-widest uppercase">Gerbang Manajemen</p>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white border border-gray-100 shadow-sm rounded-3xl p-8 group hover:border-primary-blue/30 transition-colors">
           <div className="flex items-center gap-4 mb-4">
             <div className="p-3 bg-blue-50 rounded-xl border border-blue-100"><DollarSign className="text-primary-blue" size={20} /></div>
             <h3 className="font-semibold text-gray-400 uppercase tracking-widest text-xs">Total Pendapatan</h3>
           </div>
           <p className="text-3xl font-semibold text-primary-dark tracking-tight">Rp{formatIDR(totalRev)}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white border border-gray-100 shadow-sm rounded-3xl p-8 group hover:border-gray-200 transition-colors">
           <div className="flex items-center gap-4 mb-4">
             <div className="p-3 bg-gray-50 rounded-xl border border-gray-100"><Activity className="text-primary-dark" size={20} /></div>
             <h3 className="font-semibold text-gray-400 uppercase tracking-widest text-xs">Jumlah Ledger</h3>
           </div>
           <p className="text-3xl font-semibold text-primary-dark tracking-tight">{bookings.length} <span className="text-base text-gray-400 font-medium">Ops</span></p>
        </motion.div>
      </div>

      {/* Main Table Area */}
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="w-full bg-white border border-gray-100 rounded-[2.5rem] p-6 md:p-10 shadow-sm relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6 border-b border-gray-50 pb-6">
          <h2 className="text-2xl font-semibold text-primary-dark flex items-center gap-3"><Table size={22} className="text-gray-400"/> Daftar Reservasi</h2>
          <div className="relative w-full md:w-72">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
             <input 
               type="text" 
               placeholder="Cari email..." 
               value={searchTerm}
               onChange={e => setSearchTerm(e.target.value)}
               className="w-full bg-gray-50 border border-gray-100 rounded-full pl-11 pr-4 py-3 text-sm text-primary-dark font-medium placeholder:text-gray-400 focus:border-primary-blue/30 focus:bg-white transition-all outline-none"
             />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600 font-medium">
            <thead className="uppercase font-semibold text-[10px] tracking-widest text-gray-400 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">ID Transaksi</th>
                <th className="px-6 py-4">Pengguna</th>
                <th className="px-6 py-4">Sesi Waktu</th>
                <th className="px-6 py-4">Jumlah</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b, idx) => (
                <tr key={b.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors group">
                   <td className="px-6 py-5 font-mono text-gray-400 text-xs">{b.id}</td>
                   <td className="px-6 py-5 font-semibold text-primary-dark">{b.email}</td>
                   <td className="px-6 py-5"><span className="bg-white px-3 py-1 rounded-md text-xs border border-gray-100">{b.date} • {b.time}</span></td>
                   <td className="px-6 py-5 font-semibold text-primary-dark">Rp{formatIDR(b.totalBayar)}</td>
                   <td className="px-6 py-5">
                     <button onClick={() => toggleStatus(b.id)} className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border transition-all ${b.status === 'LUNAS' ? 'bg-blue-50 border-blue-100 text-primary-blue hover:bg-primary-blue hover:text-white' : 'bg-red-50 border-red-100 text-red-500 hover:bg-red-500 hover:text-white'}`}>
                       {b.status === 'LUNAS' ? 'LUNAS' : 'BATAL'}
                     </button>
                   </td>
                   <td className="px-6 py-5 text-right flex justify-end gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                     <button onClick={() => handleDelete(b.id)} className="p-2 bg-white border border-gray-200 text-red-500 hover:bg-red-50 hover:border-red-100 rounded-lg transition-all" title="Hapus Data">
                       <Trash2 size={16} />
                     </button>
                   </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-20 text-gray-400 uppercase tracking-widest text-xs font-semibold bg-gray-50/30">Daftar Reservasi Kosong</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
