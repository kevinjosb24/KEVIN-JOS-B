import React from 'react';
import Section from './Section';
import { SKILLS, SKILL_ICONS, BEHAVIORAL_SKILLS } from '../constants';
import { CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Skills: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-950 transition-colors duration-300">
      <Section id="skills">
        <motion.h2 
          variants={{ hidden: { opacity: 0, y: -20 }, visible: { opacity: 1, y: 0 } }}
          className="text-3xl font-bold text-center mb-12 dark:text-white"
        >
          <span className="border-b-4 border-primary-500 pb-2">Technical Skills</span>
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {SKILLS.map((skillGroup, index) => {
            const Icon = SKILL_ICONS[skillGroup.category];
            return (
              <motion.div 
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="bg-slate-50 dark:bg-slate-900 rounded-xl p-6 shadow-md hover:shadow-xl transition-all border border-slate-100 dark:border-slate-800"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-lg text-primary-600 dark:text-primary-400">
                    {Icon ? <Icon size={24} /> : <CheckCircle2 size={24} />}
                  </div>
                  <h3 className="font-bold text-lg dark:text-white">{skillGroup.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((item, idx) => (
                    <motion.span 
                      key={idx}
                      whileHover={{ scale: 1.1 }}
                      className="px-3 py-1 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-md text-sm font-medium border border-slate-200 dark:border-slate-700 shadow-sm cursor-default"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.h3 
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
          className="text-2xl font-bold text-center mb-8 dark:text-white"
        >
          Behavioral Skills
        </motion.h3>
        <div className="flex flex-wrap justify-center gap-4">
          {BEHAVIORAL_SKILLS.map((skill, index) => (
            <motion.div 
              key={index}
              variants={{
                hidden: { opacity: 0, scale: 0.8 },
                visible: { opacity: 1, scale: 1 }
              }}
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-secondary-500 to-primary-500 text-white rounded-full shadow-md font-medium"
            >
              <CheckCircle2 size={16} />
              {skill}
            </motion.div>
          ))}
        </div>
      </Section>
    </div>
  );
};

export default Skills;