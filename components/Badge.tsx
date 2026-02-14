
import React from 'react';
import { motion } from 'framer-motion';

interface BadgeProps {
  text: string;
  icon?: React.ReactNode;
  color?: 'white' | 'gray' | 'outline';
  delay?: number;
  reverse?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({ text, icon, color = 'white', delay = 0, reverse = false }) => {
  const colorStyles = {
    white: "bg-white text-black border-white",
    gray: "bg-neutral-900 text-white border-neutral-800 backdrop-blur-md",
    outline: "bg-transparent text-white border-neutral-700 hover:border-white"
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        delay, 
        duration: 0.8, 
        ease: [0.16, 1, 0.3, 1] 
      }}
      className={`
        px-6 py-2 rounded-full border flex items-center gap-3 shadow-sm group hover:scale-105 transition-all duration-500 cursor-default
        ${colorStyles[color]}
      `}
    >
      {icon && <span className="opacity-80">{icon}</span>}
      <span className="text-base font-display font-medium whitespace-nowrap tracking-tight">{text}</span>
      {color === 'white' && (
        <div className="w-1 h-1 rounded-full bg-black/20 group-hover:bg-black/40 transition-colors" />
      )}
    </motion.div>
  );
};
