
import React, { useState } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { AppState, User, UserStatus, Product, Order, OrderStatus, Category } from '../../types';
import { APP_CONFIG } from '../../constants';
import { 
  Users, Package, History, Settings, LogOut, 
  Home, Plus, Trash2, Check, X, ShieldCheck, ShieldAlert,
  Printer, Save, CheckCircle2, ShoppingBag, Edit3, Eye, FileText, Upload, Image as ImageIcon, Menu, Download, Clock, Shield
} from 'lucide-react';

interface Props {
  state: AppState;
  updateState: (updater: Partial<AppState>) => void;
  logout: () => void;
}

const AdminPanel: React.FC<Props> = ({ state, updateState, logout }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const NavLinks = () => (
    <>
      <Link to="/admin" onClick={() => { setActiveTab('dashboard'); setMobileMenuOpen(false); }} className={`flex items-center gap-3 p-3.5 rounded-xl transition-all font-bold ${activeTab === 'dashboard' ? 'bg-green-700 shadow-inner' : 'hover:bg-green-700/50'}`}>
        <Home className="w-5 h-5" /> Dashboard
      </Link>
      <Link to="/admin/users" onClick={() => { setActiveTab('users'); setMobileMenuOpen(false); }} className={`flex items-center gap-3 p-3.5 rounded-xl transition-all font-bold ${activeTab === 'users' ? 'bg-green-700 shadow-inner' : 'hover:bg-green-700/50'}`}>
        <Users className="w-5 h-5" /> User List
      </Link>
      <Link to="/admin/products" onClick={() => { setActiveTab('products'); setMobileMenuOpen(false); }} className={`flex items-center gap-3 p-3.5 rounded-xl transition-all font-bold ${activeTab === 'products' ? 'bg-green-700 shadow-inner' : 'hover:bg-green-700/50'}`}>
        <Package className="w-5 h-5" /> Products
      </Link>
      <Link to="/admin/orders" onClick={() => { setActiveTab('orders'); setMobileMenuOpen(false); }} className={`flex items-center gap-3 p-3.5 rounded-xl transition-all font-bold ${activeTab === 'orders' ? 'bg-green-700 shadow-inner' : 'hover:bg-green-700/50'}`}>
        <History className="w-5 h-5" /> Sell History
      </Link>
      <Link to="/admin/settings" onClick={() => { setActiveTab('settings'); setMobileMenuOpen(false); }} className={`flex items-center gap-3 p-3.5 rounded-xl transition-all font-bold ${activeTab === 'settings' ? 'bg-green-700 shadow-inner' : 'hover:bg-green-700/50'}`}>
        <Settings className="w-5 h-5" /> Security
      </Link>
    </>
  );

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 text-slate-800">
      {/* Mobile Admin Header */}
      <div className="md:hidden bg-green-800 text-white p-4 flex justify-between items-center sticky top-0 z-50">
        <h2 className="font-black text-lg">Admin Panel</h2>
        <button onClick={() => setMobileMenuOpen(!isMobileMenuOpen)} className="p-2 bg-green-700 rounded-lg">
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar - Desktop & Mobile Drawer */}
      <aside className={`w-full md:w-64 bg-green-800 text-white flex-shrink-0 transition-all duration-300 md:block ${isMobileMenuOpen ? 'block' : 'hidden'} fixed md:sticky top-[64px] md:top-0 h-[calc(100vh-64px)] md:h-screen z-40 overflow-y-auto`}>
        <div className="hidden md:block p-8 text-center border-b border-green-700">
          <h2 className="text-xl font-black tracking-tight">Master Traders</h2>
          <p className="text-[10px] text-green-300 mt-1 font-black uppercase tracking-widest">Management System</p>
        </div>
        <nav className="p-4 space-y-2">
          <NavLinks />
          <button onClick={logout} className="flex items-center gap-3 p-3.5 rounded-xl w-full text-left hover:bg-red-700 transition-all mt-8 text-red-200 font-bold border-t border-green-700 pt-8">
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-4 md:p-8 overflow-y-auto max-w-full">
        <Routes>
          <Route index element={<AdminDashboard state={state} updateState={updateState} />} />
          <Route path="users" element={<UserManagement state={state} updateState={updateState} />} />
          <Route path="products" element={<ProductManagement state={state} updateState={updateState} />} />
          <Route path="orders" element={<OrderManagement state={state} updateState={updateState} />} />
          <Route path="settings" element={<AdminSettings state={state} updateState={updateState} />} />
        </Routes>
      </main>
    </div>
  );
};

