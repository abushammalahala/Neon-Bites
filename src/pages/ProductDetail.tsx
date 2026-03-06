import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Cpu, Minus, Plus, Bolt, Clock, Check, X, ShoppingCart } from 'lucide-react';
import { Dish } from '../types';

interface ProductDetailProps {
  dish: Dish;
  onBack: () => void;
  onAddToCart: (dish: Dish) => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ dish, onBack, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      onAddToCart(dish);
    }
    setShowConfirm(true);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex-1 w-full max-w-7xl mx-auto px-6 py-8"
    >
      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-card-bg border border-primary/50 rounded-xl p-8 max-w-md w-full mx-4 shadow-[0_0_40px_rgba(255,107,53,0.3)]"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mb-6">
                <Check className="size-10 text-primary" />
              </div>
              <h2 className="text-2xl font-display font-bold text-slate-100 mb-2">Order Confirmed!</h2>
              <p className="text-slate-400 mb-6">
                {quantity}x {dish.name} has been added to your cart.
              </p>
              <div className="flex gap-4 w-full">
                <button 
                  onClick={() => setShowConfirm(false)}
                  className="flex-1 py-3 border border-primary/30 text-primary rounded-lg hover:bg-primary/10 transition-colors font-medium"
                >
                  Add More
                </button>
                <button 
                  onClick={() => {
                    setShowConfirm(false);
                    onBack();
                  }}
                  className="flex-1 py-3 bg-primary text-bg-dark rounded-lg hover:bg-primary/90 transition-colors font-bold"
                >
                  View Cart
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Breadcrumbs */}
      <div className="flex flex-wrap gap-2 py-4 mb-6">
        <button onClick={onBack} className="text-primary/70 hover:text-primary text-sm font-medium leading-normal">Home</button>
        <span className="text-primary/50 text-sm font-medium leading-normal">/</span>
        <button onClick={onBack} className="text-primary/70 hover:text-primary text-sm font-medium leading-normal">Menu</button>
        <span className="text-primary/50 text-sm font-medium leading-normal">/</span>
        <span className="text-slate-100 text-sm font-medium leading-normal">{dish.name}</span>
      </div>

      {/* Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Image Section */}
        <div className="relative w-full aspect-square rounded-2xl overflow-hidden glass p-4 flex items-center justify-center neon-border-primary">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-accent/10"></div>
          <img 
            alt={dish.name} 
            className="w-full h-full object-cover rounded-xl relative z-10 mix-blend-luminosity hover:mix-blend-normal transition-all duration-500 ease-in-out" 
            src={dish.image}
            referrerPolicy="no-referrer"
          />
          {/* Decorative neon elements */}
          <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-primary opacity-50 z-20"></div>
          <div className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-accent opacity-50 z-20"></div>
        </div>

        {/* Details Section */}
        <div className="flex flex-col gap-8">
          <div>
            <div className="flex justify-between items-start mb-4">
              <h1 className="text-slate-100 text-5xl font-display font-bold leading-tight tracking-tight neon-text-primary uppercase">{dish.name}</h1>
              <span className="text-accent text-4xl font-display font-bold neon-text-accent">${dish.price.toFixed(2)}</span>
            </div>
            <p className="text-slate-300 text-lg leading-relaxed mt-4">
              {dish.description}
            </p>
          </div>

          <div className="glass rounded-xl p-6 border border-accent/30">
            <h3 className="text-slate-100 text-xl font-display font-bold mb-4 flex items-center gap-2 uppercase">
              <Cpu className="text-accent size-6" />
              Specs & Components
            </h3>
            <ul className="space-y-3">
              {(dish.specs || [
                'Quantum-seared pseudo-beef patty',
                'Melted synthetic cheddar core',
                'Holographic lettuce crunch',
                'Phosphorescent neon glaze',
                'Charcoal-infused dark matter bun'
              ]).map((spec, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <span className={`w-2 h-2 rounded-full ${i % 2 === 0 ? 'bg-primary shadow-[0_0_5px_#ff6b35]' : 'bg-accent shadow-[0_0_5px_#efa00b]'}`}></span>
                  {spec}
                </li>
              ))}
            </ul>
          </div>

          {/* Add to Cart Action */}
          <div className="flex flex-col gap-4 mt-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center bg-bg-dark border border-primary/30 rounded-lg h-14 neon-border-primary">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-full flex items-center justify-center text-primary hover:bg-primary/10 rounded-l-lg transition-colors"
                >
                  <Minus className="size-5" />
                </button>
                <input 
                  className="w-16 h-full bg-transparent border-none text-center text-slate-100 font-bold focus:ring-0" 
                  min="1" 
                  type="number" 
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                />
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-full flex items-center justify-center text-primary hover:bg-primary/10 rounded-r-lg transition-colors"
                >
                  <Plus className="size-5" />
                </button>
              </div>
              <button 
                onClick={handleAddToCart}
                className="flex-1 h-14 bg-primary text-bg-dark font-bold text-lg rounded-lg hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(255,107,53,0.4)] flex items-center justify-center gap-2 uppercase tracking-wider"
              >
                <Bolt className="size-6" />
                Initialize Order
              </button>
            </div>
            <div className="flex items-center gap-2 text-sm text-primary/70 justify-center mt-2">
              <Clock className="size-4" />
              Estimated fabrication time: 4.2 minutes
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
