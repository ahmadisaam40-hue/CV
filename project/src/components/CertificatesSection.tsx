import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, CheckCircle2 } from 'lucide-react';
import { ProfileData } from '../types';
import SectionTitle from './SectionTitle';

gsap.registerPlugin(ScrollTrigger);

interface CertificatesSectionProps {
  data: ProfileData;
}

const CertificatesSection: React.FC<CertificatesSectionProps> = ({ data }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      itemsRef.current.forEach((item, index) => {
        if (!item) return;

        gsap.from(item, {
          scrollTrigger: {
            trigger: item,
            start: "top 95%",
          },
          scale: 0.8,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          delay: (index % 4) * 0.1
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="certificates"
      ref={containerRef}
      className="py-20 px-6 md:px-12 bg-white dark:bg-slate-950"
    >
      <div className="container mx-auto">
        <SectionTitle title="CERTIFICATES" icon={<Award size={24} />} />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.certificates.map((cert, index) => (
            <div
              key={cert.name}
              ref={el => itemsRef.current[index] = el}
              className="glass-card bg-slate-50 dark:bg-slate-900/50 p-6 rounded-3xl border border-slate-200 dark:border-white/5 hover:border-teal-500/30 transition-all duration-500 group flex flex-col items-center justify-center text-center gap-4 relative overflow-hidden h-48"
            >
              <div className="absolute top-2 right-2 opacity-50">
                <CheckCircle2 size={24} className="text-teal-500" />
              </div>

              <div className="w-16 h-16 bg-teal-500/10 rounded-2xl flex items-center justify-center text-teal-500 group-hover:scale-110 group-hover:bg-teal-500 group-hover:text-white transition-all duration-500">
                <Award size={32} />
              </div>

              <h3 className="text-lg font-bold text-slate-800 dark:text-white group-hover:text-teal-500 transition-colors">
                {cert.name}
              </h3>

              {/* Decorative background element */}
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-teal-500/5 rounded-full blur-2xl group-hover:bg-teal-500/20 transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificatesSection;