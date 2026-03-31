import Link from "next/link";
import { Lock, Crown, GlassWater, Film, Pizza } from "lucide-react";

export default function VaultDashboard() {
  return (
    <main className="min-h-screen bg-[#050505] text-white p-6 md:p-10 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-12 border-b border-white/10 pb-6">
          <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/20">
            <Lock className="text-amber-500" size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tight">MenuD <span className="text-amber-500">Vault</span></h1>
            <p className="text-gray-400 text-sm mt-1">Private Client Presentation Directory</p>
          </div>
        </div>

        {/* Directory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* 1. The Club Theme (Original) */}
          <Link href="/club-vip-v1" className="block p-6 rounded-2xl bg-[#0A0A0A] border border-white/5 hover:border-purple-500/50 hover:bg-purple-500/5 transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-purple-400/10 p-2 rounded-lg text-purple-400">
                <GlassWater size={20} />
              </div>
              <span className="text-xs text-gray-500 font-mono">v1.2</span>
            </div>
            <span className="text-xs font-bold tracking-widest uppercase text-purple-400 mb-1 block">Nightclub</span>
            <h2 className="text-xl font-serif font-bold mb-2 text-white group-hover:text-purple-400 transition-colors">The Onyx (Classic)</h2>
            <p className="text-sm text-gray-500">Dark aesthetic, traditional list pricing, bottle service optimized.</p>
          </Link>

          {/* 2. The Indian Royal Theme */}
          <Link href="/indian-royal-v1" className="block p-6 rounded-2xl bg-[#0A0A0A] border border-white/5 hover:border-amber-500/50 hover:bg-amber-500/5 transition-all group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 blur-3xl rounded-full" />
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div className="bg-amber-500/10 p-2 rounded-lg text-amber-500">
                <Crown size={20} />
              </div>
              <span className="text-xs text-gray-500 font-mono">v1.0</span>
            </div>
            <span className="text-xs font-bold tracking-widest uppercase text-amber-500 mb-1 block">Fine Dining</span>
            <h2 className="text-xl font-serif font-bold mb-2 text-white group-hover:text-amber-500 transition-colors">Royal Darbar</h2>
            <p className="text-sm text-gray-500">Emerald & Gold styling, interactive pop-up details, live Hindi translation.</p>
          </Link>

          {/* 3. The Cinematic Scroll Theme (Cocktails) */}
          <Link href="/scroll-test" className="block p-6 rounded-2xl bg-[#0A0A0A] border border-white/5 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all group relative overflow-hidden">
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-500/10 blur-3xl rounded-full" />
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div className="bg-blue-500/10 p-2 rounded-lg text-blue-400">
                <Film size={20} />
              </div>
              <span className="text-xs text-blue-400/50 font-mono animate-pulse">PREMIUM</span>
            </div>
            <span className="text-xs font-bold tracking-widest uppercase text-blue-400 mb-1 block">Immersive 3D</span>
            <h2 className="text-xl font-serif font-bold mb-2 text-white group-hover:text-blue-400 transition-colors">The Onyx (Cinematic)</h2>
            <p className="text-sm text-gray-500">Apple-style scroll-linked frame animation with seamless cursive menu reveal.</p>
          </Link>

          {/* 4. THE NEW PIZZA SCROLL THEME */}
          <Link href="/pizza-scroll" className="block p-6 rounded-2xl bg-[#0A0A0A] border border-white/5 hover:border-[#8da082]/50 hover:bg-[#8da082]/5 transition-all group relative overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.5)]">
            <div className="absolute top-0 left-0 w-32 h-32 bg-[#8da082]/10 blur-3xl rounded-full" />
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div className="bg-[#8da082]/10 p-2 rounded-lg text-[#8da082]">
                <Pizza size={20} />
              </div>
              <span className="text-xs text-[#8da082]/50 font-mono animate-pulse">FLAGSHIP</span>
            </div>
            <span className="text-xs font-bold tracking-widest uppercase text-[#8da082] mb-1 block">Artisan Pizzeria</span>
            <h2 className="text-xl font-serif font-bold mb-2 text-[#e4dccb] group-hover:text-white transition-colors">L'Artigiano</h2>
            <p className="text-sm text-gray-500">
              True scroll-locked stop-motion assembly, fused vignette masking, and Mediterranean glassmorphism.
            </p>
          </Link>

        </div>
      </div>
    </main>
  );
}