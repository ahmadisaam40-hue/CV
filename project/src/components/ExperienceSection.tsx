import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { ProfileData } from '../types';
import SectionTitle from './SectionTitle';

gsap.registerPlugin(ScrollTrigger);

interface ExperienceSectionProps {
  data: ProfileData;
}

const ExperienceSection: React.FC<ExperienceSectionProps> = ({ data }) => {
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
          ease: "power3.out"
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="py-24 px-6 md:px-12 bg-white dark:bg-slate-950"
    >
      <div className="container mx-auto">
        <SectionTitle title="WORK EXPERIENCE" icon={<Briefcase size={24} />} />

        <div className="mt-16 relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-teal-500/50 via-blue-500/50 to-transparent"></div>

          <div className="space-y-12">
            {data.workExperience.map((exp, index) => (
              <div
                key={exp.company}
                ref={el => itemsRef.current[index] = el}
                className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-2xl bg-slate-900 border-2 border-teal-500 flex items-center justify-center z-10 shadow-lg shadow-teal-500/20">
                  <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></div>
                </div>

                {/* Content Card */}
                <div className="w-full md:w-[45%] pl-12 md:pl-0">
                  <div className="glass-card bg-slate-50 dark:bg-slate-900/50 p-7 md:p-10 rounded-[2rem] border border-slate-200 dark:border-white/10 hover:border-teal-500/30 transition-all duration-500 group shadow-lg">
                    <div className="flex flex-col gap-4 mb-6">
                      <div className="flex justify-between items-start">
                        <div className="p-4 bg-teal-500/10 rounded-2xl text-teal-400 group-hover:scale-110 transition-transform">
                          <Briefcase size={24} />
                        </div>
                        <div className="flex items-center gap-2 text-[10px] font-black tracking-widest text-teal-500 bg-teal-500/10 px-4 py-1.5 rounded-full uppercase">
                          <Calendar size={12} />
                          {exp.period}
                        </div>
                      </div>

                      <div>
                        <h3 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tight">{exp.company}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-teal-500 font-bold text-sm tracking-wide">{exp.position}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-base font-medium">
                      {exp.description}
                    </p>

                    <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/5 flex gap-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                        <MapPin size={14} className="text-slate-500" />
                        Baghdad, Iraq
                      </div>
                    </div>
                  </div>
                </div>

                {/* Spacers for Desktop */}
                <div className="hidden md:block md:w-[10%]"></div>
                <div className="hidden md:block md:w-[45%]"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;