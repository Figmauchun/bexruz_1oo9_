import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useAppGlobal } from '../context/ThemeLanguageContext';

const projects = [
  {
    id: 1,
    title: "LUXE APP DESIGN",
    category: "// UI/UX DESIGN",
    image: "/project-1.png",
    tags: ["Mobile", "Framer", "Design"]
  },
  {
    id: 2,
    title: "AI DASHBOARD",
    category: "// DEVELOPMENT",
    image: "/project-2.png",
    tags: ["React", "Vite", "AI"]
  },
  {
    id: 3,
    title: "CREATIVE STUDIO",
    category: "// BRANDING",
    image: "/project-3.png",
    tags: ["Strategy", "Branding", "Layout"]
  }
];

const ProjectGrid = () => {
  const { t } = useAppGlobal();

  return (
    <section id="projects" className="py-32 px-6 md:px-20 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <span className="text-accent font-mono text-sm tracking-[0.3em] uppercase mb-4 block">
              {t('projects', 'selected_works') !== 'selected_works' ? t('projects', 'selected_works') : 'Selected Works'}
            </span>
            <h2 className="text-5xl md:text-7xl font-black text-textPrimary tracking-tighter">
              {t('projects', 'featured') !== 'featured' ? t('projects', 'featured') : 'FEATURED'} <br /> <span className="text-outline">{t('projects', 'projects') !== 'projects' ? t('projects', 'projects') : 'PROJECTS'}</span>
            </h2>
          </div>
          <p className="max-w-xs text-muted text-sm leading-relaxed mb-2 font-medium">
            {t('projects', 'description') !== 'description' ? t('projects', 'description') : 'Discover a collection of my latest work, where creativity meets technical excellence to deliver impactful results.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              className={`group cursor-pointer ${index === 2 ? 'md:col-span-2' : ''}`}
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[16/10] bg-[var(--color-card)] border border-[var(--color-border)]">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-[#0A0A0A]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-sm">
                  <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center scale-0 group-hover:scale-100 transition-transform duration-500">
                    <ArrowUpRight className="text-[var(--color-card)]" size={32} />
                  </div>
                </div>
              </div>
              
              <div className="mt-6 flex justify-between items-start">
                <div>
                  <span className="text-accent font-mono text-xs tracking-widest uppercase mb-2 block">{project.category}</span>
                  <h3 className="text-2xl md:text-3xl font-bold text-textPrimary tracking-tight group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                </div>
                <div className="flex gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-mono text-muted border border-[var(--color-border)] px-2 py-1 rounded uppercase tracking-tighter">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 flex justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group flex flex-col items-center gap-4"
          >
            <div className="w-20 h-20 rounded-full border border-[var(--color-border)] flex items-center justify-center group-hover:border-accent transition-colors duration-500">
              <span className="text-accent text-sm font-bold uppercase tracking-widest group-hover:animate-bounce">{t('projects', 'all') !== 'all' ? t('projects', 'all') : 'All'}</span>
            </div>
            <span className="text-muted text-[10px] font-mono uppercase tracking-[0.3em]">{t('projects', 'view_archive') !== 'view_archive' ? t('projects', 'view_archive') : 'View Archive'}</span>
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default ProjectGrid;
