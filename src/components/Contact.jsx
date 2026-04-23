import { motion } from 'framer-motion';
import { 
  Instagram, Facebook, Twitter, Mail, 
  MapPin, Phone, MessageSquare, Send 
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Contact() {
  return (
    <footer className="bg-primary-dark pt-32 pb-12 relative overflow-hidden text-white">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-cyan/10 rounded-full blur-[150px] translate-x-1/3 -translate-y-1/2" />
      
      <div className="container max-w-[1200px] relative z-10 mx-auto px-4">
        
        {/* Mega CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[3rem] p-12 md:p-20 mb-32 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:opacity-20 transition-opacity">
            <MessageSquare size={200} />
          </div>
          
          <div className="max-w-2xl relative z-10">
            <h3 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 leading-none">
              Siap Bertanding di <br />
              <span className="text-primary-cyan">Arena Utama?</span>
            </h3>
            <p className="text-white/60 text-lg mb-12 leading-relaxed">
              Jangan lewatkan slot lapangan favorit Anda. Pesan sekarang secara instan dan nikmati fasilitas terbaik di Pekanbaru.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-10 py-5 bg-gradient-to-r from-primary-cyan to-primary-lime text-primary-dark font-bold rounded-2xl hover:shadow-2xl hover:shadow-cyan-500/20 transition-all hover:-translate-y-1">
                Booking Lapangan Sekarang
              </button>
              <button className="px-10 py-5 bg-white/10 border border-white/20 rounded-2xl font-bold hover:bg-white/20 transition-all">
                Hubungi Admin
              </button>
            </div>
          </div>
        </motion.div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="lg:col-span-1">
            <div className="font-display font-bold text-3xl tracking-tight mb-8">
              <span className="text-primary-cyan">Padel</span><span className="text-primary-lime">Pekanbaru</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-8">
              Pusat olahraga padel pertama dan terbesar di Pekanbaru. Menghadirkan standar internasional untuk setiap level pemain.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-primary-cyan hover:text-primary-dark transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-[0.2em] mb-8 text-primary-lime">Navigasi</h4>
            <ul className="space-y-4">
              {['Beranda', 'Tentang Kami', 'Layanan', 'Daftar Pelatih', 'Hubungi Kami'].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-white/40 hover:text-primary-cyan text-sm font-medium transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-[0.2em] mb-8 text-primary-lime">Kontak</h4>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <MapPin className="text-primary-cyan shrink-0" size={20} />
                <p className="text-white/40 text-sm leading-relaxed font-medium">Jl. Jendral Sudirman No. 123, Pekanbaru, Riau.</p>
              </li>
              <li className="flex gap-4">
                <Phone className="text-primary-cyan shrink-0" size={20} />
                <p className="text-white/40 text-sm font-medium">+62 812-3456-7890</p>
              </li>
              <li className="flex gap-4">
                <Mail className="text-primary-cyan shrink-0" size={20} />
                <p className="text-white/40 text-sm font-medium">hello@padelpekanbaru.com</p>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-[0.2em] mb-8 text-primary-lime">Newsletter</h4>
            <p className="text-white/40 text-sm mb-6 font-medium">Dapatkan info turnamen dan promo terbaru langsung di email Anda.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Email Anda"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-5 pr-12 text-sm font-bold outline-none focus:border-primary-cyan transition-all"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-primary-cyan rounded-xl flex items-center justify-center text-primary-dark hover:scale-105 transition-transform">
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/20 text-xs font-bold uppercase tracking-widest">
            &copy; {new Date().getFullYear()} Padel Pekanbaru Center. All Rights Reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-white/20 hover:text-white text-[10px] font-bold uppercase tracking-widest transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/20 hover:text-white text-[10px] font-bold uppercase tracking-widest transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
