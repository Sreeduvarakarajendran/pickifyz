import React, { createContext, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Sparkles, RefreshCw } from 'lucide-react';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import pickLogo from './assets/pick_logo.png';
import { PRODUCTS } from './data/products';

export const AppContext = createContext();

export default function App() {
  const [cart, setCart] = useState([
    {
      id: "bamboo-flask",
      name: "bamboo thermal flask",
      variant: "Natural Bamboo",
      pack: "6 Pack",
      price: 25.00,
      image: "/product-photos/bamboo-flask-1.jpg",
      quantity: 1,
      isSubscription: true,
      frequency: "Delivery every 30 days"
    }
  ]);

  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(item => 
        item.id === product.id && 
        item.variant === product.variant && 
        item.pack === product.pack
      );
      if (exists) {
        return prev.map(item => 
          (item.id === product.id && item.variant === product.variant && item.pack === product.pack)
            ? { ...item, quantity: item.quantity + product.quantity } 
            : item
        );
      }
      return [...prev, product];
    });
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Track scroll to make navbar transparent when scrolling past top
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AppContext.Provider value={{ cart, setCart, addToCart, isCartOpen, setIsCartOpen, products: PRODUCTS }}>
      <Router>
        <div className="min-h-screen flex flex-col font-sans text-slate-800 bg-white">
          
          {/* Top Announcement Ticker Bar matching More Labs */}
          <div className="bg-[#134e82] text-white text-xs md:text-sm font-bold tracking-wide py-2 overflow-hidden border-b border-blue-900/20">
            <div className="animate-marquee whitespace-nowrap flex items-center justify-around space-x-14">
              <span className="flex items-center gap-2">
                <Sparkles size={14} className="text-yellow-300" /> Free shipping on all orders over $50! <a href="#products" className="underline font-bold hover:text-cyan-200">Shop Now</a>
              </span>
              <span className="flex items-center gap-2">
                <RefreshCw size={14} className="text-emerald-300" /> Meet Your New Favorite Eco Companion
              </span>
              <span className="flex items-center gap-2">
                <Sparkles size={14} className="text-yellow-300" /> 100% Handcrafted & Plastic-Free
              </span>
              <span className="flex items-center gap-2">
                <Sparkles size={14} className="text-yellow-300" /> Free shipping on all orders over $50! <a href="#products" className="underline font-bold hover:text-cyan-200">Shop Now</a>
              </span>
            </div>
          </div>

          {/* Sticky Header - solid white at top, becomes transparent glass when scrolling */}
          <header
            className={`sticky top-0 z-50 px-4 sm:px-8 lg:px-12 py-3 transition-all duration-300 ${
              scrolled
                ? 'bg-white/20 backdrop-blur-xl border-b border-white/10 shadow-none'
                : 'bg-white/95 backdrop-blur-md border-b border-blue-100/40 shadow-xs'
            }`}
          >
            <div className="max-w-[1400px] mx-auto grid grid-cols-12 items-center">
              
              {/* Left Navigation Links (4 columns) */}
              <nav className={`col-span-4 hidden lg:flex items-center space-x-7 md:space-x-10 text-sm font-extrabold tracking-wide lowercase transition-colors duration-300 ${scrolled ? 'text-[#134e82]' : 'text-[#134e82]'}`}>
                <a href="#products" className="hover:opacity-70 transition-opacity">shop</a>
                <Link to="/product/bamboo-flask" className="hover:opacity-70 transition-opacity">subscribe</Link>
                <a href="#about" className="hover:opacity-70 transition-opacity">learn</a>
                <a href="#blog" className="hover:opacity-70 transition-opacity">blog</a>
              </nav>

              {/* Center Logo (4 columns - dead centered) */}
              <div className="col-span-12 lg:col-span-4 flex items-center justify-center">
                <Link to="/" className="flex items-center justify-center py-0.5">
                  <img
                    src={pickLogo}
                    alt="Pickifyz Logo"
                    className="h-10 md:h-12 w-auto object-contain scale-[1.6] transform-gpu"
                  />
                </Link>
              </div>

              {/* Right Navigation Links (4 columns - right aligned) */}
              <div className={`col-span-4 hidden lg:flex items-center justify-end space-x-6 md:space-x-8 text-sm font-extrabold tracking-wide lowercase transition-colors duration-300 ${scrolled ? 'text-[#134e82]' : 'text-[#134e82]'}`}>
                <Link to="/checkout" className="hover:opacity-70 transition-opacity">guarantee</Link>
                <a href="#store" className="hover:opacity-70 transition-opacity">find a store</a>
                <a href="#account" className="hover:opacity-70 transition-opacity">account</a>
                
                {/* Cart button - matches reference: "cart" text + cart icon + cyan badge */}
                <button
                  onClick={() => setIsCartOpen(true)}
                  className="flex items-center gap-2 hover:opacity-70 transition-opacity group"
                  aria-label="Open cart"
                >
                  <span className="font-extrabold tracking-wide lowercase">cart</span>
                  {/* Cart icon + badge wrapper */}
                  <span className="relative inline-flex">
                    {/* Shopping cart SVG icon matching reference */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="26"
                      height="26"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#134e82"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="group-hover:scale-105 transition-transform"
                    >
                      <circle cx="9" cy="21" r="1.2" fill="#134e82" stroke="none"/>
                      <circle cx="20" cy="21" r="1.2" fill="#134e82" stroke="none"/>
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                    </svg>
                    {/* Cyan count badge overlapping top-right of cart icon */}
                    {cartCount > 0 && (
                      <span className="absolute -top-1.5 -right-2 bg-[#1a9fd4] text-white text-[10px] font-black min-w-[18px] h-[18px] rounded-full flex items-center justify-center px-0.5 leading-none border-2 border-white shadow-sm">
                        {cartCount}
                      </span>
                    )}
                  </span>
                </button>
              </div>

            </div>
          </header>

          {/* Main Route Content */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/products/:id" element={<ProductDetail />} />
              <Route path="/products" element={<Home />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
          </main>

          {/* Slide Out Cart Drawer */}
          <CartDrawer 
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            cart={cart}
            setCart={setCart}
          />

          {/* Replicated Footer matching reference image */}
          <Footer />

        </div>
      </Router>
    </AppContext.Provider>
  );
}
