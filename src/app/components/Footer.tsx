import React from 'react';
import { Clock, ShieldCheck } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-[#050505] text-zinc-500 font-mono relative z-20">
      {/* Overlay Texture */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#18181b_1px,transparent_1px),linear-gradient(to_bottom,#18181b_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none opacity-[0.15]"
        style={{ maskImage: 'radial-gradient(ellipse 60% 50% at 50% 0%, #000 70%, transparent 100%)', WebkitMaskImage: 'radial-gradient(ellipse 60% 50% at 50% 0%, #000 70%, transparent 100%)' }}
      ></div>



      {/* Bottom Control Bar */}
      <div className="border-t border-zinc-800 bg-[#080808] px-8 py-4 flex flex-col md:flex-row items-center justify-between text-xs text-zinc-600 relative z-20">
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
          <span>© 2025 AlxC. All rights reserved.</span>
        </div>
        <div className="flex items-center gap-2 mt-2 md:mt-0 font-mono text-[10px]">
          <span className="w-1.5 h-1.5 rounded-full bg-zinc-600"></span>
          <span>System fully operational</span>
        </div>
      </div>
    </footer>
  );
}
