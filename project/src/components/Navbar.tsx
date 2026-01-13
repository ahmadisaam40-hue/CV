import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Layout, Sun, Moon, Zap, Terminal, Database, Code, Globe } from 'lucide-react';
import { NavItem } from '../types';

interface NavbarProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const navItems: NavItem[] = [
  { id: 'profile', label: 'Profile' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'languages', label: 'Languages' }
];

const Navbar: React.FC<NavbarProps> = ({ isDarkMode, toggleDarkMode }) => {
  const [activeSection, setActiveSection] = useState('profile');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = navItems.map(item => item.id);

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      setActiveSection(id);
    }
  };

  return (
    <>
      {/* Desktop Top Navbar */}
      <div className="fixed top-0 left-0 right-0 z-50 hidden md:flex justify-center p-6 pointer-events-none">
        <motion.nav
          className={`pointer-events-auto flex items-center gap-4 px-6 py-3 rounded-full border transition-all duration-500 ${isScrolled
            ? 'glass-card bg-white/80 dark:bg-slate-900/80 border-slate-200 dark:border-white/10 shadow-2xl'
            : 'bg-transparent border-transparent'
            }`}
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
        >
          {/* Logo */}
          <div
            className="flex items-center gap-2 pr-4 border-r border-slate-200 dark:border-white/10 cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-400 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-teal-500/20">
              <Layout size={16} />
            </div>
            <span className={`text-lg font-black ${isScrolled || isDarkMode ? 'text-slate-800 dark:text-white' : 'text-white'}`}>
              PORTFOLIO
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-4 py-2 rounded-full text-sm font-bold transition-all relative touch-haptic ${activeSection === item.id
                  ? 'text-white'
                  : (isScrolled || isDarkMode ? 'text-slate-600 dark:text-slate-400 hover:text-teal-500' : 'text-slate-200 hover:text-white')
                  }`}
              >
                <span className="relative z-10">{item.label}</span>
                {activeSection === item.id && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-teal-500 to-blue-600 rounded-full shadow-lg shadow-teal-500/20"
                    layoutId="activeNav"
                    transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 pl-4 border-l border-slate-200 dark:border-white/10">
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-full transition-colors touch-haptic ${isScrolled || isDarkMode
                ? 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                : 'bg-white/10 text-white'
                }`}
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </motion.nav>
      </div>

      {/* Mobile Bottom Tab Bar */}
      <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4 md:hidden pointer-events-none">
        <motion.nav
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="pointer-events-auto flex items-center gap-1 p-2 rounded-[2rem] glass-card bg-slate-900/95 dark:bg-slate-900/90 border-white/10 shadow-2xl safe-bottom"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`relative flex flex-col items-center justify-center w-12 h-12 rounded-full transition-all touch-haptic ${activeSection === item.id ? 'text-white' : 'text-slate-400'
                }`}
            >
              <div className="relative z-10">
                {item.id === 'profile' && <Layout size={18} />}
                {item.id === 'skills' && <Zap size={18} />}
                {item.id === 'experience' && <Terminal size={18} />}
                {item.id === 'education' && <Database size={18} />}
                {item.id === 'certificates' && <Code size={18} />}
                {item.id === 'languages' && <Globe size={18} />}
              </div>
              {activeSection === item.id && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-tr from-teal-500 to-blue-600 rounded-full shadow-lg shadow-teal-500/40"
                  layoutId="activeNavMobile"
                  transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
                />
              )}
            </button>
          ))}
          <div className="w-px h-8 bg-white/10 mx-1"></div>
          <button
            onClick={toggleDarkMode}
            className="w-12 h-12 rounded-full flex items-center justify-center text-slate-400 touch-haptic active:bg-white/5"
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </motion.nav>
      </div>
    </>
  );
};

export default Navbar;