// Sub-components for Admin
const AdminDashboard = ({ state, updateState }: { state: AppState, updateState: any }) => {
  const pendingOrders = state.orders.filter(o => o.status === OrderStatus.PENDING);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <h1 className="text-2xl md:text-3xl font-black text-slate-800">Operational Overview</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between group hover:border-blue-200 transition-colors">
          <div>
            <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">Total Users</p>
            <h3 className="text-2xl md:text-3xl font-black text-blue-600">{state.users.length}</h3>
          </div>
          <Users className="w-10 h-10 text-blue-100 group-hover:text-blue-200 transition-colors" />
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between group hover:border-green-200 transition-colors">
          <div>
            <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">Inventory Items</p>
            <h3 className="text-2xl md:text-3xl font-black text-green-600">{state.products.length}</h3>
          </div>
          <Package className="w-10 h-10 text-green-100 group-hover:text-green-200 transition-colors" />
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between group hover:border-purple-200 transition-colors">
          <div>
            <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">Processed Orders</p>
            <h3 className="text-2xl md:text-3xl font-black text-purple-600">{state.orders.length}</h3>
          </div>
          <History className="w-10 h-10 text-purple-100 group-hover:text-purple-200 transition-colors" />
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between group hover:border-orange-200 transition-colors">
          <div>
            <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">Total Revenue</p>
            <h3 className="text-2xl md:text-3xl font-black text-orange-600">৳{state.orders.reduce((sum, o) => sum + o.totalAmount, 0)}</h3>
          </div>
          <ShoppingBag className="w-10 h-10 text-orange-100 group-hover:text-orange-200 transition-colors" />
        </div>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-black flex items-center gap-3">
            <Clock className="w-6 h-6 text-orange-500" /> 
            Active Pending Orders
          </h2>
          <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-black">{pendingOrders.length} Waiting</span>
        </div>

        {pendingOrders.length === 0 ? (
          <div className="py-12 text-center text-slate-400 font-bold bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
            No pending orders at the moment.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-slate-50">
                  <th className="p-4 text-[10px] uppercase font-black tracking-widest text-slate-400">Order ID</th>
                  <th className="p-4 text-[10px] uppercase font-black tracking-widest text-slate-400">Customer</th>
                  <th className="p-4 text-[10px] uppercase font-black tracking-widest text-slate-400">Contact</th>
                  <th className="p-4 text-[10px] uppercase font-black tracking-widest text-slate-400">Total Bill</th>
                  <th className="p-4 text-[10px] uppercase font-black tracking-widest text-slate-400">Date</th>
                  <th className="p-4 text-[10px] uppercase font-black tracking-widest text-slate-400">Action</th>
                </tr>
              </thead>
              <tbody>
                {pendingOrders.map(o => (
                  <tr key={o.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-mono text-[10px] text-slate-400">#{o.id.slice(-8).toUpperCase()}</td>
                    <td className="p-4 font-black text-slate-700">{o.userName}</td>
                    <td className="p-4 font-bold text-slate-500">{o.userPhone}</td>
                    <td className="p-4 font-black text-green-600">৳{o.totalAmount}</td>
                    <td className="p-4 text-xs text-slate-400">{o.date}</td>
                    <td className="p-4">
                      <Link to="/admin/orders" className="text-xs font-black text-blue-600 hover:underline">View Details</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

const UserManagement = ({ state, updateState }: { state: AppState, updateState: any }) => {
  const [newUser, setNewUser] = useState({ name: '', address: '', phone: '', username: '', password: '' });

  const addUser = (e: React.FormEvent) => {
    e.preventDefault();
    const exists = state.users.some(u => u.username.toLowerCase() === newUser.username.toLowerCase());
    if (exists) {
      alert("ত্রুটি: এই ইউজারনেমটি ইতিমধ্যে ব্যবহার করা হয়েছে!");
      return;
    }
    const user: User = { ...newUser, id: Date.now().toString(), status: UserStatus.ACTIVE };
    updateState({ users: [...state.users, user] });
    setNewUser({ name: '', address: '', phone: '', username: '', password: '' });
  };

  const toggleBlock = (id: string) => {
    const users = state.users.map(u => 
      u.id === id ? { ...u, status: u.status === UserStatus.ACTIVE ? UserStatus.BLOCKED : UserStatus.ACTIVE } : u
    );
    updateState({ users });
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      <div className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-slate-100">
        <h2 className="text-xl font-black mb-6 flex items-center gap-2"><Plus className="w-6 h-6 text-green-600" /> Create New Customer</h2>
        <form onSubmit={addUser} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <input type="text" placeholder="Full Name" required className="p-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-green-500 outline-none text-sm font-bold" value={newUser.name} onChange={e => setNewUser({...newUser, name: e.target.value})} />
          <input type="text" placeholder="Address" required className="p-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-green-500 outline-none text-sm font-bold" value={newUser.address} onChange={e => setNewUser({...newUser, address: e.target.value})} />
          <input type="text" placeholder="Phone" required className="p-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-green-500 outline-none text-sm font-bold" value={newUser.phone} onChange={e => setNewUser({...newUser, phone: e.target.value})} />
          <input type="text" placeholder="Username" required className="p-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-green-500 outline-none text-sm font-bold" value={newUser.username} onChange={e => setNewUser({...newUser, username: e.target.value})} />
          <input type="password" placeholder="Password" required className="p-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-green-500 outline-none text-sm font-bold" value={newUser.password} onChange={e => setNewUser({...newUser, password: e.target.value})} />
          <button type="submit" className="bg-green-600 text-white font-black py-3 rounded-xl hover:bg-green-700 transition active:scale-95 shadow-lg shadow-green-100">Register User</button>
        </form>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
        <h2 className="text-xl font-black mb-6">User Access Management</h2>
        <div className="overflow-x-auto -mx-6 md:mx-0">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-slate-50">
                <th className="p-4 text-[10px] uppercase font-black tracking-widest text-slate-400">Customer Info</th>
                <th className="p-4 text-[10px] uppercase font-black tracking-widest text-slate-400">Username</th>
                <th className="p-4 text-[10px] uppercase font-black tracking-widest text-slate-400">Status</th>
                <th className="p-4 text-[10px] uppercase font-black tracking-widest text-slate-400">Action</th>
              </tr>
            </thead>
            <tbody>
              {state.users.map(u => (
                <tr key={u.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                  <td className="p-4">
                    <div className="flex flex-col">
                      <span className="font-black text-slate-700">{u.name}</span>
                      <span className="text-[10px] text-slate-400 font-bold uppercase">{u.phone} • {u.address}</span>
                    </div>
                  </td>
                  <td className="p-4 font-mono text-xs font-bold text-slate-500">@{u.username}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-lg text-[10px] font-black tracking-wider uppercase ${u.status === UserStatus.ACTIVE ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {u.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <button onClick={() => toggleBlock(u.id)} className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-[10px] font-black uppercase tracking-widest transition-all active:scale-95 shadow-md ${u.status === UserStatus.ACTIVE ? 'bg-red-500 shadow-red-100' : 'bg-green-500 shadow-green-100'}`}>
                      {u.status === UserStatus.ACTIVE ? <ShieldAlert className="w-3.5 h-3.5" /> : <ShieldCheck className="w-3.5 h-3.5" />}
                      {u.status === UserStatus.ACTIVE ? 'Block' : 'Unblock'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const ProductManagement = ({ state, updateState }: { state: AppState, updateState: any }) => {
  const [newProduct, setNewProduct] = useState<Partial<Product>>({ nameBn: '', nameEn: '', category: '1', weight: '', price: 0, laborCost: 0, images: [] });
  const [newCat, setNewCat] = useState({ bn: '', en: '' });
  const [isUploading, setIsUploading] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    setIsUploading(true);
    const readers = Array.from(files).map(file => {
      return new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });
    });
    Promise.all(readers).then(base64Images => {
      setNewProduct(prev => ({ ...prev, images: [...(prev.images || []), ...base64Images].slice(0, 5) }));
      setIsUploading(false);
    });
  };

  const removeImage = (index: number) => {
    setNewProduct(prev => ({ ...prev, images: prev.images?.filter((_, i) => i !== index) }));
  };

  const addProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.images || newProduct.images.length === 0) {
      alert("Please add at least one image.");
      return;
    }
    const p: Product = { ...newProduct as Product, id: Date.now().toString(), isAvailable: true };
    updateState({ products: [...state.products, p] });
    setNewProduct({ nameBn: '', nameEn: '', category: '1', weight: '', price: 0, laborCost: 0, images: [] });
  };

  const addCategory = () => {
    if (!newCat.bn || !newCat.en) return;
    const cat: Category = { id: Date.now().toString(), nameBn: newCat.bn, nameEn: newCat.en };
    updateState({ categories: [...state.categories, cat] });
    setNewCat({ bn: '', en: '' });
  };

  const updatePrice = (id: string, price: number) => {
    const products = state.products.map(p => p.id === id ? { ...p, price } : p);
    updateState({ products });
  };

  const toggleAvailability = (id: string) => {
    const products = state.products.map(p => p.id === id ? { ...p, isAvailable: !p.isAvailable } : p);
    updateState({ products });
  };

  const deleteProduct = (id: string) => {
    if(confirm("Are you sure?")) updateState({ products: state.products.filter(p => p.id !== id) });
  };

  return (
    <div className="space-y-8 max-w-full overflow-hidden">
      <div className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-slate-100">
        <h2 className="text-xl font-black mb-6">Create New Folder (Category)</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" placeholder="Name (Bengali)" className="p-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-green-500 outline-none text-sm font-bold" value={newCat.bn} onChange={e => setNewCat({...newCat, bn: e.target.value})} />
          <input type="text" placeholder="Name (English)" className="p-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-green-500 outline-none text-sm font-bold" value={newCat.en} onChange={e => setNewCat({...newCat, en: e.target.value})} />
          <button onClick={addCategory} className="md:col-span-2 bg-green-600 text-white px-6 py-3 rounded-xl font-black active:scale-95 transition-all shadow-lg shadow-green-100 uppercase tracking-widest text-xs">Register Folder</button>
        </div>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-slate-100">
        <h2 className="text-xl font-black mb-6">Add Inventory Item</h2>
        <form onSubmit={addProduct} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <input type="text" placeholder="Item Name (Bengali)" required className="p-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-green-500 outline-none text-sm font-bold" value={newProduct.nameBn} onChange={e => setNewProduct({...newProduct, nameBn: e.target.value})} />
            <input type="text" placeholder="Item Name (English)" required className="p-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-green-500 outline-none text-sm font-bold" value={newProduct.nameEn} onChange={e => setNewProduct({...newProduct, nameEn: e.target.value})} />
            <select className="p-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-green-500 outline-none text-sm font-bold" value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})}>
              {state.categories.map(c => <option key={c.id} value={c.id}>{c.nameBn} / {c.nameEn}</option>)}
            </select>
            <input type="text" placeholder="Weight/Size (e.g. 50kg)" required className="p-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-green-500 outline-none text-sm font-bold" value={newProduct.weight} onChange={e => setNewProduct({...newProduct, weight: e.target.value})} />
            <input type="number" placeholder="Price (৳)" required className="p-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-green-500 outline-none text-sm font-bold" value={newProduct.price || ''} onChange={e => setNewProduct({...newProduct, price: Number(e.target.value)})} />
            <input type="number" placeholder="Labor (৳)" required className="p-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-green-500 outline-none text-sm font-bold" value={newProduct.laborCost || ''} onChange={e => setNewProduct({...newProduct, laborCost: Number(e.target.value)})} />
          </div>

          <div className="space-y-3">
            <label className="block text-[10px] uppercase font-black text-slate-400 tracking-[0.2em]">Visual Assets (Up to 5)</label>
            <div className="flex flex-wrap gap-4 items-center">
              {newProduct.images?.map((img, idx) => (
                <div key={idx} className="relative w-24 h-24 rounded-2xl border-4 border-white overflow-hidden shadow-md group">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                  <button type="button" onClick={() => removeImage(idx)} className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"><X className="w-3 h-3" /></button>
                </div>
              ))}
              {(newProduct.images?.length || 0) < 5 && (
                <label className={`w-24 h-24 border-4 border-dashed border-slate-100 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-green-200 hover:bg-green-50 transition-all ${isUploading ? 'opacity-50 cursor-wait' : ''}`}>
                  <Upload className="w-6 h-6 text-slate-300" />
                  <span className="text-[10px] mt-2 font-black text-slate-400 uppercase">Add</span>
                  <input type="file" className="hidden" accept="image/*" multiple onChange={handleImageUpload} disabled={isUploading} />
                </label>
              )}
            </div>
          </div>

          <button type="submit" className="w-full bg-green-600 text-white font-black py-4 rounded-2xl hover:bg-green-700 transition shadow-xl active:scale-95 flex items-center justify-center gap-3 uppercase tracking-widest text-xs">
            <ImageIcon className="w-5 h-5" /> Push to Inventory
          </button>
        </form>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-slate-100">
        <h2 className="text-xl font-black mb-6">Inventory Overview</h2>
        <div className="overflow-x-auto -mx-6 md:mx-0">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-slate-50">
                <th className="p-4 text-[10px] uppercase font-black tracking-widest text-slate-400">Asset</th>
                <th className="p-4 text-[10px] uppercase font-black tracking-widest text-slate-400">Classification</th>
                <th className="p-4 text-[10px] uppercase font-black tracking-widest text-slate-400">Unit Price (৳)</th>
                <th className="p-4 text-[10px] uppercase font-black tracking-widest text-slate-400">Stock Status</th>
                <th className="p-4 text-[10px] uppercase font-black tracking-widest text-slate-400">Mgmt</th>
              </tr>
            </thead>
            <tbody>
              {state.products.map(p => (
                <tr key={p.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-4">
                      <img src={p.images[0]} className="w-12 h-12 rounded-xl object-cover shadow-sm ring-2 ring-white" alt="" />
                      <div>
                        <div className="font-black text-slate-700 text-sm">{p.nameBn}</div>
                        <div className="text-[10px] text-slate-400 font-bold italic">{p.nameEn} • {p.weight}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-[10px] font-black uppercase text-slate-500 bg-slate-100 px-2 py-1 rounded-lg">
                      {state.categories.find(c => c.id === p.category)?.nameBn}
                    </span>
                  </td>
                  <td className="p-4">
                    <input type="number" className="w-24 p-2 bg-slate-50 border-none rounded-lg text-sm font-black focus:ring-2 focus:ring-green-500 outline-none" value={p.price} onChange={e => updatePrice(p.id, Number(e.target.value))} />
                  </td>
                  <td className="p-4">
                     <button onClick={() => toggleAvailability(p.id)} className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all shadow-sm active:scale-95 ${p.isAvailable ? 'bg-green-100 text-green-700 ring-1 ring-green-200' : 'bg-red-50 text-red-600 ring-1 ring-red-100'}`}>
                      {p.isAvailable ? 'AVAILABLE' : 'STOCK OUT'}
                    </button>
                  </td>
                  <td className="p-4">
                    <button onClick={() => deleteProduct(p.id)} className="p-2.5 text-red-400 hover:bg-red-50 rounded-xl transition-all active:scale-90"><Trash2 className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const OrderManagement = ({ state, updateState }: { state: AppState, updateState: any }) => {
  const handleDelivery = (id: string) => {
    const orders = state.orders.map(o => o.id === id ? { ...o, status: OrderStatus.DELIVERED } : o);
    updateState({ orders });
  };
  const handleCancel = (id: string) => {
    if(confirm("Cancel this order?")) {
      const orders = state.orders.map(o => o.id === id ? { ...o, status: OrderStatus.CANCELLED } : o);
      updateState({ orders });
    }
  };
  const handlePaidAmount = (id: string, amount: number) => {
    const orders = state.orders.map(o => o.id === id ? { ...o, paidAmount: o.paidAmount + amount } : o);
    updateState({ orders });
    alert("আপনার অর্ডারটি সফল হয়েছে। আমাদের একজন প্রতিনিধি আপনার সাথে যোগাযোগ করবে");
  };

  const printInvoice = (order: Order) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;
    const itemsHtml = order.items.map(i => `
      <tr>
        <td style="padding: 10px; border-bottom: 1px solid #f0f0f0;">${i.nameBn} / ${i.nameEn}</td>
        <td style="padding: 10px; border-bottom: 1px solid #f0f0f0; text-align: center;">${i.quantity}</td>
        <td style="padding: 10px; border-bottom: 1px solid #f0f0f0; text-align: right;">৳${i.price}</td>
        <td style="padding: 10px; border-bottom: 1px solid #f0f0f0; text-align: right;">৳${i.price * i.quantity}</td>
      </tr>
    `).join('');

    const html = `
      <html>
        <head>
          <title>Invoice - ${order.id}</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;700&display=swap');
            body { font-family: 'Hind Siliguri', sans-serif; padding: 40px; color: #1e293b; background: white; }
            .header { text-align: center; border-bottom: 4px solid #16a34a; padding-bottom: 30px; margin-bottom: 30px; }
            .details { margin: 30px 0; display: flex; justify-content: space-between; font-size: 14px; line-height: 1.6; }
            table { width: 100%; border-collapse: collapse; margin: 30px 0; border: 1px solid #f0f0f0; }
            th { background: #f8fafc; text-align: left; padding: 12px; font-weight: 700; text-transform: uppercase; font-size: 11px; letter-spacing: 0.1em; color: #64748b; }
            .footer { margin-top: 50px; text-align: right; border-top: 2px solid #f0f0f0; padding-top: 20px; }
            .total-row { font-size: 18px; font-weight: 900; color: #16a34a; margin-top: 10px; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1 style="margin: 0; font-size: 32px;">${APP_CONFIG.businessName.bn}</h1>
            <p style="margin: 8px 0; font-weight: 600; font-size: 16px;">${APP_CONFIG.address.bn}</p>
            <p style="margin: 0; font-weight: 700; font-size: 18px;">মোবাইল: ${APP_CONFIG.contact}</p>
          </div>
          <div class="details">
            <div>
              <p><strong>INVOICE ID:</strong> ${order.id.slice(-10).toUpperCase()}</p>
              <p><strong>CUSTOMER:</strong> ${order.userName}</p>
              <p><strong>PHONE:</strong> ${order.userPhone}</p>
            </div>
            <div style="text-align: right;">
              <p><strong>DATE:</strong> ${order.date}</p>
              <p><strong>STATUS:</strong> ${order.status}</p>
            </div>
          </div>
          <table>
            <thead>
              <tr>
                <th>Product Description</th>
                <th style="text-align: center;">Qty</th>
                <th style="text-align: right;">Price</th>
                <th style="text-align: right;">Line Total</th>
              </tr>
            </thead>
            <tbody>${itemsHtml}</tbody>
          </table>
          <div class="footer">
            <p style="margin: 5px 0;">Total Amount: ৳${order.totalAmount}</p>
            <p style="margin: 5px 0;">Paid Amount: ৳${order.paidAmount}</p>
            <div class="total-row">Remaining Amount: ৳${order.totalAmount - order.paidAmount}</div>
          </div>
          <div style="margin-top: 100px; text-align: center; color: #94a3b8; font-size: 10px;">
            <p>This is a computer-generated invoice from M/S Master Traders System.</p>
          </div>
        </body>
      </html>
    `;
    printWindow.document.write(html);
    printWindow.document.close();
    setTimeout(() => printWindow.print(), 800);
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-slate-100 animate-in slide-in-from-right-4 duration-500 max-w-full overflow-hidden">
      <h2 className="text-xl font-black mb-6">Logistics & Sales History</h2>
      <div className="overflow-x-auto -mx-6 md:mx-0">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="bg-slate-50">
              <th className="p-4 text-[10px] uppercase font-black tracking-widest text-slate-400">Order ID</th>
              <th className="p-4 text-[10px] uppercase font-black tracking-widest text-slate-400">Customer Info</th>
              <th className="p-4 text-[10px] uppercase font-black tracking-widest text-slate-400">Billings (৳)</th>
              <th className="p-4 text-[10px] uppercase font-black tracking-widest text-slate-400">Workflow</th>
              <th className="p-4 text-[10px] uppercase font-black tracking-widest text-slate-400">Command</th>
            </tr>
          </thead>
          <tbody>
            {state.orders.map(o => (
              <tr key={o.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                <td className="p-4 font-mono text-[10px] text-slate-400">#{o.id.slice(-8).toUpperCase()}</td>
                <td className="p-4">
                  <div className="flex flex-col">
                    <span className="font-black text-slate-700 text-sm">{o.userName}</span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase">{o.userPhone}</span>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-black text-slate-700">Total: ৳{o.totalAmount}</span>
                    <span className="text-[10px] text-green-500 font-black">Paid: ৳{o.paidAmount}</span>
                    <span className="text-[10px] text-red-500 font-black">DUE: ৳{o.totalAmount - o.paidAmount}</span>
                  </div>
                </td>
                <td className="p-4">
                  <button onClick={() => o.status === OrderStatus.PENDING && handleDelivery(o.id)} className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-sm active:scale-95 flex items-center gap-2 ${o.status === OrderStatus.DELIVERED ? 'bg-green-100 text-green-700 ring-1 ring-green-200' : o.status === OrderStatus.CANCELLED ? 'bg-slate-100 text-slate-400' : 'bg-red-500 text-white shadow-red-100'}`}>
                    {o.status === OrderStatus.DELIVERED ? <CheckCircle2 className="w-3 h-3" /> : null}
                    {o.status === OrderStatus.DELIVERED ? 'DELIVERED' : o.status === OrderStatus.CANCELLED ? 'CANCELLED' : 'DISPATCH'}
                  </button>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <button title="Print Invoice" onClick={() => printInvoice(o)} className="p-2.5 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 active:scale-90 shadow-sm transition-all"><Printer className="w-4 h-4" /></button>
                    <button title="Download PDF" onClick={() => printInvoice(o)} className="p-2.5 bg-green-50 text-green-600 rounded-xl hover:bg-green-100 active:scale-90 shadow-sm transition-all"><Download className="w-4 h-4" /></button>
                    <button title="Cancel Order" onClick={() => handleCancel(o.id)} className="p-2.5 bg-red-50 text-red-500 rounded-xl hover:bg-red-100 active:scale-90 shadow-sm transition-all"><X className="w-4 h-4" /></button>
                    <div className="relative">
                      <input type="number" placeholder="৳ PAY" className="w-24 p-2.5 bg-slate-50 border-none rounded-xl text-[10px] font-black outline-none focus:ring-2 focus:ring-green-500" onKeyDown={e => {
                        if (e.key === 'Enter') {
                          handlePaidAmount(o.id, Number((e.target as HTMLInputElement).value));
                          (e.target as HTMLInputElement).value = '';
                        }
                      }} />
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const AdminSettings = ({ state, updateState }: { state: AppState, updateState: any }) => {
  const [newUsername, setNewUsername] = useState(state.adminUsername || '');
  const [newPassword, setNewPassword] = useState(state.adminPassword || '');
  
  const handleUpdateCredentials = () => {
    if (!newUsername.trim() || !newPassword.trim()) {
      alert("Username and Password cannot be empty!");
      return;
    }
    updateState({ 
      adminUsername: newUsername, 
      adminPassword: newPassword 
    });
    alert("Admin credentials updated successfully! Please use new details for next login.");
  };

  return (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 max-w-md mx-auto animate-in zoom-in-95 duration-300 mt-10">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-4 bg-orange-50 rounded-2xl"><Shield className="w-8 h-8 text-orange-500" /></div>
        <h2 className="text-2xl font-black text-slate-800 tracking-tight">System Security</h2>
      </div>
      <div className="space-y-6">
        <div>
          <label className="block text-[10px] uppercase font-black text-slate-400 tracking-[0.2em] mb-3 ml-2">Admin Username</label>
          <input 
            type="text" 
            placeholder="New Admin Username" 
            className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-green-500 outline-none text-sm font-bold shadow-inner" 
            value={newUsername} 
            onChange={e => setNewUsername(e.target.value)} 
          />
        </div>
        <div>
          <label className="block text-[10px] uppercase font-black text-slate-400 tracking-[0.2em] mb-3 ml-2">Admin Password</label>
          <input 
            type="password" 
            placeholder="New Admin Password" 
            style={{ WebkitTextSecurity: 'disc' } as any} 
            className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-green-500 outline-none text-sm font-bold shadow-inner" 
            value={newPassword} 
            onChange={e => setNewPassword(e.target.value)} 
          />
        </div>
        <button 
          onClick={handleUpdateCredentials} 
          className="w-full bg-slate-800 text-white font-black py-4 rounded-2xl shadow-xl shadow-slate-200 hover:bg-slate-900 transition-all active:scale-95 uppercase tracking-widest text-xs"
        >
          Update Admin Credentials
        </button>
      </div>
    </div>
  );
};

export default AdminPanel;
