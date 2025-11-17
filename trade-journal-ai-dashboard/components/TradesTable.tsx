
import React from 'react';
import type { Trade } from '../types';
import { Icon } from './Icon';

interface TradesTableProps {
  trades: Trade[];
  title: string;
  onRowClick: (trade: Trade) => void;
}

export const TradesTable: React.FC<TradesTableProps> = ({ trades, title, onRowClick }) => {
  const getStatusChip = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-blue-500/20 text-blue-400';
      case 'closed':
        return 'bg-gray-500/20 text-gray-400';
      case 'partial':
        return 'bg-yellow-500/20 text-yellow-400';
      case 'canceled':
        return 'bg-red-500/20 text-red-400';
      default:
        return 'bg-secondary';
    }
  };

  return (
    <div className="bg-surface p-4 rounded-xl border border-secondary/20">
      <h3 className="text-lg font-semibold text-text-main mb-4">{title}</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-text-secondary">
          <thead className="text-xs text-text-secondary uppercase bg-background">
            <tr>
              <th scope="col" className="px-4 py-3">Symbol</th>
              <th scope="col" className="px-4 py-3">Side</th>
              <th scope="col" className="px-4 py-3">Net PnL</th>
              <th scope="col" className="px-4 py-3">R:R</th>
              <th scope="col" className="px-4 py-3">Strategy</th>
              <th scope="col" className="px-4 py-3">Tags</th>
              <th scope="col" className="px-4 py-3">Status</th>
              <th scope="col" className="px-4 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {trades.map((trade) => (
              <tr key={trade.trade_id} className="border-b border-secondary/20 hover:bg-secondary/10 cursor-pointer" onClick={() => onRowClick(trade)}>
                <td className="px-4 py-4 font-bold text-text-main">{trade.symbol}</td>
                <td className={`px-4 py-4 font-semibold ${trade.side === 'long' ? 'text-positive' : 'text-negative'}`}>
                  {trade.side.toUpperCase()}
                </td>
                <td className={`px-4 py-4 font-semibold ${trade.net_pnl >= 0 ? 'text-positive' : 'text-negative'}`}>
                  {trade.net_pnl.toFixed(2)}
                </td>
                <td className="px-4 py-4">{trade.realized_rr?.toFixed(2) || '-'}</td>
                <td className="px-4 py-4">{trade.strategy_name || '-'}</td>
                <td className="px-4 py-4">
                  {trade.tags?.map(tag => (
                    <span key={tag} className="bg-primary/20 text-primary text-xs font-medium mr-2 px-2.5 py-0.5 rounded-full">
                      {tag}
                    </span>
                  )) || '-'}
                </td>
                <td className="px-4 py-4">
                    <span className={`text-xs font-bold mr-2 px-2.5 py-0.5 rounded-full ${getStatusChip(trade.status)}`}>
                        {trade.status.toUpperCase()}
                    </span>
                </td>
                <td className="px-4 py-4">{new Date(trade.open_time).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
