
import React, { useState, useMemo } from 'react';
import { AppState, CartItem, Product, Category, Order, OrderStatus } from '../../types';
import { APP_CONFIG } from '../../constants';
import { 
  Menu, User, ShoppingCart, History, PhoneCall, Home, 
  Search, Trash2, Plus, Minus, X, Check, ArrowRight,
  MessageCircle, Mail, Globe, MapPin, ShoppingBag, Bell
} from 'lucide-react';

interface Props {
  state: AppState;
  updateState: (updater: Partial<AppState>) => void;
  logout: () => void;
}

const UserDashboard: React.FC<Props> = ({ state, updateState, logout }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'shop' | 'orders' | 'profile'>('shop');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [isSearchVisible, setSearchVisible] = useState(false);

  const t = {
    search: state.language === 'bn' ? 'পণ্য খুঁজুন...' : 'Search products...',
    cart: state.language === 'bn' ? 'কার্ড' : 'Cart',
    orderNow: state.language === 'bn' ? 'অর্ডার করুন' : 'Order Now',
    total: state.language === 'bn' ? 'মোট হিসাব' : 'Total Amount',
    labor: state.language === 'bn' ? 'লেবার কস্ট' : 'Labor Cost',
    subtotal: state.language === 'bn' ? 'উপ-মোট' : 'Subtotal',
    stockOut: state.language === 'bn' ? 'স্টক নেই' : 'Stock Out',
    addToCart: state.language === 'bn' ? 'যুক্ত করুন' : 'Add to Cart',
    categories: state.language === 'bn' ? 'ক্যাটাগরি' : 'Categories',
    allItems: state.language === 'bn' ? 'সবগুলো পণ্য' : 'All Items',
    remaining: state.language === 'bn' ? 'অবশিষ্ট' : 'REMAINING',
  };

  const filteredProducts = useMemo(() => {
    return state.products.filter(p => {
      const matchCat = selectedCategory === 'all' || p.category === selectedCategory;
      const name = state.language === 'bn' ? p.nameBn : p.nameEn;
      const matchSearch = name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [state.products, selectedCategory, searchQuery, state.language]);

  const cartStats = useMemo(() => {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const labor = cart.reduce((sum, item) => sum + (item.laborCost * item.quantity), 0);
    return { subtotal, labor, total: subtotal + labor };
  }, [cart]);

  const addToCart = (product: Product) => {
    if (!product.isAvailable) return;
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateCartQty = (id: string, qty: number) => {
    if (qty <= 0) {
      setCart(prev => prev.filter(i => i.id !== id));
      return;
    }
    setCart(prev => prev.map(i => i.id === id ? { ...i, quantity: qty } : i));
  };

  const placeOrder = () => {
    if (cart.length === 0) return;
    const newOrder: Order = {
      id: Date.now().toString(),
      userId: state.currentUser!.id,
      userName: state.currentUser!.name,
      userPhone: state.currentUser!.phone,
      items: cart,
      totalAmount: cartStats.total,
      paidAmount: 0,
      status: OrderStatus.PENDING,
      date: new Date().toLocaleDateString(),
      paymentMethod: 'Cash on Delivery'
    };
    updateState({ orders: [newOrder, ...state.orders] });
    const message = `New Order from ${state.currentUser?.name} (${state.currentUser?.phone})\nTotal: ৳${cartStats.total}\nItems: ${cart.map(i => `${state.language === 'bn' ? i.nameBn : i.nameEn} x${i.quantity}`).join(', ')}`;
    const waUrl = `https://wa.me/${APP_CONFIG.helpline}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
    setCart([]);
    setCartOpen(false);
    setActiveTab('orders');
    alert(state.language === 'bn' ? 'অর্ডারটি সফল হয়েছে!' : 'Order Placed Successfully!');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 pb-24 md:pb-0">
      {/* Dynamic Header */}
      <header className="bg-green-600 text-white p-3 md:p-4 sticky top-0 z-40 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="p-2 hover:bg-green-700 rounded-full transition active:scale-95">
              <Menu className="w-6 h-6" />
            </button>
            <div className="md:block">
              <h1 className="text-lg md:text-xl font-bold leading-none">{APP_CONFIG.businessName[state.language]}</h1>
              <p className="text-[9px] md:text-[10px] opacity-80 mt-0.5 tracking-wide">{APP_CONFIG.owner[state.language]}</p>
            </div>
          </div>
          
          <div className="hidden md:flex flex-grow max-w-md mx-4 relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-green-300">
              <Search className="w-4 h-4" />
            </span>
            <input 
              type="text" 
              placeholder={t.search} 
              className="w-full bg-green-700/50 border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-white transition outline-none" 
              value={searchQuery} 
              onChange={e => setSearchQuery(e.target.value)} 
            />
          </div>

          <div className="flex items-center gap-2">
             <button onClick={() => updateState({ language: state.language === 'bn' ? 'en' : 'bn'})} className="text-[10px] md:text-xs font-bold border-2 border-white/40 px-2 py-1 rounded-lg active:bg-white active:text-green-600 transition">
               {state.language === 'bn' ? 'ENGLISH' : 'বাংলা'}
             </button>
             <button onClick={() => setCartOpen(true)} className="md:flex p-2 hover:bg-green-700 rounded-full transition relative active:scale-95">
              <ShoppingCart className="w-6 h-6" />
              {cart.length > 0 && <span className="absolute top-1 right-1 bg-red-500 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold border-2 border-green-600">{cart.length}</span>}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar Toggle */}
        {isSearchVisible && (
          <div className="mt-3 md:hidden relative animate-in slide-in-from-top duration-300">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-green-300">
              <Search className="w-4 h-4" />
            </span>
            <input 
              type="text" 
              autoFocus
              placeholder={t.search} 
              className="w-full bg-green-700/50 border-none rounded-2xl py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-white transition outline-none" 
              value={searchQuery} 
              onChange={e => setSearchQuery(e.target.value)} 
            />
          </div>
        )}
      </header>

      {/* Main Content Scrollable Area */}
      <main className="flex-grow container mx-auto px-3 py-4">
        {activeTab === 'shop' && (
          <>
            {/* Categories Bar */}
            <div className="mb-4 overflow-x-auto whitespace-nowrap pb-2 flex gap-3 scrollbar-hide">
              <button 
                onClick={() => setSelectedCategory('all')} 
                className={`text-xs md:text-sm px-4 py-2.5 rounded-2xl font-bold transition-all shadow-sm ${selectedCategory === 'all' ? 'bg-green-600 text-white scale-105' : 'bg-white text-gray-500 hover:bg-green-50'}`}
              >
                {t.allItems}
              </button>
              {state.categories.map(cat => (
                <button 
                  key={cat.id} 
                  onClick={() => setSelectedCategory(cat.id)} 
                  className={`text-xs md:text-sm px-4 py-2.5 rounded-2xl font-bold transition-all shadow-sm ${selectedCategory === cat.id ? 'bg-green-600 text-white scale-105' : 'bg-white text-gray-500 hover:bg-green-50'}`}
                >
                  {state.language === 'bn' ? cat.nameBn : cat.nameEn}
                </button>
              ))}
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {filteredProducts.map(p => (
                <div key={p.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col group">
                  <div className="relative aspect-square overflow-hidden bg-slate-100">
                    <img src={p.images[0]} alt={state.language === 'bn' ? p.nameBn : p.nameEn} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                    {!p.isAvailable && <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px] flex items-center justify-center text-white font-bold text-[10px] md:text-xs uppercase tracking-widest">{t.stockOut}</div>}
                  </div>
                  <div className="p-3 flex-grow flex flex-col">
                    <h3 className="font-bold text-gray-800 text-[13px] md:text-base leading-tight mb-1 line-clamp-2">{state.language === 'bn' ? p.nameBn : p.nameEn}</h3>
                    <p className="text-[10px] text-gray-400 font-bold mb-2 uppercase tracking-tighter">{p.weight}</p>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex flex-col">
                         {p.isAvailable ? (
                           <span className="text-green-700 font-black text-sm md:text-lg">৳{p.price}</span>
                         ) : (
                           <span className="text-slate-300 font-bold text-xs line-through">৳{p.price}</span>
                         )}
                      </div>
                      <button 
                        disabled={!p.isAvailable} 
                        onClick={() => addToCart(p)} 
                        className={`p-2.5 rounded-xl transition-all shadow-sm active:scale-90 ${p.isAvailable ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-slate-100 text-slate-300 cursor-not-allowed'}`}
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Empty State */}
            {filteredProducts.length === 0 && (
              <div className="py-20 flex flex-col items-center text-center opacity-40">
                <Search className="w-16 h-16 mb-4" />
                <p className="font-bold">{state.language === 'bn' ? 'কোন পণ্য পাওয়া যায়নি' : 'No products found'}</p>
              </div>
            )}
          </>
        )}

        {activeTab === 'orders' && (
          <div className="space-y-4 max-w-2xl mx-auto">
             <h2 className="text-xl md:text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
               <History className="w-6 h-6 text-green-600" />
               {state.language === 'bn' ? 'অর্ডার হিস্টোরি' : 'Order History'}
             </h2>
             {state.orders.filter(o => o.userId === state.currentUser?.id).length === 0 ? (
               <div className="text-center py-20 text-slate-400">
                 <ShoppingBag className="w-16 h-16 mx-auto mb-4 opacity-10" />
                 <p>{state.language === 'bn' ? 'আপনি এখনো কোনো অর্ডার করেননি' : 'You haven\'t placed any orders yet'}</p>
               </div>
             ) : (
               state.orders.filter(o => o.userId === state.currentUser?.id).map(o => (
                 <div key={o.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 animate-in fade-in slide-in-from-bottom-2 duration-500">
                   <div className="flex justify-between items-start mb-3">
                     <div className="flex flex-col">
                       <span className="text-[10px] text-slate-400 font-mono tracking-tighter uppercase">ID: {o.id.slice(-8)}</span>
                       <span className="text-xs text-slate-500">{o.date}</span>
                     </div>
                     <span className={`text-[10px] font-black px-3 py-1 rounded-lg uppercase tracking-wider ${o.status === OrderStatus.DELIVERED ? 'bg-green-100 text-green-700' : o.status === OrderStatus.CANCELLED ? 'bg-red-50 text-red-700' : 'bg-orange-50 text-orange-700'}`}>
                       {o.status}
                     </span>
                   </div>
                   <div className="space-y-2 mb-4">
                     {o.items.map(item => (
                       <div key={item.id} className="text-xs md:text-sm flex justify-between items-center text-slate-600">
                         <span className="font-medium">{state.language === 'bn' ? item.nameBn : item.nameEn} <span className="text-[10px] text-slate-400">x{item.quantity}</span></span>
                         <span className="font-bold">৳{item.price * item.quantity}</span>
                       </div>
                     ))}
                   </div>
                   <div className="border-t border-slate-50 pt-3 flex flex-wrap justify-between items-center gap-2">
                      <div className="text-[10px] text-green-600 font-bold">PAID: ৳{o.paidAmount}</div>
                      <div className="text-[10px] text-red-500 font-bold">{t.remaining}: ৳{o.totalAmount - o.paidAmount}</div>
                      <div className="font-black text-slate-800">TOTAL: ৳{o.totalAmount}</div>
                   </div>
                 </div>
               ))
             )}
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="max-w-md mx-auto space-y-4 animate-in fade-in zoom-in-95 duration-300">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col items-center">
              <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center text-green-600 mb-4 border-4 border-white shadow-inner">
                <User className="w-12 h-12" />
              </div>
              <h2 className="text-2xl font-black text-slate-800">{state.currentUser?.name}</h2>
              <p className="text-slate-400 text-sm font-medium">@{state.currentUser?.username}</p>
            </div>
            
            <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-100 space-y-4">
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
                <div className="p-2 bg-white rounded-xl shadow-sm"><PhoneCall className="w-5 h-5 text-green-600" /></div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-black">Phone Number</p>
                  <p className="font-bold text-slate-700">{state.currentUser?.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
                <div className="p-2 bg-white rounded-xl shadow-sm"><MapPin className="w-5 h-5 text-green-600" /></div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-black">Delivery Address</p>
                  <p className="font-bold text-slate-700">{state.currentUser?.address}</p>
                </div>
              </div>
            </div>

            <button onClick={logout} className="w-full bg-red-50 text-red-600 font-black py-4 rounded-2xl hover:bg-red-100 transition shadow-sm active:scale-95">
              SIGN OUT
            </button>
          </div>
        )}
      </main>

      {/* Persistent Bottom Navigation for Mobile */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white border-t border-slate-100 flex justify-around items-center py-2 pb-6 px-4 z-40 shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
        <button onClick={() => { setActiveTab('shop'); setSearchVisible(false); }} className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'shop' && !isSearchVisible ? 'text-green-600 scale-110' : 'text-slate-400'}`}>
          <Home className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-widest">{state.language === 'bn' ? 'হোম' : 'Home'}</span>
        </button>
        <button onClick={() => setSearchVisible(!isSearchVisible)} className={`flex flex-col items-center gap-1 transition-all ${isSearchVisible ? 'text-green-600 scale-110' : 'text-slate-400'}`}>
          <Search className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-widest">{state.language === 'bn' ? 'সার্চ' : 'Search'}</span>
        </button>
        <button onClick={() => setCartOpen(true)} className="flex flex-col items-center gap-1 text-slate-400 relative">
          <div className="p-3 bg-green-600 text-white rounded-full -mt-10 shadow-xl border-4 border-slate-50 active:scale-90 transition-transform">
            <ShoppingCart className="w-6 h-6" />
            {cart.length > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold border-2 border-green-600">{cart.length}</span>}
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1 text-green-600">{state.language === 'bn' ? 'কার্ড' : 'Cart'}</span>
        </button>
        <button onClick={() => { setActiveTab('orders'); setSearchVisible(false); }} className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'orders' ? 'text-green-600 scale-110' : 'text-slate-400'}`}>
          <History className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-widest">{state.language === 'bn' ? 'অর্ডার' : 'Orders'}</span>
        </button>
        <button onClick={() => { setActiveTab('profile'); setSearchVisible(false); }} className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'profile' ? 'text-green-600 scale-110' : 'text-slate-400'}`}>
          <User className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-widest">{state.language === 'bn' ? 'প্রোফাইল' : 'Profile'}</span>
        </button>
      </nav>

      {/* Sidebar Drawer */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" onClick={() => setSidebarOpen(false)}></div>
          <div className="absolute inset-y-0 left-0 w-72 bg-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-out animate-in slide-in-from-left">
             <div className="p-8 bg-green-600 text-white rounded-br-[3rem]">
                <div className="flex justify-between items-center mb-8">
                  <div className="flex flex-col">
                    <h2 className="text-xl font-black tracking-tight">{APP_CONFIG.businessName[state.language]}</h2>
                    <p className="text-[10px] opacity-70 tracking-widest uppercase font-bold">{t.categories}</p>
                  </div>
                  <button onClick={() => setSidebarOpen(false)} className="p-2 bg-white/10 rounded-full"><X className="w-5 h-5" /></button>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-green-600 shadow-lg">
                    <User className="w-7 h-7" />
                  </div>
                  <div className="flex flex-col overflow-hidden">
                    <p className="font-black truncate">{state.currentUser?.name}</p>
                    <p className="text-xs opacity-75 font-bold">{state.currentUser?.phone}</p>
                  </div>
                </div>
             </div>
             <nav className="p-6 flex-grow space-y-2">
                <button onClick={() => { setActiveTab('profile'); setSidebarOpen(false); }} className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 text-slate-700 transition font-bold active:bg-slate-100">
                  <User className="w-5 h-5 text-green-600" /> {state.language === 'bn' ? 'আমার প্রোফাইল' : 'My Profile'}
                </button>
                <button onClick={() => { setActiveTab('orders'); setSidebarOpen(false); }} className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 text-slate-700 transition font-bold active:bg-slate-100">
                  <History className="w-5 h-5 text-green-600" /> {state.language === 'bn' ? 'অর্ডার তালিকা' : 'Order List'}
                </button>
                <a href={`tel:${APP_CONFIG.helpline}`} className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 text-slate-700 transition font-bold active:bg-slate-100">
                  <PhoneCall className="w-5 h-5 text-green-600" /> {state.language === 'bn' ? 'যোগাযোগ করুন' : 'Contact Support'}
                </a>
             </nav>
             <div className="p-6 border-t border-slate-50 text-center">
                <p className="text-[9px] text-slate-300 uppercase tracking-widest font-black leading-relaxed">M/S Master Traders<br/>Quality Grocery Provider</p>
             </div>
          </div>
        </div>
      )}

      {/* Cart Modal - Mobile Enhanced */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setCartOpen(false)}></div>
          <div className="relative w-full max-w-lg bg-slate-50 h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
             <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-green-600 text-white rounded-bl-[2rem]">
                <h2 className="text-xl font-black flex items-center gap-3"><ShoppingCart className="w-6 h-6" /> {t.cart}</h2>
                <button onClick={() => setCartOpen(false)} className="p-2 bg-white/10 rounded-full active:scale-90"><X className="w-6 h-6" /></button>
             </div>
             
             <div className="flex-grow overflow-y-auto p-4 space-y-4">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-slate-300 py-20">
                    <ShoppingBag className="w-20 h-20 mb-6 opacity-10" />
                    <p className="font-black text-lg uppercase tracking-widest">{state.language === 'bn' ? 'আপনার কার্ড খালি' : 'Cart is Empty'}</p>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100 animate-in fade-in slide-in-from-right-4">
                      <img src={item.images[0]} className="w-16 h-16 rounded-xl object-cover shadow-sm" alt="" />
                      <div className="flex-grow min-w-0">
                        <h4 className="font-bold text-sm leading-tight text-slate-700 truncate">{state.language === 'bn' ? item.nameBn : item.nameEn}</h4>
                        <p className="text-xs text-green-600 font-black mt-0.5">৳{item.price}</p>
                        <div className="flex items-center gap-3 mt-3">
                           <button onClick={() => updateCartQty(item.id, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center bg-slate-50 border border-slate-100 rounded-lg hover:bg-red-50 text-red-500 transition-colors"><Minus className="w-4 h-4" /></button>
                           <input type="number" className="w-10 text-center text-sm font-black border-none bg-transparent outline-none text-slate-700" value={item.quantity} onChange={e => updateCartQty(item.id, Number(e.target.value))} />
                           <button onClick={() => updateCartQty(item.id, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center bg-slate-50 border border-slate-100 rounded-lg hover:bg-green-50 text-green-600 transition-colors"><Plus className="w-4 h-4" /></button>
                        </div>
                      </div>
                      <div className="text-right flex flex-col items-end gap-1">
                        <p className="font-black text-sm text-slate-800">৳{item.price * item.quantity}</p>
                        <button onClick={() => updateCartQty(item.id, 0)} className="text-[10px] font-black text-red-400 mt-2 uppercase tracking-tighter hover:text-red-600 p-1">Remove</button>
                      </div>
                    </div>
                  ))
                )}
             </div>

             <div className="p-6 bg-white border-t border-slate-100 shadow-[0_-10px_30px_rgba(0,0,0,0.03)] rounded-t-[2.5rem]">
                <div className="space-y-2 mb-6 px-2">
                  <div className="flex justify-between text-slate-400 text-xs font-bold uppercase tracking-widest"><span>{t.subtotal}</span><span>৳{cartStats.subtotal}</span></div>
                  <div className="flex justify-between text-slate-400 text-xs font-bold uppercase tracking-widest"><span>{t.labor}</span><span>৳{cartStats.labor}</span></div>
                  <div className="flex justify-between font-black text-xl text-green-700 pt-3 mt-1 border-t border-slate-50 uppercase tracking-tight"><span>{t.total}</span><span>৳{cartStats.total}</span></div>
                </div>

                <div className="bg-red-50/50 p-4 rounded-2xl border border-red-100 mb-6 flex gap-3">
                  <div className="text-red-500 shrink-0"><InfoIcon className="w-5 h-5" /></div>
                  <p className="text-[10px] md:text-xs text-red-800 font-bold leading-tight italic">{APP_CONFIG.orderNote[state.language]}</p>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <button className="py-3.5 border-2 border-slate-100 rounded-2xl font-black text-[10px] text-slate-400 flex items-center justify-center gap-2 hover:bg-slate-50 transition uppercase tracking-widest active:scale-95"><div className="w-2 h-2 rounded-full bg-slate-200"></div> Online</button>
                  <button className="py-3.5 border-2 border-green-600 rounded-2xl font-black text-[10px] text-green-600 flex items-center justify-center gap-2 bg-green-50 shadow-inner uppercase tracking-widest active:scale-95"><div className="w-2 h-2 rounded-full bg-green-500 shadow-sm animate-pulse"></div> Cash</button>
                </div>

                <button 
                  disabled={cart.length === 0} 
                  onClick={placeOrder} 
                  className="w-full bg-green-600 text-white py-4.5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-green-700 transition shadow-xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed group mb-2"
                >
                  {t.orderNow} <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
             </div>
          </div>
        </div>
      )}

      {/* Mobile-Friendly Floating Buttons - Positioned above Bottom Nav */}
      <div className="fixed bottom-24 right-5 flex flex-col gap-3 items-end z-30 md:bottom-6">
        <a 
          href={`https://wa.me/${APP_CONFIG.helpline}`} 
          target="_blank" 
          className="bg-green-500 text-white p-3.5 rounded-2xl shadow-xl hover:scale-110 active:scale-90 transition-all border-4 border-white"
          title="WhatsApp Helpline"
        >
          <MessageCircle className="w-6 h-6" />
        </a>
        <a 
          href={`tel:${APP_CONFIG.contact}`} 
          className="bg-blue-500 text-white p-3.5 rounded-2xl shadow-xl hover:scale-110 active:scale-90 transition-all border-4 border-white"
          title="Call Helpline"
        >
          <PhoneCall className="w-6 h-6" />
        </a>
      </div>

      {/* Desktop Footer Only */}
      <footer className="hidden md:block mt-auto bg-slate-900 text-white py-12 px-6">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-xl font-black mb-6 tracking-tight">{APP_CONFIG.businessName[state.language]}</h3>
            <div className="space-y-4 text-slate-400 text-sm">
              <p className="flex items-center gap-3"><MapPin className="w-5 h-5 text-green-500" /> {APP_CONFIG.address[state.language]}</p>
              <p className="flex items-center gap-3"><PhoneCall className="w-5 h-5 text-green-500" /> {APP_CONFIG.contact}</p>
            </div>
          </div>
          <div className="flex flex-col md:items-end justify-center">
             <div className="flex gap-6 mb-6">
               <Globe className="w-6 h-6 text-slate-600" />
               <PhoneCall className="w-6 h-6 text-slate-600" />
               <Bell className="w-6 h-6 text-slate-600" />
             </div>
             <p className="text-[10px] text-slate-600 font-black uppercase tracking-[0.3em]">Master Traders Hub</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

const InfoIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
);

export default UserDashboard;
