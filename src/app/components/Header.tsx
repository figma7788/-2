import React from 'react';
import { Search, ShoppingBag } from 'lucide-react';

export function Header() {
  return (
    <header className="relative z-40 h-16 border-b border-zinc-800 bg-[#050505] flex items-stretch sticky top-0">
      {/* Logo Module */}
      <div className="md:w-64 flex bg-[#050505] w-full border-zinc-800 border-r pr-6 pl-6 items-center justify-between">
        <div className="w-2 h-2 bg-[#C39944] rounded-none"></div>
      </div>

      {/* Navigation Modules */}
      <nav className="hidden md:flex flex-1 items-stretch">
        {['Platform', 'Solutions', 'Enterprise'].map((item, index) => (
          <a 
            key={item}
            href="#" 
            className="flex items-center px-8 border-r border-zinc-800 text-xs font-mono uppercase tracking-widest hover:bg-zinc-900 hover:text-white transition-colors text-zinc-400"
          >
            <span className={index === 0 ? "text-[#C39944] mr-2" : "text-zinc-600 mr-2"}>
              0{index + 1}.
            </span>
            {item}
          </a>
        ))}
      </nav>

      {/* Utility Modules */}
      <div className="flex items-stretch">
        <div className="flex items-center border-l border-zinc-800 bg-[#050505]">
          <input 
            type="text" 
            placeholder="CMD_SEARCH" 
            className="bg-transparent text-xs font-mono text-zinc-300 px-6 py-2 w-48 focus:outline-none placeholder:text-zinc-700 uppercase"
          />
          <button className="px-4 h-full hover:text-white border-l border-zinc-800 text-zinc-400 transition-colors">
            <Search size={18} strokeWidth={1.5} />
          </button>
        </div>
        <button className="px-6 border-l border-zinc-800 text-white hover:bg-[#C39944] transition-colors h-full flex items-center justify-center">
          <ShoppingBag size={18} strokeWidth={1.5} />
        </button>
      </div>
    </header>
  );
}
