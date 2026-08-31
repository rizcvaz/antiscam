import React, { useState } from 'react';
import { 
  Home, 
  FileSearch, 
  Info, 
  Mail, 
  Menu, 
  X
} from 'lucide-react';

export default function Header({ activePage, onPageChange }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Beranda', icon: Home },
    { id: 'analyzer', label: 'Analisis Scam', icon: FileSearch },
    { id: 'about', label: 'Tentang', icon: Info },
    { id: 'contact', label: 'Kontak', icon: Mail },
  ];

  return (
    <header className="sticky top-0 z-50 relative bg-white border-4 border-[#1a1a1a] p-3 md:p-4 shadow-[6px_6px_0px_0px_#1a1a1a] w-full max-w-6xl mx-auto">
      <div className="flex justify-between items-center">
        <div 
          className="flex items-center gap-2 md:gap-3 cursor-pointer group"
          onClick={() => onPageChange('home')}
        >
        
          <img 
            src="/icon.png" 
            alt="Logo AntiScam"
            className="w-8 h-8 md:w-10 md:h-10 object-contain transform group-hover:rotate-6 transition-transform"
          />
          <h1 className="text-lg md:text-3xl font-black tracking-tight uppercase">
            <span className="text-[#1a1a1a]">Anti</span>
            <span className="bg-[#f5a623] text-[#1a1a1a] px-1.5 md:px-2 ml-0.5 md:ml-1 border-2 border-[#1a1a1a] text-sm md:text-base">Scam</span>
          </h1>
        </div>

        <nav className="hidden md:flex items-center gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`flex items-center gap-2 px-4 py-2 text-sm font-bold border-2 border-[#1a1a1a] transition-all ${
                  isActive
                    ? 'bg-[#f5a623] text-[#1a1a1a] shadow-[4px_4px_0px_0px_#1a1a1a] -translate-x-0.5 -translate-y-0.5'
                    : 'bg-[#f5f0eb] text-[#1a1a1a] hover:bg-[#e8e0d8] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_#1a1a1a]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden bg-[#f5f0eb] border-2 border-[#1a1a1a] p-1.5 hover:bg-[#e8e0d8] transition-all"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5 text-[#1a1a1a]" /> : <Menu className="w-5 h-5 text-[#1a1a1a]" />}
        </button>
      </div>

     
      {isMobileMenuOpen && (
        <nav className="md:hidden absolute left-0 right-0 top-full mt-0 bg-[#f5f0eb] border-4 border-t-0 border-[#1a1a1a] shadow-[0px_6px_0px_0px_#1a1a1a] z-50 flex flex-col gap-1.5 p-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onPageChange(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`flex items-center gap-2.5 px-3 py-2 text-sm font-bold border-2 border-[#1a1a1a] transition-all ${
                  isActive
                    ? 'bg-[#f5a623] text-[#1a1a1a] shadow-[4px_4px_0px_0px_#1a1a1a]'
                    : 'bg-[#f5f0eb] text-[#1a1a1a] hover:bg-[#e8e0d8]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}