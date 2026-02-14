
import React from 'react';
import { LayoutDashboard, Twitter, Github, Linkedin, Dribbble, Globe, Shield } from 'lucide-react';

export const Footer: React.FC = () => {
  const footerLinks = [
    {
      title: 'Product',
      links: ['Overview', 'AI Engine', 'Neural UI', 'Lab Journal', 'Pricing', 'Releases'],
    },
    {
      title: 'Company',
      links: ['About us', 'Agency', 'Press', 'Careers', 'Media kit', 'Contact'],
    },
    {
      title: 'Resources',
      links: ['Documentation', 'News', 'Blog', 'Help centre', 'Tutorials', 'Support'],
    },
    {
      title: 'Use Cases',
      links: ['Startups', 'Enterprise', 'SaaS', 'E-commerce', 'Fintech', 'Marketplaces'],
    },
    {
      title: 'Social',
      links: ['X (Twitter)', 'LinkedIn', 'GitHub', 'Dribbble', 'Instagram', 'AngelList'],
    },
    {
      title: 'Legal',
      links: ['Terms', 'Privacy', 'Cookies', 'Licenses', 'Settings', 'Contact'],
    },
  ];

  return (
    <footer className="bg-black pt-24 pb-12 border-t border-neutral-900 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-20">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-xl">
               <LayoutDashboard className="w-6 h-6 text-black" />
            </div>
            <span className="font-display font-bold text-2xl tracking-tight text-white">attendance</span>
          </div>

          <div className="flex items-center gap-4 bg-neutral-900/50 p-2 pr-4 rounded-full border border-neutral-800">
             <div className="w-10 h-10 rounded-full overflow-hidden grayscale">
                <img src="https://i.pravatar.cc/100?img=32" alt="Lead Architect" className="w-full h-full object-cover" />
             </div>
             <div className="flex flex-col">
                <span className="text-sm font-medium text-white">Amélie Laurent</span>
                <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Lead Architect</span>
             </div>
             <div className="ml-4 w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 mb-20">
          {footerLinks.map((section) => (
            <div key={section.title} className="space-y-6">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-600">
                {section.title}
              </h4>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-neutral-400 hover:text-white transition-colors duration-300 text-sm font-medium"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-neutral-900 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-neutral-500 text-sm order-2 md:order-1">
            © {new Date().getFullYear()} Attendance UI Agency. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6 order-1 md:order-2">
            <a href="#" className="text-neutral-500 hover:text-white transition-all transform hover:scale-110">
              <Twitter size={18} />
            </a>
            <a href="#" className="text-neutral-500 hover:text-white transition-all transform hover:scale-110">
              <Github size={18} />
            </a>
            <a href="#" className="text-neutral-500 hover:text-white transition-all transform hover:scale-110">
              <Linkedin size={18} />
            </a>
            <a href="#" className="text-neutral-500 hover:text-white transition-all transform hover:scale-110">
              <Dribbble size={18} />
            </a>
            <a href="#" className="text-neutral-500 hover:text-white transition-all transform hover:scale-110">
              <Globe size={18} />
            </a>
            <a href="#" className="text-neutral-500 hover:text-white transition-all transform hover:scale-110">
              <Shield size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
