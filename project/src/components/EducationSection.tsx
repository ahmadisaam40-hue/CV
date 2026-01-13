import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, MapPin, Calendar, BookOpen } from 'lucide-react';
import { ProfileData } from '../types';
import SectionTitle from './SectionTitle';

gsap.registerPlugin(ScrollTrigger);

interface EducationSectionProps {
  data: ProfileData;
}

const EducationSection: React.FC<EducationSectionProps> = ({ data }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      itemsRef.current.forEach((item) => {
        if (!item) return;

        gsap.from(item, {
          scrollTrigger: {
            trigger: item,
            start: "top 90%",
          },
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: "expo.out"
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      ref={containerRef}
      className="py-24 px-6 md:px-12 bg-slate-50 dark:bg-slate-900 overflow-hidden"
    >
      <div className="container mx-auto">
        <SectionTitle title="EDUCATION" icon={<GraduationCap size={24} />} />

        <div className="mt-12 space-y-8">
          {data.education.map((edu, index) => (
            <div
              key={edu.institution}
              ref={el => itemsRef.current[index] = el}
              className="glass-card bg-white dark:bg-slate-800/40 p-8 md:p-12 rounded-[2.5rem] border border-slate-200 dark:border-white/5 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden relative group"
            >
              {/* Decorative logic backdrop */}
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-teal-500/5 rounded-full blur-3xl group-hover:bg-teal-500/10 transition-all duration-700"></div>

              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-3 bg-teal-500/10 rounded-xl text-teal-500">
                        <BookOpen size={20} />
                      </div>
                      <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Academic Background</span>
                    </div>

                    <h3 className="text-3xl md:text-4xl font-black text-slate-800 dark:text-white mb-4 tracking-tight uppercase">
                      {edu.institution}
                    </h3>

                    <div className="flex flex-wrap items-center gap-4 text-slate-500 dark:text-slate-400">
                      <div className="flex items-center gap-2 px-4 py-1.5 bg-slate-100 dark:bg-slate-900 rounded-full text-xs font-bold border border-slate-200 dark:border-white/5">
                        <MapPin size={14} className="text-teal-500" />
                        Baghdad, Iraq
                      </div>
                      <div className="flex items-center gap-2 px-4 py-1.5 bg-slate-100 dark:bg-slate-900 rounded-full text-xs font-bold border border-slate-200 dark:border-white/5">
                        <Calendar size={14} className="text-teal-500" />
                        {edu.period}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-start md:items-end gap-2">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-teal-500 mb-1">Degree Conferred</span>
                    <div className="text-xl md:text-2xl font-bold text-slate-700 dark:text-slate-300 border-l-4 md:border-l-0 md:border-r-4 border-teal-500 pl-4 md:pl-0 md:pr-4">
                      {edu.degree}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;