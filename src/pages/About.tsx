import React from 'react';
import { motion } from 'motion/react';
import { Hexagon, Clock, MapPin, Phone, Mail, Star, UtensilsCrossed, Sparkles, Heart } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen py-12 px-4 md:px-8"
    >
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <div className="inline-flex items-center justify-center size-20 text-primary mb-6">
          <Hexagon className="size-full fill-primary/20" />
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-100 uppercase tracking-wider mb-4 drop-shadow-[0_0_15px_rgba(255,107,53,0.5)]">
          About Neon Bites
        </h1>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          Bringing the future of fast food to your table with cyberpunk-inspired cuisine and futuristic dining experience
        </p>
      </div>

      {/* Story Section */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur-3xl"></div>
          <div className="relative bg-surface-dark border border-primary/20 rounded-2xl p-8">
            <h2 className="text-2xl font-display font-bold text-slate-100 uppercase mb-4 flex items-center gap-2">
              <Sparkles className="text-primary" />
              Our Story
            </h2>
            <p className="text-slate-300 leading-relaxed mb-4">
              Born in 2024, Neon Bites was born from a vision to blend cutting-edge technology with culinary excellence. 
              Our cyberpunk-inspired restaurant brings together the best of both worlds - classic comfort food with a futuristic twist.
            </p>
            <p className="text-slate-300 leading-relaxed">
              Every dish we serve is crafted with precision, passion, and a touch of neon magic. 
              Our team of expert chefs combines traditional cooking techniques with innovative presentations 
              to create an unforgettable dining experience.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-surface-dark border border-primary/20 rounded-xl p-6 text-center hover:border-primary/50 transition-colors">
            <div className="inline-flex items-center justify-center size-12 text-accent mb-3">
              <UtensilsCrossed className="size-full" />
            </div>
            <p className="text-3xl font-bold text-slate-100">50+</p>
            <p className="text-slate-400 text-sm">Unique Dishes</p>
          </div>
          <div className="bg-surface-dark border border-primary/20 rounded-xl p-6 text-center hover:border-primary/50 transition-colors">
            <div className="inline-flex items-center justify-center size-12 text-primary mb-3">
              <Heart className="size-full" />
            </div>
            <p className="text-3xl font-bold text-slate-100">10K+</p>
            <p className="text-slate-400 text-sm">Happy Customers</p>
          </div>
          <div className="bg-surface-dark border border-primary/20 rounded-xl p-6 text-center hover:border-primary/50 transition-colors">
            <div className="inline-flex items-center justify-center size-12 text-cyber-blue mb-3">
              <Clock className="size-full" />
            </div>
            <p className="text-3xl font-bold text-slate-100">24/7</p>
            <p className="text-slate-400 text-sm">Service Hours</p>
          </div>
          <div className="bg-surface-dark border border-primary/20 rounded-xl p-6 text-center hover:border-primary/50 transition-colors">
            <div className="inline-flex items-center justify-center size-12 text-accent mb-3">
              <Star className="size-full" />
            </div>
            <p className="text-3xl font-bold text-slate-100">4.9</p>
            <p className="text-slate-400 text-sm">Average Rating</p>
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="max-w-4xl mx-auto mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-primary/10 to-transparent border border-primary/30 rounded-xl p-8">
            <h3 className="text-xl font-display font-bold text-primary uppercase mb-4">Our Mission</h3>
            <p className="text-slate-300 leading-relaxed">
              To revolutionize the fast-food industry by combining innovative technology with exceptional culinary craftsmanship, 
              delivering an immersive dining experience that transcends traditional boundaries.
            </p>
          </div>
          <div className="bg-gradient-to-br from-accent/10 to-transparent border border-accent/30 rounded-xl p-8">
            <h3 className="text-xl font-display font-bold text-accent uppercase mb-4">Our Vision</h3>
            <p className="text-slate-300 leading-relaxed">
              To become the global leader in futuristic dining, inspiring a new generation of restaurants that 
              embrace technology while preserving the art of great food.
            </p>
          </div>
        </div>
      </div>

      {/* Contact Info */}
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-display font-bold text-slate-100 uppercase text-center mb-8">Get In Touch</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface-dark border border-primary/20 rounded-xl p-6 text-center hover:border-primary/50 transition-colors">
            <div className="inline-flex items-center justify-center size-10 text-primary mb-3">
              <MapPin className="size-full" />
            </div>
            <h4 className="text-slate-100 font-semibold mb-2">Location</h4>
            <p className="text-slate-400 text-sm">123 Cyber Street<br />Neon District, NY 10001</p>
          </div>
          <div className="bg-surface-dark border border-primary/20 rounded-xl p-6 text-center hover:border-primary/50 transition-colors">
            <div className="inline-flex items-center justify-center size-10 text-accent mb-3">
              <Phone className="size-full" />
            </div>
            <h4 className="text-slate-100 font-semibold mb-2">Phone</h4>
            <p className="text-slate-400 text-sm">+1 (555) 123-4567</p>
          </div>
          <div className="bg-surface-dark border border-primary/20 rounded-xl p-6 text-center hover:border-primary/50 transition-colors">
            <div className="inline-flex items-center justify-center size-10 text-cyber-blue mb-3">
              <Mail className="size-full" />
            </div>
            <h4 className="text-slate-100 font-semibold mb-2">Email</h4>
            <p className="text-slate-400 text-sm">hello@neonbites.com</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

