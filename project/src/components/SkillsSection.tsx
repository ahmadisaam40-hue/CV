import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase } from 'lucide-react';
import { ProfileData } from '../types';
import SectionTitle from './SectionTitle';

gsap.registerPlugin(ScrollTrigger);

interface SkillsSectionProps {
  data: ProfileData;
}

const SkillsSection: React.FC<SkillsSectionProps> = ({ data }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      itemsRef.current.forEach((item) => {
        if (!item) return;

        const bar = item.querySelector('.progress-bar');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 90%",
          }
        });

        tl.from(item, {
          y: 30,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out"
        })
          .from(bar, {
            width: 0,
            duration: 1,
            ease: "power3.out"
          }, "-=0.2");
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={containerRef}
      className="py-20 px-6 md:px-12 bg-slate-50 dark:bg-slate-900"
    >
      <div className="container mx-auto">
        <SectionTitle title="SKILLS" icon={<Briefcase size={24} />} />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {data.skills.map((skill, index) => (
            <div
              key={skill.name}
              ref={el => itemsRef.current[index] = el}
              className="glass-card bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-white/5 hover:border-teal-500/30 transition-colors"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">{skill.name}</h3>
                <span className="text-sm font-black text-teal-600 dark:text-teal-400 bg-teal-500/10 px-3 py-1 rounded-full">
                  {skill.level}%
                </span>
              </div>

              <div className="w-full bg-slate-200 dark:bg-slate-700/50 rounded-full h-3 overflow-hidden">
                <div
                  className="progress-bar bg-gradient-to-r from-teal-400 to-blue-500 h-full rounded-full relative"
                  style={{ width: `${skill.level}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;