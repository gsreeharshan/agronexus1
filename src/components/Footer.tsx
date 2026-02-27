import React from 'react';
import { Sprout } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0d1e17] py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-amber rounded-full flex items-center justify-center">
                <Sprout className="text-forest w-5 h-5" />
              </div>
              <span className="text-xl font-display font-bold text-white">AgroNexus</span>
            </div>
            <p className="text-white/40 max-w-sm leading-relaxed">
              Connecting roots, growing futures. The world's first integrated 
              agricultural resource marketplace designed for the modern era.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Quick Links</h4>
            <ul className="space-y-4 text-white/40 text-sm">
              <li><a href="#" className="hover:text-amber transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-amber transition-colors">Marketplace</a></li>
              <li><a href="#" className="hover:text-amber transition-colors">Resources</a></li>
              <li><a href="#" className="hover:text-amber transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Legal</h4>
            <ul className="space-y-4 text-white/40 text-sm">
              <li><a href="#" className="hover:text-amber transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-amber transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-amber transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:row justify-between items-center gap-6">
          <p className="text-white/20 text-xs tracking-widest uppercase">
            &copy; 2026 AgroNexus Technologies. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Twitter', 'LinkedIn', 'Instagram'].map(social => (
              <a key={social} href="#" className="text-white/20 hover:text-amber transition-colors text-xs uppercase tracking-widest font-bold">{social}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
