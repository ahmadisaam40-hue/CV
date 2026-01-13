import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Cpu, Terminal, Zap, Globe, Code, Database } from 'lucide-react';

interface WelcomeOverlayProps {
  onComplete: () => void;
}

const WelcomeOverlay: React.FC<WelcomeOverlayProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const iconGroupRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const bgIconsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(containerRef.current, {
            opacity: 0,
            duration: 1.5,
            ease: "expo.inOut",
            onComplete: onComplete
          });
        }
      });

      // Background Icons Animation
      gsap.fromTo(".bg-floating-icon",
        {
          opacity: 0,
          scale: 0.5,
        },
        {
          opacity: 0.1,
          scale: 1,
          stagger: 0.1,
          duration: 2,
          ease: "power2.out"
        }
      );

      tl.from(iconGroupRef.current, {
        scale: 2,
        opacity: 0,
        filter: "blur(20px)",
        duration: 1.5,
        ease: "expo.out"
      })
        .from(".main-title span", {
          y: 100,
          rotateX: -90,
          opacity: 0,
          stagger: 0.1,
          duration: 1,
          ease: "expo.out"
        }, "-=0.8")
        .from(".subtitle", {
          opacity: 0,
          y: 20,
          duration: 0.8,
          ease: "power2.out"
        }, "-=0.5")
        .to(progressRef.current, {
          width: "100%",
          duration: 2.5,
          ease: "power2.inOut"
        }, "-=0.3")
        .to(".loading-text", {
          opacity: 0.5,
          repeat: 3,
          yoyo: true,
          duration: 0.2
        })
        .to(containerRef.current, {
          backgroundColor: "#020617",
          duration: 0.5
        });

      // Subtle pulse for the main icon container
      gsap.to(".main-icon-container", {
        boxShadow: "0 0 50px rgba(20, 184, 166, 0.3)",
        repeat: -1,
        yoyo: true,
        duration: 2
      });

    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 flex items-center justify-center bg-slate-950 z-[100] overflow-hidden"
    >
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none"></div>

      {/* Floating Background Icons */}
      <div ref={bgIconsRef} className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="bg-floating-icon absolute text-slate-700"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              transform: `rotate(${Math.random() * 360}deg)`
            }}
          >
            {i % 4 === 0 ? <Code size={30} /> : i % 4 === 1 ? <Database size={30} /> : i % 4 === 2 ? <Globe size={30} /> : <Terminal size={30} />}
          </div>
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center w-full px-6">
        {/* Central Icon Assembly */}
        <div ref={iconGroupRef} className="mb-16 relative">
          <div className="main-icon-container relative w-32 h-32 bg-gradient-to-br from-teal-400 to-blue-600 rounded-[2.5rem] flex items-center justify-center text-white shadow-2xl z-20 overflow-hidden">
            <Cpu size={64} strokeWidth={1.5} className="relative z-10" />
            <div className="absolute inset-0 bg-white/10 animate-pulse"></div>
          </div>

          {/* Orbital Orbs */}
          <div className="absolute -top-6 -right-6 w-14 h-14 bg-slate-900 border border-teal-500/30 rounded-2xl flex items-center justify-center text-teal-400 shadow-xl overflow-hidden">
            <div className="absolute inset-0 bg-teal-500/5 animate-pulse"></div>
            <Terminal size={24} />
          </div>
          <div className="absolute -bottom-6 -left-6 w-14 h-14 bg-slate-900 border border-blue-500/30 rounded-2xl flex items-center justify-center text-blue-400 shadow-xl overflow-hidden">
            <div className="absolute inset-0 bg-blue-500/5 animate-pulse"></div>
            <Zap size={24} />
          </div>
        </div>

        {/* Text Reveal */}
        <div ref={textRef} className="text-center mb-16">
          <h1 className="main-title text-6xl md:text-8xl font-black text-white mb-6 tracking-tighter flex justify-center gap-[0.1em] overflow-hidden">
            {"HUSSAIN".split("").map((l, i) => <span key={i} className="inline-block">{l}</span>)}
            <span className="text-teal-400 ml-4">{"MALIKY".split("").map((l, i) => <span key={i} className="inline-block">{l}</span>)}</span>
          </h1>
          <div className="subtitle flex items-center justify-center gap-4 text-slate-400 font-bold tracking-[0.6em] uppercase text-xs md:text-sm">
            <div className="h-px w-12 bg-teal-500/50"></div>
            IT SPECIALIST & DEVELOPER
            <div className="h-px w-12 bg-teal-500/50"></div>
          </div>
        </div>

        {/* High-end Progress Loader */}
        <div className="max-w-sm w-full">
          <div className="flex justify-between items-end mb-4 text-[11px] tracking-[0.3em] font-black uppercase">
            <span className="loading-text text-teal-400">Initialising Core Systems</span>
            <span className="text-slate-500">v4.0.2</span>
          </div>
          <div className="w-full h-[8px] bg-slate-900 rounded-full overflow-hidden p-[2px] border border-white/5">
            <div
              ref={progressRef}
              className="h-full bg-gradient-to-r from-teal-500 via-blue-500 to-purple-600 rounded-full shadow-[0_0_25px_rgba(20,184,166,0.6)]"
              style={{ width: '0%' }}
            ></div>
          </div>
        </div>
      </div>

      {/* Scanning Line Effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="w-full h-[30%] bg-gradient-to-b from-teal-500/0 via-teal-500/5 to-transparent absolute top-0 left-0" style={{ animation: 'scan 4s linear infinite' }}></div>
      </div>

      <style>{`
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(400%); }
        }
      `}</style>
    </div>
  );
};

export default WelcomeOverlay;