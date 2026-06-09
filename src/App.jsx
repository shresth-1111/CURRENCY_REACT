import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { RefreshCw, TrendingUp, AlertTriangle } from 'lucide-react';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import StatsGrid from './components/StatsGrid';
import CoinTable from './components/CoinTable';
import InterviewGuide from './components/InterviewGuide';

/**
 * Main App Component
 * 
 * Design Concept:
 * - Built as a responsive dashboard SPA with a sleek dark theme.
 * - Flexbox column layout ensures footer stays at the bottom (`flex flex-col min-h-screen`).
 * - Layout uses a grid and spacing utilities (`space-y-8`) for visual structure.
 */
export default function App() {
  /*
   * ==========================================
   * STATE MANAGEMENT (useState Hooks)
   * ==========================================
   * React hooks are simple functions that let us "hook into" React state and lifecycle features from function components.
   */
  
  // coins: Holds the master list of cryptocurrency objects returned from the CoinGecko API.
  const [coins, setCoins] = useState([]);
  
  // loading: A boolean to track if the network request is pending. Shows skeletons when true.
  const [loading, setLoading] = useState(true);
  
  // error: Captures any HTTP errors (like 429 rate limit or 500 server errors) to show in the UI.
  const [error, setError] = useState(null);
  
  // searchTerm: Bound to the controlled search input field, filtering the displayed list.
  const [searchTerm, setSearchTerm] = useState('');
  
  // showTips: Enables or disables the internship interview tips & guidelines.
  const [showTips, setShowTips] = useState(false);
  
  // isApiHealthy: Passed to the navbar status badge to indicate successful data resolution.
  const [isApiHealthy, setIsApiHealthy] = useState(true);
  
  // isRefreshing: Triggers the spinning animation on the reload button while active.
  const [isRefreshing, setIsRefreshing] = useState(false);

  /*
   * ==========================================
   * API INTEGRATION & LIFE CYCLE (useEffect Hook)
   * ==========================================
   * The useEffect hook tells React that your component needs to do something after rendering.
   * By passing an empty array `[]` as the second argument, we tell React to run this effect
   * only ONCE, when the component is first created (mounted) on the page.
   */
  useEffect(() => {
    fetchCoins();
  }, []);

  /**
   * Fetches the top 50 cryptocurrencies ordered by market capitalization from CoinGecko.
   */
  const fetchCoins = async () => {
    setLoading(true);
    setIsRefreshing(true);
    setError(null);
    
    try {
      const response = await axios.get(
        'https://api.coingecko.com/api/v3/coins/markets',
        {
          params: {
            vs_currency: 'usd',
            order: 'market_cap_desc',
            per_page: 50,
            page: 1,
            sparkline: false,
          },
        }
      );
      
      setCoins(response.data);
      setIsApiHealthy(true);
    } catch (err) {
      console.error('API Error:', err);
      setIsApiHealthy(false);
      
      // Handle CoinGecko's rate-limiting error code (429) gracefully
      if (err.response && err.response.status === 429) {
        setError('Rate limit exceeded (API Code 429). CoinGecko free tier allows 10-30 requests/min. Please wait a minute and refresh.');
      } else {
        setError('Failed to fetch cryptocurrency listings. Check your internet connection or try again later.');
      }
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  /*
   * ==========================================
   * COMPUTED STATE (Filtering Logic)
   * ==========================================
   * We calculate filtered coins directly on each render based on the searchTerm.
   * This is efficient and keeps our state sync-free.
   */
  const filteredCoins = coins.filter((coin) => {
    const term = searchTerm.toLowerCase();
    return (
      coin.name.toLowerCase().includes(term) ||
      coin.symbol.toLowerCase().includes(term)
    );
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans antialiased selection:bg-cyan-500/30">
      
      {/* Navbar Section */}
      <Navbar 
        showTips={showTips} 
        setShowTips={setShowTips} 
        isApiHealthy={isApiHealthy} 
      />

      {/* Main Container */}
      <main className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Header and Refresh Row */}
        <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl bg-gradient-to-r from-slate-100 to-slate-400 bg-clip-text text-transparent">
              Crypto Market Dashboard
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Real-time prices and market activity for top 50 cryptocurrencies.
            </p>
          </div>
          
          {/* Refresh Action Button */}
          <button
            onClick={fetchCoins}
            disabled={loading}
            className="flex items-center justify-center space-x-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-300 hover:text-white shadow-md transition-all duration-300 hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            title="Refresh prices"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>{isRefreshing ? 'Refreshing...' : 'Refresh Data'}</span>
          </button>
        </div>

        {/* Global Error Banner */}
        {error && (
          <div className="flex items-start space-x-3 rounded-2xl border border-rose-500/20 bg-rose-950/20 p-4 text-sm text-rose-400">
            <AlertTriangle className="h-5 w-5 shrink-0 text-rose-400 mt-0.5" />
            <div>
              <p className="font-bold">Fetch Warning</p>
              <p className="mt-1 text-xs opacity-90 leading-relaxed">{error}</p>
            </div>
          </div>
        )}

        {/* Search Bar Section */}
        <div className="flex justify-center md:justify-start">
          <SearchBar 
            value={searchTerm} 
            onChange={setSearchTerm} 
            showTips={showTips} 
          />
        </div>

        {/* Stats Grid Overview */}
        <StatsGrid 
          coins={coins} 
          loading={loading} 
          showTips={showTips} 
        />

        {/* Cryptocurrency Listings Table */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-xl font-bold text-slate-200">Market Prices</h2>
            <span className="text-xs text-slate-500 font-medium">
              Showing {filteredCoins.length} of {coins.length} coins
            </span>
          </div>
          <CoinTable 
            coins={filteredCoins} 
            loading={loading} 
            showTips={showTips} 
          />
        </div>

        {/* Study Guide / Interview prep cheatsheet */}
        <InterviewGuide showTips={showTips} />

      </main>

      {/* Modern Dashboard Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/40 py-6 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0">
          <p>© 2026 CryptoTracker App. Built for Internship Portfolio.</p>
          <p>Market Data powered by CoinGecko API (Demo Tier).</p>
        </div>
      </footer>

    </div>
  );
}
