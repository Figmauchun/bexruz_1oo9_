import React from 'react';
import { motion } from 'framer-motion';
import { useAppGlobal } from '../context/ThemeLanguageContext';

const getSteps = (t) => [
  {
    title: t('process', 'step1_title') !== 'step1_title' ? t('process', 'step1_title') : "Discovery & Strategy",
    description: t('process', 'step1_desc') !== 'step1_desc' ? t('process', 'step1_desc') : "Understanding your brand vision, target audience, and business goals to lay the foundation."
  },
  {
    title: t('process', 'step2_title') !== 'step2_title' ? t('process', 'step2_title') : "Wireframing & UI Design",
    description: t('process', 'step2_desc') !== 'step2_desc' ? t('process', 'step2_desc') : "Crafting high-fidelity mockups and interactive prototypes for visual validation."
  },
  {
    title: t('process', 'step3_title') !== 'step3_title' ? t('process', 'step3_title') : "Development & Testing",
    description: t('process', 'step3_desc') !== 'step3_desc' ? t('process', 'step3_desc') : "Building the solution with clean code and ensuring it works perfectly across all devices."
  },
  {
    title: t('process', 'step4_title') !== 'step4_title' ? t('process', 'step4_title') : "Launch & Support",
    description: t('process', 'step4_desc') !== 'step4_desc' ? t('process', 'step4_desc') : "Deploying your project to the world and providing ongoing optimization for growth."
  }
];

const Process = () => {
  const { t } = useAppGlobal();
  const steps = getSteps(t);

  return (
    <section className="py-32 px-6 md:px-20 overflow-hidden relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20">
        <div className="md:w-1/3 sticky top-32 h-fit">
          <span className="text-accent font-mono text-sm tracking-[0.3em] uppercase mb-4 block">{t('process', 'how_i_work') !== 'how_i_work' ? t('process', 'how_i_work') : 'How I Work'}</span>
          <h2 className="text-5xl md:text-7xl font-black text-textPrimary tracking-tighter leading-none mb-8">
            {t('process', 'creative') !== 'creative' ? t('process', 'creative') : 'CREATIVE'} <br /> <span className="text-outline">{t('process', 'process') !== 'process' ? t('process', 'process') : 'PROCESS'}</span>
          </h2>
          <p className="text-muted leading-relaxed">
            {t('process', 'description') !== 'description' ? t('process', 'description') : 'A structured workflow designed to translate your ideas into digital realities through collaborative iteration.'}
          </p>
        </div>

        <div className="md:w-2/3 space-y-32">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
              className="relative pl-12 border-l border-[var(--color-border)]"
            >
              <div className="absolute top-0 left-[-1px] w-px h-full bg-accent scale-y-0 origin-top group-in-view:scale-y-100 transition-transform duration-1000"></div>
              <div className="absolute top-0 left-[-4px] w-2 h-2 rounded-full bg-accent"></div>
              
              <span className="text-accent font-mono text-xs tracking-widest uppercase mb-4 block">Phase 0{index + 1}</span>
              <h3 className="text-3xl md:text-5xl font-bold text-textPrimary mb-6 tracking-tight">
                {step.title}
              </h3>
              <p className="text-muted text-lg max-w-lg leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
