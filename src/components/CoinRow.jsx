import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

/**
 * CoinRow Component
 * 
 * Props:
 * - coin: individual cryptocurrency data object
 * - index: order rank index
 * 
 * Key Logic (Interview Point):
 * - **Dynamic Conditional Styling:** We evaluate `price_change_percentage_24h`. 
 *   If positive (>0), we apply `text-green-500` and add a '+' sign.
 *   If negative (<0), we apply `text-red-500` style.
 * - This component is modular, light, and optimized to render quickly as part of a list.
 */
export default function CoinRow({ coin, index }) {
  const isPositive = coin.price_change_percentage_24h >= 0;

  // Formats large numbers for Market Cap
  const formatMarketCap = (num) => {
    if (!num) return '$0';
    return '$' + num.toLocaleString(undefined, { maximumFractionDigits: 0 });
  };

  // Formats price values (handles small coins like SHIB/PEPE beautifully)
  const formatPrice = (price) => {
    if (!price) return '$0.00';
    if (price < 1) {
      return '$' + price.toLocaleString(undefined, { minimumFractionDigits: 4, maximumFractionDigits: 6 });
    }
    return '$' + price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  return (
    <tr className="border-b border-slate-900 bg-slate-950/40 hover:bg-slate-900/50 transition-colors duration-200">
      
      {/* 1. Rank Column */}
      <td className="px-6 py-4.5 text-sm font-medium text-slate-500">
        {coin.market_cap_rank || index + 1}
      </td>
      
      {/* 2. Coin Icon & Name & Symbol */}
      <td className="px-6 py-4.5">
        <div className="flex items-center space-x-3">
          <img 
            src={coin.image} 
            alt={coin.name} 
            className="h-8 w-8 rounded-full bg-slate-900 object-cover ring-2 ring-slate-800/50"
            loading="lazy" 
          />
          <div className="flex items-center space-x-2">
            <span className="text-sm font-semibold text-slate-100 whitespace-nowrap">
              {coin.name}
            </span>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">
              {coin.symbol}
            </span>
          </div>
        </div>
      </td>

      {/* 3. Current Price */}
      <td className="px-6 py-4.5 text-sm font-semibold text-slate-100 text-right font-mono">
        {formatPrice(coin.current_price)}
      </td>

      {/* 4. 24h Price Change Percentage (Conditional Styling) */}
      <td className="px-6 py-4.5 text-right">
        <span className={`inline-flex items-center space-x-1 text-sm font-bold font-mono ${
          isPositive ? 'text-green-500' : 'text-red-500'
        }`}>
          {isPositive ? (
            <TrendingUp className="h-3.5 w-3.5 mr-1" />
          ) : (
            <TrendingDown className="h-3.5 w-3.5 mr-1" />
          )}
          <span>
            {isPositive ? '+' : ''}
            {coin.price_change_percentage_24h?.toFixed(2)}%
          </span>
        </span>
      </td>

      {/* 5. Market Cap */}
      <td className="hidden px-6 py-4.5 text-sm text-slate-300 text-right font-mono md:table-cell">
        {formatMarketCap(coin.market_cap)}
      </td>

      {/* 6. 24h Volume (Extra details for professional feel) */}
      <td className="hidden px-6 py-4.5 text-sm text-slate-400 text-right font-mono lg:table-cell">
        {formatMarketCap(coin.total_volume)}
      </td>

    </tr>
  );
}
