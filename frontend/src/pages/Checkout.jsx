import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Lock, ShieldCheck, CheckCircle2, CreditCard, ChevronRight, Truck, Tag, ArrowLeft } from 'lucide-react';
import { AppContext } from '../App';
import { PROMO_CODES } from '../data/products';

export default function Checkout() {
  const { cart, setCart } = useContext(AppContext);

  const [contactEmail, setContactEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zip, setZip] = useState('');
  const [shippingMethod, setShippingMethod] = useState('standard');
  const [paymentMethod, setPaymentMethod] = useState('card');

  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [promoMessage, setPromoMessage] = useState('');
  const [isOrderComplete, setIsOrderComplete] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shippingCost = shippingMethod === 'express' ? 9.99 : (subtotal > 50 ? 0 : 4.99);
  const discountAmount = (subtotal * appliedDiscount) / 100;
  const tax = (subtotal - discountAmount) * 0.08;
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingCost + tax);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setAppliedDiscount(PROMO_CODES[code]);
      setPromoMessage(`Code ${code} applied (${PROMO_CODES[code]}% OFF)`);
    } else {
      setPromoMessage('Invalid promo code');
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!contactEmail || !firstName || !address) {
      alert('Please fill in required contact and address fields.');
      return;
    }
    setIsOrderComplete(true);
    setCart([]);
  };

  if (isOrderComplete) {
    return (
      <div className="bg-slate-50 min-h-screen py-20 px-6 flex items-center justify-center font-sans">
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl max-w-lg w-full text-center space-y-6 border border-slate-200">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 size={48} />
          </div>
          <div className="space-y-2">
            <span className="text-xs font-black uppercase tracking-widest text-emerald-600">Order Confirmed</span>
            <h1 className="text-3xl font-black text-slate-900">Thank You For Your Order!</h1>
            <p className="text-sm text-slate-500">Order #PK-984021 • Confirmation email sent to <strong>{contactEmail || 'your email'}</strong>.</p>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-left text-xs space-y-2 text-slate-700">
            <div className="flex justify-between font-bold text-slate-900">
              <span>Shipping Address</span>
              <span>Method: {shippingMethod.toUpperCase()}</span>
            </div>
            <p>{firstName} {lastName}</p>
            <p>{address}, {city}, {state} {zip}</p>
          </div>

          <Link
            to="/"
            className="block w-full bg-brand-blue hover:bg-blue-700 text-white font-bold py-3.5 rounded-full uppercase tracking-wider text-xs transition-all shadow-md"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen font-sans">
      {/* Top Checkout Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-slate-900 font-black text-xl">
            <span className="text-brand-blue">PICKIFYZ</span>
            <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-bold uppercase">Checkout</span>
          </Link>

          <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold">
            <Lock size={14} className="text-emerald-600" />
            <span>256-Bit Encrypted Secure Checkout</span>
          </div>
        </div>
      </header>

      {/* Main Split Layout */}
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Form Column */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Express Checkout Banner matching More Labs */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block text-center">Express Checkout</span>
            <div className="grid grid-cols-3 gap-3">
              <button className="bg-[#5A31F4] text-white py-3 rounded-xl font-bold text-xs hover:opacity-90 transition-opacity">
                Shop Pay
              </button>
              <button className="bg-slate-900 text-white py-3 rounded-xl font-bold text-xs hover:opacity-90 transition-opacity">
                GPay
              </button>
              <button className="bg-black text-white py-3 rounded-xl font-bold text-xs hover:opacity-90 transition-opacity">
                Apple Pay
              </button>
            </div>
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-slate-200" />
              <span className="flex-shrink mx-4 text-xs font-bold text-slate-400 uppercase">OR</span>
              <div className="flex-grow border-t border-slate-200" />
            </div>
          </div>

          <form onSubmit={handlePlaceOrder} className="space-y-8">
            
            {/* Contact Info */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-slate-900 text-base">Contact Information</h3>
                <span className="text-xs text-brand-blue font-bold">Already have an account? Log in</span>
              </div>
              <input
                type="email"
                required
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="Email or Mobile Phone Number"
                className="w-full px-4 py-3 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-brand-blue focus:outline-none"
              />
            </div>

            {/* Shipping Address */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-bold text-slate-900 text-base">Shipping Address</h3>
              
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="First Name"
                  className="px-4 py-3 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-brand-blue focus:outline-none"
                />
                <input
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Last Name"
                  className="px-4 py-3 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-brand-blue focus:outline-none"
                />
              </div>

              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Street Address"
                className="w-full px-4 py-3 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-brand-blue focus:outline-none"
              />

              <div className="grid grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City"
                  className="px-4 py-3 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-brand-blue focus:outline-none"
                />
                <input
                  type="text"
                  required
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  placeholder="State"
                  className="px-4 py-3 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-brand-blue focus:outline-none"
                />
                <input
                  type="text"
                  required
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  placeholder="ZIP / PIN Code"
                  className="px-4 py-3 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-brand-blue focus:outline-none"
                />
              </div>
            </div>

            {/* Shipping Method */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-bold text-slate-900 text-base">Shipping Speed</h3>
              <div className="space-y-2">
                <label className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  shippingMethod === 'standard' ? 'border-brand-blue bg-blue-50/20' : 'border-slate-200'
                }`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="shipping"
                      checked={shippingMethod === 'standard'}
                      onChange={() => setShippingMethod('standard')}
                      className="accent-brand-blue"
                    />
                    <div>
                      <span className="font-bold text-slate-900 text-xs block">Standard Ground Shipping</span>
                      <span className="text-[11px] text-slate-500">3 - 5 Business Days</span>
                    </div>
                  </div>
                  <span className="font-bold text-xs text-slate-900">{subtotal > 50 ? 'FREE' : '$4.99'}</span>
                </label>

                <label className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  shippingMethod === 'express' ? 'border-brand-blue bg-blue-50/20' : 'border-slate-200'
                }`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="shipping"
                      checked={shippingMethod === 'express'}
                      onChange={() => setShippingMethod('express')}
                      className="accent-brand-blue"
                    />
                    <div>
                      <span className="font-bold text-slate-900 text-xs block">Express Expedited Air</span>
                      <span className="text-[11px] text-slate-500">1 - 2 Business Days</span>
                    </div>
                  </div>
                  <span className="font-bold text-xs text-slate-900">$9.99</span>
                </label>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-bold text-slate-900 text-base">Payment Method</h3>
              
              <div className="space-y-3">
                <label className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer ${
                  paymentMethod === 'card' ? 'border-slate-900 bg-slate-50' : 'border-slate-200'
                }`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                      className="accent-slate-900"
                    />
                    <span className="font-bold text-xs text-slate-900">Credit / Debit Card</span>
                  </div>
                  <CreditCard size={18} className="text-slate-500" />
                </label>

                {paymentMethod === 'card' && (
                  <div className="p-4 bg-slate-50 rounded-xl space-y-3 border border-slate-200">
                    <input
                      type="text"
                      placeholder="Card Number"
                      className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-xs"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="MM / YY"
                        className="px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-xs"
                      />
                      <input
                        type="text"
                        placeholder="CVC"
                        className="px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-xs"
                      />
                    </div>
                  </div>
                )}

                <label className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer ${
                  paymentMethod === 'cod' ? 'border-slate-900 bg-slate-50' : 'border-slate-200'
                }`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="accent-slate-900"
                    />
                    <span className="font-bold text-xs text-slate-900">Cash On Delivery / UPI</span>
                  </div>
                  <ShieldCheck size={18} className="text-emerald-600" />
                </label>
              </div>
            </div>

            {/* Pay Now Button */}
            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-black py-4 px-6 rounded-2xl shadow-xl flex items-center justify-center gap-2 uppercase tracking-wider text-sm transition-all hover:scale-[1.01]"
            >
              <Lock size={18} /> Pay ${grandTotal.toFixed(2)} Now
            </button>

          </form>
        </div>

        {/* Right Sidebar Order Summary */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm sticky top-28 space-y-6">
            <h3 className="font-black text-slate-900 text-lg border-b border-slate-100 pb-4">
              Order Summary ({cart.reduce((a, b) => a + b.quantity, 0)} items)
            </h3>

            {/* Line Items */}
            <div className="space-y-4 max-h-80 overflow-y-auto pr-1">
              {cart.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between gap-3">
                  <div className="relative">
                    <img
                      src={item.image || item.imageUrl}
                      alt={item.name}
                      className="w-14 h-14 object-cover rounded-xl border border-slate-200 bg-slate-50"
                    />
                    <span className="absolute -top-2 -right-2 bg-slate-800 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 text-xs">
                    <h4 className="font-bold text-slate-900">{item.name}</h4>
                    <p className="text-slate-500">{item.variant} • {item.pack}</p>
                  </div>
                  <span className="font-bold text-slate-900 text-xs">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {/* Promo Input */}
            <form onSubmit={handleApplyPromo} className="flex gap-2 border-t border-slate-100 pt-4">
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Discount Code"
                className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-xs"
              />
              <button
                type="submit"
                className="bg-slate-900 text-white font-bold text-xs px-4 py-2 rounded-lg hover:bg-slate-800 uppercase"
              >
                Apply
              </button>
            </form>
            {promoMessage && <p className="text-xs font-bold text-emerald-600">{promoMessage}</p>}

            {/* Totals */}
            <div className="border-t border-slate-100 pt-4 space-y-2 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-slate-900">${subtotal.toFixed(2)}</span>
              </div>
              {appliedDiscount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Discount</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-bold text-slate-900">
                  {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Taxes</span>
                <span className="font-bold text-slate-900">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-base font-black text-slate-900 border-t border-slate-200 pt-3">
                <span>Total USD</span>
                <span className="text-brand-blue">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
