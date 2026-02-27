import React from 'react';
import { motion } from 'motion/react';
import { Sprout, Shield, Zap, Globe } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-cream min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        {/* Spark Point */}
        <div className="bg-forest rounded-[3rem] p-16 md:p-24 text-white relative overflow-hidden mb-32 grain-overlay">
          <div className="relative z-10 max-w-3xl">
            <h2 className="text-4xl md:text-5xl font-display mb-8">The Spark Point</h2>
            <p className="text-white/70 text-lg leading-relaxed mb-12">
              The idea for AgroNexus sparked during the 2023 harvest season in the Midwest. Our founder, a third-generation 
              farmer, watched as his neighbor's combine harvester sat idle for two weeks while another farmer just five 
              miles away was forced to delay his harvest due to equipment failure. That moment of inefficiency was the 
              catalyst for a platform that could synchronize the entire agricultural ecosystem.
            </p>
            <div className="grid sm:grid-cols-3 gap-8">
              <div className="space-y-2">
                <div className="text-4xl font-display text-amber">2023</div>
                <div className="text-white/40 uppercase tracking-widest text-xs font-bold">Founded</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-display text-amber">50k+</div>
                <div className="text-white/40 uppercase tracking-widest text-xs font-bold">Resources Listed</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-display text-amber">12</div>
                <div className="text-white/40 uppercase tracking-widest text-xs font-bold">States Covered</div>
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-12">
          {[
            { icon: <Shield />, title: "Trust & Safety", desc: "Every listing and user on AgroNexus undergoes a rigorous verification process to ensure a safe marketplace." },
            { icon: <Zap />, title: "Efficiency First", desc: "Our platform is designed to reduce downtime and maximize the utility of every agricultural asset." },
            { icon: <Globe />, title: "Community Driven", desc: "We believe in the power of local agricultural communities supporting each other through shared resources." }
          ].map((value, i) => (
            <div key={i} className="space-y-6 p-10 bg-white rounded-[2.5rem] border border-forest/5 shadow-lg">
              <div className="w-14 h-14 bg-amber/10 text-amber rounded-2xl flex items-center justify-center">
                {value.icon}
              </div>
              <h3 className="text-2xl text-forest font-display">{value.title}</h3>
              <p className="text-forest/60 leading-relaxed">{value.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
