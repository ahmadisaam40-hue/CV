import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { MapPin, Mail, Phone, Download, ChevronDown } from 'lucide-react';
import { ProfileData } from '../types';
import profileImg from '../assets/profile.jpg';

interface HeaderProps {
  data: ProfileData;
}

const Header: React.FC<HeaderProps> = ({ data }) => {
  const headerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation
      gsap.from(imgRef.current, {
        scale: 0.8,
        opacity: 0,
        duration: 1.2,
        ease: "expo.out",
        delay: 0.2
      });

      gsap.from(contentRef.current?.children || [], {
        y: 30,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: "expo.out",
        delay: 0.5
      });
    }, headerRef);

    return () => ctx.revert();
  }, []);

  return (
    <header
      ref={headerRef}
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-24 px-6 md:px-12 bg-slate-950 text-white"
    >
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none"></div>
      <div className="absolute top-1/4 -left-12 w-64 md:w-96 h-64 md:h-96 bg-teal-500/10 rounded-full blur-[100px] animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-12 w-64 md:w-96 h-64 md:h-96 bg-blue-600/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="container mx-auto relative z-10">
        <div className="flex flex-col items-center text-center gap-10 md:gap-16">
          {/* Profile Image with Advanced Styling */}
          <div ref={imgRef} className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-teal-500 to-blue-600 rounded-[3rem] blur-2xl opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative w-40 h-40 md:w-64 md:h-64 rounded-[2.5rem] overflow-hidden border border-white/10 glass-card p-1 shadow-2xl">
              <div className="w-full h-full rounded-[2rem] overflow-hidden">
                <img
                  src={profileImg}
                  alt={data.name}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-105 hover:scale-100"
                />
              </div>
            </div>

            {/* Status Indicator */}
            <div className="absolute -bottom-2 -right-2 bg-slate-900 border border-white/10 px-4 py-1.5 rounded-full flex items-center gap-2 shadow-xl">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span>
              <span className="text-[10px] font-black uppercase tracking-wider text-green-500">Available for hire</span>
            </div>
          </div>

          {/* Header Content */}
          <div ref={contentRef} className="max-w-4xl">
            <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tight leading-none">
              {data.name.split(' ').map((word, i) => (
                <span key={i} className={i === data.name.split(' ').length - 1 ? 'text-gradient' : ''}>
                  {word}{' '}
                </span>
              ))}
            </h1>

            <h2 className="text-xl md:text-3xl font-bold text-slate-400 mb-10 tracking-wide uppercase">
              {data.title}
            </h2>

            <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12">
              <a href={`mailto:${data.email}`} className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-all touch-haptic group">
                <Mail size={18} className="text-teal-400 group-hover:scale-110 transition-transform" />
                <span className="text-xs md:text-sm font-bold uppercase tracking-wider">{data.email}</span>
              </a>

              <a href={`tel:${data.phone}`} className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-all touch-haptic group">
                <Phone size={18} className="text-teal-400 group-hover:scale-110 transition-transform" />
                <span className="text-xs md:text-sm font-bold uppercase tracking-wider">{data.phone}</span>
              </a>

              <div className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
                <MapPin size={18} className="text-teal-400" />
                <span className="text-xs md:text-sm font-bold uppercase tracking-wider text-slate-300">{data.location}</span>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <a
                href="/HUSSEIN M ALMALIKY CV.pdf"
                download="HUSSEIN M ALMALIKY CV.pdf"
                className="w-full md:w-auto px-10 py-5 bg-gradient-to-r from-teal-500 to-blue-600 rounded-2xl text-white font-black text-sm uppercase tracking-widest shadow-xl shadow-teal-500/20 hover:shadow-teal-500/40 transition-all touch-haptic flex items-center justify-center gap-3"
              >
                <Download size={20} />
                Download Full CV
              </a>

              <button
                onClick={() => document.getElementById('profile')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full md:w-auto px-10 py-5 bg-white/5 border border-white/10 rounded-2xl text-white font-black text-sm uppercase tracking-widest hover:bg-white/10 transition-all touch-haptic flex items-center justify-center gap-3"
              >
                Scroll to Explore
                <ChevronDown size={20} className="animate-bounce" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modern Mouse/Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-3 opacity-30">
        <div className="w-[2px] h-12 bg-gradient-to-b from-teal-500 to-transparent"></div>
      </div>
    </header>
  );
};

export default Header;