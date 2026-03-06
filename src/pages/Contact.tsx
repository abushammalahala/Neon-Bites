import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Clock, Instagram, Twitter, MessageSquare, Share2, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12"
    >
      <div className="mb-12 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-black leading-tight tracking-[-0.033em] mb-4 uppercase">
          <span className="text-slate-100">Contact Us</span> <span className="text-primary">&amp; Location</span>
        </h1>
        <p className="text-slate-400 text-lg font-normal leading-normal max-w-2xl">
          Got a question, feedback, or want to book a private neon event? Get in touch or find us downtown.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        {/* Contact Form */}
        <div className="flex flex-col gap-6 p-6 rounded-xl bg-slate-900/40 border border-primary/20 backdrop-blur-sm">
          <h2 className="text-2xl font-bold mb-2 uppercase tracking-tight">Send a Message</h2>
          <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col sm:flex-row gap-4">
              <label className="flex flex-col flex-1">
                <span className="text-sm font-medium mb-1 text-slate-400 uppercase tracking-widest text-xs">Name</span>
                <input 
                  className="form-input flex w-full rounded-lg text-white focus:outline-0 focus:ring-0 border border-primary/20 bg-bg-dark h-12 placeholder:text-primary/20 p-3 text-base font-normal leading-normal transition-all focus:border-primary focus:shadow-[0_0_10px_rgba(13,242,13,0.3)]" 
                  placeholder="Cyber Punk" 
                  required 
                  type="text"
                />
              </label>
              <label className="flex flex-col flex-1">
                <span className="text-sm font-medium mb-1 text-slate-400 uppercase tracking-widest text-xs">Email</span>
                <input 
                  className="form-input flex w-full rounded-lg text-white focus:outline-0 focus:ring-0 border border-primary/20 bg-bg-dark h-12 placeholder:text-primary/20 p-3 text-base font-normal leading-normal transition-all focus:border-primary focus:shadow-[0_0_10px_rgba(13,242,13,0.3)]" 
                  placeholder="cyber@neonbites.com" 
                  required 
                  type="email"
                />
              </label>
            </div>
            <label className="flex flex-col">
              <span className="text-sm font-medium mb-1 text-slate-400 uppercase tracking-widest text-xs">Subject</span>
              <input 
                className="form-input flex w-full rounded-lg text-white focus:outline-0 focus:ring-0 border border-primary/20 bg-bg-dark h-12 placeholder:text-primary/20 p-3 text-base font-normal leading-normal transition-all focus:border-primary focus:shadow-[0_0_10px_rgba(13,242,13,0.3)]" 
                placeholder="Reservation Inquiry" 
                required 
                type="text"
              />
            </label>
            <label className="flex flex-col">
              <span className="text-sm font-medium mb-1 text-slate-400 uppercase tracking-widest text-xs">Message</span>
              <textarea 
                className="form-input flex w-full rounded-lg text-white focus:outline-0 focus:ring-0 border border-primary/20 bg-bg-dark min-h-[150px] placeholder:text-primary/20 p-3 text-base font-normal leading-normal transition-all focus:border-primary focus:shadow-[0_0_10px_rgba(13,242,13,0.3)]" 
                placeholder="Type your message here..." 
                required
              ></textarea>
            </label>
            <button className="mt-4 flex w-full cursor-pointer items-center justify-center rounded-lg h-12 bg-primary text-bg-dark text-base font-bold uppercase tracking-wider shadow-[0_0_15px_rgba(13,242,13,0.4)] hover:shadow-[0_0_25px_rgba(13,242,13,0.6)] transition-all">
              Send Transmission
            </button>
          </form>

          {/* Social Links */}
          <div className="mt-8 pt-6 border-t border-primary/10 flex flex-col items-center">
            <p className="text-sm text-slate-500 mb-4 uppercase tracking-widest">Connect on the grid</p>
            <div className="flex gap-6">
              <a className="text-slate-400 hover:text-accent transition-colors drop-shadow-[0_0_5px_rgba(255,0,255,0.3)]" href="#">
                <Instagram className="size-8" />
              </a>
              <a className="text-slate-400 hover:text-cyber-blue transition-colors drop-shadow-[0_0_5px_rgba(0,255,255,0.3)]" href="#">
                <MessageSquare className="size-8" />
              </a>
              <a className="text-slate-400 hover:text-primary transition-colors drop-shadow-[0_0_5px_rgba(13,242,13,0.3)]" href="#">
                <Share2 className="size-8" />
              </a>
            </div>
          </div>
        </div>

        {/* Location / Map */}
        <div className="flex flex-col gap-6 h-full">
          <div className="flex-1 rounded-xl overflow-hidden relative border border-primary/20 min-h-[400px] lg:min-h-full">
            {/* Dark theme map placeholder */}
            <div 
              className="absolute inset-0 bg-[#0f1115] bg-cover bg-center opacity-40 mix-blend-luminosity" 
              style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1000")' }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-transparent"></div>
            
            {/* Map Marker */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="w-12 h-12 bg-primary/20 rounded-full animate-ping absolute"></div>
              <div className="w-8 h-8 bg-bg-dark border-2 border-primary rounded-full flex items-center justify-center relative z-10 shadow-[0_0_15px_rgba(13,242,13,0.5)]">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
              </div>
              <div className="mt-4 px-4 py-2 bg-bg-dark/90 backdrop-blur border border-primary/30 rounded-lg text-sm font-bold text-white shadow-[0_0_15px_rgba(13,242,13,0.3)] uppercase tracking-wider">
                NEON BITES HQ
              </div>
            </div>

            {/* Location Info Overlay */}
            <div className="absolute bottom-6 left-6 right-6">
              <div className="bg-surface-dark/80 backdrop-blur-md p-6 rounded-xl border border-primary/20">
                <div className="flex items-start gap-4">
                  <MapPin className="text-primary mt-1 size-6" />
                  <div>
                    <h3 className="text-white font-bold text-lg mb-1 uppercase tracking-tight">Downtown Sector 7</h3>
                    <p className="text-slate-400 text-sm">2049 Cyber Avenue<br/>Neon District, NC 90210</p>
                  </div>
                </div>
                <div className="mt-4 flex items-start gap-4">
                  <Clock className="text-accent mt-1 size-6" />
                  <div>
                    <h3 className="text-white font-bold text-lg mb-1 uppercase tracking-tight">Operating Hours</h3>
                    <p className="text-slate-400 text-sm">Mon - Thu: 17:00 - 02:00<br/>Fri - Sun: 17:00 - 05:00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
