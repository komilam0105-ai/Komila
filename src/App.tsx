import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ShoppingBag, MapPin, Search, ChevronRight, Facebook, Twitter, Instagram, ArrowRight, Star, Clock, Zap } from 'lucide-react';
import { MenuExplorer } from './components/MenuExplorer';
import { StrategyDocs } from './components/StrategyDocs';

const HEADLINES = [
  { h: "The Burger You Crave, Delivered.", s: "Juicy 100% fresh beef patties grilled to perfection and brought straight to your door.", cta: "Order Now" },
  { h: "More Bites for Fewer Bucks.", s: "Unlock exclusive app-only deals and $1, $2, $3 value menu favorites every day.", cta: "Unlock Deals" },
  { h: "Morning Made Magically Fast.", s: "Skip the line and grab your hot Egg McMuffin. Freshly brewed coffee is waiting.", cta: "Order Breakfast" },
  { h: "Big Flavour, Tiny Price Tag.", s: "Satisfy your inner child with a Happy Meal or go big with the iconic Big Mac.", cta: "See Menu" },
  { h: "Late Night Cravings? Fixed.", s: "Open late and ready when you are. Your midnight snack is just one tap away.", cta: "Feed the Craving" }
];

export default function App() {
  const [view, setView] = useState<'consumer' | 'strategy'>('consumer');
  const [currentHeadline, setCurrentHeadline] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-mcd-yellow selection:text-mcd-red">
      {/* Navigation */}
      <nav className={`sticky top-0 z-[100] ${view === 'strategy' ? 'bg-mcd-red shadow-md' : 'bg-white/80 backdrop-blur-md border-b border-gray-100'}`}>
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
             <div className="flex items-center gap-2">
                <div className={`w-10 h-10 ${view === 'strategy' ? 'bg-mcd-yellow text-mcd-red' : 'bg-mcd-red text-mcd-yellow'} rounded-lg flex items-center justify-center font-black text-2xl shadow-sm`}>M</div>
                <span className={`font-black uppercase tracking-tighter text-lg hidden sm:inline ${view === 'strategy' ? 'text-white' : 'text-slate-900'}`}>
                  {view === 'strategy' ? 'Strategy Hub' : "McDonald's"}
                </span>
             </div>
             <div className="hidden md:flex gap-6">
                {['Menu', 'Deals', 'Rewards', 'Locations'].map(item => (
                  <button key={item} className={`text-xs font-black uppercase tracking-widest transition-colors ${view === 'strategy' ? 'text-white/80 hover:text-white' : 'text-gray-500 hover:text-mcd-red'}`}>{item}</button>
                ))}
             </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setView(v => v === 'consumer' ? 'strategy' : 'consumer')}
              className={`hidden lg:flex items-center gap-2 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                view === 'strategy' 
                  ? 'bg-white text-mcd-red hover:bg-slate-100' 
                  : 'bg-black text-white hover:bg-slate-800'
              }`}
            >
               {view === 'consumer' ? <Zap className="w-3 h-3 text-mcd-yellow" /> : <Search className="w-3 h-3" />}
               {view === 'consumer' ? 'View Strategy Docs' : 'View Consumer App'}
            </button>
            <button className={`p-2 rounded-full transition-colors relative ${view === 'strategy' ? 'text-white hover:bg-white/10' : 'hover:bg-gray-100'}`}>
               <ShoppingBag className="w-6 h-6" />
               <span className="absolute top-1 right-1 w-4 h-4 bg-mcd-red text-white text-[8px] font-black rounded-full flex items-center justify-center">0</span>
            </button>
            <button 
              onClick={() => setIsMenuOpen(true)}
              className={`md:hidden p-2 rounded-full transition-colors ${view === 'strategy' ? 'text-white hover:bg-white/10' : 'hover:bg-gray-100'}`}
            >
               <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[200]" 
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              className="fixed left-0 top-0 bottom-0 w-[80%] bg-white z-[210] shadow-2xl p-8"
            >
              <div className="flex justify-between items-center mb-12">
                <div className="w-10 h-10 bg-[#DA291C] rounded-lg" />
                <button onClick={() => setIsMenuOpen(false)}><X className="w-8 h-8" /></button>
              </div>
              <div className="space-y-8">
                {['Full Menu', 'Exclusive Deals', 'MyRewards', 'Restaurant Finder', 'Contact Support'].map((item, idx) => (
                  <motion.div 
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    key={item} 
                    className="text-2xl font-black uppercase tracking-tighter hover:text-[#DA291C] cursor-pointer"
                  >
                    {item}
                  </motion.div>
                ))}
              </div>
              <div className="absolute bottom-8 left-8 right-8">
                <button className="w-full bg-[#DA291C] text-white py-4 rounded-2xl font-black uppercase tracking-widest mb-4">Log In</button>
                <div className="flex justify-center gap-4 text-gray-400">
                  <Facebook className="w-5 h-5" /><Twitter className="w-5 h-5" /><Instagram className="w-5 h-5" />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {view === 'consumer' ? (
          <motion.div
            key="consumer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {/* Hero Section */}
            <header className="relative w-full h-[80vh] flex items-center overflow-hidden bg-slate-50">
              <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-mcd-yellow/5 via-transparent to-transparent" />
              </div>
              
              <div className="max-w-7xl mx-auto px-4 relative z-10 w-full text-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mb-6 inline-flex items-center gap-2 bg-white text-mcd-red border border-slate-200 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm"
                >
                  <Star className="w-3 h-3 fill-mcd-red" />
                  Q4 Digital Roadmap Active
                </motion.div>

                <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85] mb-8 max-w-4xl mx-auto text-slate-900">
                  {HEADLINES[currentHeadline].h}
                </h1>
                <p className="text-lg md:text-xl text-slate-500 font-medium mb-12 max-w-2xl mx-auto leading-tight italic">
                  "{HEADLINES[currentHeadline].s}"
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <button className="bg-mcd-red text-white px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-transform shadow-xl shadow-red-100">
                    {HEADLINES[currentHeadline].cta}
                  </button>
                  <button className="bg-white border border-slate-200 text-slate-900 px-8 py-5 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-slate-50 transition-colors">
                    Find My Store
                  </button>
                </div>

                <div className="flex justify-center mt-12 gap-3">
                  {HEADLINES.map((_, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setCurrentHeadline(idx)}
                      className={`h-1 rounded-full transition-all ${currentHeadline === idx ? 'w-16 bg-mcd-red' : 'w-4 bg-slate-200'}`}
                    />
                  ))}
                </div>
              </div>
            </header>

            {/* Menu Explorer Page */}
            <div id="menu-section">
              <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                <div className="w-12 h-1 bg-mcd-yellow mx-auto mb-6 rounded-full" />
                <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 text-slate-900">Explore Our Menu</h2>
                <p className="text-slate-400 font-medium max-w-lg mx-auto">From world-famous classics to seasonal favorites, find exactly what you're craving.</p>
              </div>
              <MenuExplorer />
            </div>

            {/* Trust Markers */}
            <section className="bg-slate-900 py-24 text-white">
              <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-white/5 rounded-2xl mx-auto flex items-center justify-center border border-white/10">
                    <Clock className="w-8 h-8 text-mcd-yellow" />
                  </div>
                  <h3 className="text-lg font-black uppercase tracking-tight">Lightning Fast</h3>
                  <p className="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto">Prep starts only when you're 2 minutes away. Freshness guaranteed.</p>
                </div>
                <div className="space-y-4">
                   <div className="w-16 h-16 bg-white/5 rounded-2xl mx-auto flex items-center justify-center border border-white/10">
                    <MapPin className="w-8 h-8 text-mcd-red" />
                  </div>
                  <h3 className="text-lg font-black uppercase tracking-tight">Geo-Aware Tech</h3>
                  <p className="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto">Your order is timed perfectly to your GPS. No more cold fries.</p>
                </div>
                <div className="space-y-4">
                   <div className="w-16 h-16 bg-white/5 rounded-2xl mx-auto flex items-center justify-center border border-white/10">
                    <Star className="w-8 h-8 text-mcd-yellow" />
                  </div>
                  <h3 className="text-lg font-black uppercase tracking-tight">Loyalty Stacked</h3>
                  <p className="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto">Earn points on every dollar. Redeem for free Big Macs and more.</p>
                </div>
              </div>
            </section>
          </motion.div>
        ) : (
          <motion.div
            key="strategy"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
             <StrategyDocs />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-slate-100 border-t border-slate-200 px-8 py-12 text-[10px] text-slate-400 font-medium">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex gap-8">
            <span className="flex gap-2">CORE WEB VITALS: <span className="text-green-600 font-bold tracking-tight">LCP 1.2s</span></span>
            <span className="flex gap-2">SEO SCORE: <span className="text-green-600 font-bold tracking-tight">98/100</span></span>
          </div>
          <div className="flex items-center gap-4">
            <Facebook className="w-3 h-3 hover:text-mcd-red cursor-pointer transition-colors" />
            <Twitter className="w-3 h-3 hover:text-mcd-red cursor-pointer transition-colors" />
            <Instagram className="w-3 h-3 hover:text-mcd-red cursor-pointer transition-colors" />
          </div>
          <div className="font-black uppercase tracking-widest opacity-60">CONFIDENTIAL // MCD BRAND STRATEGY</div>
        </div>
      </footer>
    </div>
  );
}

const FooterColumn = ({ title, links }: any) => (
  <div className="space-y-6">
    <h4 className="font-black text-xs uppercase tracking-widest text-[#27251F]">{title}</h4>
    <ul className="space-y-4">
      {links.map((link: string) => (
        <li key={link} className="text-xs font-bold text-gray-400 hover:text-[#DA291C] cursor-pointer transition-colors flex items-center gap-1 group">
          {link}
          <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-[#DA291C]" />
        </li>
      ))}
    </ul>
  </div>
);
