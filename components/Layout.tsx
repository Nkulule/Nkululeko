
import React from 'react';
import { AuthUser } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: AuthUser | null;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout }) => {
  const triggerAuth = (view: 'login' | 'signup') => {
    window.dispatchEvent(new CustomEvent('trigger-auth', { detail: { view } }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fdfcfb]">
      <header className="festive-gradient text-white shadow-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
                <span className="text-3xl">🎄</span>
              </div>
              <div>
                <h1 className="text-xl font-black tracking-tighter uppercase leading-none">FCF Fund</h1>
                <p className="text-[10px] font-bold text-emerald-200 tracking-[0.2em] uppercase mt-1">EST. 2024</p>
              </div>
            </div>

            <nav className="flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-4 pl-4 border-l border-white/20">
                  <div className="text-right hidden md:block">
                    <p className="text-xs font-black leading-tight">{user.name}</p>
                    <p className="text-[9px] opacity-70 leading-tight uppercase tracking-widest font-bold">Family Treasurer</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <img src={user.avatar} className="w-10 h-10 rounded-full border-2 border-white/30 hover:scale-105 transition shadow-lg" alt={user.name} />
                    <button 
                      onClick={onLogout}
                      className="bg-white/10 hover:bg-white/20 p-2 rounded-lg transition-colors group"
                      title="Logout"
                    >
                      <span className="text-xs font-bold px-2">Logout</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => triggerAuth('login')}
                    className="text-white hover:text-emerald-200 px-4 py-2.5 rounded-xl font-bold text-sm transition-all"
                  >
                    Login
                  </button>
                  <button 
                    onClick={() => triggerAuth('signup')}
                    className="bg-emerald-400 hover:bg-white hover:text-emerald-900 text-emerald-950 px-5 py-2.5 rounded-xl font-black text-sm transition-all shadow-lg shadow-emerald-900/20 active:scale-95"
                  >
                    Sign Up
                  </button>
                </div>
              )}
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {children}
      </main>

      <footer className="bg-white border-t border-gray-100 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex justify-center space-x-2 text-2xl mb-4">
            <span>🎁</span><span>✨</span><span>🥂</span>
          </div>
          <p className="text-gray-400 text-sm font-medium">
            &copy; {new Date().getFullYear()} Family Christmas Fund. Making memories together.
          </p>
          {user && (
            <p className="text-[10px] text-gray-300 mt-2 uppercase tracking-widest">
              Secure Session: {user.name} ({user.role})
            </p>
          )}
        </div>
      </footer>
    </div>
  );
};

export default Layout;
