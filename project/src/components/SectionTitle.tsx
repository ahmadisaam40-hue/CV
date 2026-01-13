import React from 'react';
import { motion } from 'framer-motion';

interface SectionTitleProps {
  title: string;
  icon?: React.ReactNode;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, icon }) => {
  return (
    <motion.div
      className="flex items-center gap-4 mb-12"
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {icon && (
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-400 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-teal-500/20 shrink-0">
          {icon}
        </div>
      )}
      <div className="flex flex-col">
        <h2 className="text-2xl md:text-3xl font-black tracking-tight text-slate-800 dark:text-white uppercase">
          {title}
        </h2>
        <div className="h-1 w-12 bg-gradient-to-r from-teal-400 to-blue-500 rounded-full mt-1"></div>
      </div>
      <div className="flex-grow h-px bg-slate-200 dark:bg-white/10 ml-4 opacity-50"></div>
    </motion.div>
  );
};

export default SectionTitle;