import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Home as HomeIcon, Tractor, Users, ChevronRight } from 'lucide-react';
import { PORTALS } from '../constants';
import { PortalType } from '../types';

interface HomeProps {
  onGetStarted: () => void;
}

export const Home: React.FC<HomeProps> = ({ onGetStarted }) => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen flex items-start justify-center overflow-hidden bg-forest grain-overlay">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/golden-harvest-fields/1920/1080" 
            alt="Golden harvest farming fields" 
            className="w-full h-full object-cover opacity-25 scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest/90 via-forest/60 to-forest"></div>
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="pt-48"
          >
            <span className="inline-block text-amber font-bold tracking-[0.3em] uppercase text-sm mb-12 text-pop">Cultivating a Digital Harvest</span>
            <h1 className="text-6xl md:text-8xl text-white font-display leading-[1.1] mb-8">
              The <span className="italic text-amber text-pop">Future</span> of Farming <br /> is Connected
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto mb-12 font-light leading-relaxed text-pop">
              Experience the elegance of efficient agriculture. AgroNexus unites the earth's finest resources 
              with modern technology, creating a symphony of productivity for the visionary farmer.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button 
                onClick={onGetStarted}
                className="group relative bg-amber text-forest px-10 py-5 rounded-full font-bold text-lg overflow-hidden transition-all hover:shadow-[0_0_30px_rgba(232,160,32,0.4)]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Begin Your Journey <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              <button className="text-white border border-white/20 px-10 py-5 rounded-full font-bold text-lg hover:bg-white/10 transition-all">
                Our Vision
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem & Solution Section */}
      <section id="problem" className="py-24 bg-cream relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <div className="inline-block bg-forest/5 text-forest px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-pop">The Challenge</div>
              <h2 className="text-5xl md:text-6xl text-forest font-display leading-tight text-pop">
                Unlocking the <br /><span className="italic text-amber">Earth's Potential</span>
              </h2>
              <p className="text-lg text-forest/70 leading-relaxed text-pop">
                In the vast expanse of our fields, resources often lie dormant. AgroNexus was built to 
                transform idle land into thriving harvests, and seasonal labor into a steady workforce.
              </p>
              <ul className="space-y-4">
                {[
                  "Eliminating resource fragmentation",
                  "Empowering local farming communities",
                  "Optimizing machinery utilization",
                  "Creating sustainable rural livelihoods"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-forest/80 font-medium text-pop">
                    <div className="w-2 h-2 bg-amber rounded-full"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div id="solution" className="bg-forest p-12 rounded-[2rem] shadow-2xl relative grain-overlay">
              <div className="relative z-10 space-y-10">
                <div className="inline-block bg-amber/20 text-amber px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-pop">The Solution</div>
                <h3 className="text-4xl text-white font-display text-pop">The AgroNexus Ecosystem</h3>
                
                <div className="grid gap-8">
                  {[
                    { icon: <HomeIcon className="text-amber" />, title: "Land Leasing", desc: "Monetize idle land or find the perfect plot for your next harvest." },
                    { icon: <Tractor className="text-amber" />, title: "Equipment Rental", desc: "Access high-end machinery without the crippling debt of ownership." },
                    { icon: <Users className="text-amber" />, title: "Labor Hiring", desc: "Connect with verified, skilled farm laborers in a fair marketplace." }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-6 items-start group">
                      <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-amber group-hover:text-forest transition-all duration-500">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="text-xl text-white font-bold mb-2 text-pop">{item.title}</h4>
                        <p className="text-white/60 leading-relaxed text-pop">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
