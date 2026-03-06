import React from 'react';
import { Hexagon, Instagram, Twitter, Share2, Camera, MessageSquare } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="flex flex-col gap-8 px-5 py-12 text-center mt-12 border-t border-slate-800 bg-bg-dark/50">
      <div className="flex items-center justify-center gap-2 mb-4">
        <div className="size-6 text-primary">
          <Hexagon className="fill-primary/20" />
        </div>
        <h2 className="text-xl font-bold tracking-tight text-slate-200 uppercase">Neon Bites</h2>
      </div>
      
      <div className="flex flex-wrap items-center justify-center gap-8 md:flex-row md:justify-center">
        <a className="text-slate-400 hover:text-primary transition-colors text-sm font-medium" href="#">Privacy Policy</a>
        <a className="text-slate-400 hover:text-primary transition-colors text-sm font-medium" href="#">Terms of Service</a>
        <a className="text-slate-400 hover:text-primary transition-colors text-sm font-medium" href="#">FAQ</a>
        <a className="text-slate-400 hover:text-primary transition-colors text-sm font-medium" href="#">Careers</a>
      </div>

      <div className="flex flex-wrap justify-center gap-6">
        <a className="text-slate-400 hover:text-accent transition-colors" href="#">
          <Camera className="size-6" />
        </a>
        <a className="text-slate-400 hover:text-cyber-blue transition-colors" href="#">
          <MessageSquare className="size-6" />
        </a>
        <a className="text-slate-400 hover:text-primary transition-colors" href="#">
          <Share2 className="size-6" />
        </a>
      </div>

      <p className="text-slate-500 text-sm font-normal leading-normal mt-4">© 2077 Neon Bites Megacorp. All rights reserved.</p>
    </footer>
  );
};
