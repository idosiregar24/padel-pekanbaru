import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { X, Lock, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LoginModal({ isOpen, onClose }) {
  const { login, register } = useAuth();
  
  const [isLoginView, setIsLoginView] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    let result;
    if (isLoginView) {
      result = await login(email, password);
    } else {
      result = await register(email, password);
    }

    if (result.error) {
      setErrorMsg(result.error.message);
    } else {
      if (!isLoginView) {
         setErrorMsg('Berhasil daftar! Cek kotak masuk email Anda untuk konfirmasi.');
      } else {
         onClose();
      }
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-primary-dark/40 backdrop-blur-sm z-[200] flex items-center justify-center p-4 font-body">
      <motion.div 
        className="w-full max-w-md bg-white border border-gray-100 rounded-[2rem] overflow-hidden shadow-2xl"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
      >
        <div className="p-5 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
          <div className="font-display font-bold tracking-tight ml-2">
            <span className="text-primary-cyan">Padel</span><span className="text-primary-lime">ID</span>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-black hover:bg-gray-100 rounded-full transition-all">
            <X size={18} />
          </button>
        </div>

        <div className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-display font-semibold text-primary-dark mb-2 tracking-tight">
              {isLoginView ? 'Selamat Datang' : 'Buat Akun Baru'}
            </h2>
            <p className="text-gray-500 text-sm font-medium">
              Amankan slot lapangan Anda dengan masuk ke portal Padel Pekanbaru.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {errorMsg && (
              <div className="bg-red-50 border border-red-100 text-red-600 text-sm p-4 rounded-xl text-center font-medium">
                {errorMsg}
              </div>
            )}
            
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="email" 
                required
                className="w-full bg-gray-50 border border-gray-100 pl-11 pr-4 py-3.5 rounded-xl text-primary-dark outline-none focus:border-primary-cyan focus:bg-white transition-all text-sm font-bold placeholder:text-gray-400"
                placeholder="Alamat email Anda" 
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>
            
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="password" 
                required
                className="w-full bg-gray-50 border border-gray-100 pl-11 pr-4 py-3.5 rounded-xl text-primary-dark outline-none focus:border-primary-cyan focus:bg-white transition-all text-sm font-bold placeholder:text-gray-400"
                placeholder="Kata sandi" 
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-gradient-to-r from-primary-cyan to-primary-lime text-white font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-cyan-500/20 hover:-translate-y-0.5 transition-all disabled:opacity-50 mt-2"
            >
              {loading ? 'MEMPROSES...' : (isLoginView ? 'MASUK SEKARANG' : 'DAFTAR AKUN')}
            </button>
          </form>

          <div className="mt-8 text-center text-sm text-gray-500 font-medium">
            {isLoginView ? 'Anggota baru?' : 'Sudah punya akun?'}
            <button 
              onClick={() => { setIsLoginView(!isLoginView); setErrorMsg(''); }}
              className="ml-2 text-primary-cyan hover:text-primary-lime font-bold transition-all"
            >
              {isLoginView ? 'Buat Akun Di Sini' : 'Masuk Ulang'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
