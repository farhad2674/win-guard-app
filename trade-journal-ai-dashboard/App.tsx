
import React, { useState, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardPage } from './pages/DashboardPage';
import { TradesPage } from './pages/TradesPage';
import { DailyJournalPage } from './pages/DailyJournalPage';
import { ImportPage } from './pages/ImportPage';
import { AiCoachPage } from './pages/AiCoachPage';
import { SettingsPage } from './pages/SettingsPage';
import { Page } from './types';
import { mockAccounts, mockUser } from './constants';
import type { Account } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('Dashboard');
  const [currentAccount, setCurrentAccount] = useState<Account>(mockAccounts[0]);
  const [dateRange, setDateRange] = useState<string>('This Month');

  const renderPage = () => {
    switch (currentPage) {
      case 'Dashboard':
        return <DashboardPage account={currentAccount} dateRange={dateRange} />;
      case 'Trades':
        return <TradesPage account={currentAccount} />;
      case 'Daily Journal':
        return <DailyJournalPage account={currentAccount} />;
      case 'Import / Sync':
        return <ImportPage />;
      case 'AI Coach':
        return <AiCoachPage account={currentAccount} />;
      case 'Settings':
        return <SettingsPage />;
      default:
        return <DashboardPage account={currentAccount} dateRange={dateRange}/>;
    }
  };

  return (
    <div className="flex h-screen bg-background text-text-main">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          user={mockUser} 
          accounts={mockAccounts} 
          currentAccount={currentAccount} 
          setCurrentAccount={setCurrentAccount}
          dateRange={dateRange}
          setDateRange={setDateRange}
          />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default App;
