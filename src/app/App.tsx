import React from 'react';
import '@/styles/fonts.css';
import '@/styles/custom.css';
import { Header } from '@/app/components/Header';
import { Sidebar } from '@/app/components/Sidebar';
import { Hero } from '@/app/components/Hero';
import { Features } from '@/app/components/Features';

import { SystemFlow } from '@/app/components/SystemFlow';



import { Footer } from '@/app/components/Footer';

export default function App() {
  return (
    <div className="font-sans text-zinc-400 min-h-screen flex flex-col selection:bg-[#C39944] selection:text-white bg-[#050505]">
      {/* Fixed Grid Background (Subtle) */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.03] bg-grid"></div>

      <Header />

      <main className="relative z-10 flex-1 flex flex-col md:flex-row">
        <Sidebar />
        
        <div className="flex-1 flex flex-col min-w-0">
          <Hero />
          <Features />

          <SystemFlow />



          <Footer />
        </div>
      </main>
    </div>
  );
}
