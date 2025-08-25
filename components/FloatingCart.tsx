
import React from 'react';
import { ShoppingCartIcon } from './icons/Icons';

interface FloatingCartProps {
  cartCount: number;
  onClick: () => void;
}

const FloatingCart: React.FC<FloatingCartProps> = ({ cartCount, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-8 right-8 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-blue-300 z-50 w-16 h-16 flex items-center justify-center"
      aria-label={`View your cart with ${cartCount} items`}
    >
      <ShoppingCartIcon className="w-8 h-8" />
      <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-xs font-bold">
        {cartCount}
      </span>
    </button>
  );
};

export default FloatingCart;
