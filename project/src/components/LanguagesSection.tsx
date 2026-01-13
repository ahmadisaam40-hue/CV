import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Globe, Languages } from 'lucide-react';
import { ProfileData } from '../types';
import SectionTitle from './SectionTitle';

gsap.registerPlugin(ScrollTrigger);

interface LanguagesSectionProps {
  data: ProfileData;
}

const LanguagesSection: React.FC<LanguagesSectionProps> = ({ data }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      itemsRef.current.forEach((item) => {
        if (!item) return;

        const bar = item.querySelector('.progress-bar');

        gsap.from(item, {
          scrollTrigger: {
            trigger: item,
            start: "top 90%",
            toggleActions: "play none none none"
          },
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out"
        });

        if (bar) {
          gsap.from(bar, {
            scrollTrigger: {
              trigger: item,
              start: "top 90%",
            },
            width: 0,
            duration: 1.5,
            delay: 0.3,
            ease: "power4.out"
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [data.languages]);

  const getProficiencyWidth = (prof: string) => {
    const p = prof.toLowerCase();
    if (p.includes('fluent') || p.includes('native')) return "100%";
    if (p.includes('intermediate')) return "85%";
    if (p.includes('basic')) return "35%";
    return "50%";
  };

  return (
    <section
      id="languages"
      ref={containerRef}
      className="py-24 px-6 md:px-12 bg-white dark:bg-slate-950 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid opacity-[0.03] dark:opacity-[0.05] pointer-events-none"></div>

      <div className="container mx-auto relative z-10">
        <SectionTitle title="LANGUAGES" icon={<Languages size={24} />} />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {data.languages && data.languages.map((lang, index) => (
            <div
              key={lang.name + index}
              ref={el => itemsRef.current[index] = el}
              className="glass-card bg-slate-50/50 dark:bg-slate-900/50 p-8 rounded-[2rem] border border-slate-200 dark:border-white/10 shadow-xl group hover:border-teal-500/50 transition-all duration-500"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-400/20 to-blue-500/20 flex items-center justify-center text-teal-500 border border-teal-500/20">
                    <Globe size={24} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">
                      {lang.name}
                    </h3>
                    <span className="text-teal-500 dark:text-teal-400 text-xs font-black uppercase tracking-[0.2em]">
                      {lang.proficiency}
                    </span>
                  </div>
                </div>

                <div className="text-4xl font-black text-slate-200 dark:text-white/5 group-hover:text-teal-500/20 transition-colors">
                  0{index + 1}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-end text-[10px] font-black uppercase tracking-widest text-slate-400">
                  <span>Proficiency</span>
                  <span className="text-teal-500">{getProficiencyWidth(lang.proficiency)}</span>
                </div>
                <div className="w-full h-3 bg-slate-200 dark:bg-white/5 rounded-full overflow-hidden p-[2px]">
                  <div
                    className="progress-bar h-full bg-gradient-to-r from-teal-400 to-blue-600 rounded-full shadow-[0_0_15px_rgba(20,184,166,0.3)]"
                    style={{ width: getProficiencyWidth(lang.proficiency) }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LanguagesSection;