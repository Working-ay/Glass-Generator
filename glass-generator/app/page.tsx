'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

const hexToRgb = (hex: string) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : { r: 255, g: 255, b: 255 };
};

export default function GlassGenerator() {
  const [blur, setBlur] = useState(16);
  const [transparency, setTransparency] = useState(0.6);
  const [radius, setRadius] = useState(24);
  const [color, setColor] = useState('#ffffff');
  const [gradient, setGradient] = useState('');
  const [copied, setCopied] = useState(false);
  const [outline, setOutline] = useState(true);

  const generateMeshGradient = () => {
    const colors = [
      '#EF4444', '#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899', '#06B6D4', '#6366F1'
    ];
    
    const getRandomColor = () => colors[Math.floor(Math.random() * colors.length)];
    
    const newGradient = `
      radial-gradient(at 0% 0%, ${getRandomColor()} 0px, transparent 55%),
      radial-gradient(at 100% 0%, ${getRandomColor()} 0px, transparent 55%),
      radial-gradient(at 100% 100%, ${getRandomColor()} 0px, transparent 55%),
      radial-gradient(at 0% 100%, ${getRandomColor()} 0px, transparent 55%),
      radial-gradient(at 50% 50%, ${getRandomColor()} 0px, transparent 55%)
    `;
    
    setGradient(newGradient);
  };

  useEffect(() => {
    generateMeshGradient();
  }, []);

  const rgb = hexToRgb(color);
  const rgbaColor = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${transparency})`;

  const cssCode = `/* Glassmorphism CSS */
