import { motion } from 'motion/react';
import { LogIn } from 'lucide-react';

interface LoginScreenProps {
  onLogin: () => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  return (
    <div className="h-full flex flex-col px-8 pt-20 pb-10 bg-brand-dark">
      <div className="flex-1">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-4xl font-display font-bold mb-2">Welcome to</h2>
          <h1 className="text-5xl font-display font-bold text-brand-orange mb-6">SPOTTED.</h1>
          <p className="text-gray-400 text-lg leading-relaxed">
            Discover the best spots, skip the queue, and split bills effortlessly.
          </p>
        </motion.div>

        <motion.div 
          className="mt-12 space-y-4"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400">Email</label>
            <input 
              type="email" 
              placeholder="hello@spotted.com"
              className="w-full bg-brand-gray border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-orange transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400">Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full bg-brand-gray border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-orange transition-colors"
            />
          </div>
        </motion.div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onLogin}
        className="w-full orange-gradient py-5 rounded-3xl font-bold text-lg flex items-center justify-center gap-3 shadow-lg shadow-brand-orange/20"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <LogIn size={20} />
        Get Started
      </motion.button>
      
      <p className="text-center mt-6 text-gray-500 text-sm">
        Don't have an account? <span className="text-brand-orange font-semibold">Sign Up</span>
      </p>
    </div>
  );
}
