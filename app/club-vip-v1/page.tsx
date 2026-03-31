"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

// --- LUXURY MENU DATA ---
const menuCategories = ["VIP Bottle Service", "Signature Cocktails", "Fine Cigars", "Gourmet Tapas"];

const menuData = [
  // BOTTLE SERVICE
  {
    id: 1,
    category: "VIP Bottle Service",
    name: "Dom Pérignon Luminous",
    desc: "Vintage 2012. Served with signature sparkler presentation.",
    price: "₹45,000",
    image: "https://images.unsplash.com/photo-1595914041764-59cb4a59d816?w=600&auto=format&fit=crop&q=80",
    badge: "Reserve"
  },
  {
    id: 2,
    category: "VIP Bottle Service",
    name: "Clase Azul Reposado",
    desc: "100% Blue Agave, presented in the iconic hand-painted ceramic decanter.",
    price: "₹55,000",
    image: "https://images.unsplash.com/photo-1516535794938-6063878f08cc?w=600&auto=format&fit=crop&q=80",
  },
  
  // COCKTAILS
  {
    id: 3,
    category: "Signature Cocktails",
    name: "The Velvet Smoked Old Fashioned",
    desc: "Woodford Reserve, Madagascar vanilla bitters, presented in a hickory smoke cloche.",
    price: "₹1,800",
    image: "https://images.unsplash.com/photo-1603569283847-aa295f0d016a?w=600&auto=format&fit=crop&q=80",
    badge: "Signature"
  },
  {
    id: 4,
    category: "Signature Cocktails",
    name: "Midnight Martini",
    desc: "Belvedere vodka, fresh espresso, Kahlúa, finished with 24k gold leaf dust.",
    price: "₹1,200",
    image: "https://images.unsplash.com/photo-1625904835711-cbddfa9bb414?w=600&auto=format&fit=crop&q=80",
  },

  // CIGARS
  {
    id: 5,
    category: "Fine Cigars",
    name: "Cohiba Siglo VI",
    desc: "Flawless construction. Rich, creamy notes of leather and espresso.",
    price: "₹8,500",
    image: "https://images.unsplash.com/photo-1611078711463-54942b0c1e5d?w=600&auto=format&fit=crop&q=80",
  },

  // TAPAS
  {
    id: 6,
    category: "Gourmet Tapas",
    name: "Wagyu & Truffle Sliders",
    desc: "Twin A5 Wagyu patties, black truffle aioli, aged gruyère on toasted brioche.",
    price: "₹2,800",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80",
  }
];

export default function ClassicLuxuryMenu() {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0]);
  const filteredItems = menuData.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-[#D4AF37]/30 pb-20">
      
      {/* --- HERO HEADER --- */}
      <div className="relative h-[35vh] sm:h-[45vh] w-full flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1600&auto=format&fit=crop&q=80"
            alt="Club Lounge"
            fill
            className="object-cover opacity-20"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/10 via-[#0a0a0a]/60 to-[#0a0a0a]" />
        </div>
        
        <div className="relative z-10 text-center px-4 mt-8">
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-serif tracking-[0.15em] uppercase text-[#D4AF37] mb-4"
          >
            The Onyx
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex items-center justify-center gap-4 text-xs sm:text-sm tracking-[0.3em] uppercase text-gray-400"
          >
            <span className="w-8 h-[1px] bg-[#D4AF37]/50"></span>
            VIP Lounge
            <span className="w-8 h-[1px] bg-[#D4AF37]/50"></span>
          </motion.div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-20">
        
        {/* --- STICKY CATEGORY NAVIGATION --- */}
        <div className="sticky top-0 z-30 bg-[#0a0a0a]/90 backdrop-blur-md pt-4 pb-4 mb-8 border-b border-white/10">
          <div className="flex overflow-x-auto no-scrollbar gap-6 sm:gap-10 pb-2">
            {menuCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="relative whitespace-nowrap pb-2 font-serif text-sm sm:text-base tracking-wider uppercase transition-colors duration-300"
              >
                <span className={activeCategory === cat ? "text-[#D4AF37]" : "text-gray-500 hover:text-gray-300"}>
                  {cat}
                </span>
                {activeCategory === cat && (
                  <motion.div 
                    layoutId="gold-underline"
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#D4AF37]"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* --- MENU LIST (CLASSIC CARD STYLE) --- */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col gap-8 sm:gap-10"
          >
            {filteredItems.map((item) => (
              <div 
                key={item.id} 
                className="group flex flex-col sm:flex-row gap-5 sm:gap-8 items-start sm:items-center p-4 sm:p-0 rounded-2xl sm:rounded-none bg-[#111] sm:bg-transparent border border-white/5 sm:border-none"
              >
                
                {/* Image Section */}
                <div className="relative w-full sm:w-32 h-48 sm:h-32 rounded-xl overflow-hidden shrink-0 border border-white/10 shadow-2xl">
                  <Image 
                    src={item.image} 
                    alt={item.name} 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  {item.badge && (
                    <div className="absolute top-2 left-2 bg-[#D4AF37] text-black text-[9px] font-bold tracking-widest uppercase px-2 py-1 rounded-sm">
                      {item.badge}
                    </div>
                  )}
                </div>

                {/* Text & Price Section */}
                <div className="flex-1 w-full">
                  
                  {/* Desktop Layout: Name ..... Price */}
                  <div className="hidden sm:flex justify-between items-baseline mb-2">
                    <h3 className="text-xl md:text-2xl font-serif text-white tracking-wide group-hover:text-[#D4AF37] transition-colors">
                      {item.name}
                    </h3>
                    <div className="flex-1 border-b-[1.5px] border-dotted border-gray-700 mx-4 relative top-[-6px]"></div>
                    <span className="text-xl md:text-2xl font-serif text-[#D4AF37] shrink-0">
                      {item.price}
                    </span>
                  </div>

                  {/* Mobile Layout: Stacked Name & Price */}
                  <div className="flex sm:hidden justify-between items-start mb-2 gap-4">
                    <h3 className="text-xl font-serif text-white tracking-wide leading-tight">
                      {item.name}
                    </h3>
                    <span className="text-lg font-serif text-[#D4AF37] shrink-0">
                      {item.price}
                    </span>
                  </div>
                  
                  {/* Description */}
                  <p className="text-gray-400 text-sm md:text-base font-light leading-relaxed max-w-xl">
                    {item.desc}
                  </p>
                </div>

              </div>
            ))}
          </motion.div>
        </AnimatePresence>

      </div>
    </div>
  );
}