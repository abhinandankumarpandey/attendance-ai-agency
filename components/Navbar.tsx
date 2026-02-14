
import React from 'react';
import { LayoutDashboard } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex items-center justify-between backdrop-blur-md bg-black/60 border-b border-white/5">
      <div className="flex items-center gap-3">
        <div className="bg-white p-2 rounded-xl">
           <LayoutDashboard className="w-5 h-5 text-black" />
        </div>
        <span className="font-display font-bold text-2xl tracking-tight text-white">attendance</span>
      </div>

      <div className="hidden md:flex items-center gap-10 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
        <a href="#" className="hover:text-white transition-colors">Home</a>
        <a href="#" className="hover:text-white transition-colors">Agency</a>
        <a href="#" className="hover:text-white transition-colors">Insights</a>
        <a href="#" className="hover:text-white transition-colors">Partners</a>
      </div>

      <button className="px-6 py-2.5 rounded-full border border-neutral-800 text-sm font-semibold hover:bg-white hover:text-black transition-all duration-500 active:scale-95">
        Connect
      </button>
    </nav>
  );
};
