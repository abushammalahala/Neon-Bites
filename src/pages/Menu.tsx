import React, { useState } from 'react';
import { motion } from 'motion/react';
import { UtensilsCrossed, ChevronRight, Beef, ArrowLeft } from 'lucide-react';
import { FEATURED_DISHES } from '../constants';
import { DishCard } from '../components/DishCard';
import { Dish } from '../types';

type Category = 'All' | 'Burgers' | 'Asian' | 'Sides' | 'Drinks';

interface MenuProps {
  onDishClick: (dish: Dish) => void;
  onAddToCart: (dish: Dish) => void;
  onBack: () => void;
}

export const Menu: React.FC<MenuProps> = ({ onDishClick, onAddToCart, onBack }) => {
  const [visibleDishes, setVisibleDishes] = useState(8);
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');

  const categories: Category[] = ['All', 'Burgers', 'Asian', 'Sides', 'Drinks'];

  const showMoreDishes = () => {
    setVisibleDishes((prev) => prev + 4);
  };

  const filteredDishes = selectedCategory === 'All' 
    ? FEATURED_DISHES 
    : FEATURED_DISHES.filter(dish => dish.category === selectedCategory);

  const displayedDishes = filteredDishes.slice(0, visibleDishes);
  const hasMoreDishes = visibleDishes < filteredDishes.length;

  const handleCategoryClick = (category: Category) => {
    setSelectedCategory(category);
    setVisibleDishes(8);
  };

  const getCategoryClass = (category: Category) => {
    if (selectedCategory === category) {
      return 'bg-primary text-bg-dark font-semibold';
    }
    switch (category) {
      case 'Burgers':
        return 'bg-card-bg border border-primary/30 text-slate-300 hover:border-primary hover:text-primary';
      case 'Asian':
        return 'bg-card-bg border border-accent/30 text-slate-300 hover:border-accent hover:text-accent';
      case 'Sides':
        return 'bg-card-bg border border-cyber-blue/30 text-slate-300 hover:border-cyber-blue hover:text-cyber-blue';
      case 'Drinks':
        return 'bg-card-bg border border-primary/30 text-slate-300 hover:border-primary hover:text-primary';
      default:
        return 'bg-card-bg border border-primary/30 text-slate-300 hover:border-primary hover:text-primary';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col w-full max-w-[1200px] mx-auto flex-1 px-4"
    >
      {/* Header */}
      <div className="flex items-center gap-4 py-6">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
        >
          <ArrowLeft className="size-5" />
          Back
        </button>
      </div>

      {/* Page Title */}
      <div className="text-center py-8">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary mb-4">
          Our Menu
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Explore our cyberpunk-inspired dishes, from juicy burgers to glowing noodles. 
          Every dish is crafted with futuristic flavors.
        </p>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap justify-center gap-4 mb-8">
        {categories.map((category) => (
          <button 
            key={category}
            onClick={() => handleCategoryClick(category)}
            className={`px-6 py-2 rounded-full transition-colors text-sm ${getCategoryClass(category)}`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Dishes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {displayedDishes.map((dish) => (
          <DishCard key={dish.id} dish={dish} onClick={onDishClick} onAddToCart={onAddToCart} />
        ))}
      </div>

      {displayedDishes.length === 0 && (
        <div className="text-center py-12">
          <p className="text-slate-400 text-lg">No dishes found in this category.</p>
        </div>
      )}

      {hasMoreDishes && (
        <div className="flex justify-center mt-12">
          <button 
            onClick={showMoreDishes}
            className="bg-primary/20 hover:bg-primary text-primary hover:text-bg-dark px-8 py-3 rounded-lg font-semibold transition-all border border-primary/50 hover:border-primary hover:shadow-[0_0_20px_rgba(255,107,53,0.5)] flex items-center gap-2"
          >
            Load More <ChevronRight className="size-5" />
          </button>
        </div>
      )}

      {/* Footer Info */}
      <div className="mt-16 text-center pb-8">
        <p className="text-slate-500 text-sm">
          Showing {displayedDishes.length} of {filteredDishes.length} dishes
        </p>
      </div>
    </motion.div>
  );
};

