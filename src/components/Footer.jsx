import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Globe, MessageSquare, Briefcase, Camera } from 'lucide-react';
import { useAppGlobal } from '../context/ThemeLanguageContext';

const Footer = () => {
  const { t } = useAppGlobal();

  return (
    <footer className="pt-32 pb-12 px-6 md:px-20 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 blur-[150px] rounded-full pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto relative z-10 text-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1 }}
           viewport={{ once: true }}
        >
          <span className="text-accent font-mono text-sm tracking-[0.3em] uppercase mb-8 block font-bold">{t('footer', 'have_project') !== 'have_project' ? t('footer', 'have_project') : 'Have a project in mind?'}</span>
          <h2 className="text-6xl md:text-[10vw] font-black text-textPrimary leading-none tracking-tighter mb-16 select-none uppercase">
            {t('footer', 'lets_create') !== 'lets_create' ? t('footer', 'lets_create') : "LET'S CREATE"} <br /> 
            <span className="text-outline">{t('footer', 'something') !== 'something' ? t('footer', 'something') : "SOMETHING"}</span> <br />
            <span className="text-accent underline underline-offset-[20px] decoration-[10px]">{t('footer', 'great') !== 'great' ? t('footer', 'great') : "GREAT"}</span>
          </h2>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative inline-flex items-center gap-6 bg-accent text-[var(--color-card)] px-12 py-8 rounded-full text-2xl md:text-3xl font-black mb-32 overflow-hidden accent-glow"
          >
            <span className="relative z-10 uppercase tracking-tighter">{t('footer', 'get_in_touch') !== 'get_in_touch' ? t('footer', 'get_in_touch') : "Get In Touch"}</span>
            <div className="bg-[var(--color-card)] text-textPrimary p-2 rounded-full relative z-10 group-hover:rotate-45 transition-transform duration-300">
              <ArrowUpRight size={32} />
            </div>
          </motion.button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 text-left pt-24 border-t border-[var(--color-border)] font-medium uppercase tracking-widest text-[10px] text-muted">
          <div className="md:col-span-1">
             <div className="font-black text-textPrimary mb-8 tracking-tighter text-sm uppercase">Devsync // Bexruz</div>
             <p className="leading-relaxed normal-case tracking-normal">
               {t('footer', 'desc') !== 'desc' ? t('footer', 'desc') : "Specializing in building high-end digital solutions that drive results and transform brands."}
             </p>
          </div>
          
          <div>
            <h4 className="text-textPrimary mb-8">{t('footer', 'quick_links') !== 'quick_links' ? t('footer', 'quick_links') : "Quick Links"}</h4>
            <ul className="space-y-4">
              <li className="hover:text-accent transition-colors cursor-pointer">{t('navbar', 'about')}</li>
              <li className="hover:text-accent transition-colors cursor-pointer">{t('navbar', 'services')}</li>
              <li className="hover:text-accent transition-colors cursor-pointer">{t('navbar', 'projects')}</li>
              <li className="hover:text-accent transition-colors cursor-pointer">{t('navbar', 'contact')}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-textPrimary mb-8">{t('footer', 'connect') !== 'connect' ? t('footer', 'connect') : "Connect"}</h4>
            <div className="flex gap-4">
              {[Globe, Briefcase, MessageSquare, Camera].map((Icon, i) => (
                <div key={i} className="w-10 h-10 border border-[var(--color-border)] rounded-full flex items-center justify-center hover:bg-accent hover:text-[var(--color-card)] transition-all cursor-pointer">
                  <Icon size={18} />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-textPrimary mb-8">{t('footer', 'location') !== 'location' ? t('footer', 'location') : "Location"}</h4>
            <p className="leading-relaxed normal-case tracking-normal">
              {t('footer', 'available') !== 'available' ? t('footer', 'available') : "Available worldwide."}<br />
              {t('footer', 'remote') !== 'remote' ? t('footer', 'remote') : "Remote First."}
            </p>
          </div>
        </div>

        <div className="mt-32 pt-12 border-t border-[var(--color-border)] flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-muted font-mono uppercase tracking-[0.2em]">
          <p>© 2026 Bexruz Portfolio. All Rights Reserved.</p>
          <p>Made with ❤️ for the future</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
