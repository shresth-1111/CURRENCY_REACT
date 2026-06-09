import React, { useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';

/**
 * SearchBar Component
 * 
 * Props:
 * - value: the current search term string
 * - onChange: callback function triggered on input change
 * - showTips: boolean indicating if interview tips should be shown
 * 
 * Concept (Interview Point):
 * - This is a **Controlled Component** in React because the value of the input
 *   is driven by React state (`value` prop) and updated via state updates (`onChange`).
 * - Uses a React `useRef` and `useEffect` to hook up a keyboard shortcut ('/' key) to auto-focus the search bar.
 */
export default function SearchBar({ value, onChange, showTips }) {
  const inputRef = useRef(null);

  // Focus search input on slash (/) keypress
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === '/' && document.activeElement !== inputRef.current) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    
    // Attach listener on mount
    window.addEventListener('keydown', handleKeyDown);
    
    // Clean up listener on unmount to prevent memory leaks
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []); // Empty dependency array means this runs only once on mount

  return (
    <div className="relative w-full max-w-xl">
      <div className="relative">
        {/* Search Icon */}
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
          <Search className="h-5 w-5" />
        </div>

        {/* Controlled Input Field */}
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search by coin name or symbol... (Press '/' to focus)"
          className="w-full rounded-2xl border border-slate-800 bg-slate-900/60 py-3.5 pl-11 pr-12 text-sm text-slate-100 placeholder-slate-400 backdrop-blur-sm transition-all focus:border-cyan-500/80 focus:bg-slate-900/90 focus:ring-2 focus:ring-cyan-500/20 focus:outline-none"
        />

        {/* Clear/Reset button when text exists */}
        {value && (
          <button
            onClick={() => onChange('')}
            className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 hover:text-slate-200 transition-colors"
            title="Clear Search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Interview Explanation Tip Overlay */}
      {showTips && (
        <div className="absolute top-full left-0 z-25 mt-2 w-full rounded-xl border border-cyan-500/30 bg-cyan-950/90 p-3 text-xs leading-relaxed text-cyan-200 shadow-xl backdrop-blur-sm animate-fade-in">
          <p className="font-semibold text-cyan-400 mb-1">💡 Interview Tip: Controlled Components & Keyboard Hooks</p>
          <ul className="list-disc pl-4 space-y-1">
            <li><strong>Controlled Inputs:</strong> The value is bound to parent state. Any keystroke triggers <code className="bg-cyan-900/40 px-1 py-0.5 rounded text-cyan-300">onChange</code>, updating the state, and re-rendering the view.</li>
            <li><strong>useRef hook:</strong> Gives direct reference to the DOM node, allowing manual execution of <code className="bg-cyan-900/40 px-1 py-0.5 rounded text-cyan-300">inputRef.current.focus()</code>.</li>
            <li><strong>Cleanup Function:</strong> The <code className="bg-cyan-900/40 px-1 py-0.5 rounded text-cyan-300">useEffect</code> returns a cleanup callback that calls <code className="bg-cyan-900/40 px-1 py-0.5 rounded text-cyan-300">removeEventListener</code> when this component is removed from the DOM.</li>
          </ul>
        </div>
      )}
    </div>
  );
}
