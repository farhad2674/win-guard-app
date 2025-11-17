
import React, { useState, useEffect } from 'react';
import type { Account, Trade } from '../types';
import { getTrades } from '../services/api';
import { TradesTable } from '../components/TradesTable';
import { Icon } from '../components/Icon';
import { TradeModal } from '../components/TradeModal';

interface TradesPageProps {
  account: Account;
}

export const TradesPage: React.FC<TradesPageProps> = ({ account }) => {
  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [selectedTrade, setSelectedTrade] = useState<Trade | null>(null);

  useEffect(() => {
    const fetchTrades = async () => {
      setLoading(true);
      const accountTrades = await getTrades(account.account_id);
      setTrades(accountTrades);
      setLoading(false);
    };
    fetchTrades();
  }, [account]);

  const filteredTrades = trades.filter(trade => {
    if (filter === 'All') return true;
    if (filter === 'Winners') return trade.net_pnl > 0;
    if (filter === 'Losers') return trade.net_pnl <= 0;
    if (filter === 'Open') return trade.status === 'open';
    return true;
  });
  
  const handleRowClick = (trade: Trade) => {
    setSelectedTrade(trade);
  };

  const handleCloseModal = () => {
    setSelectedTrade(null);
  };

  const handleSaveTrade = async (updatedTrade: Trade) => {
      // Here you would call an API to save the trade
      // For now, we update the local state
      const updatedTrades = trades.map(t => t.trade_id === updatedTrade.trade_id ? updatedTrade : t);
      setTrades(updatedTrades);
      handleCloseModal();
  };

  if (loading) {
    return <div className="flex items-center justify-center h-full"><div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-primary"></div></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <h2 className="text-2xl font-bold text-text-main">Trades</h2>
        <div className="flex items-center gap-2 p-1 rounded-lg bg-surface border border-secondary/20">
            {['All', 'Winners', 'Losers', 'Open'].map(f => (
                <button key={f} onClick={() => setFilter(f)} className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${filter === f ? 'bg-primary text-white' : 'text-text-secondary hover:bg-secondary/30'}`}>
                    {f}
                </button>
            ))}
        </div>
      </div>
      <TradesTable trades={filteredTrades} title={`${filter} Trades`} onRowClick={handleRowClick} />
      {selectedTrade && <TradeModal trade={selectedTrade} onClose={handleCloseModal} onSave={handleSaveTrade}/>}
    </div>
  );
};
