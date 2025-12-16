import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { Linkedin, Github, Mail, MapPin, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-slate-900 dark:to-slate-900 pt-16 overflow-hidden">
      {/* Background decoration - Animated Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            x: [0, 50, 0],
            y: [0, -50, 0]
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] bg-primary-300/20 dark:bg-primary-500/10 rounded-full blur-3xl" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            rotate: [0, -60, 0],
            x: [0, -30, 0],
            y: [0, 50, 0]
          }}
          transition={{ 
            duration: 25, 
            repeat: Infinity, 
            ease: "linear",
            delay: 2
          }}
          className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-secondary-300/20 dark:bg-secondary-500/10 rounded-full blur-3xl" 
        />
      </div>

      <div className="container mx-auto px-4 z-10 text-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
          className="mb-8 relative inline-block"
        >
          <div className="w-32 h-32 mx-auto bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-4xl font-bold text-white shadow-xl mb-6 z-10 relative">
            {PERSONAL_INFO.name.charAt(0)}
          </div>
          {/* Pulse effect behind avatar */}
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-primary-500/30 rounded-full -z-0"
          />
          
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-secondary-600 dark:from-primary-400 dark:to-secondary-400 mb-4"
          >
            {PERSONAL_INFO.name}
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 font-medium mb-6"
          >
            {PERSONAL_INFO.role}
          </motion.p>
        </motion.div>

        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400 text-lg leading-relaxed mb-8"
        >
          {PERSONAL_INFO.summary}
        </motion.p>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="flex justify-center gap-6 mb-12"
        >
           {/* Mail Button */}
           <motion.a 
            whileHover={{ scale: 1.1, rotate: 10 }}
            whileTap={{ scale: 0.9 }}
            href={`mailto:${PERSONAL_INFO.email}`} 
            className="p-4 bg-red-500 text-white rounded-full hover:opacity-90 transition-all shadow-lg hover:shadow-red-500/30 ring-2 ring-white dark:ring-slate-800"
            title="Email Me"
          >
            <Mail size={24} />
          </motion.a>
          
           {/* LinkedIn Button */}
            <motion.a 
              whileHover={{ scale: 1.1, rotate: -10 }}
              whileTap={{ scale: 0.9 }}
              href={PERSONAL_INFO.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-4 bg-[#0077b5] text-white rounded-full hover:opacity-90 transition-all shadow-lg hover:shadow-[#0077b5]/30 ring-2 ring-white dark:ring-slate-800"
              title="LinkedIn"
            >
              <Linkedin size={24} />
            </motion.a>

            {/* GitHub Button */}
            <motion.a 
              whileHover={{ scale: 1.1, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
              href={PERSONAL_INFO.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-4 bg-[#333] text-white rounded-full hover:opacity-90 transition-all shadow-lg hover:shadow-black/30 ring-2 ring-white dark:ring-slate-800"
              title="GitHub"
            >
              <Github size={24} />
            </motion.a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-6 text-slate-500 dark:text-slate-400 text-sm md:text-base"
        >
          <div className="flex items-center gap-2">
            <MapPin size={18} />
            {PERSONAL_INFO.location}
          </div>
          <div className="flex items-center gap-2">
            <Phone size={18} />
            {PERSONAL_INFO.phone}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;