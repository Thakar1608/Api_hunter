
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 text-zinc-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      <header className="bg-white/70 border-b border-zinc-200 sticky top-0 z-50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between h-20 items-center">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:rounded-xl group-hover:bg-emerald-600 shadow-xl shadow-zinc-200">
                <span className="text-white font-black text-xl tracking-tighter italic">E</span>
              </div>
              <div>
                <h1 className="text-xl font-black text-zinc-900 tracking-tight leading-none">EMP<span className="text-emerald-600">HUB</span></h1>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em] mt-1">Management System</p>
              </div>
            </Link>
            <nav className="hidden md:flex items-center gap-1 bg-zinc-100/50 p-1.5 rounded-2xl border border-zinc-200/50">
              <Link
                to="/"
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${isActive('/') ? 'text-zinc-900 bg-white shadow-md shadow-zinc-200/50' : 'text-zinc-500 hover:text-zinc-900 hover:bg-white/50'
                  }`}
              >
                Directory
              </Link>
              <Link
                to="/add"
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${isActive('/add') ? 'text-emerald-700 bg-emerald-50 shadow-md shadow-emerald-100' : 'text-zinc-500 hover:text-emerald-600 hover:bg-emerald-50/50'
                  }`}
              >
                Add Member
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-12">
        {children}
      </main>

      <footer className="bg-white border-t border-zinc-200 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
             <h1 className="text-lg font-black text-zinc-900 tracking-tight">EMP<span className="text-emerald-600">HUB</span></h1>
             <p className="text-sm text-zinc-500 font-medium mt-1">Efficient corporate resource management.</p>
          </div>
          <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest">
            &copy; {new Date().getFullYear()} EMP HUB CORE. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
