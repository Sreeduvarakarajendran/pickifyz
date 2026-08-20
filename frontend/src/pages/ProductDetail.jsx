import React, { useState, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Check, ChevronDown, ArrowRight, Plus, Minus, SlidersHorizontal, Edit3, ThumbsUp, ThumbsDown } from 'lucide-react';
import { PRODUCTS, REVIEWS } from '../data/products';
import { AppContext } from '../App';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart, setIsCartOpen } = useContext(AppContext);

  // Find product by id (or alias fallback)
  const product = PRODUCTS.find(p => 
    p.id === id || 
    p.id === id?.replace('/','') || 
    (id === 'morning-recovery' && p.id === 'morning-recovery-lemon')
  ) || PRODUCTS[0];

  const [selectedAngleIndex, setSelectedAngleIndex] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(product.variants ? product.variants[0] : { name: 'Standard', color: '#134e82' });
  const [selectedPack, setSelectedPack] = useState(product.packOptions ? product.packOptions[0] : { pack: '6 Pack', multiplier: 1, discount: 0 });
  const [isSubscription, setIsSubscription] = useState(true);
  const [frequency, setFrequency] = useState('Delivery every 30 days');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('ingredients');
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Map images per variant so selecting color updates color images, and selecting square angle thumbnail updates the angle!
  const variantAngleImages = {
    'Lemon': [
      '/product-photos/morning-recovery-lemon.png',
      '/product-photos/how_it_works_morning_recovery.png',
      '/product-photos/coffee-table-tray-1.jpg',
      '/product-photos/morning-recovery-lineup.png',
      '/product-photos/subscribe-save-hero.png',
    ],
    'Sugar-Free Lemon': [
      '/product-photos/morning-recovery-sugarfree.png',
      '/product-photos/how_it_works_morning_recovery.png',
      '/product-photos/coffee-table-tray-1.jpg',
      '/product-photos/morning-recovery-lineup.png',
      '/product-photos/subscribe-save-hero.png',
    ],
    'Orange Mango': [
      '/product-photos/morning-recovery-orangemango.png',
      '/product-photos/how_it_works_morning_recovery.png',
      '/product-photos/coffee-table-tray-1.jpg',
      '/product-photos/morning-recovery-lineup.png',
      '/product-photos/subscribe-save-hero.png',
    ]
  };

  const getVariantPreviewImage = (variantName) => {
    if (variantAngleImages[variantName]) {
      return variantAngleImages[variantName][0];
    }
    return product.images[0];
  };

  const activeAngleList = variantAngleImages[selectedVariant?.name] || product.images;
  const currentDisplayedImage = activeAngleList[selectedAngleIndex] || activeAngleList[0] || product.images[0];

  // Find cross-sell upsell product
  const upsellProduct = PRODUCTS.find(p => p.id !== product.id) || PRODUCTS[1];

  // Pricing calculation
  const rawPrice = product.basePrice * selectedPack.multiplier;
  const finalUnitPrice = isSubscription ? rawPrice * 0.85 : rawPrice;
  const totalPrice = finalUnitPrice * quantity;
  const perBottlePrice = (finalUnitPrice / 6).toFixed(2);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      variant: selectedVariant?.name,
      pack: selectedPack?.pack,
      price: finalUnitPrice,
      image: currentDisplayedImage,
      quantity: quantity,
      isSubscription: isSubscription,
      frequency: isSubscription ? frequency : null
    });
    setIsCartOpen(true);
  };

  const handleUpsellAddToCart = (sub = false) => {
    const upsellPrice = sub ? upsellProduct.basePrice * 0.85 : upsellProduct.basePrice;
    addToCart({
      id: upsellProduct.id,
      name: upsellProduct.name,
      variant: upsellProduct.subtitle || 'Standard',
      pack: '12 Pack',
      price: upsellPrice,
      image: upsellProduct.images[0],
      quantity: 1,
      isSubscription: sub,
      frequency: sub ? 'Delivery every 30 days' : null
    });
    setIsCartOpen(true);
  };

  return (
    <div className="bg-white min-h-screen font-sans text-slate-800 pb-20">
      
      {/* Top Breadcrumb Navigation */}
      <div className="max-w-[1360px] mx-auto px-6 py-4 text-xs font-bold text-[#134e82] flex items-center gap-2">
        <Link to="/" className="hover:underline">home</Link>
        <span>/</span>
        <a href="#products" className="hover:underline">{product.category || 'shop'}</a>
        <span>/</span>
        <span className="text-slate-500 font-normal">{product.name}</span>
      </div>

      {/* Main Product Detail Section - Pure White Background */}
      <section className="bg-white py-4 md:py-8 px-4 sm:px-6 lg:px-12">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* LEFT COLUMN: Square Angle Selector (Left) + Main Product Image Stage + Circular Color Swatches (Bottom) */}
          <div className="lg:col-span-6 flex flex-col items-center">
            
            {/* Top Stage Layout: Left Vertical Square Angles Stack + Center Main Image */}
            <div className="flex flex-row items-start gap-3 sm:gap-5 w-full max-w-[580px]">
              
              {/* Left Vertical Angles Stack (Square Thumbnails) matching reference */}
              <div className="flex flex-col items-center shrink-0 space-y-1.5 pt-1">
                <span className="text-[10px] font-black uppercase text-[#134e82] tracking-wider mb-1">
                  ANGLES
                </span>

                <div className="flex flex-col gap-2">
                  {activeAngleList.slice(0, 5).map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedAngleIndex(idx)}
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl border-2 overflow-hidden flex items-center justify-center p-1 cursor-pointer bg-white transition-all ${
                        selectedAngleIndex === idx
                          ? 'border-[#134e82] shadow-sm ring-2 ring-[#134e82]/20 scale-105'
                          : 'border-slate-200 opacity-70 hover:opacity-100 hover:border-slate-400'
                      }`}
                      title={`Angle ${idx + 1}`}
                    >
                      <img src={img} alt={`Angle ${idx + 1}`} className="w-full h-full object-contain" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Main Product Image Stage */}
              <div className="relative flex-1 aspect-square bg-[#f4f7f9] rounded-3xl overflow-hidden flex items-center justify-center p-6 border border-slate-100/80">
                
                {/* Circular Rotating Money-Back Guarantee Badge matching reference */}
                <div className="absolute top-2 right-2 md:top-4 md:right-4 z-20 pointer-events-none">
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border border-dashed border-[#134e82]/60 bg-white/90 backdrop-blur-xs flex items-center justify-center p-2 text-center rotate-[-10deg] shadow-2xs">
                    <span className="text-[9px] md:text-[10px] font-extrabold text-[#134e82] leading-tight uppercase tracking-wider">
                      love it or your money back.
                    </span>
                  </div>
                </div>

                {/* Display Combined Selected Color + Selected Angle Image */}
                <img
                  src={currentDisplayedImage}
                  alt={`${product.name} - ${selectedVariant?.name || ''}`}
                  className="w-full h-full object-contain max-h-[440px] transition-all duration-300 drop-shadow-sm"
                />
              </div>

            </div>

            {/* Bottom Row: COLOR / FLAVOR Circular Swatches Below Main Product Image */}
            <div className="flex flex-col items-center pt-6 sm:pt-8 w-full max-w-[580px]">
              <span className="text-xs font-black uppercase text-[#134e82] tracking-wider mb-3">
                COLOR / FLAVOR: <span className="font-semibold text-slate-600 lowercase">{selectedVariant?.name}</span>
              </span>

              {/* Row of Circular Color Swatches */}
              <div className="flex items-center justify-center gap-4">
                {product.variants ? product.variants.map((v, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedVariant(v)}
                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 overflow-hidden flex items-center justify-center p-1 cursor-pointer bg-white transition-all ${
                      selectedVariant?.name === v.name
                        ? 'border-[#134e82] ring-4 ring-[#134e82]/20 scale-105 shadow-md'
                        : 'border-slate-200 opacity-60 hover:opacity-100 hover:border-slate-400'
                    }`}
                    title={v.name}
                  >
                    <img
                      src={getVariantPreviewImage(v.name)}
                      alt={v.name}
                      className="w-full h-full object-contain"
                    />
                  </button>
                )) : (
                  <button className="w-14 h-14 rounded-full border-2 border-[#134e82] ring-4 ring-[#134e82]/20 p-1 bg-white">
                    <img src={product.images[0]} alt="Default" className="w-full h-full object-contain" />
                  </button>
                )}
              </div>
            </div>

          </div>


          {/* RIGHT COLUMN: Product Info & Buy Box (6 cols) */}
          <div className="lg:col-span-6 space-y-5">
            
            {/* Title, Rating & Pricing */}
            <div className="space-y-2">
              <h1 className="text-4xl md:text-5xl font-black text-[#134e82] lowercase tracking-tight">
                {product.name}
              </h1>

              {/* Star Rating & Review Count */}
              <div className="flex items-center gap-2 pt-0.5">
                <div className="flex text-[#134e82]">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={15} fill="currentColor" />
                  ))}
                </div>
                <span className="text-xs font-bold text-[#134e82]">
                  {product.reviewsCount || 892} reviews
                </span>
              </div>

              {/* Price Line */}
              <div className="flex items-baseline gap-3 pt-1">
                <span className="text-2xl md:text-3xl font-extrabold text-[#134e82]">
                  ${finalUnitPrice.toFixed(2)}
                </span>
                {isSubscription && (
                  <span className="text-lg font-bold text-slate-400 line-through">
                    ${rawPrice.toFixed(2)}
                  </span>
                )}
                <span className="text-xs font-bold text-[#134e82]/80">
                  (${perBottlePrice} / bottle)
                </span>
              </div>
            </div>


            {/* Dropdown Selectors Row: Variant & Pack Size */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {/* Variant Selector */}
              {product.variants && (
                <div className="relative">
                  <select
                    value={selectedVariant.name}
                    onChange={(e) => {
                      const v = product.variants.find(item => item.name === e.target.value);
                      if (v) setSelectedVariant(v);
                    }}
                    className="w-full h-12 py-2 pl-5 pr-10 bg-white border border-slate-300 rounded-full text-xs font-bold text-[#134e82] appearance-none focus:outline-none focus:ring-2 focus:ring-[#134e82] cursor-pointer shadow-2xs"
                  >
                    {product.variants.map((v, i) => (
                      <option key={i} value={v.name}>{v.name}</option>
                    ))}
                  </select>
                  <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#134e82] pointer-events-none" />
                </div>
              )}

              {/* Pack Size Selector */}
              {product.packOptions && (
                <div className="relative">
                  <select
                    value={selectedPack.pack}
                    onChange={(e) => {
                      const p = product.packOptions.find(item => item.pack === e.target.value);
                      if (p) setSelectedPack(p);
                    }}
                    className="w-full h-12 py-2 pl-5 pr-10 bg-white border border-slate-300 rounded-full text-xs font-bold text-[#134e82] appearance-none focus:outline-none focus:ring-2 focus:ring-[#134e82] cursor-pointer shadow-2xs"
                  >
                    {product.packOptions.map((p, i) => (
                      <option key={i} value={p.pack}>{p.pack}</option>
                    ))}
                  </select>
                  <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#134e82] pointer-events-none" />
                </div>
              )}
            </div>


            {/* Purchase Options Container */}
            <div className="bg-[#edf5fa] rounded-3xl p-4 sm:p-5 space-y-4 border border-blue-100/80">
              
              {/* Tab Switcher */}
              <div className="flex bg-slate-200/60 p-1 rounded-full gap-1">
                <button
                  onClick={() => setIsSubscription(true)}
                  className={`flex-1 py-3 px-3 rounded-full font-bold text-xs lowercase transition-all text-center ${
                    isSubscription
                      ? 'bg-[#134e82] text-white shadow-sm'
                      : 'text-[#134e82] hover:text-black'
                  }`}
                >
                  subscribe &amp; save 15%
                </button>
                <button
                  onClick={() => setIsSubscription(false)}
                  className={`flex-1 py-3 px-3 rounded-full font-bold text-xs lowercase transition-all text-center ${
                    !isSubscription
                      ? 'bg-[#134e82] text-white shadow-sm'
                      : 'text-[#134e82] hover:text-black'
                  }`}
                >
                  just the once
                </button>
              </div>

              {/* Subscribed Perks List */}
              {isSubscription && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 px-1 text-xs font-bold text-[#134e82]">
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                      <Check size={11} className="stroke-[3]" />
                    </span>
                    <span>skip or cancel anytime</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                      <Check size={11} className="stroke-[3]" />
                    </span>
                    <span>access to VIP support</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                      <Check size={11} className="stroke-[3]" />
                    </span>
                    <span>15% off every order</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                      <Check size={11} className="stroke-[3]" />
                    </span>
                    <span>free U.S. shipping</span>
                  </div>
                </div>
              )}

            </div>


            {/* Frequency Dropdown */}
            {isSubscription && (
              <div className="relative">
                <select
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value)}
                  className="w-full h-12 py-2 pl-5 pr-10 bg-white border border-slate-300 rounded-full text-xs font-bold text-[#134e82] appearance-none focus:outline-none focus:ring-2 focus:ring-[#134e82] cursor-pointer shadow-2xs"
                >
                  <option value="Delivery every 30 days">frequency Delivery every 30 days</option>
                  <option value="Delivery every 60 days">frequency Delivery every 60 days</option>
                  <option value="Delivery every 90 days">frequency Delivery every 90 days</option>
                </select>
                <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#134e82] pointer-events-none" />
              </div>
            )}


            {/* Quantity Controller & Add to Cart CTA Row */}
            <div className="flex items-center gap-3 pt-1">
              <div className="flex items-center border border-slate-300 rounded-full bg-white px-3 h-12 w-28 justify-between text-[#134e82] font-bold text-sm shadow-2xs shrink-0">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-7 h-7 flex items-center justify-center hover:bg-slate-100 rounded-full transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span>{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-7 h-7 flex items-center justify-center hover:bg-slate-100 rounded-full transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="flex-1 h-12 bg-[#134e82] hover:bg-[#0d3b64] text-white text-xs sm:text-sm font-bold rounded-full lowercase flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.99] whitespace-nowrap px-4"
              >
                <span>${totalPrice.toFixed(2)} | add to cart</span>
              </button>
            </div>


            {/* Product Accordion / Tabbed Info Box */}
            <div className="rounded-3xl border border-slate-200 overflow-hidden bg-white shadow-2xs pt-1">
              <div className="flex bg-[#edf5fa] p-1 rounded-t-3xl border-b border-slate-200">
                <button
                  onClick={() => setActiveTab('usage')}
                  className={`flex-1 py-3 px-2 text-center text-xs font-bold lowercase transition-all rounded-full ${
                    activeTab === 'usage' ? 'bg-[#134e82] text-white' : 'text-[#134e82] hover:text-black'
                  }`}
                >
                  when to take
                </button>
                <button
                  onClick={() => setActiveTab('description')}
                  className={`flex-1 py-3 px-2 text-center text-xs font-bold lowercase transition-all rounded-full ${
                    activeTab === 'description' ? 'bg-[#134e82] text-white' : 'text-[#134e82] hover:text-black'
                  }`}
                >
                  description
                </button>
                <button
                  onClick={() => setActiveTab('ingredients')}
                  className={`flex-1 py-3 px-2 text-center text-xs font-bold lowercase transition-all rounded-full ${
                    activeTab === 'ingredients' ? 'bg-[#134e82] text-white' : 'text-[#134e82] hover:text-black'
                  }`}
                >
                  ingredients
                </button>
              </div>

              <div className="p-5 text-xs text-slate-700 leading-relaxed bg-white min-h-[100px]">
                {activeTab === 'usage' && (
                  <p className="text-slate-600">
                    Drink 1 bottle before drinking or while celebrating. Allows your body to break down byproducts overnight so you wake up refreshed and feeling 100% tomorrow.
                  </p>
                )}
                {activeTab === 'description' && (
                  <p className="text-slate-600">
                    {product.tagline || 'Engineered with patent-pending technology to boost liver function, restore essential electrolytes, and eliminate morning sluggishness.'}
                  </p>
                )}
                {activeTab === 'ingredients' && (
                  <p className="text-[#134e82] font-semibold">
                    Prickly Pear Extract, Milk Thistle, Hovenia Dulcis Extract, Korean Pear Extract, Green Tea Extract, Red Ginseng Extract, B&amp;C Vitamins, Electrolytes
                  </p>
                )}
              </div>
            </div>


            {/* Upsell Container ("buy it with:") */}
            <div className="bg-[#edf5fa] p-4 sm:p-5 rounded-3xl border border-blue-100/80 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 w-full sm:w-auto">
                <img
                  src={upsellProduct.images[0]}
                  alt={upsellProduct.name}
                  className="w-12 h-12 object-contain rounded-xl bg-white p-1 border border-slate-200"
                />
                <div>
                  <span className="text-[11px] font-bold text-[#134e82] block">buy it with:</span>
                  <div className="flex items-center gap-2">
                    <h4 className="font-extrabold text-sm text-[#134e82] lowercase">{upsellProduct.name}</h4>
                    <span className="border border-dashed border-[#134e82]/60 text-[#134e82] text-[9px] font-bold px-2 py-0.5 rounded-full bg-white">
                      12 Pack
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <button
                  onClick={() => handleUpsellAddToCart(false)}
                  className="bg-[#134e82] hover:bg-[#0d3b64] text-white text-[11px] font-bold py-2.5 px-3.5 rounded-full lowercase transition-colors shadow-2xs whitespace-nowrap"
                >
                  once | ${upsellProduct.basePrice.toFixed(2)}
                </button>
                <button
                  onClick={() => handleUpsellAddToCart(true)}
                  className="bg-[#134e82] hover:bg-[#0d3b64] text-white text-[11px] font-bold py-2.5 px-3.5 rounded-full lowercase transition-colors shadow-2xs whitespace-nowrap"
                >
                  subscribe | ${(upsellProduct.basePrice * 0.85).toFixed(2)}
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>



      {/* PRODUCT DESCRIPTION SECTION — White Background Layout (Exact Replication of Reference) */}
      <section className="bg-white py-16 md:py-24 px-4 sm:px-6 lg:px-12 font-sans border-t border-slate-100">
        <div className="max-w-[1240px] mx-auto space-y-20">

          {/* PART 1: Clinical Efficacy & Bar Chart Infographic (2-Column Grid) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Column: Infographic Chart Card */}
            <div className="lg:col-span-6 bg-[#e2f2fc] rounded-3xl p-6 sm:p-8 shadow-xs border border-blue-100/50">
              <h4 className="text-xl sm:text-2xl font-bold text-[#134e82] mb-6 tracking-tight">
                Why is Morning Recovery better?
              </h4>

              {/* Bar Chart Visualization */}
              <div className="flex gap-3 items-end h-60 pt-6 pb-2 px-2 relative border-l border-b border-[#134e82]/20">
                
                {/* Y-Axis Label */}
                <div className="absolute -left-7 top-1/2 -translate-y-1/2 -rotate-90 text-[9px] font-bold text-[#134e82]/70 tracking-wider whitespace-nowrap">
                  Severity of Symptoms
                </div>

                {/* Y-Axis Ticks */}
                <div className="absolute -left-6 top-0 bottom-0 flex flex-col justify-between text-[8px] font-bold text-[#134e82]/50">
                  <span>1.75</span>
                  <span>1.25</span>
                  <span>0.75</span>
                  <span>0.00</span>
                </div>

                {/* Bar 1: Anxiety */}
                <div className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
                  <div className="w-full flex items-end justify-center gap-1 h-[70%] relative">
                    {/* With MR */}
                    <div className="w-1/2 bg-[#134e82] rounded-t-sm h-[40%] relative flex items-center justify-center">
                      <span className="absolute -top-6 text-[8px] font-bold bg-white/90 text-[#134e82] px-1 py-0.5 rounded shadow-2xs rotate-[-90deg] whitespace-nowrap">
                        *67% imp.
                      </span>
                    </div>
                    {/* Without MR */}
                    <div className="w-1/2 bg-[#00a3e0] rounded-t-sm h-[85%]" />
                  </div>
                  <span className="text-[10px] font-bold text-[#134e82] tracking-tight">Anxiety</span>
                </div>

                {/* Bar 2: Brain Fog */}
                <div className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
                  <div className="w-full flex items-end justify-center gap-1 h-[80%] relative">
                    {/* With MR */}
                    <div className="w-1/2 bg-[#134e82] rounded-t-sm h-[42%] relative flex items-center justify-center">
                      <span className="absolute -top-6 text-[8px] font-bold bg-white/90 text-[#134e82] px-1 py-0.5 rounded shadow-2xs rotate-[-90deg] whitespace-nowrap">
                        *65% imp.
                      </span>
                    </div>
                    {/* Without MR */}
                    <div className="w-1/2 bg-[#00a3e0] rounded-t-sm h-[90%]" />
                  </div>
                  <span className="text-[10px] font-bold text-[#134e82] tracking-tight">Brain Fog</span>
                </div>

                {/* Bar 3: Chest Discomfort */}
                <div className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
                  <div className="w-full flex items-end justify-center gap-1 h-[65%] relative">
                    {/* With MR */}
                    <div className="w-1/2 bg-[#134e82] rounded-t-sm h-[35%] relative flex items-center justify-center">
                      <span className="absolute -top-6 text-[8px] font-bold bg-white/90 text-[#134e82] px-1 py-0.5 rounded shadow-2xs rotate-[-90deg] whitespace-nowrap">
                        *66% imp.
                      </span>
                    </div>
                    {/* Without MR */}
                    <div className="w-1/2 bg-[#00a3e0] rounded-t-sm h-[75%]" />
                  </div>
                  <span className="text-[10px] font-bold text-[#134e82] tracking-tight">Chest Discomfort</span>
                </div>

                {/* Bar 4: Headache */}
                <div className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
                  <div className="w-full flex items-end justify-center gap-1 h-[95%] relative">
                    {/* With MR */}
                    <div className="w-1/2 bg-[#134e82] rounded-t-sm h-[20%] relative flex items-center justify-center">
                      <span className="absolute -top-6 text-[8px] font-bold bg-white/90 text-[#134e82] px-1 py-0.5 rounded shadow-2xs rotate-[-90deg] whitespace-nowrap">
                        *82% imp.
                      </span>
                    </div>
                    {/* Without MR */}
                    <div className="w-1/2 bg-[#00a3e0] rounded-t-sm h-[100%]" />
                  </div>
                  <span className="text-[10px] font-bold text-[#134e82] tracking-tight">Headache</span>
                </div>

                {/* Bar 5: Clumsiness */}
                <div className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
                  <div className="w-full flex items-end justify-center gap-1 h-[45%] relative">
                    {/* With MR */}
                    <div className="w-1/2 bg-[#134e82] rounded-t-sm h-[25%] relative flex items-center justify-center">
                      <span className="absolute -top-6 text-[8px] font-bold bg-white/90 text-[#134e82] px-1 py-0.5 rounded shadow-2xs rotate-[-90deg] whitespace-nowrap">
                        *77% imp.
                      </span>
                    </div>
                    {/* Without MR */}
                    <div className="w-1/2 bg-[#00a3e0] rounded-t-sm h-[50%]" />
                  </div>
                  <span className="text-[10px] font-bold text-[#134e82] tracking-tight">Clumsiness</span>
                </div>

              </div>

              {/* Chart Legend */}
              <div className="flex flex-wrap items-center gap-6 pt-6 text-[11px] font-bold text-[#134e82]">
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-full bg-[#134e82]" />
                  <span>with Morning Recovery</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-full bg-[#00a3e0]" />
                  <span>without Morning Recovery</span>
                </div>
              </div>

            </div>

            {/* Right Column: Efficacy Copy & Science CTA */}
            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-[#134e82] leading-[1.14] tracking-tight">
                Clinically proven to improve symptoms after drinking
              </h2>
              <p className="text-[#134e82]/80 text-sm sm:text-base font-normal leading-relaxed max-w-lg">
                In a clinical study**, users showed up to 80% improvement across various symptoms including headache, heart-pounding, concentration, and clumsiness after drinking.
              </p>
              <div className="pt-2">
                <a
                  href="#science"
                  className="inline-flex items-center gap-2 border border-[#134e82] rounded-full px-6 py-2.5 text-xs sm:text-sm font-bold text-[#134e82] hover:bg-[#134e82] hover:text-white transition-all shadow-2xs group"
                >
                  <span>the science</span>
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

          </div>


          {/* PART 2: 5 Exact Reference Icon Badges Row */}
          <div className="py-8">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 text-center max-w-[1000px] mx-auto">
              
              {/* Badge 1: Science Backed */}
              <div className="flex flex-col items-center gap-3 group">
                <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full border-2 border-[#134e82] flex items-center justify-center text-[#134e82] bg-white group-hover:bg-[#e2f2fc] transition-colors shadow-2xs">
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="2.5"/>
                    <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(30 12 12)"/>
                    <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(150 12 12)"/>
                  </svg>
                </div>
                <span className="text-xs sm:text-sm font-extrabold text-[#134e82] leading-tight">
                  science<br />backed
                </span>
              </div>

              {/* Badge 2: Soy Free */}
              <div className="flex flex-col items-center gap-3 group">
                <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full border-2 border-[#134e82] flex items-center justify-center text-[#134e82] bg-white group-hover:bg-[#e2f2fc] transition-colors shadow-2xs">
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 16a5 5 0 0 1 10 0M12 4v6"/>
                    <line x1="4.5" y1="4.5" x2="19.5" y2="19.5"/>
                  </svg>
                </div>
                <span className="text-xs sm:text-sm font-extrabold text-[#134e82] leading-tight">
                  soy-free
                </span>
              </div>

              {/* Badge 3: Gluten Free */}
              <div className="flex flex-col items-center gap-3 group">
                <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full border-2 border-[#134e82] flex items-center justify-center text-[#134e82] bg-white group-hover:bg-[#e2f2fc] transition-colors shadow-2xs">
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.4 19 2c1 2 2 4.1 2 9a9 9 0 0 1-10 9Z"/>
                    <line x1="4.5" y1="4.5" x2="19.5" y2="19.5"/>
                  </svg>
                </div>
                <span className="text-xs sm:text-sm font-extrabold text-[#134e82] leading-tight">
                  gluten<br />free
                </span>
              </div>

              {/* Badge 4: Non-GMO */}
              <div className="flex flex-col items-center gap-3 group">
                <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full border-2 border-[#134e82] flex items-center justify-center text-[#134e82] bg-white group-hover:bg-[#e2f2fc] transition-colors shadow-2xs">
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 15c6.667-6 13.333 0 20-6"/>
                    <line x1="4.5" y1="4.5" x2="19.5" y2="19.5"/>
                  </svg>
                </div>
                <span className="text-xs sm:text-sm font-extrabold text-[#134e82] leading-tight">
                  non-GMO
                </span>
              </div>

              {/* Badge 5: Vegan */}
              <div className="flex flex-col items-center gap-3 group col-span-2 sm:col-span-1">
                <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full border-2 border-[#134e82] flex items-center justify-center text-[#134e82] bg-white group-hover:bg-[#e2f2fc] transition-colors shadow-2xs">
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    <path d="m9 12 2 2 4-4"/>
                  </svg>
                </div>
                <span className="text-xs sm:text-sm font-extrabold text-[#134e82] leading-tight">
                  vegan
                </span>
              </div>

            </div>
          </div>


          {/* PART 3: "Us vs. Them" Comparison Table Card (Matching White Card with Cyan Pill Highlight) */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-12 shadow-sm space-y-8">
            
            {/* Card Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-slate-100">
              <h3 className="text-3xl sm:text-4xl font-extrabold text-[#134e82] tracking-tight">
                Us vs. Them
              </h3>
              <p className="text-xs sm:text-sm text-[#134e82]/70 font-medium max-w-md leading-relaxed">
                From high-quality ingredients to delicious flavors, here's a snapshot of why health conscious people are trying and sticking with our recovery drink over others.
              </p>
            </div>

            {/* Table Container */}
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[700px]">
                <thead>
                  <tr className="text-xs sm:text-sm">
                    <th className="py-4 px-4 w-1/3"></th>
                    
                    {/* Morning Recovery Highlight Column Header */}
                    <th className="py-6 px-4 text-center bg-[#e2f2fc] rounded-t-3xl text-[#00a3e0] font-black text-base lowercase w-1/6">
                      morning<br />recovery.
                    </th>

                    <th className="py-6 px-4 text-center font-extrabold text-[#134e82] text-xs sm:text-sm lowercase w-1/6">
                      hydration<br />powder
                    </th>
                    <th className="py-6 px-4 text-center font-extrabold text-[#134e82] text-xs sm:text-sm lowercase w-1/6">
                      recovery<br />capsules
                    </th>
                    <th className="py-6 px-4 text-center font-extrabold text-[#134e82] text-xs sm:text-sm lowercase w-1/6">
                      hydration<br />recovery drink
                    </th>
                  </tr>
                </thead>
                <tbody className="text-xs sm:text-sm font-bold text-[#134e82]">
                  
                  {/* Row 1: Clinically proven */}
                  <tr className="border-t border-slate-100">
                    <td className="py-5 px-4 font-bold">Clinically proven**</td>
                    <td className="py-5 px-4 text-center bg-[#e2f2fc]">
                      <span className="w-6 h-6 rounded-full bg-[#00a3e0] text-white inline-flex items-center justify-center shadow-xs">
                        <Check size={14} className="stroke-[3]" />
                      </span>
                    </td>
                    <td className="py-5 px-4 text-center text-slate-400 font-light text-base">✕</td>
                    <td className="py-5 px-4 text-center text-slate-400 font-light text-base">✕</td>
                    <td className="py-5 px-4 text-center text-slate-400 font-light text-base">✕</td>
                  </tr>

                  {/* Row 2: Electrolytes */}
                  <tr className="border-t border-slate-100">
                    <td className="py-5 px-4 font-bold">Electrolytes</td>
                    <td className="py-5 px-4 text-center bg-[#e2f2fc] text-[#00a3e0] font-black">
                      114mg
                    </td>
                    <td className="py-5 px-4 text-center text-[#134e82]/80 font-bold">870mg</td>
                    <td className="py-5 px-4 text-center text-slate-400 font-light text-base">✕</td>
                    <td className="py-5 px-4 text-center text-[#134e82]/80 font-bold">350mg</td>
                  </tr>

                  {/* Row 3: No artificial colors or sweeteners */}
                  <tr className="border-t border-slate-100">
                    <td className="py-5 px-4 font-bold">No artificial colors or sweeteners</td>
                    <td className="py-5 px-4 text-center bg-[#e2f2fc]">
                      <span className="w-6 h-6 rounded-full bg-[#00a3e0] text-white inline-flex items-center justify-center shadow-xs">
                        <Check size={14} className="stroke-[3]" />
                      </span>
                    </td>
                    <td className="py-5 px-4 text-center text-slate-400 font-light text-base">✕</td>
                    <td className="py-5 px-4 text-center text-slate-400 font-light text-base">✕</td>
                    <td className="py-5 px-4 text-center text-slate-400 font-light text-base">✕</td>
                  </tr>

                  {/* Row 4: Patent-pending technology */}
                  <tr className="border-t border-slate-100">
                    <td className="py-5 px-4 font-bold">Patent-pending technology</td>
                    <td className="py-5 px-4 text-center bg-[#e2f2fc]">
                      <span className="w-6 h-6 rounded-full bg-[#00a3e0] text-white inline-flex items-center justify-center shadow-xs">
                        <Check size={14} className="stroke-[3]" />
                      </span>
                    </td>
                    <td className="py-5 px-4 text-center text-slate-400 font-light text-base">✕</td>
                    <td className="py-5 px-4 text-center text-slate-400 font-light text-base">✕</td>
                    <td className="py-5 px-4 text-center text-slate-400 font-light text-base">✕</td>
                  </tr>

                  {/* Row 5: Proprietary herbal blend */}
                  <tr className="border-t border-slate-100">
                    <td className="py-5 px-4 font-bold">Proprietary herbal blend</td>
                    <td className="py-5 px-4 text-center bg-[#e2f2fc] rounded-b-3xl">
                      <span className="w-6 h-6 rounded-full bg-[#00a3e0] text-white inline-flex items-center justify-center shadow-xs">
                        <Check size={14} className="stroke-[3]" />
                      </span>
                    </td>
                    <td className="py-5 px-4 text-center text-slate-400 font-light text-base">✕</td>
                    <td className="py-5 px-4 text-center text-slate-400 font-light text-base">✕</td>
                    <td className="py-5 px-4 text-center text-slate-400 font-light text-base">✕</td>
                  </tr>

                </tbody>
              </table>
            </div>

          </div>

        </div>
      </section>



      {/* SECTION 2 — CUSTOMER REVIEWS (Matching Image 2 Reference) */}
      <section className="bg-white py-12 md:py-20 px-4 sm:px-6 lg:px-12 font-sans text-slate-800">
        <div className="max-w-[1140px] mx-auto space-y-8">
          
          {/* Top Reviews Header Summary Bar */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-slate-200">
            
            {/* Left: Overall Rating & Progress Bars */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-3xl md:text-4xl font-extrabold text-[#134e82]">4.9</span>
                  <div className="flex text-amber-400">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={18} fill="currentColor" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-slate-500 font-semibold">Based on 892 reviews</p>
              </div>

              {/* Progress Bars Histogram */}
              <div className="w-48 sm:w-56 space-y-1 text-[11px] font-bold text-slate-500">
                <div className="flex items-center gap-2">
                  <span>5 ★</span>
                  <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-[#134e82] w-[93%]" />
                  </div>
                  <span className="w-6 text-right">830</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>4 ★</span>
                  <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-[#134e82] w-[7%]" />
                  </div>
                  <span className="w-6 text-right">62</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <span>3 ★</span>
                  <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden" />
                  <span className="w-6 text-right">0</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <span>2 ★</span>
                  <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden" />
                  <span className="w-6 text-right">0</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <span>1 ★</span>
                  <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden" />
                  <span className="w-6 text-right">0</span>
                </div>
              </div>
            </div>

            {/* Center: Recommendation % & Photos */}
            <div className="space-y-2">
              <span className="text-xs sm:text-sm font-extrabold text-[#134e82] block">
                100% <span className="font-semibold text-slate-600">would recommend this product</span>
              </span>
              <div className="flex gap-2">
                <img
                  src="/product-photos/bamboo-flask-1.jpg"
                  alt="Customer Review 1"
                  className="w-16 h-16 object-cover rounded-lg border border-slate-200"
                />
                <img
                  src="/product-photos/morning-recovery-lineup.png"
                  alt="Customer Review 2"
                  className="w-16 h-16 object-cover rounded-lg border border-slate-200"
                />
              </div>
            </div>

            {/* Right Action Buttons */}
            <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3 w-full md:w-auto">
              <button className="bg-[#134e82] hover:bg-[#0d3b64] text-white text-xs font-bold px-5 py-2.5 rounded-sm flex items-center justify-center gap-2 transition-colors shadow-2xs">
                <SlidersHorizontal size={14} />
                <span>Filters</span>
              </button>
              <button className="bg-[#134e82] hover:bg-[#0d3b64] text-white text-xs font-bold px-5 py-2.5 rounded-sm flex items-center justify-center gap-2 transition-colors shadow-2xs">
                <Edit3 size={14} />
                <span>Write a Review</span>
              </button>
            </div>

          </div>


          {/* Reviews Subheader Bar: Count & Sort */}
          <div className="flex items-center justify-between text-xs font-bold text-slate-600 pt-2 pb-2">
            <span>892 reviews</span>
            <div className="flex items-center gap-2 text-[#134e82] cursor-pointer">
              <span>Sort</span>
              <span className="font-extrabold flex items-center gap-1">
                Most Recent <ChevronDown size={14} />
              </span>
            </div>
          </div>


          {/* Review Cards Stack - Matching Image 2 Reference Layout */}
          <div className="space-y-5">
            
            {/* Card 1: Sandra */}
            <div className="flex flex-col sm:flex-row border border-slate-200/80 rounded-md overflow-hidden bg-white shadow-2xs">
              <div className="w-full sm:w-[220px] bg-[#f8fafc] p-5 border-b sm:border-b-0 sm:border-r border-slate-200 shrink-0 space-y-3">
                <div>
                  <h5 className="font-bold text-xs text-slate-900">Sandra</h5>
                  <span className="text-[11px] font-bold text-[#134e82] flex items-center gap-1 mt-0.5">
                    Verified Buyer <Check size={12} className="stroke-[3]" />
                  </span>
                </div>
                <div className="pt-2 text-[11px] font-bold text-[#134e82] flex items-center gap-1.5">
                  <ThumbsUp size={13} fill="currentColor" />
                  <span>I recommend this product</span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex text-amber-400">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} size={14} fill="currentColor" />
                      ))}
                    </div>
                    <span className="text-[11px] text-slate-400 font-semibold">Yesterday</span>
                  </div>
                  <h4 className="font-bold text-sm text-[#134e82]">Does the Job</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    We've been taking the sugar-free Morning Recovery for years. Very happy with it, especially if you take it before you entertain or go out for the evening. It seems to provide just enough ingredients to help you avoid headaches and that lousy feeling you sometimes get post drinking. Since we purchase it by the case, we always have plenty on hand to offer to guests and friends. Totally useful product!
                  </p>
                </div>
                <div className="flex justify-end text-[11px] text-slate-400 font-semibold gap-3 pt-2">
                  <span>Was this helpful?</span>
                  <button className="hover:text-slate-700 flex items-center gap-1">
                    <ThumbsUp size={12} /> 0
                  </button>
                  <button className="hover:text-slate-700 flex items-center gap-1">
                    <ThumbsDown size={12} /> 0
                  </button>
                </div>
              </div>
            </div>

            {/* Card 2: christie n. */}
            <div className="flex flex-col sm:flex-row border border-slate-200/80 rounded-md overflow-hidden bg-white shadow-2xs">
              <div className="w-full sm:w-[220px] bg-[#f8fafc] p-5 border-b sm:border-b-0 sm:border-r border-slate-200 shrink-0 space-y-3">
                <div>
                  <h5 className="font-bold text-xs text-slate-900">christie n.</h5>
                  <span className="text-[11px] font-bold text-[#134e82] flex items-center gap-1 mt-0.5">
                    Verified Reviewer <Check size={12} className="stroke-[3]" />
                  </span>
                </div>
                <div className="pt-2 text-[11px] font-bold text-[#134e82] flex items-center gap-1.5">
                  <ThumbsUp size={13} fill="currentColor" />
                  <span>I recommend this product</span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col md:flex-row justify-between items-start gap-4">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center justify-between">
                    <div className="flex text-amber-400">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} size={14} fill="currentColor" />
                      ))}
                    </div>
                    <span className="text-[11px] text-slate-400 font-semibold">1 week ago</span>
                  </div>
                  <h4 className="font-bold text-sm text-[#134e82]">Actually works and tastes great!</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    Love the lemon flavor, it's light and easy to drink! Woke up with more energy, no headaches, and actually got things done the next day. This stuff really works. Highly recommend!
                  </p>
                  <div className="flex justify-start text-[11px] text-slate-400 font-semibold gap-3 pt-3">
                    <span>Was this helpful?</span>
                    <button className="hover:text-slate-700 flex items-center gap-1">
                      <ThumbsUp size={12} /> 0
                    </button>
                    <button className="hover:text-slate-700 flex items-center gap-1">
                      <ThumbsDown size={12} /> 0
                    </button>
                  </div>
                </div>
                {/* Review Photo Attachment */}
                <div className="shrink-0 pt-1 md:pt-0">
                  <img
                    src="/product-photos/subscribe-save-hero.png"
                    alt="Customer Upload"
                    className="w-28 h-28 object-cover rounded-lg border border-slate-200"
                  />
                </div>
              </div>
            </div>

            {/* Card 3: WanderLust B. */}
            <div className="flex flex-col sm:flex-row border border-slate-200/80 rounded-md overflow-hidden bg-white shadow-2xs">
              <div className="w-full sm:w-[220px] bg-[#f8fafc] p-5 border-b sm:border-b-0 sm:border-r border-slate-200 shrink-0 space-y-3">
                <div>
                  <h5 className="font-bold text-xs text-slate-900">WanderLust B.</h5>
                  <span className="text-[11px] font-bold text-[#134e82] flex items-center gap-1 mt-0.5">
                    Verified Reviewer <Check size={12} className="stroke-[3]" />
                  </span>
                </div>
                <div className="pt-2 text-[11px] font-bold text-[#134e82] flex items-center gap-1.5">
                  <ThumbsUp size={13} fill="currentColor" />
                  <span>I recommend this product</span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex text-amber-400">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} size={14} fill="currentColor" />
                      ))}
                    </div>
                    <span className="text-[11px] text-slate-400 font-semibold">1 month ago</span>
                  </div>
                  <h4 className="font-bold text-sm text-[#134e82]">The only "party defense" supplement that works for me</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    I enjoy wine with dinner, but anything more (birthday parties, bachelorettes, aggressive social drinking situations) and I want to die the next day. Terrible headaches, super nauseous and some high anxiety on top. This somehow allows me to wake up early and energetically the next morning. Thank you!!
                  </p>
                </div>
                <div className="flex justify-end text-[11px] text-slate-400 font-semibold gap-3 pt-2">
                  <span>Was this helpful?</span>
                  <button className="hover:text-slate-700 flex items-center gap-1">
                    <ThumbsUp size={12} /> 0
                  </button>
                  <button className="hover:text-slate-700 flex items-center gap-1">
                    <ThumbsDown size={12} /> 0
                  </button>
                </div>
              </div>
            </div>

            {/* Card 4: John J. */}
            <div className="flex flex-col sm:flex-row border border-slate-200/80 rounded-md overflow-hidden bg-white shadow-2xs">
              <div className="w-full sm:w-[220px] bg-[#f8fafc] p-5 border-b sm:border-b-0 sm:border-r border-slate-200 shrink-0 space-y-3">
                <div>
                  <h5 className="font-bold text-xs text-slate-900">John J.</h5>
                  <span className="text-[11px] font-bold text-[#134e82] flex items-center gap-1 mt-0.5">
                    Verified Buyer <Check size={12} className="stroke-[3]" />
                  </span>
                </div>
                <div className="pt-2 text-[11px] font-bold text-[#134e82] flex items-center gap-1.5">
                  <ThumbsUp size={13} fill="currentColor" />
                  <span>I recommend this product</span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex text-amber-400">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} size={14} fill="currentColor" />
                      ))}
                    </div>
                    <span className="text-[11px] text-slate-400 font-semibold">2 months ago</span>
                  </div>
                  <h4 className="font-bold text-sm text-[#134e82]">Morning Recovery</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    This works as advertised, &amp; is excellent.
                  </p>
                </div>
                <div className="flex justify-end text-[11px] text-slate-400 font-semibold gap-3 pt-2">
                  <span>Was this helpful?</span>
                  <button className="hover:text-slate-700 flex items-center gap-1">
                    <ThumbsUp size={12} /> 0
                  </button>
                  <button className="hover:text-slate-700 flex items-center gap-1">
                    <ThumbsDown size={12} /> 0
                  </button>
                </div>
              </div>
            </div>

            {/* Card 5: Scott G. */}
            <div className="flex flex-col sm:flex-row border border-slate-200/80 rounded-md overflow-hidden bg-white shadow-2xs">
              <div className="w-full sm:w-[220px] bg-[#f8fafc] p-5 border-b sm:border-b-0 sm:border-r border-slate-200 shrink-0 space-y-3">
                <div>
                  <h5 className="font-bold text-xs text-slate-900">Scott G.</h5>
                  <span className="text-[11px] font-bold text-[#134e82] flex items-center gap-1 mt-0.5">
                    Verified Buyer <Check size={12} className="stroke-[3]" />
                  </span>
                </div>
                <div className="pt-2 text-[11px] font-bold text-[#134e82] flex items-center gap-1.5">
                  <ThumbsUp size={13} fill="currentColor" />
                  <span>I recommend this product</span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex text-amber-400">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} size={14} fill="currentColor" />
                      ))}
                    </div>
                    <span className="text-[11px] text-slate-400 font-semibold">2 months ago</span>
                  </div>
                  <h4 className="font-bold text-sm text-[#134e82]">Solid</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    Definitely took the edge off the following day
                  </p>
                </div>
                <div className="flex justify-end text-[11px] text-slate-400 font-semibold gap-3 pt-2">
                  <span>Was this helpful?</span>
                  <button className="hover:text-slate-700 flex items-center gap-1">
                    <ThumbsUp size={12} /> 0
                  </button>
                  <button className="hover:text-slate-700 flex items-center gap-1">
                    <ThumbsDown size={12} /> 0
                  </button>
                </div>
              </div>
            </div>

          </div>


          {/* Bottom Show More Button */}
          <div className="pt-6 text-center">
            <button className="bg-[#134e82] hover:bg-[#0d3b64] text-white px-8 py-3 rounded-md font-bold text-xs lowercase transition-colors shadow-2xs">
              Show More
            </button>
          </div>

        </div>
      </section>



      {/* SECTION 3 — FAQS & YOU MAY ALSO LIKE (Matching Reference Image) */}
      <section className="bg-white py-16 md:py-24 px-4 sm:px-6 lg:px-12 font-sans border-t border-slate-100">
        <div className="max-w-[1240px] mx-auto space-y-20">

          {/* PART 1: FAQs Accordion Block */}
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#134e82] text-center tracking-tight mb-8">
              FAQs
            </h2>

            <div className="space-y-0 divide-y divide-[#134e82]/25 border-t border-b border-[#134e82]/25">
              {[
                {
                  q: "How does it work?",
                  a: "Morning Recovery is patent-pending and clinically proven to boost your body's natural response to alcohol, restore vital nutrients, and help you feel your best after a night out. Its key active ingredient, DHM (Dihydromyricetin), combined with electrolytes, B vitamins, and milk thistle, speeds up toxin breakdown."
                },
                {
                  q: "When’s the best time to take Morning Recovery?",
                  a: "For optimal results, drink one bottle right before your first drink, while drinking, or right after your last drink before bed."
                },
                {
                  q: "Is Morning Recovery safe?",
                  a: "Yes, Morning Recovery is made with high-quality, science-backed dietary ingredients, natural flavors, and no artificial colors. It is soy-free, gluten-free, non-GMO, and vegan-friendly."
                },
                {
                  q: "Why does Morning Recovery work better than drinking water?",
                  a: "While water helps with hydration, it doesn't aid in breaking down acetaldehyde—the toxic byproduct of alcohol metabolism. Morning Recovery actively supports liver function and replenishes lost vitamins and electrolytes."
                },
                {
                  q: "How come rough mornings after drinking get worse as I get older?",
                  a: "As we age, our bodies produce fewer liver enzymes (like ADH and ALDH) needed to process alcohol efficiently. Nutrient depletion also happens faster, leading to harsher next-day symptoms."
                },
                {
                  q: "Why does alcohol affect people differently?",
                  a: "Factors such as genetics, body mass, age, metabolism rate, and hydration levels dictate how quickly your body metabolizes alcohol and handles toxic byproducts."
                }
              ].map((faq, index) => (
                <div key={index} className="py-5 transition-colors">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between text-left gap-4 group"
                  >
                    <span className="text-base sm:text-lg md:text-xl font-bold text-[#134e82] group-hover:text-[#0b3356] transition-colors">
                      {faq.q}
                    </span>
                    <span className="text-[#134e82] shrink-0 p-1">
                      {openFaq === index ? (
                        <Minus size={20} className="stroke-[2.5]" />
                      ) : (
                        <Plus size={20} className="stroke-[2.5]" />
                      )}
                    </span>
                  </button>

                  {openFaq === index && (
                    <div className="pt-3 pr-8 text-xs sm:text-sm text-slate-600 font-normal leading-relaxed animate-fadeIn">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>


          {/* PART 2: "you may also like..." Product Recommendation Cards (Matching Home.jsx Product Card Structure & Fade Animation) */}
          <div className="pt-8 space-y-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#134e82] text-center tracking-tight">
              you may also like...
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {(PRODUCTS && PRODUCTS.length >= 4 ? PRODUCTS.slice(0, 4) : [
                {
                  id: 'bamboo-flask',
                  name: 'morning recovery',
                  subtitle: 'Lemon / 6 Pack',
                  basePrice: 30.60,
                  badge: '6 Pack',
                  images: [product.images[0] || '/product-photos/bamboo-flask-1.jpg', '/product-photos/coffee-table-tray-1.jpg'],
                  tagline: 'Engineered to prevent rough mornings'
                },
                {
                  id: 'sugar-free-lemon',
                  name: 'morning recovery',
                  subtitle: 'Sugar-Free Lemon / 6 Pack',
                  basePrice: 30.60,
                  badge: '6 Pack',
                  images: [product.images[0] || '/product-photos/bamboo-flask-1.jpg', '/product-photos/how_it_works_morning_recovery.png'],
                  tagline: 'Engineered to prevent rough mornings'
                },
                {
                  id: 'orange-mango',
                  name: 'morning recovery',
                  subtitle: 'Orange Mango / 6 Pack',
                  basePrice: 30.60,
                  badge: '6 Pack',
                  images: [product.images[0] || '/product-photos/bamboo-flask-1.jpg', '/product-photos/subscribe-save-hero.png'],
                  tagline: 'Engineered to prevent rough mornings'
                },
                {
                  id: 'lemon-ginger',
                  name: 'morning recovery',
                  subtitle: 'Lemon Ginger / 6 Pack',
                  basePrice: 30.60,
                  badge: '6 Pack',
                  images: [product.images[0] || '/product-photos/bamboo-flask-1.jpg', '/product-photos/coffee-table-tray-1.jpg'],
                  tagline: 'Engineered to prevent rough mornings'
                }
              ]).map((item) => (
                <div key={item.id} className="flex flex-col justify-between group space-y-3">
                  
                  {/* 1:1 Aspect Ratio Image Container matching Home.jsx */}
                  <div className="relative w-full aspect-square rounded-[32px] bg-[#f4f7fa] overflow-hidden border border-slate-100/80 shadow-2xs group-hover:shadow-lg transition-shadow duration-300 shrink-0 cursor-pointer">
                    <Link to={`/products/${item.id}`} className="absolute inset-0 z-0">
                      {/* Default Image 1 - Full Bleed with smooth fade out on hover */}
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="w-full h-full object-cover opacity-100 group-hover:opacity-0 transition-opacity duration-500 ease-in-out"
                      />

                      {/* Hover Image 2 - Full Bleed with smooth fade in on hover */}
                      <img
                        src={item.images[1] || item.images[0]}
                        alt={`${item.name} alternate view`}
                        className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out"
                      />
                    </Link>

                    {/* Dashed Oval Pack Badge Top Left */}
                    <div className="absolute top-4 left-4 z-20 pointer-events-none">
                      <span className="border border-dashed border-[#134e82]/60 text-[#134e82] text-[11px] font-bold tracking-wide px-3 py-1 rounded-full bg-white/80 backdrop-blur-xs">
                        {item.badge || '6 Pack'}
                      </span>
                    </div>

                    {/* Quick Add Buttons (btn_wrap) with fade in animation */}
                    <div className="absolute bottom-3 left-3 right-3 z-30 flex items-center justify-between gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          e.preventDefault();
                          handleAddToCart();
                        }}
                        className="flex-1 h-9 bg-[#134e82] hover:bg-[#0d3b64] text-white text-[10px] sm:text-[11px] font-bold rounded-full lowercase tracking-wide transition-colors shadow-md flex items-center justify-center text-center px-1.5 whitespace-nowrap"
                      >
                        buy once - ${item.basePrice ? item.basePrice.toFixed(2) : '30.60'}
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          e.preventDefault();
                          handleAddToCart();
                        }}
                        className="flex-1 h-9 bg-[#134e82] hover:bg-[#0d3b64] text-white text-[10px] sm:text-[11px] font-bold rounded-full lowercase tracking-wide transition-colors shadow-md flex items-center justify-center text-center px-1.5 whitespace-nowrap"
                      >
                        subscribe - ${(item.basePrice ? item.basePrice * 0.85 : 26.01).toFixed(2)}
                      </button>
                    </div>
                  </div>

                  {/* Product Details Below Image Card */}
                  <div className="flex-1 flex flex-col justify-between pt-1 pb-1 px-1 space-y-1">

                    {/* Line 1: Title on left, Star Ratings on right */}
                    <div className="flex items-center justify-between gap-2">
                      <Link to={`/products/${item.id}`}>
                        <h3 className="text-base font-bold text-[#134e82] lowercase hover:underline">
                          {item.name}
                        </h3>
                      </Link>
                      <div className="flex items-center gap-1 shrink-0 text-xs font-bold text-[#134e82]">
                        <div className="flex text-[#134e82]">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star key={s} size={11} fill="currentColor" />
                          ))}
                        </div>
                        <span className="text-[11px] font-bold text-[#134e82] ml-0.5">{item.reviewsCount || 892} reviews</span>
                      </div>
                    </div>

                    {/* Line 2: Variant name on left, Starting Price on right */}
                    <div className="flex items-center justify-between text-xs text-slate-600 font-semibold">
                      <span>{item.subtitle?.split('/')[0] || 'Lemon'}</span>
                      <span className="text-[#134e82] font-extrabold text-xs">
                        From ${item.basePrice ? item.basePrice.toFixed(2) : '30.60'}
                      </span>
                    </div>

                    {/* Line 3: Tagline on left, 'learn more' link on right */}
                    <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-200/50">
                      <p className="text-[11px] text-slate-500 line-clamp-1 flex-1 pr-2">
                        {item.tagline || 'Engineered to prevent rough mornings'}
                      </p>
                      <Link
                        to={`/products/${item.id}`}
                        className="underline text-[#134e82] font-bold hover:text-blue-600 transition-colors text-[11px] shrink-0"
                      >
                        learn more
                      </Link>
                    </div>

                  </div>

                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
