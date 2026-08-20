import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import pickLogo from '../assets/pick_logo.png';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#004b79] text-white pt-16 pb-12 px-6 sm:px-10 lg:px-16 font-sans relative overflow-hidden">
      <div className="max-w-[1380px] mx-auto">
        
        {/* Main Columns Flex/Grid Layout matching reference screenshot exactly */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-10 lg:gap-6 pb-16">
          
          {/* Column 1: Logo & FDA Disclaimers (~24% width) */}
          <div className="w-full lg:w-[24%] shrink-0 space-y-6">
            <Link to="/" className="inline-block group">
              <img
                src={pickLogo}
                alt="Pickifyz Logo"
                className="h-12 sm:h-14 lg:h-16 w-auto object-contain brightness-0 invert transition-transform duration-200 group-hover:scale-105"
              />
            </Link>
            
            <div className="space-y-4 text-[11px] sm:text-[11.5px] text-white/85 leading-[1.55] font-normal max-w-[275px]">
              <p>
                *The statements on this website have not been evaluated by the Food and Drug Administration (FDA). These products are not intended to diagnose, treat, cure or prevent any disease.
              </p>
              <p>
                **In a randomized, double-blind, placebo-controlled study, users of Morning Recovery felt up to 80% better than those without Morning Recovery across various symptoms, including headache, heart-pounding, concentration problems, and clumsiness. For details please go to our clinical study report. This product will not prevent intoxication nor enhance sobriety. Please celebrate and recover responsibly.
              </p>
            </div>
          </div>

          {/* Column 2: more labs (~12% width) */}
          <div className="w-full sm:w-1/2 md:w-1/4 lg:w-[12%] space-y-4 pt-1">
            <h4 className="font-bold text-base text-white lowercase tracking-tight">more labs</h4>
            <ul className="space-y-2.5 text-xs sm:text-[13px] text-white/90 font-normal lowercase leading-snug">
              <li><a href="#about" className="hover:text-white/70 transition-colors">about us</a></li>
              <li><a href="#ingredients" className="hover:text-white/70 transition-colors">ingredients</a></li>
              <li><a href="#reviews" className="hover:text-white/70 transition-colors">reviews</a></li>
              <li><a href="#press" className="hover:text-white/70 transition-colors">press</a></li>
              <li><a href="#blog" className="hover:text-white/70 transition-colors">blog</a></li>
            </ul>
          </div>

          {/* Column 3: shop (~16% width) */}
          <div className="w-full sm:w-1/2 md:w-1/4 lg:w-[16%] space-y-4 pt-1">
            <h4 className="font-bold text-base text-white lowercase tracking-tight">shop</h4>
            <ul className="space-y-2.5 text-xs sm:text-[13px] text-white/90 font-normal lowercase leading-snug">
              <li><a href="#products" className="hover:text-white/70 transition-colors">all products</a></li>
              <li><Link to="/product/bamboo-flask" className="hover:text-white/70 transition-colors">morning recovery</Link></li>
              <li><Link to="/product/bamboo-flask" className="hover:text-white/70 transition-colors">pre-alcohol drink</Link></li>
              <li><Link to="/product/bamboo-toothbrush-pack" className="hover:text-white/70 transition-colors">liquid focus</Link></li>
              <li><Link to="/product/cane-weave-spice-box" className="hover:text-white/70 transition-colors">dream well</Link></li>
              <li><Link to="/product/coconut-coir-scrub" className="hover:text-white/70 transition-colors">lifehack pack</Link></li>
              <li><a href="#products" className="hover:text-white/70 transition-colors">shop wellness collections</a></li>
            </ul>
          </div>

          {/* Column 4: support (~14% width) */}
          <div className="w-full sm:w-1/2 md:w-1/4 lg:w-[14%] space-y-4 pt-1">
            <h4 className="font-bold text-base text-white lowercase tracking-tight">support</h4>
            <ul className="space-y-2.5 text-xs sm:text-[13px] text-white/90 font-normal lowercase leading-snug">
              <li><a href="#faqs" className="hover:text-white/70 transition-colors">faqs</a></li>
              <li><a href="#contact" className="hover:text-white/70 transition-colors">contact us</a></li>
              <li><Link to="/checkout" className="hover:text-white/70 transition-colors">refund policy</Link></li>
              <li><a href="#account" className="hover:text-white/70 transition-colors">my account</a></li>
              <li><a href="#wholesale" className="hover:text-white/70 transition-colors">wholesale</a></li>
              <li><a href="#distributors" className="hover:text-white/70 transition-colors">distributors</a></li>
            </ul>
          </div>

          {/* Column 5: benefits & legal (~12% width) */}
          <div className="w-full sm:w-1/2 md:w-1/4 lg:w-[12%] space-y-6 pt-1">
            <div className="space-y-4">
              <h4 className="font-bold text-base text-white lowercase tracking-tight">benefits</h4>
              <ul className="space-y-2.5 text-xs sm:text-[13px] text-white/90 font-normal lowercase leading-snug">
                <li><a href="#refer" className="hover:text-white/70 transition-colors">refer a friend</a></li>
                <li><a href="#affiliate" className="hover:text-white/70 transition-colors">affiliate program</a></li>
              </ul>
            </div>

            <div className="space-y-4 pt-2">
              <h4 className="font-bold text-base text-white lowercase tracking-tight">legal</h4>
              <ul className="space-y-2.5 text-xs sm:text-[13px] text-white/90 font-normal lowercase leading-snug">
                <li><a href="#privacy" className="hover:text-white/70 transition-colors">privacy</a></li>
                <li><a href="#terms" className="hover:text-white/70 transition-colors">terms</a></li>
              </ul>
            </div>
          </div>

          {/* Column 6: Newsletter Sign Up Box (~22% width on far right) */}
          <div className="w-full lg:w-[22%] shrink-0 space-y-6">
            <h3 className="text-3xl sm:text-[36px] font-normal leading-[1.12] text-white tracking-tight">
              Get 15% off<br />your first<br />order
            </h3>

            <form onSubmit={handleSubmit} className="relative w-full max-w-[280px]">
              <div className="relative flex items-center">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  required
                  className="w-full bg-[#004b79] text-white text-xs sm:text-sm placeholder-white/80 border border-white rounded-full py-3.5 pl-5 pr-10 outline-none focus:ring-2 focus:ring-white/40 transition-all"
                />
                <button
                  type="submit"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white hover:translate-x-1 transition-transform p-1 cursor-pointer"
                  aria-label="Submit email"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </button>
              </div>
              {subscribed && (
                <p className="text-xs text-emerald-300 mt-1.5 font-medium">Thank you for subscribing!</p>
              )}
            </form>
          </div>

        </div>

        {/* Social Icons Centered Row */}
        <div className="flex justify-center items-center gap-4 pt-6 pb-4">
          {/* Facebook */}
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#004b79] hover:scale-110 transition-transform shadow-xs"
            aria-label="Facebook"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
            </svg>
          </a>

          {/* Twitter / X */}
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#004b79] hover:scale-110 transition-transform shadow-xs"
            aria-label="Twitter"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
            </svg>
          </a>

          {/* Instagram */}
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#004b79] hover:scale-110 transition-transform shadow-xs"
            aria-label="Instagram"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
        </div>

        {/* Bottom Copyright Text */}
        <div className="text-center pt-1 text-xs text-white/90 font-normal tracking-wide">
          <p>© 2026, More Labs. Site by Mint Lane.</p>
        </div>

      </div>

      {/* Blue Circular Accessibility Icon (Bottom Right Corner) */}
      <button
        onClick={() => alert('Accessibility options')}
        className="fixed bottom-5 right-5 w-11 h-11 rounded-full bg-[#1877f2] text-white flex items-center justify-center shadow-lg z-50 hover:scale-105 transition-transform border-2 border-white/20 cursor-pointer"
        aria-label="Accessibility options"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="4" r="2"/>
          <path d="M19 13h-4v8h-2v-6h-2v6H9v-8H5v-2h14v2z"/>
        </svg>
      </button>
    </footer>
  );
}
