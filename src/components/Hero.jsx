import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useAppGlobal } from '../context/ThemeLanguageContext';

const Hero = () => {
  const { scrollY } = useScroll();
  const textX = useTransform(scrollY, [0, 500], [0, -200]);
  const textXReverse = useTransform(scrollY, [0, 500], [0, 200]);
  const { t } = useAppGlobal();

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden">
      {/* Background Scrolling Text */}
      <div className="absolute inset-0 flex flex-col justify-center pointer-events-none opacity-[0.03] select-none text-textPrimary">
        <motion.h1 style={{ x: textX }} className="text-[20vw] font-black leading-none whitespace-nowrap">
          {t('hero', 'developer')} DESIGNER {t('hero', 'developer')} DESIGNER
        </motion.h1>
        <motion.h1 style={{ x: textXReverse }} className="text-[20vw] font-black leading-none whitespace-nowrap text-outline">
          {t('hero', 'creative')} STRATEGIST {t('hero', 'creative')} STRATEGIST
        </motion.h1>
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center">
        <div className="relative group">
          {/* Neon Glow Aura */}
          <div className="absolute inset-0 bg-accent/20 rounded-full blur-[100px] group-hover:bg-accent/30 transition-all duration-700"></div>
          
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-64 h-80 md:w-80 md:h-[450px] rounded-2xl overflow-hidden glass"
          >
            <img 
              src="/hero-portrait.png" 
              alt="Bexruz" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" 
            />
          </motion.div>
          
          {/* Status Badge */}
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute -right-12 bottom-20 glass px-4 py-2 rounded-full hidden md:flex items-center gap-2"
          >
            <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse"></div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-textPrimary">{t('hero', 'based_in')}</span>
          </motion.div>
        </div>

        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-12 text-center"
        >
          <span className="text-accent font-mono text-sm tracking-[0.3em] uppercase mb-4 block">
            Crafting Digital Excellence
          </span>
          <h2 className="text-5xl md:text-8xl font-black text-textPrimary tracking-tighter leading-tight">
            DEVSYNC // <br />
            BE<span className="text-accent underline decoration-4 underline-offset-8">XRU</span>Z
          </h2>
          <p className="max-w-xl mx-auto mt-8 text-muted md:text-lg leading-relaxed">
            {t('hero', 'description')}
          </p>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-mono text-muted uppercase tracking-[0.2em]">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-accent to-transparent"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
