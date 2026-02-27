import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, MessageSquare, Clock, Globe } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-cream min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
          <span className="text-amber font-bold tracking-widest uppercase text-sm">Get In Touch</span>
          <h1 className="text-5xl md:text-6xl text-forest font-display">Customer Support</h1>
          <p className="text-forest/60 max-w-xl mx-auto text-lg">
            Our dedicated team is here to help you navigate the AgroNexus marketplace.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {[
            { 
              icon: <Phone className="w-6 h-6" />, 
              title: "Call Us", 
              details: "+1 (800) AGRO-NEXUS", 
              sub: "Mon-Fri, 8am - 6pm EST",
              color: "bg-amber/10 text-amber"
            },
            { 
              icon: <Mail className="w-6 h-6" />, 
              title: "Email Support", 
              details: "support@agronexus.com", 
              sub: "Response within 24 hours",
              color: "bg-forest/10 text-forest"
            },
            { 
              icon: <MessageSquare className="w-6 h-6" />, 
              title: "Live Chat", 
              details: "Available in Dashboard", 
              sub: "24/7 for Premium Users",
              color: "bg-amber/10 text-amber"
            }
          ].map((item, i) => (
            <div key={i} className="bg-white p-12 rounded-[2.5rem] border border-forest/5 shadow-xl text-center space-y-6">
              <div className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center ${item.color}`}>
                {item.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-forest mb-2 uppercase tracking-widest text-xs">{item.title}</h3>
                <div className="text-2xl text-forest font-display">{item.details}</div>
                <p className="text-forest/40 text-sm mt-2">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="bg-forest p-16 rounded-[3rem] text-white relative overflow-hidden grain-overlay">
            <div className="relative z-10 space-y-10">
              <h2 className="text-4xl font-display">Regional Offices</h2>
              <div className="space-y-8">
                {[
                  { city: "Des Moines, IA", address: "123 Cornfield Way, Suite 400", type: "Midwest Headquarters" },
                  { city: "Sacramento, CA", address: "456 Orchard Ave, Building B", type: "West Coast Operations" },
                  { city: "Austin, TX", address: "789 Ranch Road, Floor 12", type: "Southern Logistics" }
                ].map((office, i) => (
                  <div key={i} className="flex gap-6 items-start">
                    <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center shrink-0">
                      <MapPin className="text-amber w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-1">{office.city}</h4>
                      <p className="text-white/40 text-sm mb-1">{office.address}</p>
                      <span className="text-amber text-[10px] uppercase tracking-widest font-bold">{office.type}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white p-16 rounded-[3rem] border border-forest/5 shadow-xl">
            <h2 className="text-4xl text-forest font-display mb-10">Send a Message</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-forest/40 ml-1">Name</label>
                  <input type="text" className="w-full bg-forest/5 border border-forest/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-amber transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-forest/40 ml-1">Email</label>
                  <input type="email" className="w-full bg-forest/5 border border-forest/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-amber transition-all" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-forest/40 ml-1">Subject</label>
                <select className="w-full bg-forest/5 border border-forest/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-amber transition-all appearance-none">
                  <option>General Inquiry</option>
                  <option>Listing Support</option>
                  <option>Billing Question</option>
                  <option>Partnership</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-forest/40 ml-1">Message</label>
                <textarea rows={4} className="w-full bg-forest/5 border border-forest/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-amber transition-all resize-none" placeholder="How can we help you?"></textarea>
              </div>
              <button className="w-full bg-forest text-white py-5 rounded-2xl font-bold text-lg hover:bg-amber hover:text-forest transition-all duration-500 shadow-xl shadow-forest/10">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
