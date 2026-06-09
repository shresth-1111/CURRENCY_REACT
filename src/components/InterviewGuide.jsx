import React, { useState } from 'react';
import { BookOpen, Code, Compass, Layout, Sparkles } from 'lucide-react';

/**
 * InterviewGuide Component
 * 
 * Purpose:
 * - Serves as an interactive Cheat Sheet/Prep Card for internship interviews.
 * - Explains React Hooks, State Flow, API Details, and Tailwind classes used in the project.
 * 
 * Design Details:
 * - Layout uses internal local state to toggle tabs (React Hooks, Tailwind CSS, Architecture).
 * - Code syntax highlighting is styled using Tailwind classes for readability.
 */
export default function InterviewGuide({ showTips }) {
  const [activeTab, setActiveTab] = useState('react');

  if (!showTips) return null;

  const tabs = [
    { id: 'react', name: 'React Hooks', icon: Code },
    { id: 'tailwind', name: 'Tailwind CSS', icon: Layout },
    { id: 'api', name: 'API & Architecture', icon: Compass }
  ];

  return (
    <div className="rounded-2xl border border-cyan-500/30 bg-slate-950/60 p-6 shadow-xl backdrop-blur-md animate-fade-in">
      
      {/* Header */}
      <div className="flex items-center space-x-3 border-b border-slate-900 pb-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400">
          <BookOpen className="h-5 w-5 animate-pulse" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-100 flex items-center">
            Internship Interview Study Guide
            <Sparkles className="ml-2 h-4 w-4 text-cyan-400" />
          </h2>
          <p className="text-xs text-slate-400">Essential concepts to talk about when presenting this app to an interviewer</p>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="mt-4 flex space-x-2 overflow-x-auto border-b border-slate-900 pb-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/20'
                  : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.name}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}
      <div className="mt-5 text-sm text-slate-300">
        
        {/* REACT HOOKS TAB */}
        {activeTab === 'react' && (
          <div className="space-y-4">
            <div>
              <h4 className="font-bold text-cyan-400">1. State Management with <code className="bg-slate-900 px-1 py-0.5 rounded text-white">useState</code></h4>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                State allows components to "remember" variables. In this app, we manage search queries, currency data, loading states, and error alerts:
              </p>
              <pre className="mt-2 overflow-x-auto rounded-lg bg-slate-900 p-3 text-[11px] font-mono text-slate-300 border border-slate-800">
{`const [coins, setCoins] = useState([]); // Stores the original API array
const [loading, setLoading] = useState(true); // Toggles skeleton row animations
const [searchTerm, setSearchTerm] = useState(""); // Controlled input state`}
              </pre>
            </div>
            <div>
              <h4 className="font-bold text-cyan-400">2. Side Effects with <code className="bg-slate-900 px-1 py-0.5 rounded text-white">useEffect</code></h4>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                Fetches coin lists on component load. The empty array dependency argument <code className="bg-slate-900 px-1 py-0.5 rounded text-white">[]</code> tells React to trigger the fetch call **only once** when the component first mounts.
              </p>
              <pre className="mt-2 overflow-x-auto rounded-lg bg-slate-900 p-3 text-[11px] font-mono text-slate-300 border border-slate-800">
{`useEffect(() => {
  fetchCoinData();
}, []); // Empty brackets = run only on mount`}
              </pre>
            </div>
            <div>
              <h4 className="font-bold text-cyan-400">💡 Interview Question Answer: "Why React hooks instead of Redux here?"</h4>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                "For a Single Page Dashboard, native React Hooks are cleaner and more efficient. Redux introduces boilerplate code and complexity which is unnecessary when state (like search queries and coin data) can easily be managed at the root and passed down as props (State Lifting) or accessed via Context if needed."
              </p>
            </div>
          </div>
        )}

        {/* TAILWIND CSS TAB */}
        {activeTab === 'tailwind' && (
          <div className="space-y-4">
            <div>
              <h4 className="font-bold text-cyan-400">1. Flexbox & Grid System</h4>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                Used to structure the app layout efficiently.
              </p>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
                <li><code className="bg-slate-900 px-1.5 py-0.5 rounded text-white">flex justify-between items-center</code>: Positions navbar logo on the left and filters on the right, keeping elements aligned.</li>
                <li><code className="bg-slate-900 px-1.5 py-0.5 rounded text-white">grid grid-cols-1 md:grid-cols-4 gap-4</code>: Lays out 4 stat cards cleanly across desktop viewports, automatically stacking them vertically on mobile.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-cyan-400">2. Interactivity & Micro-animations</h4>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                Create a premium web feel.
              </p>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
                <li><code className="bg-slate-900 px-1.5 py-0.5 rounded text-white">hover:-translate-y-1 transition-all duration-300</code>: Makes stats cards rise smoothly on hover.</li>
                <li><code className="bg-slate-900 px-1.5 py-0.5 rounded text-white">animate-pulse</code>: Causes elements (like skeletons or connections icons) to fade in and out to simulate activity.</li>
                <li><code className="bg-slate-900 px-1.5 py-0.5 rounded text-white">backdrop-blur-md bg-slate-950/80</code>: Gives elements a translucent, glassmorphic appearance.</li>
              </ul>
            </div>
          </div>
        )}

        {/* API & ARCHITECTURE TAB */}
        {activeTab === 'api' && (
          <div className="space-y-4">
            <div>
              <h4 className="font-bold text-cyan-400">1. CoinGecko API & Axios</h4>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                Axios simplifies HTTP requests, auto-serializes JSON payloads, and handles request time-outs better than native Fetch:
              </p>
              <pre className="mt-2 overflow-x-auto rounded-lg bg-slate-900 p-3 text-[11px] font-mono text-slate-300 border border-slate-800">
{`axios.get('https://api.coingecko.com/api/v3/coins/markets', {
  params: {
    vs_currency: 'usd',
    order: 'market_cap_desc',
    per_page: 50,
    page: 1,
    sparkline: false
  }
})`}
              </pre>
            </div>
            <div>
              <h4 className="font-bold text-cyan-400">2. Error Handling & Rate Limits</h4>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                Free tiers of API services have strict rate-limits (e.g. 10-30 requests/min).
                We implement a manual **Refresh Button** with cooldown states and try/catch blocks that capture <code className="bg-slate-900 px-1.5 py-0.5 rounded text-white">error.response.status === 429</code> (Too Many Requests), presenting a user-friendly error dialog.
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
