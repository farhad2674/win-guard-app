
import React, { useState, useEffect } from 'react';
import type { Account, DailyJournal, Trade } from '../types';
import { getDailyJournal, getTrades } from '../services/api';
import { DailyJournalForm } from '../components/DailyJournalForm';
import { Icon } from '../components/Icon';

interface DailyJournalPageProps {
  account: Account;
}

export const DailyJournalPage: React.FC<DailyJournalPageProps> = ({ account }) => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [journal, setJournal] = useState<DailyJournal | null | undefined>(undefined); // undefined for loading state
  const [tradesForDay, setTradesForDay] = useState<Trade[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const fetchedJournal = await getDailyJournal(account.account_id, selectedDate);
      const allTrades = await getTrades(account.account_id);
      const dayTrades = allTrades.filter(t => new Date(t.open_time).toISOString().split('T')[0] === selectedDate);
      setJournal(fetchedJournal);
      setTradesForDay(dayTrades);
      setLoading(false);
    };
    fetchData();
  }, [account, selectedDate]);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedDate(e.target.value);
  };
  
  const createNewJournal = () => {
      // In a real app, this might be pre-filled
      const newJournal: DailyJournal = {
          journal_id: `journal_${account.account_id}_${selectedDate}`,
          user_id: account.user_id,
          account_id: account.account_id,
          date: selectedDate,
          trades_count: tradesForDay.length,
          gross_pnl: tradesForDay.reduce((sum, t) => sum + t.gross_pnl, 0),
          net_pnl: tradesForDay.reduce((sum, t) => sum + t.net_pnl, 0),
          sleep_quality: 7,
          focus_level: 7,
          energy_level: 7,
          discipline_overall: 7,
          emotional_state_summary: '',
          did_follow_plan: true,
          main_lessons: '',
          tomorrow_plan: '',
      };
      setJournal(newJournal);
  };

  const renderContent = () => {
    if (loading) {
      return <div className="flex items-center justify-center h-64"><div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-primary"></div></div>;
    }
    if (journal) {
      return <DailyJournalForm journal={journal} trades={tradesForDay} onSave={(j) => setJournal(j)} />;
    }
    return (
      <div className="text-center py-16 bg-surface rounded-xl border border-secondary/20">
        <Icon name="edit_calendar" className="text-5xl text-text-secondary mx-auto"/>
        <h3 className="mt-4 text-xl font-semibold text-text-main">No journal entry for this date.</h3>
        <p className="mt-2 text-text-secondary">Ready to reflect on your trading day?</p>
        <button onClick={createNewJournal} className="mt-6 bg-primary hover:bg-primary/90 text-white font-bold py-2 px-4 rounded-lg transition-colors flex items-center mx-auto">
          <Icon name="add" className="mr-2"/>
          Create Today's Journal
        </button>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <h2 className="text-2xl font-bold text-text-main">Daily Journal</h2>
        <div className="relative">
            <input 
                type="date" 
                value={selectedDate}
                onChange={handleDateChange}
                className="bg-surface border border-secondary/30 rounded-lg py-2 pl-10 pr-4 text-text-main focus:ring-2 focus:ring-primary focus:outline-none"
            />
            <Icon name="calendar_today" className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
        </div>
      </div>
      {renderContent()}
    </div>
  );
};
