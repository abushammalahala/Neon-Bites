import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, UtensilsCrossed, ChevronRight, Zap, Beef, ChefHat, Award, Users } from 'lucide-react';
import { FEATURED_DISHES } from '../constants';
import { DishCard } from '../components/DishCard';
import { Dish } from '../types';

interface HomeProps {
  onDishClick: (dish: Dish) => void;
  onAddToCart: (dish: Dish) => void;
  onViewMenuClick: () => void;
}

export const Home: React.FC<HomeProps> = ({ onDishClick, onAddToCart, onViewMenuClick }) => {
  const [visibleDishes, setVisibleDishes] = useState(4);

  const showMoreDishes = () => {
    onViewMenuClick();
  };

  const displayedDishes = FEATURED_DISHES.slice(0, visibleDishes);
  const hasMoreDishes = visibleDishes < FEATURED_DISHES.length;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col w-full max-w-[1200px] mx-auto flex-1 px-4"
    >
      {/* Hero Section */}
      <div className="w-full py-2">
        <div className="flex min-h-[500px] md:min-h-[600px] flex-col gap-6 bg-cover bg-center bg-no-repeat rounded-xl items-center justify-center p-6 border border-primary/40 shadow-[0_0_30px_rgba(255,107,53,0.15)] relative overflow-hidden"
          style={{ 
            backgroundImage: `linear-gradient(rgba(26, 26, 46, 0.9) 0%, rgba(26, 26, 46, 0.50) 100%), url("https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=1920")` 
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-transparent z-0"></div>
          <div className="flex flex-col gap-4 text-center z-10 max-w-3xl">
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary text-5xl md:text-7xl font-display font-black leading-tight tracking-[-0.033em] drop-shadow-[0_0_20px_rgba(255,107,53,0.4)]"
            >
              TASTE THE FUTURE
            </motion.h1>
            <motion.h2 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-slate-200 text-lg md:text-xl font-normal leading-relaxed mt-4"
            >
              Experience the neon glow of flavor. Join us for a high-energy dining experience where culinary innovation meets cyberpunk aesthetics.
            </motion.h2>
          </div>
          <motion.button 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.6 }}
            whileHover={{ scale: 1.05 }}
            onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
            className="z-10 mt-6 flex min-w-[120px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-8 bg-primary text-bg-dark text-base font-bold leading-normal tracking-[0.015em] shadow-[0_0_20px_rgba(255,107,53,0.8)] transition-transform uppercase"
          >
            <span className="truncate">Start Your Order</span>
            <ArrowRight className="ml-2 size-5" />
          </motion.button>
        </div>
      </div>

      {/* Menu Section */}
      <div id="menu" className="flex items-center justify-between pb-6 pt-12">
        <h2 className="text-2xl md:text-3xl font-display font-bold leading-tight tracking-[-0.015em] flex items-center gap-3">
          <UtensilsCrossed className="text-primary size-8" />
          Our Menu
        </h2>
        {hasMoreDishes && (
          <button 
            onClick={showMoreDishes}
            className="text-primary text-sm font-medium hover:underline flex items-center transition-colors"
          >
            View More <ChevronRight className="size-4 ml-1" />
          </button>
        )}
      </div>

      {/* Dishes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {displayedDishes.map((dish) => (
          <DishCard key={dish.id} dish={dish} onClick={onDishClick} onAddToCart={onAddToCart} />
        ))}
      </div>

      {hasMoreDishes && (
        <div className="flex justify-center mt-8">
          <button 
            onClick={showMoreDishes}
            className="bg-primary/20 hover:bg-primary text-primary hover:text-bg-dark px-8 py-3 rounded-lg font-semibold transition-all border border-primary/50 hover:border-primary hover:shadow-[0_0_20px_rgba(255,107,53,0.5)]"
          >
            Load More Dishes
          </button>
        </div>
      )}

      {/* Categories Section */}
      <div className="mt-16">
        <h2 className="text-2xl md:text-3xl font-display font-bold leading-tight tracking-[-0.015em] flex items-center gap-3 mb-8">
          <Beef className="text-primary size-8" />
          Explore Categories
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Burgers Category */}
          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            onClick={onViewMenuClick}
            className="relative group cursor-pointer overflow-hidden rounded-xl border border-primary/30 bg-card-bg/80"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600" 
                alt="Burgers" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-card-bg via-card-bg/50 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-2xl font-display font-bold text-white mb-2">Burgers</h3>
              <p className="text-slate-300 text-sm mb-3">Juicy cyber-inspired burgers with futuristic flavors</p>
              <span className="text-primary font-semibold text-sm flex items-center gap-1">
                View Menu <ChevronRight className="size-4" />
              </span>
            </div>
          </motion.div>

          {/* Asian Category */}
          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            onClick={onViewMenuClick}
            className="relative group cursor-pointer overflow-hidden rounded-xl border border-accent/30 bg-card-bg/80"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&q=80&w=600" 
                alt="Asian Fusion" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-card-bg via-card-bg/50 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-2xl font-display font-bold text-white mb-2">Asian Fusion</h3>
              <p className="text-slate-300 text-sm mb-3">Neon noodles, ramen & Asian-inspired dishes</p>
              <span className="text-accent font-semibold text-sm flex items-center gap-1">
                View Menu <ChevronRight className="size-4" />
              </span>
            </div>
          </motion.div>

          {/* Sides Category */}
          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            onClick={onViewMenuClick}
            className="relative group cursor-pointer overflow-hidden rounded-xl border border-cyber-blue/30 bg-card-bg/80"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&q=80&w=600" 
                alt="Sides & Drinks" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-card-bg via-card-bg/50 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-2xl font-display font-bold text-white mb-2">Sides & Drinks</h3>
              <p className="text-slate-300 text-sm mb-3">Fries, shakes, and refreshing beverages</p>
              <span className="text-cyber-blue font-semibold text-sm flex items-center gap-1">
                View Menu <ChevronRight className="size-4" />
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Chef Section */}
      <div className="mt-16 p-8 rounded-xl bg-gradient-to-br from-card-bg to-surface-dark border border-primary/20 relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-shrink-0">
            <div className="relative">
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-primary/30 shadow-[0_0_30px_rgba(255,107,53,0.3)]">
                <img 
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=400" 
                  alt="Executive Chef" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-card-bg border border-primary/30 rounded-full p-4">
                <ChefHat className="text-primary size-8" />
              </div>
            </div>
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
              <Award className="text-accent size-6" />
              <span className="text-accent font-semibold uppercase tracking-wider text-sm">Executive Chef</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">Chef Alex "Neon" Chen</h3>
            <p className="text-slate-300 mb-6 leading-relaxed">
              With over 15 years of culinary experience and a passion for blending traditional techniques with futuristic flavors, Chef Alex has created a unique dining experience that pushes the boundaries of cyberpunk cuisine.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-6">
              <div className="flex items-center gap-2">
                <Users className="text-primary size-5" />
                <span className="text-slate-400 text-sm">50K+ Happy Customers</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="text-accent size-5" />
                <span className="text-slate-400 text-sm">15+ Awards Won</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="mt-16">
        <h2 className="text-2xl md:text-3xl font-display font-bold leading-tight tracking-[-0.015em] flex items-center justify-center gap-3 mb-8">
          <Zap className="text-primary size-8" />
          What People Say
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-6 rounded-xl bg-card-bg/80 border border-primary/20"
          >
            <div className="flex items-center gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg key={star} className="w-5 h-5 text-accent fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-slate-300 mb-6 italic">"The Cyber Burger is absolutely mind-blowing! The neon glaze gives it this incredible flavor that I've never tasted before. This is next-level fast food!"</p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary/30">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" alt="Customer" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="text-white font-semibold">Mike Johnson</p>
                <p className="text-primary text-sm">Food Blogger</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-6 rounded-xl bg-card-bg/80 border border-accent/20"
          >
            <div className="flex items-center gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg key={star} className="w-5 h-5 text-accent fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-slate-300 mb-6 italic">"Best ramen in the universe! The Plasma Shake is the perfect ending to an amazing meal. The whole aesthetic of this place is incredible."</p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-accent/30">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100" alt="Customer" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="text-white font-semibold">Sarah Williams</p>
                <p className="text-accent text-sm">Regular Customer</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="p-6 rounded-xl bg-card-bg/80 border border-cyber-blue/20"
          >
            <div className="flex items-center gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg key={star} className="w-5 h-5 text-accent fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-slate-300 mb-6 italic">"I've been to cyberpunk restaurants around the world, and Neon Bites is by far the best! The Galactic Fries are addictive. Can't wait to come back!"</p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-cyber-blue/30">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100" alt="Customer" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="text-white font-semibold">David Park</p>
                <p className="text-cyber-blue text-sm">Tech Entrepreneur</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="mt-16 p-8 rounded-xl bg-gradient-to-br from-bg-dark to-surface-dark border border-primary/20 relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-3xl font-display font-bold mb-2 uppercase tracking-tight">Join the Resistance</h3>
            <p className="text-slate-400 mb-6">Subscribe to our datastream for secret menu items and underground event invites.</p>
            <div className="flex max-w-md mx-auto md:mx-0">
              <input 
                className="flex-1 bg-surface-dark/50 border border-slate-700 rounded-l-lg px-4 py-3 focus:outline-none focus:border-primary text-slate-200" 
                placeholder="Enter your email" 
                type="email"
              />
              <button className="bg-primary text-bg-dark px-6 font-bold rounded-r-lg hover:bg-primary/90 transition-colors uppercase">Subscribe</button>
            </div>
          </div>
          <div className="w-32 h-32 text-primary opacity-80">
            <Zap className="size-full" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};
