import React from 'react';
import CoinRow from './CoinRow';
import { AlertCircle, HelpCircle } from 'lucide-react';

/**
 * CoinTable Component
 * 
 * Props:
 * - coins: array of filtered coin objects
 * - loading: boolean representing loading status
 * - showTips: boolean indicating if interview tips should be shown
 * 
 * Structure:
 * - HTML5 Semantic elements (`table`, `thead`, `tbody`, `th`, `td`).
 * - Displays skeleton loading rows using our custom `animate-shimmer` CSS class.
 * - Handles empty results states gracefully when searches yield no matches.
 */
export default function CoinTable({ coins, loading, showTips }) {
  
  // Show table skeleton rows during loading
  const renderSkeletons = () => {
    return [...Array(8)].map((_, i) => (
      <tr key={i} className="border-b border-slate-900 bg-slate-950/20">
        <td className="px-6 py-5.5"><div className="h-4 w-4 rounded bg-slate-800 animate-pulse"></div></td>
        <td className="px-6 py-5.5">
          <div className="flex items-center space-x-3">
            <div className="h-8 w-8 rounded-full bg-slate-800 animate-pulse"></div>
            <div className="h-4 w-24 rounded bg-slate-800 animate-pulse"></div>
            <div className="h-3 w-8 rounded bg-slate-800/60 animate-pulse"></div>
          </div>
        </td>
        <td className="px-6 py-5.5"><div className="ml-auto h-4 w-20 rounded bg-slate-800 animate-pulse"></div></td>
        <td className="px-6 py-5.5"><div className="ml-auto h-4 w-16 rounded bg-slate-800 animate-pulse"></div></td>
        <td className="hidden px-6 py-5.5 md:table-cell"><div className="ml-auto h-4 w-28 rounded bg-slate-800 animate-pulse"></div></td>
        <td className="hidden px-6 py-5.5 lg:table-cell"><div className="ml-auto h-4 w-24 rounded bg-slate-800/60 animate-pulse"></div></td>
      </tr>
    ));
  };

  return (
    <div className="relative">
      
      {/* Interview Explanation Tip Overlay */}
      {showTips && (
        <div className="mb-4 rounded-xl border border-cyan-500/30 bg-cyan-950/40 p-4 text-xs leading-relaxed text-cyan-200 backdrop-blur-sm">
          <p className="font-semibold text-cyan-400 mb-1">💡 Interview Tip: Lists & Reusable Rows</p>
          <ul className="list-disc pl-4 space-y-1">
            <li><strong>The Key Prop:</strong> When mapping elements (e.g. <code className="bg-cyan-900/40 px-1 py-0.5 rounded text-cyan-300">coin.id</code>), React requires a unique <code className="bg-cyan-900/40 px-1 py-0.5 rounded text-cyan-300">key</code> prop. This helps React identify which items have changed, been added, or removed, optimizing virtual DOM reconciliation.</li>
            <li><strong>Responsive Tables:</strong> By using classes like <code className="bg-cyan-900/40 px-1 py-0.5 rounded text-cyan-300">hidden md:table-cell</code>, columns are hidden on mobile devices and only displayed on larger screens, preventing layout squishing.</li>
          </ul>
        </div>
      )}

      {/* Responsive Table Wrapper */}
      <div className="w-full overflow-x-auto rounded-2xl border border-slate-900 bg-slate-950/20 backdrop-blur-sm">
        <table className="w-full border-collapse text-left">
          
          {/* Table Header */}
          <thead className="border-b border-slate-900 bg-slate-900/40 text-xs font-semibold uppercase tracking-wider text-slate-400">
            <tr>
              <th scope="col" className="px-6 py-4">#</th>
              <th scope="col" className="px-6 py-4">Coin</th>
              <th scope="col" className="px-6 py-4 text-right">Price</th>
              <th scope="col" className="px-6 py-4 text-right">24h Change</th>
              <th scope="col" className="hidden px-6 py-4 text-right md:table-cell">Market Cap</th>
              <th scope="col" className="hidden px-6 py-4 text-right lg:table-cell">24h Volume</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-slate-900/40">
            {loading ? (
              renderSkeletons()
            ) : coins.length > 0 ? (
              coins.map((coin, index) => (
                <CoinRow key={coin.id} coin={coin} index={index} />
              ))
            ) : (
              // Empty Search Results Row
              <tr>
                <td colSpan="6" className="px-6 py-12 text-center text-slate-400">
                  <div className="flex flex-col items-center justify-center space-y-3">
                    <AlertCircle className="h-8 w-8 text-slate-600" />
                    <span className="text-sm font-medium">No cryptocurrencies match your search.</span>
                    <span className="text-xs text-slate-500">Try adjusting your spelling or filters.</span>
                  </div>
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
}
