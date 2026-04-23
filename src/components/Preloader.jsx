import { motion } from 'framer-motion';

export default function Preloader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        transition: { duration: 0.8, ease: "circIn" }
      }}
      className="fixed inset-0 z-[100] bg-primary-dark flex flex-col items-center justify-center p-8"
    >
      <div className="relative">
        {/* Animated Glow */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-primary-cyan rounded-full blur-[80px]" 
        />
        
        <div className="relative z-10 flex flex-col items-center">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl md:text-6xl font-display font-bold tracking-tighter text-white mb-6"
          >
            <span className="text-primary-cyan">Padel</span>
            <span className="text-primary-lime">Pekanbaru</span>
          </motion.div>
          
          <div className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ 
                duration: 2.5, 
                ease: [0.65, 0, 0.35, 1],
                repeat: 0
              }}
              className="w-full h-full bg-gradient-to-r from-primary-cyan to-primary-lime"
            />
          </div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 1, duration: 1 }}
            className="text-[10px] font-bold text-white uppercase tracking-[0.5em] mt-8"
          >
            Digital Experience Loading
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
}
