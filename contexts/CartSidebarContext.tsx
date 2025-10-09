'use client';

import React, { createContext, useContext, useState } from 'react';

interface CartSidebarContextType {
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
}

const CartSidebarContext = createContext<CartSidebarContextType | undefined>(undefined);

export const useCartSidebar = () => {
  const context = useContext(CartSidebarContext);
  if (context === undefined) {
    throw new Error('useCartSidebar must be used within a CartSidebarProvider');
  }
  return context;
};

export const CartSidebarProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const openCart = () => {
    console.log('Opening cart sidebar');
    setIsOpen(true);
  };

  const closeCart = () => {
    console.log('Closing cart sidebar');
    setIsOpen(false);
  };

  const toggleCart = () => {
    console.log('Toggling cart sidebar');
    setIsOpen(prev => !prev);
  };

  const value: CartSidebarContextType = {
    isOpen,
    openCart,
    closeCart,
    toggleCart
  };

  return (
    <CartSidebarContext.Provider value={value}>
      {children}
    </CartSidebarContext.Provider>
  );
};