import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, ShoppingBag, Flame, Sparkles, Plus, Info, X, ChevronRight, Loader2, Star } from 'lucide-react';
import { MenuItem, MENU_ITEMS } from '../lib/menuData';
import { naturalLanguageSearch, getSmartUpsell } from '../lib/gemini';

const CATEGORIES = ['All', 'Burgers', 'Chicken', 'Breakfast', 'Drinks', 'Desserts', 'Deals'];

export const MenuExplorer: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [isAiSearching, setIsAiSearching] = useState(false);
  const [isUpselling, setIsUpselling] = useState(false);
  const [filteredItems, setFilteredItems] = useState<MenuItem[]>(MENU_ITEMS);
  const [cart, setCart] = useState<MenuItem[]>([]);
  const [upsell, setUpsell] = useState<any>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Debounce logic
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Search logic
  useEffect(() => {
    const handleSearch = async () => {
      if (debouncedQuery.length > 3) {
        setIsAiSearching(true);
        // Try AI search first
        const aiResults = await naturalLanguageSearch(debouncedQuery);
        if (aiResults.length > 0) {
          setFilteredItems(aiResults);
          setIsAiSearching(false);
          return;
        }
      }

      // Fallback to simple filtering
      let items = MENU_ITEMS;
      if (activeCategory !== 'All') {
        items = items.filter(i => i.category === activeCategory);
      }
      if (debouncedQuery) {
        items = items.filter(i => 
          i.name.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
          i.tags.some(t => t.toLowerCase().includes(debouncedQuery.toLowerCase()))
        );
      }
      setFilteredItems(items);
      setIsAiSearching(false);
    };

    handleSearch();
  }, [debouncedQuery, activeCategory]);

  const addToCart = (item: MenuItem) => {
    setCart(prev => [...prev, item]);
    // Trigger upsell if cart has 1-2 items
    if (cart.length === 0 || cart.length === 1) {
      triggerUpsell([...cart.map(c => c.id), item.id]);
    }
  };

  const triggerUpsell = async (currentIds: string[]) => {
    setIsUpselling(true);
    const suggestion = await getSmartUpsell(currentIds);
    setUpsell(suggestion);
    setIsUpselling(false);
  };

  const cartTotal = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-24">
      {/* Search Header */}
      <div className="sticky top-16 z-30 bg-white/90 backdrop-blur shadow-sm px-4 py-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4 items-center">
          <div className="relative w-full max-w-2xl group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-mcd-red transition-colors" />
            <input 
              type="text"
              placeholder="Search something spicy, kids meals, or a light breakfast..."
              className="w-full bg-slate-100 border-none rounded-2xl py-4 pl-12 pr-6 text-sm focus:ring-2 focus:ring-mcd-red transition-all outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {isAiSearching && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 text-[10px] font-black uppercase text-mcd-red">
                <Loader2 className="w-3 h-3 animate-spin" />
                AI Searching
              </div>
            )}
          </div>
          
          <div className="flex gap-2 overflow-x-auto w-full no-scrollbar pb-2 md:pb-0">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                  activeCategory === cat 
                    ? 'bg-mcd-red text-white shadow-lg shadow-red-100' 
                    : 'bg-white border border-slate-200 text-slate-500 hover:border-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map(item => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group flex flex-col h-full border border-slate-100"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur px-3 py-1 rounded-full text-[9px] font-black flex items-center gap-1 shadow-sm">
                    <Flame className="w-3 h-3 text-mcd-red font-bold" />
                    {item.calories} CAL
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-slate-900 text-sm leading-tight uppercase tracking-tight">{item.name}</h3>
                    <span className="text-mcd-red font-black text-sm">${item.price.toFixed(2)}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 line-clamp-2 mb-4 flex-1 font-medium">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-1 mb-6">
                    {item.tags.map(tag => (
                      <span key={tag} className="bg-slate-100 text-[8px] font-black text-slate-400 px-2 py-0.5 rounded uppercase tracking-tighter">{tag}</span>
                    ))}
                  </div>
                  <button 
                    onClick={() => addToCart(item)}
                    className="w-full bg-mcd-yellow hover:bg-[#FFD970] text-mcd-red py-3 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-colors active:scale-95"
                  >
                    <Plus className="w-4 h-4" />
                    Add to Order
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Sticky Cart Button */}
      <motion.button
        initial={{ y: 100 }}
        animate={{ y: cart.length > 0 ? 0 : 100 }}
        onClick={() => setIsCartOpen(true)}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-4 hover:scale-105 transition-transform border border-white/10"
      >
        <div className="bg-mcd-yellow text-mcd-red w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm">
          {cart.length}
        </div>
        <div className="text-left">
          <p className="border-b border-white/10 pb-0.5 uppercase tracking-widest font-black text-[9px] text-slate-400">Review Bag</p>
          <p className="text-sm font-black text-mcd-yellow">${cartTotal.toFixed(2)}</p>
        </div>
        <ShoppingBag className="w-5 h-5 text-mcd-yellow" />
      </motion.button>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[220]" 
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-white z-[230] shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-mcd-red text-white">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="w-6 h-6" />
                  <h2 className="text-lg font-black uppercase tracking-tight">Your Order</h2>
                </div>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50">
                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
                      <ShoppingBag className="w-8 h-8 text-slate-200" />
                    </div>
                    <p className="text-slate-400 text-xs font-black uppercase tracking-widest">Bag is empty</p>
                  </div>
                ) : (
                  cart.map((item, idx) => (
                    <div key={`${item.id}-${idx}`} className="flex gap-4 p-4 bg-white rounded-2xl items-center border border-slate-100 shadow-sm">
                      <img src={item.image} className="w-14 h-14 rounded-xl object-cover" referrerPolicy="no-referrer" />
                      <div className="flex-1">
                        <h4 className="font-bold text-[11px] uppercase text-slate-900 tracking-tight">{item.name}</h4>
                        <p className="text-xs text-mcd-red font-black">${item.price.toFixed(2)}</p>
                      </div>
                      <span className="text-[10px] font-black uppercase text-slate-300">x1</span>
                    </div>
                  ))
                )}

                {/* Upsell Section */}
                <AnimatePresence>
                  {upsell && cart.length > 0 && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-white border-2 border-dashed border-mcd-yellow rounded-2xl p-5 mt-8 relative overflow-hidden group shadow-sm"
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <div className="bg-mcd-yellow p-1 rounded-lg">
                          <Star className="w-3 h-3 text-mcd-red fill-mcd-red" />
                        </div>
                        <span className="text-[9px] font-black uppercase tracking-tighter text-slate-400">AI Recommendation</span>
                      </div>
                      <h4 className="font-bold text-sm mb-1 uppercase leading-none text-slate-900">{upsell.item_name}</h4>
                      <p className="text-[10px] text-slate-500 mb-4 italic font-medium">"{upsell.reason}"</p>
                      <div className="flex justify-between items-center">
                        <span className="font-black text-mcd-red text-sm">${upsell.price.toFixed(2)}</span>
                        <button 
                          onClick={() => {
                            const item = MENU_ITEMS.find(i => i.name === upsell.item_name);
                            if (item) addToCart(item);
                            setUpsell(null);
                          }}
                          className="bg-slate-900 text-white px-4 py-1.5 rounded-lg text-[9px] font-black uppercase hover:bg-black transition-colors"
                        >
                          Add to Order
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="p-6 bg-white border-t border-slate-100">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-slate-400 font-bold uppercase tracking-widest text-[9px]">Subtotal</span>
                  <span className="text-2xl font-black text-slate-900">${cartTotal.toFixed(2)}</span>
                </div>
                <button className="w-full bg-mcd-red text-white py-4 rounded-xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 shadow-xl shadow-red-100 hover:bg-red-700 transition-colors active:scale-95 disabled:opacity-50 disabled:grayscale" disabled={cart.length === 0}>
                  Checkout Now
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
