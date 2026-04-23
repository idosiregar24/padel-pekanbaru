import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, User, Menu, X, ChevronRight, Home, Info, Trophy, UserCircle2, Ticket } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ onBookClick, onLoginClick, isAdmin }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinkClass = (path) => {
    const isActive = path.includes('#') 
      ? location.pathname + location.hash === path
      : location.pathname === path && !location.hash;
      
    return `relative font-body font-bold text-[12px] uppercase tracking-widest px-4 py-2 transition-all ${isActive ? 'text-primary-cyan' : 'text-gray-400 hover:text-primary-dark'}`;
  };

  const menuItems = [
    { name: 'Beranda', path: '/', icon: <Home size={18} /> },
    { name: 'Tentang', path: '/about', icon: <Info size={18} /> },
    { name: 'Layanan', path: '/services', icon: <Trophy size={18} /> },
    { name: 'Pelatih', path: '/coaches', icon: <UserCircle2 size={18} /> },
  ];

  return (
    <nav className="fixed top-4 w-full z-50 transition-all duration-300 px-4 left-0">
      <div className={`max-w-[1200px] mx-auto flex justify-between items-center w-full px-4 py-3 rounded-full transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-xl shadow-lg border border-gray-200 translate-y-[-4px]' : 'bg-white shadow-sm border border-gray-100'}`}>
        
        {/* Logo */}
        <Link to="/" className="text-xl font-display font-bold tracking-tight ml-2 flex items-center gap-2">
          <span className="text-primary-cyan">Padel</span>
          <span className="text-primary-lime">Pekanbaru</span>
        </Link>
        
        {/* Nav Links - Centered Desktop */}
        <div className="hidden lg:flex items-center gap-2">
          {menuItems.map((item) => (
            <Link key={item.path} to={item.path} className={navLinkClass(item.path)}>
              {item.name}
              {(location.pathname === item.path && !location.hash) && (
                <motion.div 
                  layoutId="nav-underline"
                  className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary-cyan rounded-full"
                />
              )}
            </Link>
          ))}
          {user && (
            <Link to="/history" className={navLinkClass('/history')}>
              Tiket
              {location.pathname === '/history' && (
                <motion.div layoutId="nav-underline" className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary-cyan rounded-full" />
              )}
            </Link>
          )}
          {isAdmin && <Link to="/admin" className="text-red-500 font-bold text-[12px] uppercase tracking-widest px-4 py-2">Admin</Link>}
        </div>

        {/* Right Actions Desktop */}
        <div className="hidden lg:flex items-center gap-4">
          {!user ? (
            <Link to="/auth" className="text-gray-500 font-bold text-[13px] hover:text-primary-cyan transition-colors mr-2">
              Masuk
            </Link>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/history" className="flex items-center gap-2 hover:bg-gray-50 py-1.5 px-3 rounded-full transition-colors border border-transparent hover:border-gray-100">
                <div className="w-6 h-6 rounded-full bg-cyan-50 flex items-center justify-center">
                  <User size={12} className="text-primary-cyan" />
                </div>
                <span className="text-[13px] font-semibold text-gray-700 truncate max-w-[80px]">{user.email?.split('@')[0]}</span>
              </Link>
              <button onClick={() => logout()} className="text-gray-400 hover:text-red-500 p-2 rounded-full hover:bg-red-50 transition-all" title="Keluar">
                <LogOut size={14} />
              </button>
            </div>
          )}

          <button className="py-2.5 px-6 text-[13px] font-semibold bg-gradient-to-r from-primary-cyan to-primary-lime text-white rounded-full group flex items-center gap-2 shadow-lg hover:shadow-cyan-500/20 transition-all hover:-translate-y-0.5" onClick={onBookClick}>
            Pesan Sekarang
            <span className="opacity-80 text-xs transition-transform group-hover:translate-x-1">→</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="lg:hidden flex items-center gap-4">
          <button className="py-2 px-5 text-xs font-bold bg-primary-dark text-white rounded-full" onClick={onBookClick}>
            Pesan
          </button>
          <button onClick={() => setMobileOpen(true)} className="p-2 text-primary-dark">
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu Slide-in Sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="lg:hidden fixed inset-0 bg-primary-dark/40 backdrop-blur-sm z-[60]"
            />
            
            {/* Sidebar */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="lg:hidden fixed top-0 right-0 bottom-0 w-[80%] max-w-sm bg-white z-[70] shadow-2xl p-8 flex flex-col"
            >
              <div className="flex justify-between items-center mb-12">
                <div className="font-display font-bold text-xl">
                  <span className="text-primary-cyan">Padel</span><span className="text-primary-lime">Pekanbaru</span>
                </div>
                <button onClick={() => setMobileOpen(false)} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-2 flex-grow">
                {menuItems.map((item) => (
                  <Link 
                    key={item.path} 
                    to={item.path} 
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-4 p-4 rounded-2xl transition-all ${location.pathname === item.path ? 'bg-primary-cyan/10 text-primary-cyan' : 'text-gray-500 hover:bg-gray-50'}`}
                  >
                    <span className={location.pathname === item.path ? 'text-primary-cyan' : 'text-gray-400'}>{item.icon}</span>
                    <span className="font-bold text-sm tracking-wide">{item.name}</span>
                    {location.pathname === item.path && <ChevronRight size={16} className="ml-auto" />}
                  </Link>
                ))}
                
                {user && (
                  <Link 
                    to="/history" 
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-4 p-4 rounded-2xl transition-all ${location.pathname === '/history' ? 'bg-primary-cyan/10 text-primary-cyan' : 'text-gray-500 hover:bg-gray-50'}`}
                  >
                    <Ticket size={18} className="text-gray-400" />
                    <span className="font-bold text-sm tracking-wide">Tiket Saya</span>
                  </Link>
                )}
              </div>

              <div className="mt-auto space-y-4">
                {!user ? (
                  <Link to="/auth" onClick={() => setMobileOpen(false)} className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold text-center block">
                    Masuk Akun
                  </Link>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl">
                      <div className="w-10 h-10 rounded-full bg-primary-cyan/20 flex items-center justify-center text-primary-cyan">
                        <User size={20} />
                      </div>
                      <div className="truncate">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Akun Aktif</p>
                        <p className="text-sm font-bold text-primary-dark truncate">{user.email}</p>
                      </div>
                    </div>
                    <button onClick={() => { logout(); setMobileOpen(false); }} className="w-full py-4 border border-red-100 text-red-500 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-red-50 transition-all">
                      <LogOut size={18}/> Keluar Akun
                    </button>
                  </div>
                )}
                
                <button 
                  onClick={() => { onBookClick(); setMobileOpen(false); }}
                  className="w-full py-4 bg-gradient-to-r from-primary-cyan to-primary-lime text-white rounded-2xl font-bold shadow-xl shadow-cyan-500/20"
                >
                  Pesan Lapangan Sekarang
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
