import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { profileData } from './data/profileData';
import WelcomeOverlay from './components/WelcomeOverlay';
import Navbar from './components/Navbar';
import Header from './components/Header';
import ProfileSection from './components/ProfileSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import EducationSection from './components/EducationSection';
import CertificatesSection from './components/CertificatesSection';
import LanguagesSection from './components/LanguagesSection';
import Footer from './components/Footer';


function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(true); // Default to dark mode for premium feel

  // Set dark mode class on body
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen relative">
      {/* Global Background Grid */}
      <div className="fixed inset-0 bg-grid opacity-[0.03] dark:opacity-[0.05] pointer-events-none"></div>

      <AnimatePresence>
        {showWelcome && (
          <WelcomeOverlay onComplete={() => setShowWelcome(false)} />
        )}
      </AnimatePresence>

      {!showWelcome && (
        <div className="relative z-10 flex flex-col">
          <Navbar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />

          <Header data={profileData} />

          <main className="flex-grow pb-24 md:pb-0">
            <ProfileSection data={profileData} />
            <SkillsSection data={profileData} />
            <ExperienceSection data={profileData} />
            <EducationSection data={profileData} />
            <CertificatesSection data={profileData} />
            <LanguagesSection data={profileData} />
          </main>

          <Footer />

          {/* Mobile Quick Action FAB */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 2, type: "spring" }}
            className="fixed bottom-24 right-6 z-40 md:hidden"
          >
            <a
              href={`tel:${profileData.phone}`}
              className="w-14 h-14 bg-teal-500 rounded-2xl flex items-center justify-center text-slate-950 shadow-2xl shadow-teal-500/40 touch-haptic border border-white/20 active:bg-teal-400"
            >
              <Phone size={24} />
            </a>
          </motion.div>
        </div>
      )}

    </div>
  );
}


export default App;