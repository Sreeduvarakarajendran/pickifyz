import React, { useContext, useState } from 'react';
import axios from 'axios';
import { AppContext } from '../App';
import { Trash2, Tag, ArrowRight } from 'lucide-react';

export default function Cart() {
  const { cart, setCart } = useContext(AppContext);
  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponError, setCouponError] = useState('');

  const handleApplyCoupon = async () => {
    try {
      setCouponError('');
      const res = await axios.post('http://localhost:5001/api/coupon/validate', { code: couponCode });
      if (res.data.valid) {
        setDiscountPercent(res.data.discountPercent);
      } else {
        setCouponError(res.data.error || 'Invalid coupon');
        setDiscountPercent(0);
      }
    } catch (err) {
      setCouponError('Error validating coupon');
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discountTotal = (subtotal * discountPercent) / 100;
  const total = subtotal - discountTotal;

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h2 className="text-3xl font-bold text-brand-blue mb-4">Your Cart is Empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added any eco-friendly products yet.</p>
        <button className="px-8 py-3 bg-brand-green text-white font-bold rounded-full">Shop Now</button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-brand-blue mb-10">Your Shopping Cart</h1>
      
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="lg:w-2/3 space-y-6">
          {cart.map(item => (
            <div key={item.id} className="flex items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100 gap-6">
              <div className="h-24 w-24 bg-gray-50 rounded-xl flex items-center justify-center p-2 flex-shrink-0">
                <img src={item.imageUrl} alt={item.name} className="max-h-full object-contain mix-blend-multiply" />
              </div>
              <div className="flex-grow">
                <h3 className="text-xl font-bold text-brand-blue">{item.name}</h3>
                <p className="text-gray-500 text-sm mb-2">Quantity: {item.quantity}</p>
                <p className="font-bold text-brand-green">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
              <button 
                onClick={() => removeFromCart(item.id)}
                className="text-red-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-full transition-colors"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>

        <div className="lg:w-1/3">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
            <h3 className="text-xl font-bold text-brand-blue mb-6 border-b pb-4">Order Summary</h3>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between text-brand-green font-medium">
                <span>Discount {discountPercent}%</span>
                <span>-${discountTotal.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between text-xl font-bold pt-4 border-t border-gray-100 text-brand-blue">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="mb-6">
               <label className="block text-sm font-medium text-gray-700 mb-2">Coupon Code (Try WELCOME10)</label>
               <div className="flex gap-2">
                 <div className="relative flex-grow">
                    <Tag size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input 
                      type="text" 
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue" 
                      placeholder="Enter code"
                    />
                 </div>
                 <button 
                   onClick={handleApplyCoupon}
                   className="px-4 py-2 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800"
                 >
                   Apply
                 </button>
               </div>
               {couponError && <p className="text-red-500 text-xs mt-2">{couponError}</p>}
               {discountPercent > 0 && <p className="text-brand-green text-xs mt-2 font-medium">Coupon applied successfully!</p>}
            </div>

            <button className="w-full py-4 bg-brand-blue text-white rounded-xl font-bold hover:bg-blue-800 transition-colors shadow-lg flex items-center justify-center gap-2">
              Proceed to Checkout <ArrowRight size={20}/>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
