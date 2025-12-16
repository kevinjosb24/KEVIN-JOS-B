import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { Linkedin, Github, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-2xl font-bold mb-6">Let's Connect</h2>
        <div className="flex justify-center gap-6 mb-8">
          <a 
            href={PERSONAL_INFO.linkedin} 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-3 bg-slate-800 rounded-full hover:bg-primary-600 transition-colors"
          >
            <Linkedin size={24} />
          </a>
          <a 
            href={PERSONAL_INFO.github} 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-3 bg-slate-800 rounded-full hover:bg-slate-700 transition-colors"
          >
            <Github size={24} />
          </a>
          <a 
            href={`mailto:${PERSONAL_INFO.email}`} 
            className="p-3 bg-slate-800 rounded-full hover:bg-red-500 transition-colors"
          >
            <Mail size={24} />
          </a>
        </div>
        <div className="text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</p>
          <p className="mt-2">Built with React, TypeScript & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;