import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { PORTALS } from '../constants';
import { PortalType } from '../types';

interface GetStartedProps {
  onPortalSelect: (id: PortalType) => void;
}

export const GetStarted: React.FC<GetStartedProps> = ({ onPortalSelect }) => {
  return (
    <div className="pt-32 pb-24 bg-forest min-h-screen grain-overlay">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20 space-y-4">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-amber font-bold tracking-widest uppercase text-sm block"
          >
            Access Your Portal
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl text-white font-display"
          >
            Choose Your <span className="italic text-amber">Journey</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/60 max-w-xl mx-auto text-lg"
          >
            Select the portal that best describes your role in the agricultural ecosystem to begin your experience.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PORTALS.map((portal, i) => (
            <motion.div
              key={portal.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 + 0.3 }}
              onClick={() => onPortalSelect(portal.id)}
              className="group cursor-pointer bg-white/5 border border-white/10 p-10 rounded-[2rem] hover:bg-white/10 hover:border-amber/50 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3),0_0_20px_rgba(232,160,32,0.1)] relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <ChevronRight className="text-amber w-6 h-6" />
              </div>
              
              <div className="w-16 h-16 bg-amber/10 text-amber rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-amber group-hover:text-forest transition-all duration-500">
                {portal.icon}
              </div>
              
              <h3 className="text-2xl text-white font-display mb-4">{portal.title}</h3>
              <p className="text-white/50 leading-relaxed mb-6">{portal.description}</p>
              
              <div className="flex items-center gap-2 text-amber font-bold text-sm uppercase tracking-widest opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                Enter Portal <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
