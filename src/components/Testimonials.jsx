import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { useAppGlobal } from '../context/ThemeLanguageContext';

const getTestimonials = (t) => [
  {
    name: "Alex Johnson",
    role: t('testimonials', 'role1') !== 'role1' ? t('testimonials', 'role1') : "// CEO AT TECHSTART",
    text: t('testimonials', 'text1') !== 'text1' ? t('testimonials', 'text1') : "Bexruz is an exceptional developer who brings creativity and technical excellence to every project. Highly recommended!"
  },
  {
    name: "Sarah Williams",
    role: t('testimonials', 'role2') !== 'role2' ? t('testimonials', 'role2') : "// DESIGN LEAD AT LUMINA",
    text: t('testimonials', 'text2') !== 'text2' ? t('testimonials', 'text2') : "The attention to detail and smooth animations implemented in our project were beyond our expectations. A true professional."
  }
];

const Testimonials = () => {
  const { t } = useAppGlobal();
  const testimonials = getTestimonials(t);

  return (
    <section className="py-32 px-6 md:px-20 border-y border-[var(--color-border)] relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 flex flex-col md:flex-row justify-between items-end gap-8">
          <div>
            <span className="text-accent font-mono text-sm tracking-[0.3em] uppercase mb-4 block">
              {t('testimonials', 'kind_words') !== 'kind_words' ? t('testimonials', 'kind_words') : 'Kind Words'}
            </span>
            <h2 className="text-5xl md:text-7xl font-black text-textPrimary tracking-tighter">
              {t('testimonials', 'client') !== 'client' ? t('testimonials', 'client') : 'CLIENT'} <span className="text-outline">{t('testimonials', 'feedback') !== 'feedback' ? t('testimonials', 'feedback') : 'FEEDBACK'}</span>
            </h2>
          </div>
          <p className="max-w-xs text-muted text-sm font-medium tracking-wide leading-relaxed">
            {t('testimonials', 'desc') !== 'desc' ? t('testimonials', 'desc') : 'Building long-term relationships through quality code and innovative design solutions.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {testimonials.map((testi, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="glass p-12 rounded-3xl relative group hover:border-accent/30 transition-all duration-500"
            >
              <div className="text-accent mb-8 opacity-20 group-hover:opacity-100 transition-opacity">
                <Quote size={40} />
              </div>
              <p className="text-textPrimary text-xl md:text-2xl font-medium leading-relaxed mb-12 tracking-tight">
                "{testi.text}"
              </p>
              <div className="flex flex-col">
                <h4 className="text-textPrimary font-black text-lg tracking-tight uppercase">{testi.name}</h4>
                <p className="text-accent font-mono text-[10px] tracking-widest mt-1">{testi.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
