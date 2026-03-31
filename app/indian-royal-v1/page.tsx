"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import NextImage from "next/image";
import { Crown, Sparkles, Languages, Info, X } from "lucide-react";

// --- ROYAL INDIAN MENU DATA ---
const categories = ["SHURUAAT", "TANDOOR", "KHAAS MAIN", "MEETHA"];

const menuData = [
  { id: 1, category: "SHURUAAT", name: "Saffron Malai Paneer Tikka", nameHi: "केसर मलाई पनीर टिक्का", desc: "Cottage cheese marinated in rich saffron, clotted cream, and cardamom, smoked in a clay oven.", price: "₹850", image: "https://images.unsplash.com/photo-1599487405702-3e28ff0e1187?w=600" },
  { id: 2, category: "TANDOOR", name: "Royal Sikandari Raan", nameHi: "शाही सिकंदरी रान", desc: "Whole baby lamb leg slow-roasted for 12 hours with dark Awadhi spices and rose petals.", price: "₹3,200", image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=600" },
  { id: 3, category: "KHAAS MAIN", name: "Dal Darbar (24-Hour)", nameHi: "दाल दरबार", desc: "Black lentils simmered overnight on wood-fire, finished with churned white butter and fenugreek.", price: "₹750", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600" },
  { id: 4, category: "KHAAS MAIN", name: "Nawabi Murgh Makhani", nameHi: "नवाबी मुर्ग मखनी", desc: "Pulled tandoori chicken in a luscious, velvety tomato and cashew gravy, kissed with smoke.", price: "₹1,100", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600" },
  { id: 5, category: "MEETHA", name: "Gold Leaf Gulab Jamun", nameHi: "स्वर्ण गुलाब जामुन", desc: "Warm khoya dumplings stuffed with pistachio, dipped in rose syrup, enveloped in 24k edible gold.", price: "₹900", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600" }
];

export default function RoyalDarbarMenu() {
  const [activeCategory, setActiveCategory] = useState("KHAAS MAIN");
  const [selectedItem, setSelectedItem] = useState<any | null>(null);
  const [showHindi, setShowHindi] = useState(false);

  const filteredItems = menuData.filter(item => item.category === activeCategory);

  return (
    <div className="relative min-h-screen font-sans selection:bg-[#D4AF37]/30 pb-32 bg-black">
      
      {/* 🏛️ EMERALD & GOLD TYPOGRAPHY */}
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Lato:wght@300;400;700&family=Tiro+Devanagari+Hindi:ital@0;1&display=swap');
        .font-royal { font-family: 'Cinzel', serif; }
        .font-sans { font-family: 'Lato', sans-serif; }
        .font-hindi { font-family: 'Tiro Devanagari Hindi', serif; }
      `}} />

      {/* =========================================
          🎬 THE CINEMATIC VIDEO BACKGROUND
      ========================================= */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        {/* The Video Element */}
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105"
        >
          <source src="/videos/royal-bg.mp4" type="video/mp4" />
          {/* Fallback color if video fails to load */}
        </video>

        {/* The Gradient Overlays: Makes sure text is readable! */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-[#041a10]/70 to-black/90 z-10" />
        {/* Subtle Gold Vignette on the edges */}
        <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(0,0,0,1)] z-20" />
      </div>

      {/* =========================================
          👑 FOREGROUND CONTENT
      ========================================= */}
      <div className="relative z-30">
        
        {/* Header Section */}
        <div className="pt-20 pb-16 px-4 text-center">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-center mb-6">
            <Crown size={40} className="text-[#D4AF37]" strokeWidth={1.5} />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-royal font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728] tracking-widest uppercase mb-4 drop-shadow-2xl"
          >
            Royal Darbar
          </motion.h1>
          <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mb-6" />
          
          {/* Language Toggle */}
          <button 
            onClick={() => setShowHindi(!showHindi)}
            className="inline-flex items-center gap-2 border border-[#D4AF37]/30 bg-black/50 backdrop-blur-md px-4 py-2 rounded-full text-[#D4AF37] text-xs uppercase tracking-widest hover:bg-[#D4AF37]/10 transition-colors"
          >
            <Languages size={14} />
            {showHindi ? "Switch to English" : "हिंदी में देखें"}
          </button>
        </div>

        {/* Category Navigation */}
        <div className="max-w-6xl mx-auto px-4 mb-16">
          <div className="flex justify-center overflow-x-auto no-scrollbar py-4">
            <div className="flex gap-4 sm:gap-8 border-b border-white/10 pb-4 px-4">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative font-royal text-sm sm:text-base tracking-[0.2em] uppercase transition-all duration-300 whitespace-nowrap ${
                    activeCategory === cat ? "text-[#D4AF37] font-bold" : "text-gray-500 hover:text-gray-300"
                  }`}
                >
                  {cat}
                  {activeCategory === cat && (
                    <motion.div layoutId="royalLine" className="absolute -bottom-[17px] left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* The Emerald Menu Grid */}
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <AnimatePresence mode="wait">
              {filteredItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  onClick={() => setSelectedItem(item)}
                  className="group relative flex items-center gap-6 p-4 rounded-xl bg-gradient-to-br from-[#02110a]/80 to-black/80 border border-[#D4AF37]/10 backdrop-blur-md hover:border-[#D4AF37]/40 transition-all cursor-pointer shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                >
                  {/* Decorative corner accents */}
                  <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#D4AF37]/30 rounded-tl-lg" />
                  <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#D4AF37]/30 rounded-br-lg" />

                  {/* Image */}
                  <div className="relative w-28 h-28 rounded-full overflow-hidden shrink-0 border-2 border-[#D4AF37]/20 shadow-[0_0_15px_rgba(212,175,55,0.1)] p-1">
                    <div className="relative w-full h-full rounded-full overflow-hidden">
                      <NextImage src={item.image} alt={item.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 py-2 pr-2">
                    <h3 className={`text-xl text-[#F9F6EE] group-hover:text-[#D4AF37] transition-colors mb-1 ${showHindi ? 'font-hindi text-2xl tracking-normal' : 'font-royal tracking-wide'}`}>
                      {showHindi ? item.nameHi : item.name}
                    </h3>
                    <p className="text-gray-400 text-xs font-sans leading-relaxed line-clamp-2 mb-3">
                      {item.desc}
                    </p>
                    <div className="font-sans font-bold text-lg text-[#D4AF37]">
                      {item.price}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* =========================================
          🔍 THE ROYAL DETAIL MODAL
      ========================================= */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-gradient-to-b from-[#041a10] to-black border border-[#D4AF37]/30 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(212,175,55,0.15)] relative"
            >
              {/* Elegant Close Button */}
              <button onClick={() => setSelectedItem(null)} className="absolute top-4 right-4 z-20 text-white/50 hover:text-[#D4AF37] transition-colors">
                <X size={24} strokeWidth={1} />
              </button>
              
              <div className="relative h-72 w-full">
                <NextImage src={selectedItem.image} alt={selectedItem.name} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041a10] via-transparent to-transparent" />
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
                  <Sparkles className="text-[#D4AF37] opacity-50" size={24} />
                </div>
              </div>

              <div className="p-8 md:p-12 text-center">
                <span className="text-[#D4AF37] text-[10px] font-sans font-bold tracking-[0.3em] uppercase mb-4 block">
                  {selectedItem.category}
                </span>
                
                <h2 className={`text-4xl text-[#F9F6EE] mb-2 ${showHindi ? 'font-hindi text-5xl tracking-normal' : 'font-royal tracking-wide'}`}>
                  {showHindi ? selectedItem.nameHi : selectedItem.name}
                </h2>
                
                <div className="w-12 h-[1px] bg-[#D4AF37]/50 mx-auto mb-6" />
                
                <p className="text-gray-300 font-sans text-sm leading-relaxed mb-8 max-w-md mx-auto">
                  {selectedItem.desc}
                </p>
                
                <div className="font-royal text-3xl text-[#D4AF37] mb-8">
                  {selectedItem.price}
                </div>
                
                <button className="bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728] text-black px-12 py-3 rounded-full font-sans font-bold text-xs uppercase tracking-widest hover:scale-105 transition-transform">
                  Request to Order
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}