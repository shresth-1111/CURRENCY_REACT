import React from 'react';
import { Coins, GraduationCap, Radio } from 'lucide-react';

/**
 * Navbar Component
 * 
 * Props:
 * - showTips: boolean indicating if Interview Tips mode is active
 * - setShowTips: function to toggle the Interview Tips mode
 * - isApiHealthy: boolean indicating if the last CoinGecko API request succeeded
 * 
 * Design Details:
 * - Uses 'flex' and 'items-center' for horizontal alignment.
 * - Backdrop blur ('backdrop-blur-md') and translucent bg ('bg-slate-900/80') 
 *   create a sleek modern glassmorphism effect.
 * - Sticky positioning ('sticky top-0') ensures access to navigation and prep mode toggle while scrolling.
 */
export default function Navbar({ showTips, setShowTips, isApiHealthy }) {
  return (
    <nav className="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo & Brand Section */}
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-500 text-white shadow-lg shadow-cyan-500/20">
              <Coins className="h-6 w-6 animate-pulse" />
            </div>
            <div>
              <span className="bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-xl font-bold tracking-tight text-transparent">
                CryptoTracker
              </span>
              <span className="ml-2 rounded-md bg-indigo-500/10 px-1.5 py-0.5 text-xs font-semibold text-indigo-400">
                v1.0
              </span>
            </div>
          </div>

          {/* Right Section: Status Indicator & Interview Prep Toggle */}
          <div className="flex items-center space-x-4">
            
            {/* API Status Indicator */}
            <div className="hidden items-center space-x-2 rounded-full border border-slate-800 bg-slate-900/50 px-3 py-1.5 text-xs sm:flex">
              <span className="relative flex h-2 w-2">
                {isApiHealthy ? (
                  <>
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
                  </>
                ) : (
                  <>
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75"></span>
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-500"></span>
                  </>
                )}
              </span>
              <span className="text-slate-400 font-medium">
                {isApiHealthy ? 'CoinGecko Connected' : 'Connection Error'}
              </span>
            </div>

            {/* Interview Prep Toggle Button */}
            <button
              onClick={() => setShowTips(!showTips)}
              className={`flex items-center space-x-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-all duration-300 cursor-pointer ${
                showTips
                  ? 'border-cyan-500 bg-cyan-950/30 text-cyan-400 shadow-md shadow-cyan-500/10 scale-105'
                  : 'border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700 hover:bg-slate-800'
              }`}
              title="Toggle Explanation Overlays for your Interview"
            >
              <GraduationCap className={`h-5 w-5 ${showTips ? 'animate-bounce text-cyan-400' : ''}`} />
              <span>{showTips ? 'Hide Prep Tips' : 'Show Prep Tips'}</span>
            </button>
            
          </div>

        </div>
      </div>
    </nav>
  );
}
