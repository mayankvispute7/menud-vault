"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import NextImage from "next/image";
import { Pizza, Wine, Flame, Utensils, X, Info, ChevronDown } from "lucide-react";

// --- MENU DATA ---
const categories = ["ARTISAN PIZZAS", "ANTIPASTI", "VINO", "DOLCI"];

const menuData = [
  { id: 1, category: "ARTISAN PIZZAS", name: "Margherita D.O.P.", desc: "San Marzano tomatoes, imported Fior di Latte, fresh basil, cold-pressed olive oil.", price: "₹1,200", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600" },
  { id: 2, category: "ARTISAN PIZZAS", name: "Tartufo Bianco", desc: "White base, wild mushrooms, mozzarella, shaved black truffle, truffle oil.", price: "₹2,100", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600" },
  { id: 3, category: "ARTISAN PIZZAS", name: "Diavola Suprema", desc: "Spicy Calabrian salami, crushed tomatoes, hot honey drizzle, fresh mozzarella.", price: "₹1,450", image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600" },
  { id: 4, category: "ANTIPASTI", name: "Burrata al Tartufo", desc: "Creamy burrata, roasted cherry tomatoes, balsamic glaze, crusty sourdough.", price: "₹950", image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=600" },
  { id: 5, category: "VINO", name: "Barolo Riserva 2015", desc: "The King of Italian wines. Notes of cherry, rose, and dark chocolate.", price: "₹12,500", image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=600" },
  { id: 6, category: "DOLCI", name: "Classic Tiramisu", desc: "Espresso-soaked ladyfingers, mascarpone cream, premium cocoa dust.", price: "₹750", image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=600" }
];

export default function PizzaScrollAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null); // This is our 400vh track
  const frameCount = 80; 
  
  const [activeCategory, setActiveCategory] = useState("ARTISAN PIZZAS");
  const [selectedItem, setSelectedItem] = useState<any | null>(null);

  const currentFrame = (index: number) => 
    `/pizza-frames/ezgif-frame-${index.toString().padStart(3, "0")}.jpg`;

  const filteredItems = menuData.filter(item => item.category === activeCategory);

  // --- STRICT SCROLL LOCK ENGINE ---
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    
    canvas.width = 1920;
    canvas.height = 1080;

    const img = new Image();
    img.src = currentFrame(1);
    img.onload = () => { context.drawImage(img, 0, 0, canvas.width, canvas.height); };

    // Preload all frames to ensure zero lag while scrolling
    for (let i = 1; i <= frameCount; i++) {
        const preImg = new Image();
        preImg.src = currentFrame(i);
    }

    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const track = containerRef.current;
      const scrollY = window.scrollY;
      const trackTop = track.offsetTop;
      const trackHeight = track.offsetHeight;
      const viewportHeight = window.innerHeight;

      // 1. Calculate how far the user can scroll *while the page is locked*
      const lockDistance = trackHeight - viewportHeight;
      
      // 2. Calculate current progress strictly within the locked track (0.0 to 1.0)
      let progress = (scrollY - trackTop) / lockDistance;
      progress = Math.max(0, Math.min(progress, 1)); // Cap it strictly between 0 and 1
      
      // 3. Map progress directly to the 80 frames
      const frameIndex = Math.max(1, Math.min(frameCount, Math.floor(progress * frameCount) + 1));

      // 4. Draw the exact frame
      const frameImage = new Image();
      frameImage.src = currentFrame(frameIndex);
      frameImage.onload = () => {
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(frameImage, 0, 0, canvas.width, canvas.height);
      };
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    // REMOVED `overflow-x-hidden` from here because it breaks CSS `sticky`
    <div className="bg-[#0c0c0c] text-[#f4f4f5] font-sans">
      
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Inter:wght@300;400;600;700&display=swap');
        .font-serif { font-family: 'DM Serif Display', serif; }
        .font-sans { font-family: 'Inter', sans-serif; }
      `}} />

      {/* =========================================
          STEP 1: THE SCROLL LOCK TRACK
          This div is 400vh tall. The user must scroll through all 400vh
          before the browser allows them to see the menu.
      ========================================= */}
      <div ref={containerRef} className="relative h-[400vh] w-full bg-[#0c0c0c] z-10">
        
        {/* =========================================
            STEP 2 & 3: THE PINNED ANIMATION
            `sticky top-0 h-screen` locks this exact div to the user's viewport.
            The page will NOT move down; only the scrollbar moves until 400vh is exhausted.
        ========================================= */}
        <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
          
          {/* Header Title */}
          <div className="absolute top-16 z-30 text-center pointer-events-none">
            <h1 className="text-6xl md:text-8xl font-serif text-[#e4dccb] tracking-tighter italic">
              L'Artigiano
            </h1>
            <div className="h-[1px] w-12 bg-[#8da082] mx-auto mt-4" />
            <p className="font-sans tracking-[0.4em] text-[10px] text-[#8da082] mt-5 uppercase font-bold">
              Artisan Wood-Fired Pizzeria
            </p>
          </div>

          {/* Canvas Video Frames */}
          <div className="relative w-full h-full max-w-6xl flex items-center justify-center">
            <canvas 
              ref={canvasRef} 
              className="w-full h-full object-contain mix-blend-screen z-10" 
              style={{
                maskImage: "radial-gradient(circle at center, black 40%, transparent 75%)",
                WebkitMaskImage: "radial-gradient(circle at center, black 40%, transparent 75%)"
              }}
            />
            {/* Soft Ambient Glow */}
            <div className="absolute w-[600px] h-[600px] bg-[#8da082]/10 blur-[150px] rounded-full z-0 opacity-40" />
          </div>

          {/* Scroll Prompt */}
          <div className="absolute bottom-12 z-30 flex flex-col items-center gap-2">
            <p className="font-sans text-[#8da082] tracking-[0.3em] uppercase text-[9px] font-bold">Scroll to build</p>
            <motion.div animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
              <ChevronDown className="text-[#8da082] animate-bounce" size={18} />
            </motion.div>
          </div>

        </div>
      </div>
      {/* --- END OF SCROLL LOCK --- */}

      {/* =========================================
          STEP 4 & 5: THE MENU TRANSITION
          This section is physically below the 400vh track.
          It will ONLY scroll into view AFTER the animation completes its 80 frames.
      ========================================= */}
      <div className="relative z-20 bg-[#0c0c0c] w-full pb-32 pt-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          
          {/* Category Navigation */}
          <div className="flex justify-center mb-20 sticky top-10 z-50">
            <div className="bg-[#161616]/95 backdrop-blur-3xl p-2 rounded-full border border-white/5 shadow-2xl flex gap-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-8 py-3.5 rounded-full text-[10px] font-bold tracking-widest uppercase transition-all duration-500 ${
                    activeCategory === cat 
                      ? "bg-[#8da082] text-[#0c0c0c] shadow-lg" 
                      : "text-gray-500 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <AnimatePresence mode="wait">
              {filteredItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  onClick={() => setSelectedItem(item)}
                  className="group relative flex flex-col p-8 rounded-[3.5rem] bg-neutral-950/40 border border-white/5 hover:border-[#8da082]/40 transition-all cursor-pointer shadow-2xl"
                >
                  <div 
                    className="relative w-full h-60 rounded-[2.5rem] overflow-hidden mb-8 bg-neutral-900 shadow-inner"
                    style={{
                      maskImage: "radial-gradient(circle at center, black 40%, transparent 85%)",
                      WebkitMaskImage: "radial-gradient(circle at center, black 40%, transparent 85%)"
                    }}
                  >
                    <NextImage src={item.image} alt={item.name} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                  </div>
                  
                  <div className="text-center px-2">
                    <span className="text-[#8da082] text-[9px] font-bold tracking-[0.4em] uppercase mb-4 block opacity-70">{item.category}</span>
                    <h3 className="font-serif text-3xl text-[#e4dccb] mb-4 tracking-tight">{item.name}</h3>
                    <p className="text-gray-500 text-[11px] leading-relaxed line-clamp-2 font-light mb-8 italic">"{item.desc}"</p>
                    <div className="pt-6 border-t border-white/5 font-sans font-bold text-xl text-[#A1614B]">
                      {item.price}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* 🔍 DETAIL MODAL */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0c0c0c]/98 backdrop-blur-2xl p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 40 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-[#111] border border-white/10 rounded-[3.5rem] overflow-hidden shadow-2xl relative"
            >
              <div className="flex flex-col md:flex-row min-h-[500px]">
                <div className="relative w-full md:w-1/2 h-80 md:h-auto border-r border-white/5">
                  <NextImage src={selectedItem.image} alt={selectedItem.name} fill className="object-cover" />
                </div>
                <div className="p-12 md:p-16 w-full md:w-1/2 flex flex-col justify-center">
                  <span className="text-[#8da082] text-[10px] font-bold tracking-[0.4em] uppercase mb-6 block">{selectedItem.category}</span>
                  <h2 className="font-serif text-5xl text-[#e4dccb] mb-6 italic">{selectedItem.name}</h2>
                  <p className="text-gray-400 text-sm leading-relaxed mb-10 font-light">{selectedItem.desc}</p>
                  <div className="flex items-center justify-between mt-auto pt-10 border-t border-white/5">
                    <span className="text-3xl text-[#A1614B] font-bold">{selectedItem.price}</span>
                    <button className="bg-[#8da082] text-[#0c0c0c] px-10 py-4 rounded-full font-bold text-xs uppercase tracking-widest hover:scale-105 transition-all">
                      Add to Order
                    </button>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setSelectedItem(null)} 
                className="absolute top-8 right-8 bg-black/50 p-3 rounded-full text-white hover:bg-white hover:text-black transition-all"
              >
                <X size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}