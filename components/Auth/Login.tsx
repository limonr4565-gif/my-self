
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppState, UserStatus } from '../../types';
import { APP_CONFIG } from '../../constants';
import { User, Lock, ArrowLeft } from 'lucide-react';

interface Props {
  state: AppState;
  updateState: (updater: Partial<AppState>) => void;
}

const Login: React.FC<Props> = ({ state, updateState }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Check Admin from State
    if (username === state.adminUsername && password === state.adminPassword) {
      updateState({ isAdmin: true, currentUser: null });
      navigate('/admin');
      return;
    }

    // Check User
    const user = state.users.find(u => u.username === username && u.password === password);
    if (user) {
      if (user.status === UserStatus.BLOCKED) {
        setError('Your account is blocked! Contact Admin.');
        return;
      }
      updateState({ currentUser: user, isAdmin: false });
      navigate('/dashboard');
      return;
    }

    setError('Invalid Username or Password!');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-green-100">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-green-600 mb-6 hover:text-green-700 font-medium"
        >
          <ArrowLeft className="w-4 h-4" /> 
          {state.language === 'bn' ? 'ফিরে যান' : 'Go Back'}
        </button>

        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-green-700">{APP_CONFIG.businessName[state.language]}</h1>
          <p className="text-sm text-gray-500 mt-1">{state.language === 'bn' ? 'লগইন করুন' : 'Login to Continue'}</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {state.language === 'bn' ? 'ইউজারনেম' : 'Username'}
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <User className="w-5 h-5" />
              </span>
              <input 
                type="text" 
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500"
                placeholder="Enter username"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {state.language === 'bn' ? 'পাসওয়ার্ড' : 'Password'}
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <Lock className="w-5 h-5" />
              </span>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500"
                placeholder="Enter password"
              />
            </div>
          </div>

          {error && <p className="text-red-500 text-sm text-center font-medium">{error}</p>}

          <button 
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition shadow-lg active:scale-95"
          >
            {state.language === 'bn' ? 'প্রবেশ করুন' : 'Log In'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
