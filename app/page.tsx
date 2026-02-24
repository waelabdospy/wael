'use client';

import React, { useState, useMemo } from 'react';
import { 
  ShoppingCart, Plus, Minus, Search, 
  Home, PieChart, Users, Settings, LogOut, 
  CakeSlice, Receipt
} from 'lucide-react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';

type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
};

type CartItem = Product & {
  quantity: number;
};

const CATEGORIES = ['الكل', 'شرقي', 'غربي', 'مشروبات'];

const PRODUCTS: Product[] = [
  { id: '1', name: 'كنافة بالمانجو', price: 150, image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=800&auto=format&fit=crop', category: 'شرقي' },
  { id: '2', name: 'بسبوسة بالمكسرات', price: 120, image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=800&auto=format&fit=crop', category: 'شرقي' },
  { id: '3', name: 'تورتة شوكولاتة', price: 350, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop', category: 'غربي' },
  { id: '4', name: 'بقلاوة فستق', price: 180, image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=800&auto=format&fit=crop', category: 'شرقي' },
  { id: '5', name: 'كب كيك فانيليا', price: 35, image: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?q=80&w=800&auto=format&fit=crop', category: 'غربي' },
  { id: '6', name: 'ماكارون فرنسي', price: 90, image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?q=80&w=800&auto=format&fit=crop', category: 'غربي' },
  { id: '7', name: 'كنافة نابلسية', price: 140, image: 'https://images.unsplash.com/photo-1624371414361-e670edf4898d?q=80&w=800&auto=format&fit=crop', category: 'شرقي' },
  { id: '8', name: 'تورتة فواكه', price: 320, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=800&auto=format&fit=crop', category: 'غربي' },
  { id: '9', name: 'قهوة تركية', price: 25, image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=800&auto=format&fit=crop', category: 'مشروبات' },
  { id: '10', name: 'عصير برتقال طازج', price: 30, image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?q=80&w=800&auto=format&fit=crop', category: 'مشروبات' },
];

export default function POS() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('الكل');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'الكل' || product.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.15; // 15% VAT
  const total = subtotal + tax;

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden text-slate-800" dir="rtl">
      {/* Navigation Sidebar */}
      <aside className="w-20 lg:w-64 bg-white border-l border-slate-200 flex flex-col transition-all duration-300 z-20">
        <div className="h-20 flex items-center justify-center lg:justify-start lg:px-6 border-b border-slate-100">
          <div className="bg-brand-500 text-white p-2 rounded-xl flex items-center justify-center">
            <CakeSlice size={28} />
          </div>
          <span className="hidden lg:block mr-3 font-bold text-2xl text-slate-900 tracking-tight">يلا نحلي</span>
        </div>
        
        <nav className="flex-1 py-6 flex flex-col gap-2 px-3">
          <NavItem icon={<Home />} label="الرئيسية" active />
          <NavItem icon={<Receipt />} label="الطلبات" />
          <NavItem icon={<PieChart />} label="التقارير" />
          <NavItem icon={<Users />} label="العملاء" />
          <NavItem icon={<Settings />} label="الإعدادات" />
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button className="flex items-center justify-center lg:justify-start w-full p-3 text-slate-500 hover:bg-red-50 hover:text-red-600 rounded-xl transition-colors">
            <LogOut size={20} />
            <span className="hidden lg:block mr-3 font-medium">تسجيل الخروج</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Header */}
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-8 z-10">
          <div className="relative w-96">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="ابحث عن صنف..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-100 border-transparent focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-200 rounded-xl py-2.5 pr-10 pl-4 outline-none transition-all"
            />
          </div>
          <div className="flex items-center gap-4">
            <div className="text-left hidden md:block">
              <p className="text-sm font-bold text-slate-900">أحمد محمد</p>
              <p className="text-xs text-slate-500">كاشير</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-brand-100 border-2 border-brand-200 overflow-hidden">
              <Image src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop" alt="User" width={40} height={40} className="object-cover" />
            </div>
          </div>
        </header>

        {/* Categories */}
        <div className="px-8 py-6">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2.5 rounded-full font-medium whitespace-nowrap transition-all ${
                  activeCategory === category 
                    ? 'bg-brand-500 text-white shadow-md shadow-brand-500/20' 
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="flex-1 overflow-y-auto px-8 pb-8">
          <motion.div layout className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence>
              {filteredProducts.map(product => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  key={product.id}
                  onClick={() => addToCart(product)}
                  className="bg-white rounded-2xl p-3 border border-slate-100 shadow-sm hover:shadow-md hover:border-brand-300 transition-all cursor-pointer group flex flex-col"
                >
                  <div className="relative w-full aspect-square rounded-xl overflow-hidden mb-3 bg-slate-100">
                    <Image 
                      src={product.image} 
                      alt={product.name} 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-brand-600 shadow-sm">
                      {product.category}
                    </div>
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <h3 className="font-bold text-slate-800 mb-1 line-clamp-2">{product.name}</h3>
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-black text-brand-600 text-lg">{product.price} <span className="text-xs text-slate-500 font-normal">ج.م</span></span>
                      <button className="w-8 h-8 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center group-hover:bg-brand-500 group-hover:text-white transition-colors">
                        <Plus size={18} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          {filteredProducts.length === 0 && (
            <div className="flex flex-col items-center justify-center h-64 text-slate-400">
              <Search size={48} className="mb-4 opacity-20" />
              <p className="text-lg">لا توجد أصناف مطابقة للبحث</p>
            </div>
          )}
        </div>
      </main>

      {/* Cart Sidebar */}
      <aside className="w-80 lg:w-96 bg-white border-r border-slate-200 flex flex-col shadow-2xl z-20">
        <div className="h-20 flex items-center px-6 border-b border-slate-100 bg-slate-50/50">
          <ShoppingCart className="text-brand-500 ml-3" size={24} />
          <h2 className="font-bold text-xl text-slate-800">الطلب الحالي</h2>
          <span className="mr-auto bg-brand-100 text-brand-700 py-1 px-3 rounded-full text-sm font-bold">
            {cart.reduce((sum, item) => sum + item.quantity, 0)} أصناف
          </span>
        </div>

        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
          <AnimatePresence>
            {cart.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="flex flex-col items-center justify-center h-full text-slate-400 space-y-4"
              >
                <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center">
                  <ShoppingCart size={40} className="text-slate-300" />
                </div>
                <p>السلة فارغة، أضف بعض الحلويات!</p>
              </motion.div>
            ) : (
              cart.map(item => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  key={item.id} 
                  className="flex items-center gap-3 bg-white border border-slate-100 p-3 rounded-2xl shadow-sm"
                >
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0">
                    <Image src={item.image} alt={item.name} fill className="object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-slate-800 text-sm truncate">{item.name}</h4>
                    <div className="text-brand-600 font-bold text-sm mt-1">{item.price * item.quantity} ج.م</div>
                  </div>
                  <div className="flex flex-col items-center gap-2 shrink-0">
                    <div className="flex items-center bg-slate-50 rounded-lg p-1 border border-slate-100">
                      <button onClick={() => updateQuantity(item.id, 1)} className="w-6 h-6 flex items-center justify-center rounded-md bg-white shadow-sm text-slate-600 hover:text-brand-600">
                        <Plus size={14} />
                      </button>
                      <span className="w-6 text-center text-sm font-bold">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, -1)} className="w-6 h-6 flex items-center justify-center rounded-md bg-white shadow-sm text-slate-600 hover:text-red-500">
                        <Minus size={14} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        <div className="bg-slate-50 p-6 border-t border-slate-200">
          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-slate-500 text-sm">
              <span>المجموع الفرعي</span>
              <span className="font-medium">{subtotal.toFixed(2)} ج.م</span>
            </div>
            <div className="flex justify-between text-slate-500 text-sm">
              <span>الضريبة (15%)</span>
              <span className="font-medium">{tax.toFixed(2)} ج.م</span>
            </div>
            <div className="border-t border-slate-200 pt-3 flex justify-between items-end">
              <span className="font-bold text-slate-800">الإجمالي</span>
              <span className="font-black text-2xl text-brand-600">{total.toFixed(2)} <span className="text-sm font-normal text-slate-500">ج.م</span></span>
            </div>
          </div>
          
          <button 
            disabled={cart.length === 0}
            className="w-full bg-brand-500 hover:bg-brand-600 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold py-4 rounded-2xl shadow-lg shadow-brand-500/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <span>تنفيذ الطلب</span>
            <Receipt size={20} />
          </button>
        </div>
      </aside>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <button className={`flex items-center justify-center lg:justify-start p-3 rounded-xl transition-all group ${
      active 
        ? 'bg-brand-50 text-brand-600 font-bold' 
        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
    }`}>
      <div className={`${active ? 'text-brand-500' : 'text-slate-400 group-hover:text-slate-600'}`}>
        {icon}
      </div>
      <span className="hidden lg:block mr-3">{label}</span>
      {active && <div className="hidden lg:block absolute right-0 w-1.5 h-8 bg-brand-500 rounded-l-full" />}
    </button>
  );
}
