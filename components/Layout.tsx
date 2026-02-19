
import React from 'react';
import { Link } from 'react-router-dom';
import { BLOG_TITLE } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-[#fffaf0]/80 backdrop-blur-md border-b-2 border-slate-800/10">
        <nav className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="text-3xl font-bold text-emerald-800 handwritten tracking-widest">
            {BLOG_TITLE}
          </Link>
          <div className="space-x-8 text-slate-600 font-medium hidden md:flex">
            <Link to="/" className="hover:text-emerald-600 transition-colors">首頁</Link>
            <Link to="/posts" className="hover:text-emerald-600 transition-colors">所有文章</Link>
            <a href="#" className="hover:text-emerald-600 transition-colors">關於我</a>
          </div>
          {/* Mobile Menu Icon (Placeholder) */}
          <div className="md:hidden">
             <button className="text-slate-600">☰</button>
          </div>
        </nav>
      </header>

      <main className="flex-grow max-w-5xl mx-auto px-6 py-12 w-full">
        {children}
      </main>

      <footer className="bg-emerald-50 border-t-2 border-dashed border-emerald-200 py-12">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-emerald-800 handwritten text-2xl mb-4">{BLOG_TITLE}</p>
          <p className="text-slate-500 text-sm">© 2024 用心感受，溫柔紀錄。</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
