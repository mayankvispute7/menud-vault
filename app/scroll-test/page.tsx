"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import NextImage from "next/image";
import { Wine, GlassWater, ChefHat, Flame, X } from "lucide-react";

// --- FULL PREMIUM MENU DATA ---
const categories = ["BOTTLE SERVICE", "COCKTAILS", "GOURMET BITES", "CIGARS"];

const menuData = [
  { id: 1, category: "COCKTAILS", name: "Midnight Espresso Martini", desc: "Dark roast espresso, vodka, Kahlúa, finished with gold leaf.", price: "₹1,500", image: "https://images.unsplash.com/photo-1610885924756-02352dc0b6bd?w=600&auto=format&fit=crop&q=80" },
  { id: 2, category: "COCKTAILS", name: "The Smoked Onyx", desc: "Aged Bourbon, Hickory Smoke, Orange Oil, served over a crystal sphere.", price: "₹2,500", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&auto=format&fit=crop&q=80" },
  { id: 3, category: "COCKTAILS", name: "Neon Sapphire", desc: "Empress Gin, Elderflower, Edible Silver dust.", price: "₹1,800", image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=600&auto=format&fit=crop&q=80" },
  
  { id: 4, category: "GOURMET BITES", name: "A5 Wagyu Sliders", desc: "Twin patties with aged gruyère and black truffle aioli.", price: "₹2,800", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80" },
  { id: 5, category: "GOURMET BITES", name: "Truffle Caviar Blinis", desc: "Beluga caviar, whipped crème fraîche, shaved black truffle.", price: "₹4,800", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&auto=format&fit=crop&q=80" },
  
  { id: 6, category: "CIGARS", name: "Cohiba Siglo VI", desc: "Rich, creamy, and complex. The ultimate Cuban experience.", price: "₹8,500", image: "https://images.unsplash.com/photo-1611078711463-54942b0c1e5d?w=600&auto=format&fit=crop&q=80" },
  
  { id: 7, category: "BOTTLE SERVICE", name: "Dom Pérignon Vintage 2012", desc: "Served with sparklers and our signature VIP presentation.", price: "₹45,000", image: "https://images.unsplash.com/photo-1595914041764-59cb4a59d816?w=600&auto=format&fit=crop&q=80" }
];

export default function ScrollAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const frameCount = 40; 
  
  const [activeCategory, setActiveCategory] = useState("COCKTAILS");
  // State to track which item is clicked for the pop-up modal
  const [selectedItem, setSelectedItem] = useState<any | null>(null);

  const currentFrame = (index: number) => 
    `/frames/ezgif-frame-${index.toString().padStart(3, "0")}.jpg`;

  const filteredItems = menuData.filter(item => item.category === activeCategory);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    canvas.width = 1920;
    canvas.height = 1080;

    const img = new Image();
    img.src = currentFrame(1);
    img.onload = () => { context.drawImage(img, 0, 0, canvas.width, canvas.height); };

    const preloadImages = () => {
      for (let i = 1; i <= frameCount; i++) {
        const preImg = new Image();
        preImg.src = currentFrame(i);
      }
    };
    preloadImages();

    const handleScroll = () => {
      if (!containerRef.current) return;
      const container = containerRef.current;
      const scrollY = window.scrollY - container.offsetTop;
      const maxScroll = container.scrollHeight - window.innerHeight;
      const scrollFraction = Math.max(0, Math.min(scrollY / maxScroll, 1));
      
      const frameIndex = Math.min(frameCount, Math.max(1, Math.floor(scrollFraction * frameCount) + 1));

      const frameImage = new Image();
      frameImage.src = currentFrame(frameIndex);
      frameImage.onload = () => {
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(frameImage, 0, 0, canvas.width, canvas.height);
      };
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getNavIcon = (cat: string) => {
    switch (cat) {
      case "BOTTLE SERVICE": return <Wine size={16} />;
      case "COCKTAILS": return <GlassWater size={16} />;
      case "GOURMET BITES": return <ChefHat size={16} />;
      case "CIGARS": return <Flame size={16} />;
      default: return null;
    }
  };

  return (
    <div className="bg-[#050505] text-white min-h-screen font-sans selection:bg-[#D4AF37]/30 pb-32">
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400;1,600&family=Montserrat:wght@300;400&display=swap');
        .font-elegant { font-family: 'Cormorant Garamond', serif; }
        .font-modern { font-family: 'Montserrat', sans-serif; }
      `}} />

      {/* SCROLL CONTAINER */}
      <div ref={containerRef} className="h-[300vh] relative bg-[#050505]">
        <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
          <div className="absolute top-8 sm:top-16 z-30 text-center pointer-events-none mix-blend-difference">
            <h1 className="text-4xl md:text-6xl font-elegant font-semibold text-[#D4AF37] tracking-[0.3em] uppercase opacity-90 drop-shadow-2xl">
              The Onyx
            </h1>
          </div>
          <div className="relative w-full h-full max-w-6xl flex items-center justify-center">
            <canvas 
              ref={canvasRef} 
              className="w-full h-full object-contain mix-blend-screen z-10"
              style={{
                maskImage: "radial-gradient(ellipse at center, black 40%, transparent 75%)",
                WebkitMaskImage: "radial-gradient(ellipse at center, black 40%, transparent 75%)"
              }}
            />
            <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent z-20 pointer-events-none" />
          </div>
          <div className="absolute bottom-10 z-30 text-center pointer-events-none">
            <p className="font-modern text-[#D4AF37] tracking-[0.4em] uppercase text-[10px] sm:text-xs opacity-70 animate-pulse">
              Scroll to Reveal
            </p>
          </div>
        </div>
      </div>

      {/* THE LUXURY MENU */}
      <div className="relative z-30 bg-[#050505] flex flex-col items-center pt-10 px-4 sm:px-6 max-w-5xl mx-auto">
        
        {/* Navigation */}
        <div className="sticky top-6 z-40 mb-12">
          <div className="bg-[#111]/90 backdrop-blur-xl border border-[#D4AF37]/20 rounded-full p-1.5 flex overflow-x-auto no-scrollbar shadow-[0_0_30px_rgba(0,0,0,0.8)]">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-modern tracking-widest uppercase transition-all duration-500 whitespace-nowrap ${
                  activeCategory === cat 
                    ? "bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] text-black font-bold shadow-lg" 
                    : "text-gray-400 hover:text-[#D4AF37]"
                }`}
              >
                {getNavIcon(cat)}
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* COMPACT TILE GRID */}
        <div className="w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
            >
              {filteredItems.map((item) => (
                <div 
                  key={item.id} 
                  onClick={() => setSelectedItem(item)}
                  className="group bg-[#0A0A0A] rounded-xl overflow-hidden border border-white/5 hover:border-[#D4AF37]/40 cursor-pointer transition-all duration-300 hover:shadow-[0_5px_20px_rgba(212,175,55,0.15)] flex flex-row h-28 sm:h-32"
                >
                  {/* Smaller Square Image */}
                  <div className="relative w-28 sm:w-32 h-full shrink-0 border-r border-white/5">
                    <NextImage 
                      src={item.image} 
                      alt={item.name} 
                      fill 
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  
                  {/* Compact Text Content */}
                  <div className="p-4 flex flex-col justify-center flex-1">
                    <h3 className="font-elegant italic text-xl sm:text-2xl text-white group-hover:text-[#D4AF37] transition-colors leading-tight mb-1 truncate">
                      {item.name}
                    </h3>
                    <p className="font-modern text-gray-500 text-[10px] sm:text-xs leading-relaxed line-clamp-2 font-light">
                      {item.desc}
                    </p>
                    <div className="mt-2 text-[#D4AF37] font-modern text-sm sm:text-base tracking-wider">
                      {item.price}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* 🔍 INTERACTIVE DETAIL MODAL */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)} // Close when clicking outside
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()} // Prevent click inside from closing modal
              className="w-full max-w-lg bg-[#0A0A0A] border border-[#D4AF37]/30 rounded-2xl overflow-hidden shadow-2xl relative"
            >
              <button 
                onClick={() => setSelectedItem(null)} 
                className="absolute top-4 right-4 z-20 bg-black/50 backdrop-blur-md p-2 rounded-full text-white hover:bg-[#D4AF37] hover:text-black transition-colors"
              >
                <X size={18} />
              </button>
              
              {/* Full Image */}
              <div className="relative h-64 sm:h-80 w-full">
                <NextImage src={selectedItem.image} alt={selectedItem.name} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
              </div>

              {/* Full Details */}
              <div className="p-6 sm:p-8 relative z-10 -mt-8">
                <div className="inline-block px-3 py-1 bg-[#D4AF37]/10 border border-[#D4AF37]/20 rounded-full text-[#D4AF37] text-[10px] tracking-widest uppercase mb-3 font-modern">
                  {selectedItem.category}
                </div>
                <h2 className="font-elegant italic text-3xl sm:text-4xl text-white mb-2">
                  {selectedItem.name}
                </h2>
                <div className="font-modern text-2xl text-[#D4AF37] mb-4">
                  {selectedItem.price}
                </div>
                <p className="text-gray-400 font-modern text-sm leading-relaxed mb-6 font-light">
                  {selectedItem.desc}
                </p>
                <button className="w-full py-4 bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] text-black font-modern font-bold uppercase tracking-widest text-xs rounded-xl hover:scale-[1.02] transition-transform">
                  Request Item
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}