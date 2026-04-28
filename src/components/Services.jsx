import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Globe, Megaphone, Smartphone } from 'lucide-react';
import { useAppGlobal } from '../context/ThemeLanguageContext';

const getServices = (t) => [
  {
    id: '01',
    title: t('services', 'service1_title') !== 'service1_title' ? t('services', 'service1_title') : 'UI/UX DESIGN',
    category: '// VISUALS',
    description: t('services', 'service1_desc') !== 'service1_desc' ? t('services', 'service1_desc') : 'Creating high-fidelity, user-centric designs that prioritize both aesthetics and functionality.',
    icon: <Palette size={40} className="text-accent" />
  },
  {
    id: '02',
    title: t('services', 'service2_title') !== 'service2_title' ? t('services', 'service2_title') : 'WEB DEVELOPMENT',
    category: '// CODE',
    description: t('services', 'service2_desc') !== 'service2_desc' ? t('services', 'service2_desc') : 'Building performance-optimized, scalable, and responsive web applications with modern tech.',
    icon: <Globe size={40} className="text-accent" />
  },
  {
    id: '03',
    title: t('services', 'service3_title') !== 'service3_title' ? t('services', 'service3_title') : 'MOBILE DESIGN',
    category: '// APPS',
    description: t('services', 'service3_desc') !== 'service3_desc' ? t('services', 'service3_desc') : 'Crafting intuitive mobile experiences that feel native and seamless across all platforms.',
    icon: <Smartphone size={40} className="text-accent" />
  },
  {
    id: '04',
    title: t('services', 'service4_title') !== 'service4_title' ? t('services', 'service4_title') : 'DIGITAL STRATEGY',
    category: '// BRANDING',
    description: t('services', 'service4_desc') !== 'service4_desc' ? t('services', 'service4_desc') : 'Helping brands define their digital roadmap and identity in a competitive marketplace.',
    icon: <Megaphone size={40} className="text-accent" />
  }
];

const Services = () => {
  const { t } = useAppGlobal();
  const services = getServices(t);

  return (
    <section id="services" className="py-32 px-6 md:px-20 border-y border-[var(--color-border)]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24">
          <span className="text-accent font-mono text-sm tracking-[0.3em] uppercase mb-4 block">What I Offer</span>
          <h2 className="text-5xl md:text-7xl font-black text-textPrimary tracking-tighter">
            {t('services', 'title') !== 'title' ? t('services', 'title') : 'MY'} <span className="text-outline">SERVICES</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[var(--color-border)] border border-[var(--color-border)]">
          {services.map((service) => (
            <motion.div
              key={service.id}
              whileHover={{ backgroundColor: "rgba(194, 255, 77, 0.03)" }}
              className="bg-[var(--color-bg)] p-12 flex flex-col justify-between group transition-all duration-500 min-h-[400px]"
            >
              <div>
                <div className="flex justify-between items-start mb-12">
                  <span className="text-6xl font-black text-[var(--color-border)] group-hover:text-accent/20 transition-colors uppercase select-none">
                    {service.id}
                  </span>
                  {service.icon}
                </div>
                <span className="text-accent font-mono text-xs tracking-widest block mb-4">{service.category}</span>
                <h3 className="text-3xl md:text-4xl font-bold text-textPrimary mb-6 group-hover:text-accent transition-colors">
                  {service.title}
                </h3>
              </div>
              <p className="text-muted leading-relaxed max-w-sm group-hover:text-textPrimary transition-colors">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
