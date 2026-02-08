import React from 'react';
import Spline from '@splinetool/react-spline';
import { ErrorBoundary } from './ErrorBoundary';

const SplineScene = React.memo(() => {
  return (
    <Spline 
      scene="https://prod.spline.design/xB3cQg2tf7H-2H1A/scene.splinecode"
      className="w-full h-full object-cover opacity-80 mix-blend-screen"
    />
  );
});

export const SplineBackground = React.memo(() => {
  return (
    <div className="absolute inset-0 z-20">
      <ErrorBoundary fallback={
        <div className="absolute inset-0 flex items-center justify-center">
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(195,153,68,0.1),transparent_70%)]"></div>
           <div className="w-[600px] h-[600px] border border-zinc-800 rounded-full animate-[spin_30s_linear_infinite] opacity-30"></div>
           <div className="absolute w-[450px] h-[450px] border border-dashed border-[#C39944]/30 rounded-full animate-[spin_40s_linear_infinite_reverse]"></div>
        </div>
      }>
        <SplineScene />
      </ErrorBoundary>
    </div>
  );
});