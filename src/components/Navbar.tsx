import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Hexagon, ShoppingCart, Search, Menu as MenuIcon, X, Bell, ChevronDown } from 'lucide-react';
import { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
  isAdmin?: boolean;
  cartCount?: number;
  onCartClick?: () => void;
  isLoggedIn?: boolean;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onPageChange, isAdmin, cartCount = 0, onCartClick, isLoggedIn, onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleNavClick = (page: Page) => {
    onPageChange(page);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-primary/30 bg-bg-dark/95 backdrop-blur-md px-6 md:px-10 py-4 shadow-[0_0_15px_rgba(255,107,53,0.2)] ${isAdmin ? '' : ''}`}>
      <div className="flex items-center gap-4 text-slate-100 cursor-pointer" onClick={() => onPageChange('home')}>
        <div className="size-8 text-primary">
          <Hexagon className="fill-primary/20" />
        </div>
        <h2 className="text-xl font-display font-bold leading-tight tracking-[-0.015em] drop-shadow-[0_0_8px_rgba(255,107,53,0.8)] uppercase">
          Neon Bites
          {isAdmin && <span className="ml-2 text-xs text-primary/70 font-medium">DASHBOARD</span>}
        </h2>
      </div>

      {!isAdmin ? (
        <div className="hidden md:flex flex-1 justify-end gap-8 items-center">
          <nav className="flex items-center gap-9">
            <button onClick={() => onPageChange('home')} className={`text-sm font-medium leading-normal hover:text-primary transition-colors ${currentPage === 'home' ? 'text-primary' : ''}`}>Home</button>
            <button onClick={() => onPageChange('menu')} className={`text-sm font-medium leading-normal hover:text-primary transition-colors ${currentPage === 'menu' ? 'text-primary' : ''}`}>Menu</button>
            <button onClick={() => onPageChange('about')} className={`text-sm font-medium leading-normal hover:text-primary transition-colors ${currentPage === 'about' ? 'text-primary' : ''}`}>About</button>
            <button onClick={() => onPageChange('contact')} className={`text-sm font-medium leading-normal hover:text-primary transition-colors ${currentPage === 'contact' ? 'text-primary' : ''}`}>Contact</button>
           {/* <button onClick={() => onPageChange('dashboard')} className="text-sm font-medium leading-normal hover:text-primary transition-colors">Admin</button> */}
          </nav>
          
          {/* Cart Button */}
          <button 
            onClick={onCartClick}
            className="relative p-2 text-slate-300 hover:text-primary transition-colors rounded-full hover:bg-primary/5"
          >
            <ShoppingCart className="size-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 size-5 bg-accent text-bg-dark text-xs font-bold rounded-full flex items-center justify-center shadow-[0_0_5px_rgba(239,160,11,0.5)]">
                {cartCount > 9 ? '9+' : cartCount}
              </span>
            )}
          </button>
          
          <button 
            onClick={() => onPageChange('home')}
            className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-6 bg-primary text-bg-dark text-sm font-bold leading-normal tracking-[0.015em] shadow-[0_0_15px_rgba(255,107,53,0.6)] hover:shadow-[0_0_25px_rgba(255,107,53,0.9)] transition-shadow uppercase"
          >
            Order Now
          </button>
        </div>
      ) : (
        <div className="flex flex-1 justify-end gap-8 items-center">
          <div className="flex-1 max-w-md relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-primary/50 size-4" />
            <input 
              className="w-full bg-surface-dark border border-primary/20 rounded-full py-2 pl-10 pr-4 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all" 
              placeholder="Search orders, items..." 
              type="text"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-300 hover:text-primary transition-colors rounded-full hover:bg-primary/5">
              <Bell className="size-5" />
              <span className="absolute top-1.5 right-1.5 size-2 bg-accent rounded-full shadow-[0_0_5px_rgba(239,160,11,0.5)]"></span>
            </button>
            <div className="h-8 w-px bg-primary/20 mx-2"></div>
            <button className="flex items-center gap-2 group">
              <div className="bg-center bg-no-repeat bg-cover rounded-full size-8 border border-primary/30 group-hover:border-primary transition-colors" style={{ backgroundImage: 'url("https://picsum.photos/seed/admin/100/100")' }}></div>
              <ChevronDown className="text-slate-400 group-hover:text-primary size-4 transition-colors" />
            </button>
            {isLoggedIn && (
              <button 
                onClick={onLogout}
                className="ml-2 px-3 py-1.5 text-sm text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      )}

      <div className="md:hidden flex items-center gap-4">
        <button 
          onClick={onCartClick}
          className="relative p-2 text-slate-300 hover:text-primary transition-colors rounded-full hover:bg-primary/5"
        >
          <ShoppingCart className="size-5" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 size-5 bg-accent text-bg-dark text-xs font-bold rounded-full flex items-center justify-center shadow-[0_0_5px_rgba(239,160,11,0.5)]">
              {cartCount > 9 ? '9+' : cartCount}
            </span>
          )}
        </button>
        <MenuIcon 
          className="text-primary size-8 cursor-pointer" 
          onClick={toggleMobileMenu}
        />
      </div>
    </header>

    {/* Mobile Menu */}
    <AnimatePresence>
      {isMobileMenuOpen && !isAdmin && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2 }}
          className="fixed top-[73px] left-0 right-0 z-40 bg-bg-dark/98 backdrop-blur-md border-b border-primary/30 md:hidden"
        >
          <nav className="flex flex-col p-4 gap-4">
            <button 
              onClick={() => handleNavClick('home')} 
              className={`text-left text-lg font-medium py-3 px-4 rounded-lg hover:bg-primary/10 transition-colors ${currentPage === 'home' ? 'text-primary bg-primary/10' : ''}`}
            >
              Home
            </button>
            <button 
              onClick={() => handleNavClick('menu')} 
              className={`text-left text-lg font-medium py-3 px-4 rounded-lg hover:bg-primary/10 transition-colors ${currentPage === 'menu' ? 'text-primary bg-primary/10' : ''}`}
            >
              Menu
            </button>
            <button 
              onClick={() => handleNavClick('about')} 
              className={`text-left text-lg font-medium py-3 px-4 rounded-lg hover:bg-primary/10 transition-colors ${currentPage === 'about' ? 'text-primary bg-primary/10' : ''}`}
            >
              About
            </button>
            <button 
              onClick={() => handleNavClick('contact')} 
              className={`text-left text-lg font-medium py-3 px-4 rounded-lg hover:bg-primary/10 transition-colors ${currentPage === 'contact' ? 'text-primary bg-primary/10' : ''}`}
            >
              Contact
            </button>
            <button 
              onClick={() => handleNavClick('dashboard')} 
              className="text-left text-lg font-medium py-3 px-4 rounded-lg hover:bg-primary/10 transition-colors"
            >
              Admin
            </button>
            {isLoggedIn && (
              <button 
                onClick={() => {
                  onLogout?.();
                  setIsMobileMenuOpen(false);
                }} 
                className="text-left text-lg font-medium py-3 px-4 rounded-lg hover:bg-red-500/10 text-red-400 transition-colors"
              >
                Logout
              </button>
            )}
            <button 
              onClick={() => {
                onCartClick?.();
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center justify-center text-center text-lg font-bold py-3 px-4 rounded-lg bg-primary text-bg-dark mt-2"
            >
              Order Now
            </button>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
};