background: ${rgbaColor};
backdrop-filter: blur(${blur}px);
-webkit-backdrop-filter: blur(${blur}px);
border-radius: ${radius}px;
border: ${outline ? '1px solid rgba(255, 255, 255, 0.18)' : 'none'};
box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);`;

  const handleCopy = () => {
    navigator.clipboard.writeText(cssCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 font-sans selection:bg-indigo-500/30 flex flex-col">
      <nav className="border-b border-zinc-800 bg-[#09090b]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group cursor-pointer">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-300">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="font-bold text-xl tracking-tight text-white group-hover:text-indigo-400 transition-colors">GlassUI</span>
          </Link>
          
          <div className="flex items-center gap-8">
            <Link href="/pricing" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors duration-200">
              Pricing
            </Link>
            <button className="px-4 py-2 bg-white text-black text-sm font-semibold rounded-full hover:bg-zinc-200 transition-colors">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-grow max-w-7xl mx-auto px-4 py-12 w-full">
        <div className="text-center mb-12 space-y-2">
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-200 to-zinc-500">
            Craft your perfect glass.
          </h1>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto">
            Design beautiful, modern glassmorphism effects for your next project instantly.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          <div className="lg:col-span-7 xl:col-span-8 order-2 lg:order-1">
            <div className="relative w-full aspect-[4/3] lg:aspect-video rounded-3xl overflow-hidden shadow-2xl border border-zinc-800 bg-zinc-900 group">
              
              <div 
                className="absolute inset-0 opacity-60 transition-all duration-1000 ease-in-out"
                style={{ 
                  backgroundColor: '#18181b',
                  backgroundImage: gradient 
                }}
              />
              
              <div className="absolute inset-0 opacity-20 mix-blend-overlay" style={{backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`}}></div>

              <div className="absolute inset-0 flex items-center justify-center p-8">
                <div 
                  className="w-full max-w-md p-8 transition-all duration-300 ease-out flex flex-col gap-5 hover:scale-[1.02]"
                  style={{
                    backgroundColor: rgbaColor,
                    backdropFilter: `blur(${blur}px)`,
                    WebkitBackdropFilter: `blur(${blur}px)`,
                    borderRadius: `${radius}px`,
                    border: outline ? '1px solid rgba(255, 255, 255, 0.18)' : 'none',
                    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)'
                  }}
                >
                  <div className="flex items-center gap-4 mb-2">
                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-md shadow-inner border border-white/10">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/90">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                      </svg>
                    </div>
                    <div>
                      <div className="h-3 w-24 bg-white/40 rounded-full mb-2"></div>
                      <div className="h-2 w-16 bg-white/20 rounded-full"></div>
                    </div>
                  </div>
                  <div className="h-2 w-full bg-white/10 rounded-full"></div>
                  <div className="h-2 w-3/4 bg-white/10 rounded-full"></div>
                  <div className="h-2 w-5/6 bg-white/10 rounded-full"></div>
                  
                  <div className="mt-4 flex gap-3">
                    <div className="h-9 w-28 bg-white/20 rounded-xl backdrop-blur-md shadow-sm border border-white/5"></div>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-6 right-6 z-10">
                 <button
                  onClick={generateMeshGradient}
                  className="flex items-center gap-2 px-5 py-2.5 bg-zinc-900/80 hover:bg-zinc-800 text-white text-sm font-medium rounded-full backdrop-blur-md border border-zinc-700 transition-all shadow-lg hover:shadow-xl active:scale-95 group/btn"
                >
                  <svg className="group-hover/btn:rotate-180 transition-transform duration-500" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                    <path d="M3 3v5h5" />
                    <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                    <path d="M16 16h5v5" />
                  </svg>
                  Remix Background
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 xl:col-span-4 order-1 lg:order-2 space-y-6">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-lg font-semibold text-white">Customize</h2>
                <div className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)] animate-pulse"></div>
              </div>

              <div className="space-y-7">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-medium text-zinc-400">Blur</label>
                    <span className="text-xs font-mono bg-zinc-800 px-2 py-1 rounded text-zinc-300">{blur}px</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="50"
                    value={blur}
                    onChange={(e) => setBlur(Number(e.target.value))}
                    className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer hover:bg-zinc-700 transition-colors"
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-medium text-zinc-400">Transparency</label>
                    <span className="text-xs font-mono bg-zinc-800 px-2 py-1 rounded text-zinc-300">{Math.round(transparency * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={transparency}
                    onChange={(e) => setTransparency(Number(e.target.value))}
                    className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer hover:bg-zinc-700 transition-colors"
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-medium text-zinc-400">Rounded Corners</label>
                    <span className="text-xs font-mono bg-zinc-800 px-2 py-1 rounded text-zinc-300">{radius}px</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="50"
                    value={radius}
                    onChange={(e) => setRadius(Number(e.target.value))}
                    className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer hover:bg-zinc-700 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-800/50">
                   <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-400 block">Tint Color</label>
                    <div className="flex items-center gap-3 p-2.5 bg-zinc-950 border border-zinc-800 rounded-xl hover:border-zinc-700 transition-colors group cursor-pointer">
                      <div className="relative w-8 h-8 rounded-full overflow-hidden border border-zinc-700 shadow-sm shrink-0 ring-2 ring-transparent group-hover:ring-zinc-700 transition-all">
                        <input
                          type="color"
                          value={color}
                          onChange={(e) => setColor(e.target.value)}
                          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] p-0 m-0 border-0 cursor-pointer"
                        />
                      </div>
                      <span className="text-xs font-mono text-zinc-400 uppercase truncate group-hover:text-zinc-200 transition-colors">{color}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-400 block">Glass Border</label>
                    <button
                      onClick={() => setOutline(!outline)}
                      className={`w-full h-[52px] flex items-center justify-center gap-2 rounded-xl border text-sm font-medium transition-all duration-300 ${
                        outline 
                          ? 'bg-indigo-500/10 border-indigo-500/50 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.15)]' 
                          : 'bg-zinc-950 border-zinc-800 text-zinc-500 hover:border-zinc-700 hover:text-zinc-400'
                      }`}
                    >
                      {outline ? (
                        <>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                          Active
                        </>
                      ) : (
                        <>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line></svg>
                          Hidden
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-black border border-zinc-800 rounded-2xl p-6 shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-50"></div>
              
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-zinc-300 flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-400">
                    <polyline points="16 18 22 12 16 6"></polyline>
                    <polyline points="8 6 2 12 8 18"></polyline>
                  </svg>
                  CSS Code
                </h2>
                <button
                  onClick={handleCopy}
                  className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg border transition-all active:scale-95 ${copied ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border-zinc-700'}`}
                >
                  {copied ? (
                    <>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      Copied!
                    </>
                  ) : (
                    <>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                      </svg>
                      Copy CSS
                    </>
                  )}
                </button>
              </div>

              <div className="relative group/code">
                <pre className="font-mono text-sm leading-relaxed text-zinc-400 overflow-x-auto whitespace-pre-wrap break-all p-4 bg-zinc-900/50 rounded-lg border border-zinc-800/50 hover:border-zinc-700 transition-colors">
                  <code>{cssCode}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="w-full py-8 text-center border-t border-zinc-800/50 mt-8 bg-zinc-950/50 backdrop-blur-sm">
        <p className="text-sm text-zinc-500 flex items-center justify-center gap-1.5">
          Made with 
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-red-500/80 animate-pulse">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
          by <span className="text-zinc-300 font-semibold hover:text-indigo-400 transition-colors cursor-pointer">AyrixMC</span>
        </p>
      </footer>
    </div>
  );
}