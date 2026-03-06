import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Menu } from './pages/Menu';
import { ProductDetail } from './pages/ProductDetail';
import { Contact } from './pages/Contact';
import { Dashboard } from './pages/Dashboard';
import { Cart } from '././pages/Cart';
import { Login } from './pages/Login';
import { About } from './pages/About';
import { Page, Dish, CartItem } from './types';
import { AnimatePresence } from 'motion/react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const savedCart = localStorage.getItem('neon-bites-cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error('Error loading cart from localStorage:', error);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('neon-bites-cart', JSON.stringify(cart));
    } catch (error) {
      console.error('Error saving cart to localStorage:', error);
    }
  }, [cart]);

  const handleDishClick = (dish: Dish) => {
    setSelectedDish(dish);
    setCurrentPage('product');
    window.scrollTo(0, 0);
  };

  const handlePageChange = (page: Page) => {
    // If trying to access dashboard without login, show login page
    if (page === 'dashboard' && !isLoggedIn) {
      setCurrentPage('login');
    } else {
      setCurrentPage(page);
    }
    setSelectedDish(null);
    window.scrollTo(0, 0);
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('home');
  };

  const addToCart = (dish: Dish) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.dish.id === dish.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.dish.id === dish.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { dish, quantity: 1 }];
    });
  };

  const removeFromCart = (dishId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.dish.id !== dishId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.dish.price * item.quantity, 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      {currentPage !== 'login' && (
        <Navbar 
          currentPage={currentPage} 
          onPageChange={handlePageChange} 
          isAdmin={currentPage === 'dashboard' && isLoggedIn}
          cartCount={getCartCount()}
          onCartClick={() => handlePageChange('cart')}
          isLoggedIn={isLoggedIn}
          onLogout={handleLogout}
        />
      )}
      
      <main className={`flex-1 flex flex-col ${currentPage === 'login' ? 'pt-0' : 'pt-20'}`}>
        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <Home 
              key="home" 
              onDishClick={handleDishClick} 
              onAddToCart={addToCart}
              onViewMenuClick={() => handlePageChange('menu')}
            />
          )}
          {currentPage === 'menu' && (
            <Menu 
              key="menu" 
              onDishClick={handleDishClick} 
              onAddToCart={addToCart}
              onBack={() => handlePageChange('home')}
            />
          )}
          {currentPage === 'product' && selectedDish && (
            <ProductDetail 
              key="product" 
              dish={selectedDish} 
              onBack={() => handlePageChange('menu')} 
              onAddToCart={addToCart}
            />
          )}
          {currentPage === 'contact' && (
            <Contact key="contact" />
          )}
          {currentPage === 'about' && (
            <About key="about" />
          )}
          {currentPage === 'login' && (
            <Login 
              key="login" 
              onLoginSuccess={handleLoginSuccess} 
              onCancel={() => handlePageChange('home')}
            />
          )}
          {currentPage === 'dashboard' && (
            <Dashboard key="dashboard" />
          )}
          {currentPage === 'cart' && (
            <Cart 
              key="cart" 
              cartItems={cart} 
              onRemove={removeFromCart} 
              onClear={clearCart}
              onContinueShopping={() => handlePageChange('menu')}
            />
          )}
        </AnimatePresence>
      </main>

      {currentPage !== 'dashboard' && currentPage !== 'login' && <Footer />}
    </div>
  );
}
