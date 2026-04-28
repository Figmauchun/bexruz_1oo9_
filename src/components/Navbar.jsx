import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useAppGlobal } from '../context/ThemeLanguageContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useAppGlobal();
  
  const navLinks = ['about', 'services', 'projects', 'contact'];

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl">
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass rounded-full px-6 py-3 flex justify-between items-center transition-all duration-300 relative z-50"
      >
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
          <span className="font-bold tracking-tighter text-sm md:text-base text-textPrimary">
            DEVSYNC // BEXRUZ
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => (
            <a 
              key={item} 
              href={`#${item}`}
              className="text-muted text-xs uppercase tracking-widest font-mono hover:text-textPrimary transition-colors"
            >
              {t('navbar', item)}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">


          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-accent text-[var(--color-card)] px-5 py-1.5 rounded-full text-xs font-black uppercase tracking-tight"
          >
            {t('navbar', 'lets_talk')}
          </motion.button>
        </div>

        <div className="flex md:hidden items-center gap-4">
          <button 
            className="text-textPrimary hover:text-accent transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-16 left-0 w-full glass rounded-3xl p-6 flex flex-col gap-6 md:hidden z-40 border border-white/5 shadow-2xl"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((item) => (
                <a 
                  key={item} 
                  href={`#${item}`}
                  onClick={() => setIsOpen(false)}
                  className="text-textPrimary text-lg font-bold tracking-tight hover:text-accent transition-colors uppercase"
                >
                  {t('navbar', item)}
                </a>
              ))}
            </div>
            
            <motion.button 
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setIsOpen(false);
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full bg-accent text-[var(--color-card)] px-6 py-4 rounded-xl text-sm font-black uppercase tracking-widest mt-2"
            >
              {t('navbar', 'lets_talk')}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
