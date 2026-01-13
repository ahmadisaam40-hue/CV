import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Instagram, Layout, Mail, ArrowUp, Github, ExternalLink } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#020617] text-white py-24 relative overflow-hidden">
      {/* Dynamic Grid Background in Footer */}
      <div className="absolute inset-0 bg-grid opacity-[0.03] pointer-events-none"></div>

      {/* Decorative Gradient Line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-teal-500/50 to-transparent"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="w-16 h-16 rounded-3xl bg-gradient-to-br from-teal-400/20 to-blue-600/20 border border-teal-500/30 flex items-center justify-center text-teal-400 shadow-2xl mb-8 group"
          >
            <Layout size={32} className="group-hover:rotate-12 transition-transform duration-500" />
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4 uppercase">
            Let's <span className="text-gradient">Elevate</span> Your Next Venture
          </h2>
          <p className="text-slate-400 max-w-2xl text-lg font-light leading-relaxed">
            Combining technical mastery with creative vision to build digital solutions that define the future.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-y border-white/5 py-16 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-teal-500 mb-6">About</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Based in Baghdad, Iraq. Specialized in Infrastructure, Development & Modern IT Systems.
            </p>
          </div>

          {/* Quick Connect */}
          <div className="col-span-1">
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-teal-500 mb-6">Direct</h3>
            <div className="space-y-4">
              <a href="mailto:hmsfaa70@gmail.com" className="flex items-center gap-3 text-slate-400 hover:text-white transition-all group text-sm">
                <Mail size={16} className="text-teal-500 group-hover:scale-110 transition-transform" />
                hmsfaa70@gmail.com
              </a>
              <a href="tel:07733587355" className="flex items-center gap-3 text-slate-400 hover:text-white transition-all group text-sm font-bold">
                <ExternalLink size={16} className="text-teal-500" />
                +964 7733587355
              </a>
            </div>
          </div>

          {/* Social Presence */}
          <div className="col-span-1">
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-teal-500 mb-6">Connect</h3>
            <div className="flex gap-4">
              <a
                href="https://www.linkedin.com/in/hussein-almaliky-859360285"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-teal-400 hover:border-teal-400/50 hover:bg-teal-400/5 transition-all touch-haptic"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://www.instagram.com/i.97_h"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-pink-400 hover:border-pink-400/50 hover:bg-pink-400/5 transition-all touch-haptic"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-all touch-haptic"
              >
                <Github size={20} />
              </a>
            </div>
          </div>

          {/* Location */}
          <div className="col-span-1">
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-teal-500 mb-6">HQ</h3>
            <p className="text-slate-400 text-sm">
              Iraq, Baghdad<br />
              GMT +3:00
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start">
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">
              &copy; {currentYear} Hussain M Almaliky. All Systems Nominal.
            </p>
          </div>

          <motion.button
            onClick={scrollToTop}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center gap-3 px-8 py-4 bg-teal-500 text-slate-950 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-teal-500/20 hover:shadow-teal-500/40 transition-all"
          >
            Back to Mission Control
            <ArrowUp size={16} className="group-hover:-translate-y-1 transition-transform" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;