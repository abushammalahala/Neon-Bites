import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, ShoppingBag, ArrowLeft, Minus, Plus, X, CreditCard, Wallet, Building } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  cartItems: CartItem[];
  onRemove: (dishId: string) => void;
  onClear: () => void;
  onContinueShopping: () => void;
}

export const Cart: React.FC<CartProps> = ({ cartItems, onRemove, onClear, onContinueShopping }) => {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const getTotal = () => {
    return cartItems.reduce((total, item) => total + item.dish.price * item.quantity, 0);
  };

  const handleCheckout = () => {
    setShowPaymentModal(true);
  };

  const handlePayment = () => {
    if (!selectedPayment) return;
    
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setOrderComplete(true);
      
      // Clear cart after successful payment
      setTimeout(() => {
        onClear();
        setShowPaymentModal(false);
        setOrderComplete(false);
        setSelectedPayment(null);
      }, 2000);
    }, 1500);
  };

  const closeModal = () => {
    setShowPaymentModal(false);
    setSelectedPayment(null);
    setOrderComplete(false);
  };

  if (cartItems.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="flex flex-col items-center justify-center py-20 px-4 w-full max-w-[1200px] mx-auto"
      >
        <div className="text-center">
          <ShoppingBag className="size-24 text-primary/30 mx-auto mb-6" />
          <h2 className="text-3xl font-display font-bold text-slate-100 mb-4">Your Cart is Empty</h2>
          <p className="text-slate-400 mb-8">Looks like you haven't added any items to your cart yet.</p>
          <button 
            onClick={onContinueShopping}
            className="flex items-center justify-center gap-2 bg-primary text-bg-dark px-8 py-3 rounded-lg font-bold hover:bg-primary/90 transition-colors"
          >
            <ArrowLeft className="size-5" />
            Start Your Order
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col w-full max-w-[1200px] mx-auto px-4 py-8"
    >
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-display font-bold text-slate-100">Your Cart</h1>
        <button 
          onClick={onClear}
          className="text-red-400 hover:text-red-300 text-sm font-medium transition-colors"
        >
          Clear All
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="flex-1 space-y-4">
          {cartItems.map((item) => (
            <motion.div 
              key={item.dish.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="flex gap-4 p-4 rounded-xl bg-card-bg/80 border border-primary/20"
            >
              <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                <img 
                  src={item.dish.image} 
                  alt={item.dish.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-100">{item.dish.name}</h3>
                  <p className="text-slate-400 text-sm">{item.dish.description}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-slate-400 text-sm">Qty: {item.quantity}</span>
                  </div>
                  <p className="text-primary font-display font-bold">
                    ${(item.dish.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => onRemove(item.dish.id)}
                className="self-start p-2 text-slate-400 hover:text-red-400 transition-colors"
              >
                <Trash2 className="size-5" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-80">
          <div className="sticky top-24 p-6 rounded-xl bg-card-bg/80 border border-primary/30">
            <h2 className="text-xl font-display font-bold text-slate-100 mb-6">Order Summary</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal ({cartItems.length} items)</span>
                <span>${getTotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Tax</span>
                <span>${(getTotal() * 0.08).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Delivery</span>
                <span className="text-primary">FREE</span>
              </div>
              <div className="h-px bg-primary/20 my-4"></div>
              <div className="flex justify-between text-lg font-bold text-slate-100">
                <span>Total</span>
                <span className="text-primary">${(getTotal() * 1.08).toFixed(2)}</span>
              </div>
            </div>

            <button 
              onClick={handleCheckout}
              className="w-full bg-primary text-bg-dark py-3 rounded-lg font-bold hover:bg-primary/90 transition-colors shadow-[0_0_15px_rgba(255,107,53,0.4)]"
            >
              Checkout
            </button>

            <button 
              onClick={onContinueShopping}
              className="w-full mt-3 text-slate-400 hover:text-primary text-sm font-medium transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      <AnimatePresence>
        {showPaymentModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={closeModal}
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-md mx-4 bg-card-bg border border-primary/30 rounded-2xl p-6 shadow-[0_0_30px_rgba(255,107,53,0.3)]"
            >
              <button 
                onClick={closeModal}
                className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
              >
                <X className="size-6" />
              </button>

              {orderComplete ? (
                <div className="text-center py-8">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/20 flex items-center justify-center">
                    <svg className="w-10 h-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Order Placed!</h3>
                  <p className="text-slate-400">Thank you for your order. Your food is being prepared!</p>
                </div>
              ) : (
                <>
                  <h3 className="text-2xl font-bold text-white mb-6">Payment Method</h3>
                  
                  <div className="space-y-3 mb-6">
                    <button 
                      onClick={() => setSelectedPayment('card')}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${selectedPayment === 'card' ? 'border-primary bg-primary/10' : 'border-slate-700 hover:border-primary/50'}`}
                    >
                      <CreditCard className="size-6 text-primary" />
                      <span className="text-white font-medium">Credit/Debit Card</span>
                    </button>
                    
                    <button 
                      onClick={() => setSelectedPayment('apple')}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${selectedPayment === 'apple' ? 'border-primary bg-primary/10' : 'border-slate-700 hover:border-primary/50'}`}
                    >
                      <Wallet className="size-6 text-accent" />
                      <span className="text-white font-medium">Apple Pay</span>
                    </button>
                    
                    <button 
                      onClick={() => setSelectedPayment('cash')}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${selectedPayment === 'cash' ? 'border-primary bg-primary/10' : 'border-slate-700 hover:border-primary/50'}`}
                    >
                      <Building className="size-6 text-cyber-blue" />
                      <span className="text-white font-medium">Cash on Delivery</span>
                    </button>
                  </div>

                  <button 
                    onClick={handlePayment}
                    disabled={!selectedPayment || isProcessing}
                    className={`w-full py-3 rounded-lg font-bold transition-all ${!selectedPayment ? 'bg-slate-700 text-slate-500 cursor-not-allowed' : 'bg-primary text-bg-dark hover:bg-primary/90 shadow-[0_0_15px_rgba(255,107,53,0.4)]'}`}
                  >
                    {isProcessing ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Processing...
                      </span>
                    ) : (
                      `Pay $${(getTotal() * 1.08).toFixed(2)}`
                    )}
                  </button>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
