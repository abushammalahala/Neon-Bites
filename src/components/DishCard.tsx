import React from 'react';
import { motion } from 'motion/react';
import { Dish } from '../types';

interface DishCardProps {
  dish: Dish;
  onClick: (dish: Dish) => void;
  onAddToCart?: (dish: Dish) => void;
}

export const DishCard: React.FC<DishCardProps> = ({ dish, onClick, onAddToCart }) => {
  const colorClass = {
    primary: 'border-primary/30 hover:border-primary hover:shadow-[0_0_30px_rgba(255,107,53,0.3)]',
    accent: 'border-accent/30 hover:border-accent hover:shadow-[0_0_30px_rgba(239,160,11,0.3)]',
    'cyber-blue': 'border-cyber-blue/30 hover:border-cyber-blue hover:shadow-[0_0_30px_rgba(0,212,255,0.3)]'
  }[dish.color];

  const textHoverClass = {
    primary: 'group-hover:text-primary',
    accent: 'group-hover:text-accent',
    'cyber-blue': 'group-hover:text-cyber-blue'
  }[dish.color];

  const priceColorClass = {
    primary: 'text-primary',
    accent: 'text-accent',
    'cyber-blue': 'text-cyber-blue'
  }[dish.color];

  return (
    <motion.div 
      whileHover={{ y: -8, scale: 1.02 }}
      onClick={() => onClick(dish)}
      className={`flex flex-col gap-3 p-3 rounded-xl bg-card-bg/80 border transition-all group cursor-pointer h-full ${colorClass}`}
    >
      <div className="w-full aspect-[4/3] rounded-lg overflow-hidden relative">
        <img 
          src={dish.image} 
          alt={dish.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-125"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card-bg/90 via-transparent to-transparent" />
      </div>
      <div className="flex flex-col flex-1 p-1">
        <p className={`text-xl font-bold leading-tight text-slate-100 transition-colors ${textHoverClass}`}>{dish.name}</p>
        <p className="text-slate-400 text-sm font-normal leading-relaxed mt-1 line-clamp-2 flex-1">{dish.description}</p>
        <div className="flex items-center justify-between mt-3">
          <p className={`${priceColorClass} font-display font-bold text-lg`}>${dish.price.toFixed(2)}</p>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart?.(dish);
            }}
            className="bg-primary/20 hover:bg-primary text-primary hover:text-bg-dark px-4 py-2 rounded-lg font-semibold text-sm transition-all border border-primary/50 hover:border-primary hover:shadow-[0_0_15px_rgba(255,107,53,0.5)]"
          >
            Add
          </button>
        </div>
      </div>
    </motion.div>
  );
};
