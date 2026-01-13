import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { User, Quote } from 'lucide-react';
import { ProfileData } from '../types';
import SectionTitle from './SectionTitle';

gsap.registerPlugin(ScrollTrigger);

interface ProfileSectionProps {
  data: ProfileData;
}

const ProfileSection: React.FC<ProfileSectionProps> = ({ data }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardRef.current, {
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 85%",
        },
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="profile"
      ref={sectionRef}
      className="py-20 px-6 md:px-12 bg-white dark:bg-slate-950 relative overflow-hidden"
    >
      <div className="container mx-auto">
        <SectionTitle title="PROFILE INFO" icon={<User size={24} />} />

        <div ref={cardRef} className="mt-12 relative">
          <div className="absolute -top-6 -left-6 text-teal-500 opacity-20 hidden md:block">
            <Quote size={80} />
          </div>

          <div className="glass-card rounded-3xl p-8 md:p-12 shadow-2xl relative z-10 border border-slate-200 dark:border-white/10">
            <p className="text-xl md:text-2xl text-slate-700 dark:text-slate-300 leading-relaxed font-light italic">
              "{data.bio}"
            </p>

            <div className="mt-8 flex items-center gap-4">
              <div className="h-1 w-20 bg-gradient-to-r from-teal-400 to-blue-500 rounded-full"></div>
              <span className="text-sm font-bold tracking-widest uppercase text-slate-500">About Me</span>
            </div>
          </div>

          <div className="absolute -bottom-6 -right-6 text-blue-500 opacity-20 hidden md:block">
            <Quote size={80} className="rotate-180" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileSection;