import React, { useState, useEffect } from 'react';
import { ShoppingBag, Star, ArrowRight } from 'lucide-react';

export default function StickyBuyBar({ product, selectedVariant, selectedPack, isSubscription, price, onAddToCart }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-2xl py-3 px-6 transition-all duration-300 transform translate-y-0">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Left Product Summary */}
        <div className="flex items-center gap-4">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-12 h-12 object-contain rounded-xl border border-slate-200 bg-slate-50 p-1"
          />
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-black text-slate-900 text-sm">{product.name}</h4>
              <div className="hidden sm:flex text-amber-400 text-xs">
                <Star size={12} fill="currentColor" />
                <span className="font-bold text-slate-700 ml-1">{product.rating}</span>
              </div>
            </div>
            <span className="text-xs text-slate-500 font-semibold">
              {selectedPack?.pack} • {selectedVariant?.name || 'Standard'} {isSubscription && '• (Subscribe 15% OFF)'}
            </span>
          </div>
        </div>

        {/* Right Pricing & Quick Add Action */}
        <div className="flex items-center gap-4">
          <div className="text-right">
            <span className="text-xs text-slate-400 block uppercase font-bold">Total</span>
            <span className="text-lg font-black text-slate-900">${price.toFixed(2)}</span>
          </div>

          <button
            onClick={onAddToCart}
            className="bg-brand-blue hover:bg-blue-700 text-white font-black py-3 px-6 rounded-full shadow-lg flex items-center gap-2 text-xs uppercase tracking-wider transition-all hover:scale-105"
          >
            <ShoppingBag size={16} />
            <span>Add To Cart</span>
          </button>
        </div>

      </div>
    </div>
  );
}
