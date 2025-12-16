import React from 'react';
import Section from './Section';
import { EXPERIENCE, EDUCATION, CERTIFICATIONS } from '../constants';
import { Briefcase, GraduationCap, Award, Calendar, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const Experience: React.FC = () => {
  return (
    <div className="bg-slate-50 dark:bg-slate-900/50 transition-colors duration-300">
      <Section id="experience">
        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Work Experience */}
          <div>
            <motion.h2 
              variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
              className="text-3xl font-bold mb-8 flex items-center gap-3 dark:text-white"
            >
              <Briefcase className="text-primary-500" />
              <span>Experience</span>
            </motion.h2>
            <div className="space-y-8">
              {EXPERIENCE.map((exp, index) => (
                <motion.div 
                  key={index} 
                  variants={{
                    hidden: { opacity: 0, x: -30 },
                    visible: { opacity: 1, x: 0 }
                  }}
                  className="relative pl-8 border-l-2 border-primary-200 dark:border-primary-800"
                >
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary-500 ring-4 ring-primary-100 dark:ring-primary-900" />
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 transition-all"
                  >
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{exp.role}</h3>
                    <div className="text-primary-600 dark:text-primary-400 font-semibold mb-2">{exp.company}</div>
                    <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400 mb-4">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        {exp.period}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={14} />
                        {exp.location}
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {exp.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-600 dark:text-slate-300 text-sm">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-secondary-500 flex-shrink-0" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </motion.div>
              ))}
            </div>

             {/* Certifications - Only render if there are certifications */}
             {CERTIFICATIONS.length > 0 && (
               <div className="mt-12">
                  <motion.h2 
                     variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
                     className="text-3xl font-bold mb-8 flex items-center gap-3 dark:text-white"
                  >
                    <Award className="text-secondary-500" />
                    <span>Certifications</span>
                  </motion.h2>
                  <div className="grid gap-4">
                    {CERTIFICATIONS.map((cert, index) => (
                      <motion.div 
                        key={index} 
                        variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                        className="flex items-center gap-3 p-4 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-100 dark:border-slate-700 transition-transform hover:-translate-x-1 hover:shadow-md"
                      >
                        <div className="w-10 h-10 rounded-full bg-secondary-100 dark:bg-secondary-900/30 flex items-center justify-center text-secondary-600 dark:text-secondary-400 flex-shrink-0">
                          <Award size={20} />
                        </div>
                        <span className="font-medium text-slate-800 dark:text-slate-200">{cert.name}</span>
                      </motion.div>
                    ))}
                  </div>
               </div>
             )}
          </div>

          {/* Education */}
          <div>
            <motion.h2 
               variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0 } }}
               className="text-3xl font-bold mb-8 flex items-center gap-3 dark:text-white"
            >
              <GraduationCap className="text-primary-500" />
              <span>Education</span>
            </motion.h2>
            <div className="space-y-8">
              {EDUCATION.map((edu, index) => (
                <motion.div 
                  key={index} 
                  variants={{
                    hidden: { opacity: 0, x: 30 },
                    visible: { opacity: 1, x: 0 }
                  }}
                  className="relative pl-8 border-l-2 border-primary-200 dark:border-primary-800"
                >
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-4 border-primary-500" />
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 group hover:border-primary-300 dark:hover:border-primary-700 transition-all"
                  >
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">{edu.degree}</h3>
                      <span className="px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs font-bold rounded-full">
                        {edu.year}
                      </span>
                    </div>
                    <div className="text-lg font-medium text-slate-700 dark:text-slate-300 mb-2">{edu.institution}</div>
                    <div className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                        <MapPin size={14} />
                        {edu.location}
                      </div>
                      {edu.score && (
                        <div className="font-semibold text-secondary-600 dark:text-secondary-400">
                          Score: {edu.score}
                        </div>
                      )}
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </Section>
    </div>
  );
};

export default Experience;