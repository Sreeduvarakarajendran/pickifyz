import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Trash2, ShieldCheck, ArrowRight, Truck, Tag, RefreshCw } from 'lucide-react';
import { PROMO_CODES } from '../data/products';

export default function CartDrawer({ isOpen, onClose, cart, setCart }) {
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [promoMessage, setPromoMessage] = useState('');

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const freeShippingThreshold = 50;
  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const discountAmount = (subtotal * appliedDiscount) / 100;
  const grandTotal = Math.max(0, subtotal - discountAmount);

  const updateQuantity = (index, delta) => {
    setCart(prev => {
      const updated = [...prev];
      const newQty = updated[index].quantity + delta;
      if (newQty <= 0) {
        return updated.filter((_, i) => i !== index);
      }
      updated[index] = { ...updated[index], quantity: newQty };
      return updated;
    });
  };

  const removeItem = (index) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setAppliedDiscount(PROMO_CODES[code]);
      setPromoMessage(`Promo code ${code} applied (${PROMO_CODES[code]}% OFF)`);
    } else {
      setPromoMessage('Invalid promo code');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Dark Overlay */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-slate-900 tracking-tight">Your Shopping Bag</h2>
              <span className="bg-brand-blue text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {cart.reduce((a, b) => a + b.quantity, 0)} items
              </span>
            </div>
            <button 
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-200 transition-all"
            >
              <X size={20} />
            </button>
          </div>

          {/* Free Shipping Progress Bar */}
          <div className="bg-blue-50/70 p-4 border-b border-blue-100 text-xs">
            <div className="flex items-center justify-between font-bold text-slate-800 mb-1.5">
              <span className="flex items-center gap-1.5">
                <Truck size={16} className="text-brand-blue" />
                {amountNeededForFreeShipping > 0 ? (
                  <>Add <strong className="text-brand-blue">${amountNeededForFreeShipping.toFixed(2)}</strong> for FREE Shipping!</>
                ) : (
                  <span className="text-emerald-600 font-bold">You've unlocked FREE Shipping!</span>
                )}
              </span>
              <span>{Math.round(progressPercent)}%</span>
            </div>
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-brand-blue h-full transition-all duration-500 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 divide-y divide-slate-100">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
                  <Truck size={28} />
                </div>
                <h3 className="font-black text-slate-800 text-lg">Your bag is empty</h3>
                <p className="text-xs text-slate-500">Add your favorite plastic-free tools & start living sustainably.</p>
                <button
                  onClick={onClose}
                  className="bg-brand-blue hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-full text-xs uppercase tracking-wider transition-all"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              cart.map((item, index) => (
                <div key={index} className="pt-4 first:pt-0 flex gap-4 items-start">
                  <img 
                    src={item.image || item.imageUrl} 
                    alt={item.name} 
                    className="w-20 h-20 object-contain rounded-xl border border-slate-100 bg-slate-50 p-2 shrink-0"
                  />
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-slate-900 text-sm">{item.name}</h4>
                      <button 
                        onClick={() => removeItem(index)}
                        className="text-slate-400 hover:text-red-500 p-1"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <p className="text-xs text-slate-500 font-medium">
                      {item.variant || 'Natural'} • {item.pack || 'Single Pack'}
                    </p>

                    {item.isSubscription && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                        <RefreshCw size={10} /> {item.frequency || 'Subscribed 15% OFF'}
                      </span>
                    )}

                    <div className="flex justify-between items-center pt-2">
                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50">
                        <button
                          onClick={() => updateQuantity(index, -1)}
                          className="w-7 h-7 flex items-center justify-center text-xs font-bold text-slate-600 hover:bg-slate-200 rounded-l-lg"
                        >
                          -
                        </button>
                        <span className="w-7 text-center text-xs font-black text-slate-800">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(index, 1)}
                          className="w-7 h-7 flex items-center justify-center text-xs font-bold text-slate-600 hover:bg-slate-200 rounded-r-lg"
                        >
                          +
                        </button>
                      </div>

                      <span className="font-black text-slate-900 text-sm">
                        ${((item.price) * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Actions */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-slate-200 bg-slate-50 space-y-4">
              
              {/* Promo Code Form */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag size={14} className="absolute left-3 top-3 text-slate-400" />
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Discount Code (e.g. WELCOME10)"
                    className="w-full pl-8 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-brand-blue focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-2 rounded-xl text-xs uppercase"
                >
                  Apply
                </button>
              </form>
              {promoMessage && (
                <p className={`text-[11px] font-bold ${appliedDiscount > 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                  {promoMessage}
                </p>
              )}

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-slate-900">${subtotal.toFixed(2)}</span>
                </div>
                {appliedDiscount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>Promo Discount ({appliedDiscount}%)</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-bold text-slate-900">
                    {subtotal >= freeShippingThreshold ? 'FREE' : '$4.99'}
                  </span>
                </div>
                <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-200">
                  <span>Estimated Total</span>
                  <span className="text-brand-blue">${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout Buttons */}
              <div className="space-y-2 pt-2">
                <Link
                  to="/checkout"
                  onClick={onClose}
                  className="w-full bg-brand-blue hover:bg-blue-700 text-white font-black py-4 px-6 rounded-2xl shadow-lg flex items-center justify-center gap-2 uppercase tracking-wider text-xs transition-all hover:scale-[1.01]"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight size={16} />
                </Link>
                <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 font-semibold pt-1">
                  <ShieldCheck size={14} className="text-emerald-600" />
                  <span>30-Day Money Back Guarantee • Encrypted Checkout</span>
                </div>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
