'use client';

import React from 'react';
import Link from 'next/link';

export default function PricingPage() {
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
            <Link href="/" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors duration-200">
              Generator
            </Link>
            <button className="px-4 py-2 bg-white text-black text-sm font-semibold rounded-full hover:bg-zinc-200 transition-colors">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-grow max-w-7xl mx-auto px-4 py-16 w-full relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-96 bg-indigo-500/20 blur-[120px] rounded-full pointer-events-none -z-10"></div>

        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            Simple, transparent pricing.
          </h1>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto">
            Choose the plan that fits your design workflow. No hidden fees, cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          
          <div className="p-8 rounded-3xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm flex flex-col hover:border-zinc-700 transition-all duration-300">
            <div className="mb-4">
              <h3 className="text-lg font-medium text-zinc-300">Hobby</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-white">$0</span>
                <span className="text-zinc-500">/mo</span>
              </div>
              <p className="text-zinc-400 text-sm mt-2">Perfect for experimenting.</p>
            </div>
            <ul className="space-y-3 mb-8 flex-1">
              <li className="flex items-center gap-3 text-sm text-zinc-300">
                <CheckIcon /> Unlimited CSS generation
              </li>
              <li className="flex items-center gap-3 text-sm text-zinc-300">
                <CheckIcon /> Basic Mesh Gradients
              </li>
              <li className="flex items-center gap-3 text-sm text-zinc-300">
                <CheckIcon /> Copy to Clipboard
              </li>
            </ul>
            <button className="w-full py-3 rounded-xl border border-zinc-700 text-white font-medium hover:bg-zinc-800 transition-colors">
              Current Plan
            </button>
          </div>

          <div className="relative p-8 rounded-3xl border border-indigo-500/50 bg-zinc-900/80 backdrop-blur-md flex flex-col shadow-2xl shadow-indigo-500/10 transform hover:-translate-y-1 transition-all duration-300">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full text-xs font-bold text-white tracking-wide shadow-lg">
              MOST POPULAR
            </div>
            <div className="mb-4">
              <h3 className="text-lg font-medium text-indigo-400">Pro Designer</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-white">$9</span>
                <span className="text-zinc-500">/mo</span>
              </div>
              <p className="text-zinc-400 text-sm mt-2">For serious UI/UX work.</p>
            </div>
            <ul className="space-y-3 mb-8 flex-1">
              <li className="flex items-center gap-3 text-sm text-white">
                <CheckIcon active /> Save your presets
              </li>
              <li className="flex items-center gap-3 text-sm text-white">
                <CheckIcon active /> 4K Mesh Gradient Export
              </li>
              <li className="flex items-center gap-3 text-sm text-white">
                <CheckIcon active /> React & Tailwind Components
              </li>
              <li className="flex items-center gap-3 text-sm text-white">
                <CheckIcon active /> Figma Plugin Access
              </li>
            </ul>
            <button className="w-full py-3 rounded-xl bg-white text-black font-bold hover:bg-zinc-200 transition-colors shadow-lg shadow-indigo-500/20">
              Get Started
            </button>
          </div>

          <div className="p-8 rounded-3xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm flex flex-col hover:border-zinc-700 transition-all duration-300">
            <div className="mb-4">
              <h3 className="text-lg font-medium text-zinc-300">Team</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-white">$29</span>
                <span className="text-zinc-500">/mo</span>
              </div>
              <p className="text-zinc-400 text-sm mt-2">For agencies and startups.</p>
            </div>
            <ul className="space-y-3 mb-8 flex-1">
              <li className="flex items-center gap-3 text-sm text-zinc-300">
                <CheckIcon /> Everything in Pro
              </li>
              <li className="flex items-center gap-3 text-sm text-zinc-300">
                <CheckIcon /> Shared Team Library
              </li>
              <li className="flex items-center gap-3 text-sm text-zinc-300">
                <CheckIcon /> API Access
              </li>
              <li className="flex items-center gap-3 text-sm text-zinc-300">
                <CheckIcon /> Priority Support
              </li>
            </ul>
            <button className="w-full py-3 rounded-xl border border-zinc-700 text-white font-medium hover:bg-zinc-800 transition-colors">
              Contact Sales
            </button>
          </div>

        </div>
      </main>

      <footer className="w-full py-8 text-center border-t border-zinc-800/50 mt-auto bg-zinc-950/50 backdrop-blur-sm">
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

function CheckIcon({ active }: { active?: boolean }) {
  return (
    <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${active ? 'bg-indigo-500 text-white' : 'bg-zinc-800 text-zinc-400'}`}>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
    </div>
  );
}