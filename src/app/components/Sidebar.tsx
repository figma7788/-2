import React from 'react';

export function Sidebar() {
  return (
    <aside className="hidden md:flex flex-col w-16 border-r border-zinc-800 bg-[#050505] shrink-0 sticky top-16 h-[calc(100vh-4rem)]">
      <div className="flex-1 flex flex-col pt-32 pb-12 gap-x-12 gap-y-12 items-center justify-start">
        <div className="whitespace-nowrap text-[10px] uppercase text-zinc-600 tracking-widest font-mono -rotate-90">
          System Status: Normal
        </div>
        <div className="w-px h-24 bg-zinc-800"></div>
        <div className="-rotate-90 whitespace-nowrap text-[10px] font-mono uppercase tracking-widest text-zinc-600">
          Zone A-14
        </div>
      </div>
    </aside>
  );
}
