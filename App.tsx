
import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { 
  AppState, User, Product, Order, Category, 
  Language, UserStatus, OrderStatus, CartItem 
} from './types';
import { 
  ADMIN_USERNAME, ADMIN_PASSWORD, 
  INITIAL_CATEGORIES, INITIAL_PRODUCTS 
} from './constants';

import LandingPage from './components/LandingPage';
import AdminPanel from './components/Admin/AdminPanel';
import UserDashboard from './components/User/UserDashboard';
import Login from './components/Auth/Login';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('master_traders_state');
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        ...parsed,
        adminUsername: parsed.adminUsername || ADMIN_USERNAME,
        adminPassword: parsed.adminPassword || ADMIN_PASSWORD
      };
    }
    return {
      users: [],
      products: INITIAL_PRODUCTS,
      categories: INITIAL_CATEGORIES,
      orders: [],
      currentUser: null,
      isAdmin: false,
      language: 'bn',
      adminUsername: ADMIN_USERNAME,
      adminPassword: ADMIN_PASSWORD
    };
  });

  useEffect(() => {
    localStorage.setItem('master_traders_state', JSON.stringify(state));
  }, [state]);

  const updateState = (updater: Partial<AppState>) => {
    setState(prev => ({ ...prev, ...updater }));
  };

  const logout = () => {
    updateState({ currentUser: null, isAdmin: false });
  };

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<LandingPage language={state.language} setLanguage={(l) => updateState({ language: l })} />} />
        <Route path="/login" element={
          <Login 
            state={state} 
            updateState={updateState} 
          />
        } />
        <Route path="/admin/*" element={
          state.isAdmin ? (
            <AdminPanel state={state} updateState={updateState} logout={logout} />
          ) : (
            <Navigate to="/login" />
          )
        } />
        <Route path="/dashboard/*" element={
          state.currentUser ? (
            state.currentUser.status === UserStatus.BLOCKED ? (
              <div className="min-h-screen flex items-center justify-center bg-red-50 p-4 text-center">
                <div className="bg-white p-8 rounded-lg shadow-lg border border-red-200">
                  <h1 className="text-2xl font-bold text-red-600 mb-4">Account Blocked! / অ্যাকাউন্ট ব্লক করা হয়েছে!</h1>
                  <p className="text-gray-600">Please contact admin to unblock your account.</p>
                  <button onClick={logout} className="mt-6 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">Logout</button>
                </div>
              </div>
            ) : (
              <UserDashboard state={state} updateState={updateState} logout={logout} />
            )
          ) : (
            <Navigate to="/login" />
          )
        } />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
