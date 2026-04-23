import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, ArrowLeft, CheckCircle2, ChevronRight, Zap, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AuthPage() {
  const { login, register, user } = useAuth();
  const navigate = useNavigate();
  
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (user) {
      navigate('/history');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      if (isLogin) {
        const { error } = await login(email, password);
        if (error) throw error;
        navigate('/history');
      } else {
        const { error } = await register(email, password);
        if (error) throw error;
        setSuccess('Berhasil terdaftar! Cek email untuk aktivasi.');
        setIsLogin(true);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 md:p-8 font-body selection:bg-primary-cyan selection:text-white overflow-hidden">
      
      {/* Immersive Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/auth_bg.png" 
          alt="Padel Arena" 
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-primary-dark/60 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary-dark/40 via-transparent to-primary-dark/80" />
      </div>

      {/* Floating Elements for "Imagination" */}
      <motion.div 
        animate={{ y: [0, -30, 0], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-20 left-20 w-64 h-64 bg-primary-cyan rounded-full blur-[120px] pointer-events-none" 
      />
      <motion.div 
        animate={{ y: [0, 30, 0], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
        className="absolute bottom-20 right-20 w-80 h-80 bg-primary-lime rounded-full blur-[150px] pointer-events-none" 
      />

      {/* Main Container */}
      <div className="w-full max-w-5xl relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        
        {/* Left: Branding & Value Prop (Minimalist) */}
        <div className="hidden lg:block lg:w-1/2 text-white">
          <Link to="/" className="inline-flex items-center gap-3 mb-12 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all group">
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-xs font-bold uppercase tracking-widest">Beranda</span>
          </Link>
          
          <h1 className="text-7xl font-display font-bold leading-none mb-8 tracking-tighter">
            <span className="text-primary-cyan">Join</span> the <br />
            Next <span className="text-primary-lime">Level.</span>
          </h1>
          <p className="text-white/60 text-xl font-medium leading-relaxed max-w-md mb-10">
            Akses fasilitas padel berstandar internasional dan bergabunglah dengan komunitas atletik terbaik di Pekanbaru.
          </p>
          
          <div className="flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-primary-dark bg-gray-800 flex items-center justify-center text-[10px] font-bold">
                  P{i}
                </div>
              ))}
            </div>
            <p className="text-sm text-white/40 font-bold uppercase tracking-widest">
              Daftar sekarang & pesan slot Anda.
            </p>
          </div>
        </div>

        {/* Right: Glassmorphism Auth Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full lg:w-[480px] bg-white/10 backdrop-blur-3xl p-8 md:p-12 rounded-[3rem] border border-white/20 shadow-2xl relative overflow-hidden"
        >
          {/* Subtle Internal Glow */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary-cyan/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="flex justify-between items-center mb-10">
              <div className="font-display font-bold text-2xl tracking-tight text-white">
                <span className="text-primary-cyan">Padel</span>ID
              </div>
              <div className="px-3 py-1 bg-white/10 rounded-full border border-white/10 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary-lime animate-pulse" />
                <span className="text-[10px] font-bold text-white uppercase tracking-widest">Secure Portal</span>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-3xl font-bold text-white tracking-tight mb-2">
                {isLogin ? 'Selamat Datang' : 'Buat Akun'}
              </h2>
              <p className="text-white/50 text-sm font-medium">
                {isLogin ? 'Masukkan detail akun Anda untuk masuk.' : 'Lengkapi data untuk bergabung dengan kami.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <AnimatePresence mode="wait">
                {error && (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="p-4 bg-red-500/20 border border-red-500/30 rounded-2xl text-red-200 text-xs font-bold flex items-center gap-3">
                    <Zap size={16} /> {error}
                  </motion.div>
                )}
                {success && (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="p-4 bg-primary-cyan/20 border border-primary-cyan/30 rounded-2xl text-primary-cyan text-xs font-bold flex items-center gap-3">
                    <CheckCircle2 size={16} /> {success}
                  </motion.div>
                )}
              </AnimatePresence>

              {!isLogin && (
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-primary-lime transition-colors" size={18} />
                  <input 
                    type="text" placeholder="Nama Lengkap" required
                    className="w-full bg-white/5 border border-white/10 pl-12 pr-5 py-4 rounded-2xl text-white font-bold text-sm outline-none focus:bg-white/10 focus:border-primary-lime transition-all placeholder:text-white/20"
                    value={name} onChange={e => setName(e.target.value)}
                  />
                </div>
              )}

              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-primary-cyan transition-colors" size={18} />
                <input 
                  type="email" placeholder="Alamat Email" required
                  className="w-full bg-white/5 border border-white/10 pl-12 pr-5 py-4 rounded-2xl text-white font-bold text-sm outline-none focus:bg-white/10 focus:border-primary-cyan transition-all placeholder:text-white/20"
                  value={email} onChange={e => setEmail(e.target.value)}
                />
              </div>

              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-primary-cyan transition-colors" size={18} />
                <input 
                  type={showPassword ? "text" : "password"} placeholder="Kata Sandi" required
                  className="w-full bg-white/5 border border-white/10 pl-12 pr-12 py-4 rounded-2xl text-white font-bold text-sm outline-none focus:bg-white/10 focus:border-primary-cyan transition-all placeholder:text-white/20"
                  value={password} onChange={e => setPassword(e.target.value)}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/20 hover:text-white">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {isLogin && (
                <div className="text-right">
                  <button type="button" className="text-[10px] font-bold text-white/30 hover:text-primary-cyan uppercase tracking-widest transition-colors">Lupa Password?</button>
                </div>
              )}

              <button 
                type="submit" disabled={loading}
                className="w-full bg-gradient-to-r from-primary-cyan to-primary-lime text-white font-bold py-4 rounded-2xl hover:shadow-2xl hover:shadow-cyan-500/30 hover:-translate-y-1 transition-all flex items-center justify-center gap-3 group disabled:opacity-50 mt-4"
              >
                {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : (isLogin ? 'MASUK SEKARANG' : 'BUAT AKUN')}
                {!loading && <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />}
              </button>

              <div className="relative py-6">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10"></div></div>
                <div className="relative flex justify-center text-[10px] uppercase tracking-[0.2em]"><span className="bg-transparent text-white/20 px-4">Social Access</span></div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button type="button" className="flex items-center justify-center gap-3 py-3.5 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all font-bold text-xs text-white">
                  <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-4 h-4" alt="Google" /> Google
                </button>
                <button type="button" className="flex items-center justify-center gap-3 py-3.5 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all font-bold text-xs text-white">
                  <img src="https://www.svgrepo.com/show/444264/apple-black.svg" className="w-4 h-4 invert" alt="Apple" /> Apple
                </button>
              </div>
            </form>

            <div className="mt-10 text-center">
              <p className="text-sm font-medium text-white/30">
                {isLogin ? 'Belum punya akun?' : 'Sudah punya akun?'}
                <button onClick={() => setIsLogin(!isLogin)} className="ml-2 text-white font-bold hover:text-primary-lime transition-colors">
                  {isLogin ? 'Daftar Sekarang' : 'Masuk Saja'}
                </button>
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer Minimalist */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center pointer-events-none opacity-20">
        <p className="text-[9px] font-bold text-white uppercase tracking-[0.5em]">Padel Pekanbaru Center &copy; 2026</p>
      </div>

    </div>
  );
}
