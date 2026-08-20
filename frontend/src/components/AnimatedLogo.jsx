import React from 'react';
import { motion } from 'framer-motion';

export default function AnimatedLogo({ className = "h-8 md:h-10" }) {
  return (
    <motion.div 
      className={`flex items-center cursor-pointer select-none group py-1 ${className}`}
      whileHover={{ scale: 1.04 }}
      transition={{ type: "spring", stiffness: 300, damping: 15 }}
    >
      <div className="relative flex items-center">
        <svg 
          viewBox="0 0 200 60" 
          className="h-10 md:h-12 w-auto overflow-visible"
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Main 'more' Text */}
          <text 
            x="4" 
            y="44" 
            fill="#134e82" 
            fontFamily="Inter, system-ui, -apple-system, sans-serif" 
            fontWeight="900" 
            fontSize="48" 
            letterSpacing="-2"
          >
            more
          </text>

          {/* 3 Animated Dots above 're' */}
          <g transform="translate(100, 8)">
            <motion.circle 
              cx="0" cy="8" r="3.5" fill="#134e82"
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, delay: 0 }}
            />
            <motion.circle 
              cx="10" cy="4" r="3.5" fill="#134e82"
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, delay: 0.2 }}
            />
            <motion.circle 
              cx="20" cy="8" r="3.5" fill="#134e82"
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, delay: 0.4 }}
            />
          </g>

          {/* LABS Pill Box Badge */}
          <rect x="132" y="16" width="56" height="26" rx="13" fill="#134e82" />
          <text 
            x="143" 
            y="34" 
            fill="#ffffff" 
            fontFamily="Inter, system-ui, -apple-system, sans-serif" 
            fontWeight="800" 
            fontSize="14" 
            letterSpacing="0.5"
          >
            LABS
          </text>

          {/* Registered symbol */}
          <circle cx="193" cy="18" r="4" stroke="#134e82" strokeWidth="1" fill="none" />
          <text x="191" y="21" fill="#134e82" fontFamily="sans-serif" fontSize="7" fontWeight="bold">R</text>
        </svg>
      </div>
    </motion.div>
  );
}

