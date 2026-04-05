import { motion } from 'motion/react';

export function SplashScreen() {
  return (
    <div className="h-full flex flex-col items-center justify-center bg-brand-dark">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ 
          duration: 0.8,
          ease: "easeOut"
        }}
        className="flex flex-col items-center"
      >
        <motion.h1 
          className="text-6xl font-display font-bold text-brand-orange tracking-tighter"
          animate={{ 
            letterSpacing: ["-0.05em", "0.05em", "-0.05em"],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          SPOTTED.
        </motion.h1>
        <motion.div 
          className="mt-4 h-1 w-12 bg-brand-orange rounded-full"
          animate={{ width: [48, 120, 48] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
    </div>
  );
}
