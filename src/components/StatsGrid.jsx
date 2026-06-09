import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, BarChart3, AlertCircle } from 'lucide-react';

/**
 * StatsGrid Component
 * 
 * Props:
 * - coins: array of coin data objects from CoinGecko API
 * - loading: boolean representing loading status
 * 
 * Purpose:
 * - Dynamically calculates aggregate stats from the active dataset.
 * - Showcases Javascript array methods like `.reduce` and sorting, which look great in interviews.
 */
export default function StatsGrid({ coins, loading, showTips }) {
  // If loading or empty, show skeletons
  if (loading || !coins || coins.length === 0) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="rounded-2xl border border-slate-900 bg-slate-950 p-5 shadow-lg">
            <div className="flex items-center justify-between">
              <div className="h-4 w-24 rounded bg-slate-800 animate-pulse"></div>
              <div className="h-8 w-8 rounded-lg bg-slate-800 animate-pulse"></div>
            </div>
            <div className="mt-4 h-8 w-36 rounded bg-slate-800 animate-pulse"></div>
            <div className="mt-2 h-4 w-44 rounded bg-slate-800 animate-pulse"></div>
          </div>
        ))}
      </div>
    );
  }

  // 1. Calculate Total Market Cap (Sum of all market caps in the list)
  const totalMarketCap = coins.reduce((acc, coin) => acc + (coin.market_cap || 0), 0);

  // 2. Calculate Average 24h Price Change Percentage
  const validChanges = coins.filter(c => typeof c.price_change_percentage_24h === 'number');
  const avgChange = validChanges.length > 0 
    ? validChanges.reduce((acc, c) => acc + c.price_change_percentage_24h, 0) / validChanges.length 
    : 0;

  // 3. Find Top Gainer (Highest 24h percentage change)
  const topGainer = [...coins].sort((a, b) => 
    (b.price_change_percentage_24h || -999) - (a.price_change_percentage_24h || -999)
  )[0];

  // 4. Find Top Loser (Lowest 24h percentage change)
  const topLoser = [...coins].sort((a, b) => 
    (a.price_change_percentage_24h || 999) - (b.price_change_percentage_24h || 999)
  )[0];

  // Helper function to format large currency amounts
  const formatCurrency = (value) => {
    if (value >= 1.0e12) return `$${(value / 1.0e12).toFixed(2)}T`;
    if (value >= 1.0e9) return `$${(value / 1.0e9).toFixed(2)}B`;
    if (value >= 1.0e6) return `$${(value / 1.0e6).toFixed(2)}M`;
    return `$${value.toLocaleString()}`;
  };

  return (
    <div className="relative">
      {/* Interactive Explanation Overlay */}
      {showTips && (
        <div className="mb-4 rounded-xl border border-cyan-500/30 bg-cyan-950/40 p-4 text-xs leading-relaxed text-cyan-200 backdrop-blur-sm">
          <p className="font-semibold text-cyan-400 mb-1">💡 Interview Tip: Derivative State & Performance</p>
          <p>
            Rather than maintaining duplicate states like <code className="bg-cyan-900/40 px-1 py-0.5 rounded text-cyan-300">topGainer</code> or <code className="bg-cyan-900/40 px-1 py-0.5 rounded text-cyan-300">totalMarketCap</code>, we compute them <strong>dynamically</strong> from the main <code className="bg-cyan-900/40 px-1 py-0.5 rounded text-cyan-300">coins</code> state on each render.
            This avoids "single source of truth" sync errors and saves memory. (If calculations were heavy, we'd wrap them in a <code className="bg-cyan-900/40 px-1 py-0.5 rounded text-cyan-300">useMemo</code> hook!).
          </p>
        </div>
      )}

      {/* Grid Layout */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        
        {/* Card 1: Total Cap */}
        <div className="group rounded-2xl border border-slate-900 bg-slate-950 p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-slate-800 hover:shadow-cyan-500/5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-400">Total Market Cap (Top 50)</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors duration-300">
              <DollarSign className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-slate-100">{formatCurrency(totalMarketCap)}</h3>
            <p className="mt-1 text-xs text-slate-500">Cumulative value of top 50 assets</p>
          </div>
        </div>

        {/* Card 2: Market Sentiment */}
        <div className="group rounded-2xl border border-slate-900 bg-slate-950 p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-slate-800 hover:shadow-cyan-500/5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-400">Avg Market Change (24h)</span>
            <div className={`flex h-8 w-8 items-center justify-center rounded-lg group-hover:text-white transition-colors duration-300 ${
              avgChange >= 0 
                ? 'bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500' 
                : 'bg-rose-500/10 text-rose-400 group-hover:bg-rose-500'
            }`}>
              <BarChart3 className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className={`text-2xl font-bold ${avgChange >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {avgChange >= 0 ? '+' : ''}{avgChange.toFixed(2)}%
            </h3>
            <p className="mt-1 text-xs text-slate-500">Average price movement</p>
          </div>
        </div>

        {/* Card 3: Top Gainer */}
        {topGainer && (
          <div className="group rounded-2xl border border-slate-900 bg-slate-950 p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-slate-800 hover:shadow-emerald-500/5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-400">Top Gainer (24h)</span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-300">
                <TrendingUp className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-slate-100">{topGainer.name}</h3>
                <p className="mt-1 text-xs text-slate-500">Symbol: {topGainer.symbol.toUpperCase()}</p>
              </div>
              <div className="text-right">
                <span className="rounded-lg bg-emerald-500/10 px-2.5 py-1 text-sm font-semibold text-emerald-400">
                  +{topGainer.price_change_percentage_24h?.toFixed(2)}%
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Card 4: Top Loser */}
        {topLoser && (
          <div className="group rounded-2xl border border-slate-900 bg-slate-950 p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-slate-800 hover:shadow-rose-500/5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-400">Top Loser (24h)</span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-500/10 text-rose-400 group-hover:bg-rose-500 group-hover:text-white transition-colors duration-300">
                <TrendingDown className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-slate-100">{topLoser.name}</h3>
                <p className="mt-1 text-xs text-slate-500">Symbol: {topLoser.symbol.toUpperCase()}</p>
              </div>
              <div className="text-right">
                <span className="rounded-lg bg-rose-500/10 px-2.5 py-1 text-sm font-semibold text-rose-400">
                  {topLoser.price_change_percentage_24h?.toFixed(2)}%
                </span>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
