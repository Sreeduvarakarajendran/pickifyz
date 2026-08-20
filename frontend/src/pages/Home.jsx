import React, { useContext, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { AppContext } from '../App';
import { Star, ArrowRight, ShieldCheck, Leaf, Recycle, HeartHandshake, Sparkles, Check, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react';
import { PRODUCTS, REVIEWS } from '../data/products';

export default function Home() {
  const { addToCart, setIsCartOpen } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState('play');
  const [addedItems, setAddedItems] = useState({});
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  // How Our Products Work tab state & content matching reference design
  const [howItWorksTab, setHowItWorksTab] = useState('morning recovery');
  const howItWorksTabs = [
    {
      id: 'morning recovery',
      title: 'morning recovery',
      steps: [
        { num: 1, text: 'Take 1 bottle before your first drink.' },
        { num: 2, text: 'Enjoy your night responsibly.' },
        { num: 3, text: 'Wake up feeling great.' }
      ],
      image: '/product-photos/how_it_works_morning_recovery.png',
      alt: 'Morning Recovery drink tray presentation',
      link: '/product/bamboo-flask'
    },
    {
      id: 'liquid focus',
      title: 'liquid focus',
      steps: [
        { num: 1, text: 'Drink 1 bottle when you need to lock in.' },
        { num: 2, text: 'Experience clean, jitters-free energy.' },
        { num: 3, text: 'Sustain flow state and hit your goals.' }
      ],
      image: '/product-photos/bamboo-flask-1.jpg',
      alt: 'Liquid Focus drink showcase',
      link: '/product/bamboo-flask'
    },
    {
      id: 'dream well',
      title: 'dream well',
      steps: [
        { num: 1, text: 'Drink 1 bottle 30 minutes before bed.' },
        { num: 2, text: 'Unwind naturally into deep rest.' },
        { num: 3, text: 'Wake up refreshed without grogginess.' }
      ],
      image: '/product-photos/coffee-table-tray-1.jpg',
      alt: 'Dream Well sleep drink showcase',
      link: '/product/bamboo-flask'
    }
  ];
  const activeHowItWorksData = howItWorksTabs.find(t => t.id === howItWorksTab) || howItWorksTabs[0];

  // 3-Slide Hero Carousel State & Auto-play Timer
  const [heroSlide, setHeroSlide] = useState(0);

  const heroSlides = [
    {
      title: "Say hello to your new favorite kitchen buddy",
      subtitle: "...and goodbye to plastic clutter",
      bgImg: "/product-photos/hero_pastel_flatlay.jpg",
      btn1Text: "shop collection",
      btn1Link: "#products",
      btn2Text: "subscribe & save",
      btn2Link: "/product/bamboo-flask"
    },
    {
      title: "Zero-plastic living handcrafted for everyday home",
      subtitle: "...sustainable tools for organic lifestyle",
      bgImg: "/product-photos/hero_pastel_flatlay_2.jpg",
      btn1Text: "explore kitchenware",
      btn1Link: "#products",
      btn2Text: "learn craft",
      btn2Link: "#about"
    },
    {
      title: "Heritage teakwood & cane built for generations",
      subtitle: "...100% non-toxic, eco-friendly & plastic-free",
      bgImg: "/product-photos/hero_pastel_flatlay_3.jpg",
      btn1Text: "shop new arrivals",
      btn1Link: "#products",
      btn2Text: "our guarantee",
      btn2Link: "#guarantee"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      clearInterval(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [heroSlides.length]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product, isSubscription = false) => {
    addToCart({
      id: product.id,
      name: product.name,
      variant: product.variants?.[0]?.name || 'Standard',
      pack: product.badge || '6 Pack',
      price: isSubscription ? product.basePrice * 0.85 : product.basePrice,
      image: product.images?.[0] || product.img,
      quantity: 1,
      isSubscription,
      frequency: isSubscription ? 'Delivery every 30 days' : null,
    });
    setAddedItems(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItems(prev => ({ ...prev, [product.id]: false }));
    }, 1500);
    setIsCartOpen(true);
  };

  const filteredProducts = activeTab === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeTab);

  return (
    <div className="w-full text-slate-800 bg-white font-sans relative">

      {/* 1. HERO SECTION 3-SLIDE SCROLLING CAROUSEL */}
      <section className="relative w-full min-h-[600px] lg:min-h-[680px] bg-[#d8effa] overflow-hidden border-b border-gray-100 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={heroSlide}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="absolute inset-0 bg-cover bg-center py-24 px-6 flex flex-col items-center justify-center text-center"
            style={{ backgroundImage: `url('${heroSlides[heroSlide].bgImg}')` }}
          >
            <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center px-4">

              {/* Rating pill */}
              <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-[#134e82] mb-6 shadow-xs">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} fill="currentColor" />
                  ))}
                </div>
                <span>4.9 / 5.0 (4,500+ Verified Reviews)</span>
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#134e82] mb-4 leading-[1.12]"
              >
                {heroSlides[heroSlide].title}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25, duration: 0.5 }}
                className="text-lg md:text-xl text-[#134e82] font-semibold mb-10 tracking-wide"
              >
                {heroSlides[heroSlide].subtitle}
              </motion.p>

              {/* Action Pill Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="flex flex-col sm:flex-row items-center gap-5 z-10"
              >
                <a href={heroSlides[heroSlide].btn1Text} className="w-full sm:w-auto px-8 py-3.5 bg-white/95 hover:bg-[#134e82] text-[#134e82] hover:text-white border-2 border-[#134e82] rounded-full font-bold text-xs uppercase tracking-widest transition-all shadow-xs flex items-center justify-center gap-2.5 group">
                  {heroSlides[heroSlide].btn1Text} <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <Link to={heroSlides[heroSlide].btn2Link} className="w-full sm:w-auto px-8 py-3.5 bg-white/95 hover:bg-[#134e82] text-[#134e82] hover:text-white border-2 border-[#134e82] rounded-full font-bold text-xs uppercase tracking-widest transition-all shadow-xs flex items-center justify-center gap-2.5 group">
                  {heroSlides[heroSlide].btn2Text} <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Navigation Arrow Controls */}
        <button
          onClick={() => setHeroSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1))}
          className="absolute left-4 md:left-8 z-20 w-11 h-11 rounded-full bg-white/80 hover:bg-white text-[#134e82] flex items-center justify-center shadow-md backdrop-blur-xs transition-all hover:scale-110"
          aria-label="Previous Slide"
        >
          <ChevronLeft size={22} />
        </button>

        <button
          onClick={() => setHeroSlide((prev) => (prev + 1) % heroSlides.length)}
          className="absolute right-4 md:right-8 z-20 w-11 h-11 rounded-full bg-white/80 hover:bg-white text-[#134e82] flex items-center justify-center shadow-md backdrop-blur-xs transition-all hover:scale-110"
          aria-label="Next Slide"
        >
          <ChevronRight size={22} />
        </button>

        {/* Slide Indicator Dots */}
        <div className="absolute bottom-6 z-20 flex items-center gap-3">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setHeroSlide(idx)}
              className={`transition-all rounded-full ${heroSlide === idx
                ? 'w-8 h-2.5 bg-[#134e82]'
                : 'w-2.5 h-2.5 bg-[#134e82]/40 hover:bg-[#134e82]/70'
                }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* 2. PRESS QUOTE & 5-STAR REVIEWS BANNER */}
      <section className="bg-white py-14 px-6 border-b border-gray-100">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Quote & Press Logos */}
          <div className="lg:w-2/3 space-y-8 text-center lg:text-left">
            <p className="text-xl md:text-2xl text-[#134e82] font-bold leading-relaxed max-w-2xl">
              "Products like plastic containers and synthetic sponges harm the planet, but Pickifyz handcrafted tools do exactly the opposite."
            </p>

            {/* Media Press Logos Bar */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8 opacity-60 grayscale hover:grayscale-0 transition-all text-xs font-black tracking-widest text-slate-500 uppercase">
              <span>FORBES</span>
              <span>TECHCRUNCH</span>
              <span>BLOOMBERG</span>
              <span>BUSINESS INSIDER</span>
              <span>BRIT + CO</span>
            </div>
          </div>

          {/* Right Deep Blue Review Badge Card */}
          <div className="w-full sm:w-auto lg:w-1/3">
            <div className="bg-[#134e82] text-white p-7 rounded-3xl shadow-xl flex flex-col items-center text-center">
              <h3 className="text-lg font-black mb-2">Over 4,500 Five Star Reviews</h3>
              <div className="flex gap-1 text-yellow-400 mb-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} fill="currentColor" size={20} />
                ))}
              </div>
              <a href="#reviews" className="text-xs underline font-bold text-blue-100 hover:text-white transition-colors uppercase tracking-wider">
                read all reviews
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BENEFIT ICON BAR */}
      <section className="bg-[#134e82] text-white py-5 px-6">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-6 text-xs md:text-sm font-black tracking-wide uppercase">
          <div className="flex items-center gap-2">
            <ShieldCheck size={18} className="text-cyan-300" />
            <span>Superior Quality</span>
          </div>
          <div className="flex items-center gap-2">
            <Leaf size={18} className="text-emerald-300" />
            <span>100% Natural</span>
          </div>
          <div className="flex items-center gap-2">
            <Recycle size={18} className="text-teal-300" />
            <span>Zero Plastic</span>
          </div>
          <div className="flex items-center gap-2">
            <HeartHandshake size={18} className="text-rose-300" />
            <span>Ethically Sourced</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-yellow-300" />
            <span>Heritage Craft</span>
          </div>
        </div>
      </section>

      {/* 4. "OUR SCIENCE-BACKED PRODUCTS" SECTION matching reference screenshot 100% */}
      <section id="products" className="scroll-mt-20 py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
        <div className="max-w-[1380px] mx-auto space-y-8">

          {/* Section Heading & Category Tabs matching reference screenshot */}
          <div className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#134e82] tracking-tight">
              Our science-backed products
            </h2>

            {/* Category Tabs: play, work, sleep with underline indicator under active tab */}
            <div className="flex justify-center items-center space-x-10 text-lg font-bold text-[#134e82] lowercase pt-1">
              {['play', 'work', 'sleep'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="relative pb-2 transition-all group"
                >
                  <span className={`transition-colors ${activeTab === tab ? 'font-black opacity-100' : 'opacity-70 hover:opacity-100'}`}>
                    {tab}
                  </span>
                  {activeTab === tab && (
                    <motion.div
                      layoutId="activeTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#134e82] rounded-full"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Section Layout: Left Callout Card + Product Cards Grid matching reference screenshot */}
          <div className="flex flex-col lg:flex-row gap-6 items-stretch pt-4">

            {/* Left Soft Pastel Blue Promo Callout Box matching reference */}
            <div className="w-full lg:w-[350px] shrink-0 bg-[#dcf0fa] rounded-[32px] p-8 md:p-10 flex flex-col justify-between border border-blue-100/60 shadow-xs min-h-[516px]">
              <div className="space-y-4 pt-2">
                <h3 className="text-2xl sm:text-3xl md:text-[32px] font-semibold text-[#134e82] leading-[1.28] tracking-tight">
                  Proprietary blend of electrolytes and more to rehydrate and replenish.
                </h3>
              </div>

              <div className="pt-8">
                <a
                  href="#products"
                  className="px-6 py-3 bg-white/95 border border-[#134e82] text-[#134e82] hover:bg-[#134e82] hover:text-white rounded-full font-bold text-xs lowercase tracking-wider transition-all flex items-center justify-between gap-3 group w-max shadow-2xs"
                >
                  <span>shop morning recovery</span>
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Horizontal Product Cards Track matching reference screenshot */}
            <div className="w-full lg:flex-1 flex overflow-x-auto gap-6 pb-6 pt-1 scrollbar-hide snap-x scroll-smooth">
              {filteredProducts.map((item) => (
                <motion.div
                  key={item.id}
                  whileHover={{ y: -4 }}
                  className="w-[386px] max-w-[calc(100vw-48px)] h-[516px] shrink-0 snap-start flex flex-col justify-between group"
                >
                  {/* 386px x 386px 1:1 Aspect Ratio Full-Bleed Image Container - Clickable Link to Product Page */}
                  <div className="relative w-full h-[386px] aspect-square rounded-[32px] bg-[#f4f7fa] overflow-hidden border border-slate-100/80 shadow-2xs group-hover:shadow-lg transition-shadow duration-300 shrink-0 cursor-pointer">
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
                    <div className="absolute top-5 left-5 z-20 pointer-events-none">
                      <span className="border border-dashed border-[#134e82]/60 text-[#134e82] text-[11px] font-bold tracking-wide px-3.5 py-1 rounded-full bg-white/80 backdrop-blur-xs">
                        {item.badge || '6 Pack'}
                      </span>
                    </div>

                    {/* Quick Add Buttons (btn_wrap) with fade in animation */}
                    <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          e.preventDefault();
                          handleAddToCart(item, false);
                        }}
                        className="flex-1 h-11 bg-[#134e82] hover:bg-[#0d3b64] text-white text-[11px] sm:text-xs font-bold rounded-full lowercase tracking-wide transition-colors shadow-md flex items-center justify-center text-center px-2 whitespace-nowrap"
                      >
                        buy once - ${item.basePrice.toFixed(2)}
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          e.preventDefault();
                          handleAddToCart(item, true);
                        }}
                        className="flex-1 h-11 bg-[#134e82] hover:bg-[#0d3b64] text-white text-[11px] sm:text-xs font-bold rounded-full lowercase tracking-wide transition-colors shadow-md flex items-center justify-center text-center px-2 whitespace-nowrap"
                      >
                        subscribe - ${(item.basePrice * 0.85).toFixed(2)}
                      </button>
                    </div>
                  </div>

                  {/* Product Details Below Image Card */}
                  <div className="flex-1 flex flex-col justify-between pt-3 pb-1 px-1">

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
                        <span className="text-[11px] font-bold text-[#134e82] ml-0.5">{item.reviewsCount || 891} reviews</span>
                      </div>
                    </div>

                    {/* Line 2: Variant name on left, Starting Price on right */}
                    <div className="flex items-center justify-between text-xs text-slate-600 font-semibold">
                      <span>{item.subtitle?.split('/')[0] || 'Lemon'}</span>
                      <span className="text-[#134e82] font-extrabold text-xs">
                        From ${item.basePrice.toFixed(2)}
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
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* 5. "MORE ABOUT US" SECTION - matching reference image exactly */}
      <section id="about" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 lg:gap-20">

          {/* Left: Rounded image of bottles against sky-blue background */}
          <div className="w-full md:w-[48%] shrink-0">
            <div className="rounded-[28px] overflow-hidden aspect-square max-w-[480px] mx-auto md:mx-0 shadow-sm">
              <img
                src="/product-photos/morning-recovery-lineup.png"
                alt="Morning Recovery bottle lineup against sky background"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right: Text Content */}
          <div className="flex-1 space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-[#134e82] leading-tight tracking-tight">
              More about us
            </h2>
            <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-prose">
              There's no limit to what you can achieve when your mind and body are operating at their peak. Learn more about our commitment to clinical data, patent-pending technology, and science-backed ingredients.
            </p>
            <div>
              <a
                href="#story"
                className="inline-flex items-center gap-3 px-6 py-3 border border-slate-300 text-[#134e82] rounded-full text-sm font-semibold hover:border-[#134e82] hover:bg-[#134e82] hover:text-white transition-all duration-200 group"
              >
                get the full story
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. "HOW OUR PRODUCTS WORK" SECTION - exact replica of reference design */}
      <section id="how-it-works" className="py-16 md:py-24 px-4 sm:px-6 lg:px-12 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">

          {/* LEFT SIDE: Subtitle, Interactive Tabs, 1-2-3 Steps, Learn More Button */}
          <div className="w-full lg:w-[52%] space-y-8 flex flex-col items-start text-left">

            {/* Header Subtitle */}
            <span className="text-[#134e82] text-sm md:text-base font-extrabold tracking-wide lowercase">
              how our products work
            </span>

            {/* Vertical Stack of Large Interactive Tabs */}
            <div className="flex flex-col items-start space-y-1 sm:space-y-2">
              {howItWorksTabs.map((tab) => {
                const isActive = howItWorksTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setHowItWorksTab(tab.id)}
                    className="relative text-left group cursor-pointer focus:outline-hidden"
                  >
                    <span
                      className={`text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight lowercase block transition-colors duration-200 ${
                        isActive ? 'text-[#134e82]' : 'text-[#8fa3b3] hover:text-[#134e82]/80'
                      }`}
                    >
                      {tab.title}
                    </span>
                    {isActive && (
                      <motion.div
                        layoutId="howItWorksActiveUnderline"
                        className="h-[3px] bg-[#134e82] w-full rounded-full mt-1"
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* 3 Numbered Steps Grid (1, 2, 3) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeHowItWorksData.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="w-full pt-4 space-y-10"
              >
                <div className="grid grid-cols-3 gap-4 sm:gap-6 w-full">
                  {activeHowItWorksData.steps.map((step) => (
                    <div key={step.num} className="flex flex-col items-start space-y-3 pr-1">
                      <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-[#134e82] flex items-center justify-center text-xl md:text-2xl font-extrabold text-[#134e82] shrink-0 bg-white shadow-2xs">
                        {step.num}
                      </div>
                      <p className="text-xs sm:text-sm md:text-base font-bold text-[#134e82] leading-snug">
                        {step.text}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Pill Button: learn more -> */}
                <div className="pt-2">
                  <Link
                    to={activeHowItWorksData.link}
                    className="inline-flex items-center gap-3 px-7 py-3 rounded-full border-2 border-[#134e82] text-[#134e82] font-extrabold text-xs sm:text-sm lowercase hover:bg-[#134e82] hover:text-white transition-all duration-200 shadow-2xs group"
                  >
                    <span>learn more</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

          </div>

          {/* RIGHT SIDE: Large Image Showcase with Rounded Corners matching Reference */}
          <div className="w-full lg:w-[46%] flex justify-center lg:justify-end">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeHowItWorksData.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35 }}
                className="w-full max-w-[560px] aspect-square rounded-[32px] overflow-hidden shadow-sm bg-[#e2f2fa] relative"
              >
                <img
                  src={activeHowItWorksData.image}
                  alt={activeHowItWorksData.alt}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 7. 3 CIRCLE CATEGORY BUBBLES SECTION - exact replica of reference image */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 items-center justify-items-center">
          
          {/* Bubble 1: play */}
          <a href="#products" className="flex flex-col items-center group cursor-pointer">
            <div className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full bg-[#d6f0fd] flex items-center justify-center p-6 shadow-2xs overflow-hidden relative transition-transform duration-300 group-hover:scale-105">
              <img
                src="/product-photos/morning-recovery-lemon.png"
                alt="morning recovery play category"
                className="w-full h-full object-contain mix-blend-multiply scale-110 translate-y-1 transition-transform duration-300 group-hover:scale-115"
              />
            </div>
            <span className="text-3xl sm:text-4xl md:text-[42px] font-semibold text-[#134e82] tracking-tight text-center lowercase mt-6 md:mt-8 group-hover:opacity-80 transition-opacity">
              play
            </span>
          </a>

          {/* Bubble 2: Work */}
          <a href="#products" className="flex flex-col items-center group cursor-pointer">
            <div className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full bg-[#ffdcd0] flex items-center justify-center p-6 shadow-2xs overflow-hidden relative transition-transform duration-300 group-hover:scale-105">
              <img
                src="/product-photos/bubble_work.png"
                alt="liquid focus Work category"
                className="w-full h-full object-contain mix-blend-multiply scale-110 translate-y-1 transition-transform duration-300 group-hover:scale-115"
              />
            </div>
            <span className="text-3xl sm:text-4xl md:text-[42px] font-semibold text-[#134e82] tracking-tight text-center mt-6 md:mt-8 group-hover:opacity-80 transition-opacity">
              Work
            </span>
          </a>

          {/* Bubble 3: sleep */}
          <a href="#products" className="flex flex-col items-center group cursor-pointer">
            <div className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full bg-[#e8dbf0] flex items-center justify-center p-6 shadow-2xs overflow-hidden relative transition-transform duration-300 group-hover:scale-105">
              <img
                src="/product-photos/bubble_sleep.png"
                alt="dream well sleep category"
                className="w-full h-full object-contain mix-blend-multiply scale-110 translate-y-1 transition-transform duration-300 group-hover:scale-115"
              />
            </div>
            <span className="text-3xl sm:text-4xl md:text-[42px] font-semibold text-[#134e82] tracking-tight text-center lowercase mt-6 md:mt-8 group-hover:opacity-80 transition-opacity">
              sleep
            </span>
          </a>

        </div>
      </section>



      {/* 8. "SAVE 15% WITH SUBSCRIBE & SAVE" BANNER - exact replica of reference image */}
      <section className="relative overflow-hidden bg-[#dbecf7] py-16 lg:py-0 min-h-[580px] flex items-center border-t border-blue-100/40">
        {/* Diagonal wave overlay background graphic */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 1440 580" preserveAspectRatio="none" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 340 Q250 200 550 320 Q750 400 950 280 L950 580 L0 580 Z" fill="#c8d8e4" opacity="0.6" />
          </svg>
        </div>

        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center justify-between w-full min-h-[580px] relative z-10 gap-10">

          {/* LEFT: Text Content, 4 Feature Icons, and CTA Button */}
          <div className="w-full lg:w-[50%] py-16 space-y-8 flex flex-col items-start text-left">
            <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-bold text-[#134e82] leading-[1.1] tracking-tight max-w-lg">
              Save 15% with<br />Subscribe &amp; Save
            </h2>

            <p className="text-[#134e82]/90 text-sm md:text-base font-semibold leading-relaxed max-w-md">
              Set up regularly scheduled deliveries to ensure More Labs is always at your side to help you get the most out of life.
            </p>

            {/* 4 Feature icons row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-2 w-full max-w-lg">
              
              {/* Icon 1: Skip or cancel */}
              <div className="flex flex-col items-center gap-2.5 text-center">
                <div className="w-14 h-14 rounded-full border-2 border-[#134e82] flex items-center justify-center bg-transparent shrink-0">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 stroke-[#134e82] fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                    <line x1="9" y1="14" x2="15" y2="20" />
                    <line x1="15" y1="14" x2="9" y2="20" />
                  </svg>
                </div>
                <span className="text-[11px] sm:text-xs font-bold text-[#134e82] leading-tight">
                  Skip or cancel anytime.
                </span>
              </div>

              {/* Icon 2: Free shipping */}
              <div className="flex flex-col items-center gap-2.5 text-center">
                <div className="w-14 h-14 rounded-full border-2 border-[#134e82] flex items-center justify-center bg-transparent shrink-0">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 stroke-[#134e82] fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="1" y="3" width="15" height="13" />
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                </div>
                <span className="text-[11px] sm:text-xs font-bold text-[#134e82] leading-tight">
                  Free shipping every order.
                </span>
              </div>

              {/* Icon 3: Early access */}
              <div className="flex flex-col items-center gap-2.5 text-center">
                <div className="w-14 h-14 rounded-full border-2 border-[#134e82] flex items-center justify-center bg-transparent shrink-0">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 stroke-[#134e82] fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                    <line x1="7" y1="7" x2="7.01" y2="7" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </div>
                <span className="text-[11px] sm:text-xs font-bold text-[#134e82] leading-tight">
                  Early access to deals &amp; drops.
                </span>
              </div>

              {/* Icon 4: 15% OFF */}
              <div className="flex flex-col items-center gap-2.5 text-center">
                <div className="w-14 h-14 rounded-full border-2 border-[#134e82] flex flex-col items-center justify-center bg-transparent shrink-0 select-none">
                  <span className="text-[12px] font-black text-[#134e82] leading-none">15%</span>
                  <span className="text-[8px] font-black text-[#134e82] leading-none mt-0.5 uppercase">OFF</span>
                </div>
                <span className="text-[11px] sm:text-xs font-bold text-[#134e82] leading-tight">
                  Save 15% on every order.
                </span>
              </div>

            </div>

            {/* CTA Button */}
            <div className="pt-2">
              <Link
                to="/product/bamboo-flask"
                className="inline-flex items-center gap-3 px-8 py-3.5 bg-white border-2 border-[#134e82] text-[#134e82] hover:bg-[#134e82] hover:text-white rounded-full text-xs sm:text-sm font-extrabold lowercase transition-all duration-300 shadow-2xs group"
              >
                <span>subscribe &amp; save</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </div>
          </div>

          {/* RIGHT: Product photography on stone platforms */}
          <div className="w-full lg:w-[48%] flex justify-center lg:justify-end">
            <img
              src="/product-photos/subscribe-save-hero.png"
              alt="More Labs bottles on stone platforms"
              className="w-full max-w-[560px] lg:max-w-none lg:w-[620px] object-contain object-center"
            />
          </div>

        </div>
      </section>

      {/* 9. "1,000,000+ CUSTOMERS WORLDWIDE!" REVIEWS SECTION - exact visual replication */}
      <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#f4f6f8] overflow-hidden">
        <div className="max-w-[1400px] mx-auto space-y-12">

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-bold text-[#134e82] text-center tracking-tight">
            1,000,000+ customers worldwide!
          </h2>

          {/* Track of Review Cards */}
          <div className="flex overflow-x-auto gap-8 sm:gap-10 pb-8 pt-12 pr-10 scrollbar-hide snap-x items-stretch">

            {/* Left Summary Box (Deep Navy Blue) */}
            <div className="w-[270px] sm:w-[310px] shrink-0 snap-start bg-[#004878] text-white rounded-[24px] p-8 sm:p-9 flex flex-col justify-between shadow-2xs min-h-[380px]">
              <div className="pt-2">
                <h3 className="text-2xl sm:text-3xl font-normal leading-tight tracking-tight text-white">
                  Don't just take<br />our word for it:
                </h3>
              </div>

              <div className="space-y-4 pt-8 text-white/95">
                <p className="text-xs sm:text-sm font-normal text-white/90">
                  Over 4,500 five star<br />reviews
                </p>
                <div className="space-y-0.5">
                  <p className="text-xs sm:text-sm font-bold text-white">4.9 average</p>
                  <p className="text-[11px] sm:text-xs text-white/80 font-normal">825 reviews</p>
                </div>
              </div>
            </div>

            {/* Review Card 1: Callie (morning recovery) */}
            <div className="w-[290px] sm:w-[320px] shrink-0 snap-start bg-white rounded-[24px] p-7 sm:p-8 flex flex-col justify-between relative shadow-2xs hover:shadow-xs transition-shadow min-h-[380px]">
              {/* Top-Right Avatar Circle Overlay */}
              <div className="absolute -top-8 -right-8 w-22 h-22 sm:w-24 sm:h-24 rounded-full bg-[#d6f0fd] flex items-center justify-center p-3 z-10 select-none pointer-events-none">
                <img src="/product-photos/morning-recovery-lemon.png" alt="morning recovery bottle" className="w-full h-full object-contain mix-blend-multiply scale-110" />
              </div>

              {/* 5 Stars Rating & Quote */}
              <div className="space-y-4 pt-1">
                <div className="flex gap-1.5 text-[#134e82]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" stroke="none" />
                  ))}
                </div>

                <p className="text-xs sm:text-[14px] text-[#134e82] font-semibold leading-relaxed max-w-[250px]">
                  "If you're wondering if this stuff really works, rest assured it does! Pleasant taste, very portable and keeps you from feeling like death the next day!"
                </p>
              </div>

              {/* Footer */}
              <div className="pt-6 flex items-end justify-between text-xs">
                <div>
                  <span className="font-semibold text-[#134e82] block text-xs sm:text-[13px]">Callie</span>
                  <span className="text-slate-400 text-[11px] font-normal lowercase">morning recovery</span>
                </div>
                <Link to="/product/bamboo-flask" className="underline font-bold text-[#134e82] hover:text-blue-600 transition-colors lowercase text-xs">
                  shop now
                </Link>
              </div>
            </div>

            {/* Review Card 2: Jess (liquid focus) */}
            <div className="w-[290px] sm:w-[320px] shrink-0 snap-start bg-white rounded-[24px] p-7 sm:p-8 flex flex-col justify-between relative shadow-2xs hover:shadow-xs transition-shadow min-h-[380px]">
              {/* Top-Right Avatar Circle Overlay */}
              <div className="absolute -top-8 -right-8 w-22 h-22 sm:w-24 sm:h-24 rounded-full bg-[#ffdcd0] flex items-center justify-center p-3 z-10 select-none pointer-events-none">
                <img src="/product-photos/bubble_work.png" alt="liquid focus bottle" className="w-full h-full object-contain mix-blend-multiply scale-110" />
              </div>

              {/* 5 Stars Rating & Quote */}
              <div className="space-y-4 pt-1">
                <div className="flex gap-1.5 text-[#134e82]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" stroke="none" />
                  ))}
                </div>

                <p className="text-xs sm:text-[14px] text-[#134e82] font-semibold leading-relaxed max-w-[250px]">
                  "I purchased the Liquid Focus. It's exactly as others have said, it gives that focus without the crash and jittery feelings. I am hooked."
                </p>
              </div>

              {/* Footer */}
              <div className="pt-6 flex items-end justify-between text-xs">
                <div>
                  <span className="font-semibold text-[#134e82] block text-xs sm:text-[13px]">Jess</span>
                  <span className="text-slate-400 text-[11px] font-normal lowercase">liquid focus</span>
                </div>
                <Link to="/product/bamboo-flask" className="underline font-bold text-[#134e82] hover:text-blue-600 transition-colors lowercase text-xs">
                  shop now
                </Link>
              </div>
            </div>

            {/* Review Card 3: Madison (dream well) */}
            <div className="w-[290px] sm:w-[320px] shrink-0 snap-start bg-white rounded-[24px] p-7 sm:p-8 flex flex-col justify-between relative shadow-2xs hover:shadow-xs transition-shadow min-h-[380px]">
              {/* Top-Right Avatar Circle Overlay */}
              <div className="absolute -top-8 -right-8 w-22 h-22 sm:w-24 sm:h-24 rounded-full bg-[#e8dbf0] flex items-center justify-center p-3 z-10 select-none pointer-events-none">
                <img src="/product-photos/bubble_sleep.png" alt="dream well bottle" className="w-full h-full object-contain mix-blend-multiply scale-110" />
              </div>

              {/* 5 Stars Rating & Quote */}
              <div className="space-y-4 pt-1">
                <div className="flex gap-1.5 text-[#134e82]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" stroke="none" />
                  ))}
                </div>

                <p className="text-xs sm:text-[14px] text-[#134e82] font-semibold leading-relaxed max-w-[250px]">
                  "Truly the best sleep aid out there. I've had severe insomnia for years and have tried many other sleep aids, and nothing compares to dream well."
                </p>
              </div>

              {/* Footer */}
              <div className="pt-6 flex items-end justify-between text-xs">
                <div>
                  <span className="font-semibold text-[#134e82] block text-xs sm:text-[13px]">Madison</span>
                  <span className="text-slate-400 text-[11px] font-normal lowercase">dream well</span>
                </div>
                <Link to="/product/bamboo-flask" className="underline font-bold text-[#134e82] hover:text-blue-600 transition-colors lowercase text-xs">
                  shop now
                </Link>
              </div>
            </div>

            {/* Review Card 4: Jay (morning recovery) */}
            <div className="w-[290px] sm:w-[320px] shrink-0 snap-start bg-white rounded-[24px] p-7 sm:p-8 flex flex-col justify-between relative shadow-2xs hover:shadow-xs transition-shadow min-h-[380px]">
              {/* Top-Right Avatar Circle Overlay */}
              <div className="absolute -top-8 -right-8 w-22 h-22 sm:w-24 sm:h-24 rounded-full bg-[#d6f0fd] flex items-center justify-center p-3 z-10 select-none pointer-events-none">
                <img src="/product-photos/morning-recovery-lemon.png" alt="morning recovery bottle" className="w-full h-full object-contain mix-blend-multiply scale-110" />
              </div>

              {/* 5 Stars Rating & Quote */}
              <div className="space-y-4 pt-1">
                <div className="flex gap-1.5 text-[#134e82]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" stroke="none" />
                  ))}
                </div>

                <p className="text-xs sm:text-[14px] text-[#134e82] font-semibold leading-relaxed max-w-[250px]">
                  "I love this product! Pleasant taste, very portable and keeps me feeling energized and ready for every single day without fail."
                </p>
              </div>

              {/* Footer */}
              <div className="pt-6 flex items-end justify-between text-xs">
                <div>
                  <span className="font-semibold text-[#134e82] block text-xs sm:text-[13px]">Jay</span>
                  <span className="text-slate-400 text-[11px] font-normal lowercase">morning recovery</span>
                </div>
                <Link to="/product/bamboo-flask" className="underline font-bold text-[#134e82] hover:text-blue-600 transition-colors lowercase text-xs">
                  shop now
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 10. "NO FILLERS, NO NONSENSE" & "GET 15% OFF YOUR FIRST ORDER" SECTION - exact replica of reference image */}
      <section className="bg-[#e8f4fa] py-20 md:py-24 px-4 sm:px-6 lg:px-8 border-t border-blue-100/40">
        <div className="max-w-[1300px] mx-auto space-y-12">
          
          {/* Top Heading & Subtitle */}
          <div className="text-center space-y-3">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-bold text-[#134e82] tracking-tight">
              No fillers, no nonsense
            </h2>
            <p className="text-[#134e82]/90 text-sm sm:text-base md:text-[17px] font-semibold max-w-2xl mx-auto leading-relaxed">
              When it comes to quality ingredients that ensure you feel and perform your best, we never compromise or cut corners.
            </p>
          </div>

          {/* 6 Circular Feature Icons Row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 sm:gap-8 pt-4 pb-2 max-w-[1200px] mx-auto">
            
            {/* Icon 1: science backed */}
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full border-2 border-[#134e82] flex items-center justify-center bg-transparent shrink-0">
                <svg viewBox="0 0 24 24" className="w-9 h-9 stroke-[#134e82] fill-none" strokeWidth="1.6">
                  <circle cx="12" cy="12" r="2" fill="#134e82" />
                  <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(0 12 12)" />
                  <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(60 12 12)" />
                  <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(120 12 12)" />
                </svg>
              </div>
              <span className="text-xs sm:text-sm font-extrabold text-[#134e82] leading-tight">
                science<br />backed
              </span>
            </div>

            {/* Icon 2: soy-free */}
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full border-2 border-[#134e82] flex items-center justify-center bg-transparent shrink-0">
                <svg viewBox="0 0 24 24" className="w-9 h-9 stroke-[#134e82] fill-none" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M7.5 14.5C6 13 7 10 9.5 9.5C12 9 14.5 11.5 14 14C13.5 16.5 10.5 17.5 9 16" />
                  <line x1="4" y1="20" x2="20" y2="4" strokeWidth="2" />
                </svg>
              </div>
              <span className="text-xs sm:text-sm font-extrabold text-[#134e82] leading-tight">
                soy-free
              </span>
            </div>

            {/* Icon 3: gluten free */}
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full border-2 border-[#134e82] flex items-center justify-center bg-transparent shrink-0">
                <svg viewBox="0 0 24 24" className="w-9 h-9 stroke-[#134e82] fill-none" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M12 4v16M12 6c-2-2-4-2-4 0s2 2 4 0M12 6c2-2 4-2 4 0s-2 2-4 0M12 11c-2-2-4-2-4 0s2 2 4 0M12 11c2-2 4-2 4 0s-2 2-4 0" />
                  <line x1="4" y1="20" x2="20" y2="4" strokeWidth="2" />
                </svg>
              </div>
              <span className="text-xs sm:text-sm font-extrabold text-[#134e82] leading-tight">
                gluten<br />free
              </span>
            </div>

            {/* Icon 4: natural ingredients */}
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full border-2 border-[#134e82] flex items-center justify-center bg-transparent shrink-0">
                <svg viewBox="0 0 24 24" className="w-9 h-9 stroke-[#134e82] fill-none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 20A9 9 0 0 1 3 12C3 7.5 7.5 3 12 3c0 4.5-4.5 9-9 9" />
                  <path d="M13 20a7 7 0 0 0 7-7c0-3.5-3.5-7-7-7 0 3.5 3.5 7 7 7" />
                </svg>
              </div>
              <span className="text-xs sm:text-sm font-extrabold text-[#134e82] leading-tight">
                natural<br />ingredients
              </span>
            </div>

            {/* Icon 5: vegan */}
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full border-2 border-[#134e82] flex items-center justify-center bg-transparent shrink-0">
                <svg viewBox="0 0 24 24" className="w-9 h-9 stroke-[#134e82] fill-none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21L4 7c0 0 4-2 8 2 4-4 8-2 8-2l-8 14z" />
                  <path d="M12 21V9" />
                </svg>
              </div>
              <span className="text-xs sm:text-sm font-extrabold text-[#134e82] leading-tight">
                vegan
              </span>
            </div>

            {/* Icon 6: non-GMO */}
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full border-2 border-[#134e82] flex items-center justify-center bg-transparent shrink-0">
                <svg viewBox="0 0 24 24" className="w-9 h-9 stroke-[#134e82] fill-none" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M5 5c5 5 9 9 14 14M5 19c5-5 9-9 14-14" />
                  <line x1="8" y1="8" x2="12" y2="8" />
                  <line x1="12" y1="16" x2="16" y2="16" />
                  <line x1="4" y1="20" x2="20" y2="4" strokeWidth="2" />
                </svg>
              </div>
              <span className="text-xs sm:text-sm font-extrabold text-[#134e82] leading-tight">
                non-GMO
              </span>
            </div>

          </div>

        </div>
      </section>

      {/* 11. "GET 15% OFF YOUR FIRST ORDER" NEWSLETTER BANNER - exact replica of reference image */}
      <section className="bg-white py-20 md:py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-100">
        <div className="max-w-[1300px] mx-auto space-y-6 text-center">
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-bold text-[#134e82] tracking-tight">
            Get 15% off your first order
          </h2>
          
          <p className="text-[#134e82]/90 text-sm sm:text-base md:text-[17px] font-semibold max-w-xl mx-auto leading-relaxed">
            Gain early-access to new products and product news by signing up for our newsletter.
          </p>

          <form 
            onSubmit={(e) => {
              e.preventDefault();
              if (newsletterEmail) {
                alert(`Thank you for subscribing with ${newsletterEmail}!`);
                setNewsletterEmail('');
              }
            }}
            className="pt-4 max-w-md mx-auto relative flex items-center justify-center"
          >
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Your email"
              required
              className="w-full px-7 py-3.5 rounded-full border-2 border-[#134e82] text-[#134e82] placeholder:text-[#134e82]/60 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#134e82]/30 pr-12 bg-white"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-transparent flex items-center justify-center text-[#134e82] hover:bg-[#134e82] hover:text-white transition-colors"
              aria-label="Submit email"
            >
              <ChevronRight size={20} className="stroke-[2.5]" />
            </button>
          </form>

        </div>
      </section>
      <section id="reviews" className="bg-[#e8f4fa] py-16 md:py-24 px-4 overflow-hidden relative border-t border-blue-100/50">
        <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 relative">

          {/* LEFT SIDE: 4 Tall Capsule Pill Images (2 top, 2 bottom) */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6 w-full lg:w-[36%] shrink-0">
            {/* Capsule 1 */}
            <div className="h-[220px] sm:h-[280px] md:h-[320px] rounded-full overflow-hidden shadow-sm border-2 border-white/80 group">
              <img
                src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80"
                alt="Community Member"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            {/* Capsule 2 */}
            <div className="h-[220px] sm:h-[280px] md:h-[320px] rounded-full overflow-hidden shadow-sm border-2 border-white/80 group">
              <img
                src="https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=600&q=80"
                alt="Pickifyz Booth"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            {/* Capsule 3 */}
            <div className="h-[220px] sm:h-[280px] md:h-[320px] rounded-full overflow-hidden shadow-sm border-2 border-white/80 group">
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80"
                alt="Poolside Hydration"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            {/* Capsule 4 */}
            <div className="h-[220px] sm:h-[280px] md:h-[320px] rounded-full overflow-hidden shadow-sm border-2 border-white/80 group">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
                alt="Outdoor Festival"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* CENTER: Text Content Block & Pill CTA Button */}
          <div className="w-full lg:w-[28%] text-center py-6 px-2 flex flex-col items-center justify-center space-y-4 my-auto">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#134e82] font-bold text-base md:text-lg underline hover:opacity-80 transition-opacity"
            >
              @morelabs
            </a>

            <h2 className="text-4xl md:text-5xl lg:text-[52px] font-extrabold text-[#134e82] leading-[1.1] tracking-tight">
              Let's get social
            </h2>

            <p className="text-[#134e82]/85 text-sm md:text-base font-semibold max-w-xs leading-relaxed pt-1">
              Stay in the loop and connect with us on your favorite social platforms.
            </p>

            <div className="pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3 bg-white border border-[#134e82] text-[#134e82] hover:bg-[#134e82] hover:text-white rounded-full text-xs font-bold lowercase tracking-wider transition-all duration-300 shadow-2xs hover:shadow-md group"
              >
                <span>follow us</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* RIGHT SIDE: 4 Tall Capsule Pill Images (2 top, 2 bottom) */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6 w-full lg:w-[36%] shrink-0">
            {/* Capsule 5 */}
            <div className="h-[220px] sm:h-[280px] md:h-[320px] rounded-full overflow-hidden shadow-sm border-2 border-white/80 group">
              <img
                src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80"
                alt="Outdoor Refreshment"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            {/* Capsule 6 */}
            <div className="h-[220px] sm:h-[280px] md:h-[320px] rounded-full overflow-hidden shadow-sm border-2 border-white/80 group">
              <img
                src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=80"
                alt="Garden Party"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            {/* Capsule 7 */}
            <div className="h-[220px] sm:h-[280px] md:h-[320px] rounded-full overflow-hidden shadow-sm border-2 border-white/80 group">
              <img
                src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80"
                alt="Product Experience"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            {/* Capsule 8 */}
            <div className="h-[220px] sm:h-[280px] md:h-[320px] rounded-full overflow-hidden shadow-sm border-2 border-white/80 group">
              <img
                src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80"
                alt="Sunny Atmosphere"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

        </div>
      </section>



      {/* Floating Action Buttons at bottom right matching reference screenshot */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3">
        {/* Scroll to Top Circle Button */}
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="bg-[#004B7A] text-white w-11 h-11 rounded-full flex items-center justify-center shadow-lg hover:bg-[#003658] hover:scale-110 transition-all"
            aria-label="Scroll to top"
          >
            <ChevronUp size={22} className="stroke-[2.5]" />
          </motion.button>
        )}

        {/* Accessibility Icon Circle Button */}
        <button
          onClick={() => alert("Accessibility features: High contrast, screen-reader mode, and font scaling enabled.")}
          className="bg-[#1a73e8] text-white w-11 h-11 rounded-full flex items-center justify-center shadow-lg hover:bg-blue-600 hover:scale-110 transition-all"
          aria-label="Accessibility options"
        >
          <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
            <path d="M12 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 7h-6v13h-2v-6h-2v6H9V9H3V7h18v2z" />
          </svg>
        </button>
      </div>

    </div>
  );
}
