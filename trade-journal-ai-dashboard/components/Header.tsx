
import React, { useState, useRef, useEffect } from 'react';
import type { User, Account } from '../types';
import { Icon } from './Icon';

interface HeaderProps {
  user: User;
  accounts: Account[];
  currentAccount: Account;
  setCurrentAccount: (account: Account) => void;
  dateRange: string;
  setDateRange: (range: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ user, accounts, currentAccount, setCurrentAccount, dateRange, setDateRange }) => {
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);
  const [dateDropdownOpen, setDateDropdownOpen] = useState(false);
  const accountDropdownRef = useRef<HTMLDivElement>(null);
  const dateDropdownRef = useRef<HTMLDivElement>(null);

  const dateRanges = ['Today', 'This Week', 'This Month', 'All Time'];

  const handleClickOutside = (event: MouseEvent) => {
    if (accountDropdownRef.current && !accountDropdownRef.current.contains(event.target as Node)) {
      setAccountDropdownOpen(false);
    }
    if (dateDropdownRef.current && !dateDropdownRef.current.contains(event.target as Node)) {
      setDateDropdownOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);


  return (
    <header className="flex-shrink-0 bg-surface h-16 flex items-center justify-between px-4 md:px-6 border-b border-secondary/20">
      <div className="flex items-center space-x-4">
        {/* Account Selector */}
        <div className="relative" ref={accountDropdownRef}>
          <button onClick={() => setAccountDropdownOpen(!accountDropdownOpen)} className="flex items-center space-x-2 p-2 rounded-md hover:bg-secondary/30 transition-colors">
            <Icon name="account_balance_wallet" className="text-primary"/>
            <span className="text-text-main font-semibold">{currentAccount.account_name}</span>
            <Icon name={accountDropdownOpen ? 'expand_less' : 'expand_more'} className="text-text-secondary"/>
          </button>
          {accountDropdownOpen && (
            <div className="absolute mt-2 w-64 bg-slate-800 border border-secondary/50 rounded-lg shadow-xl z-10">
              {accounts.map(acc => (
                <a href="#" key={acc.account_id} onClick={(e) => { e.preventDefault(); setCurrentAccount(acc); setAccountDropdownOpen(false); }}
                   className="block px-4 py-2 text-sm text-text-main hover:bg-primary/20">
                  {acc.account_name} <span className="text-xs text-text-secondary">({acc.broker})</span>
                </a>
              ))}
            </div>
          )}
        </div>
        
        {/* Date Range Selector */}
        <div className="relative" ref={dateDropdownRef}>
            <button onClick={() => setDateDropdownOpen(!dateDropdownOpen)} className="flex items-center space-x-2 p-2 rounded-md hover:bg-secondary/30 transition-colors">
                <Icon name="calendar_today" className="text-primary"/>
                <span className="text-text-main">{dateRange}</span>
                <Icon name={dateDropdownOpen ? 'expand_less' : 'expand_more'} className="text-text-secondary"/>
            </button>
            {dateDropdownOpen && (
                <div className="absolute mt-2 w-48 bg-slate-800 border border-secondary/50 rounded-lg shadow-xl z-10">
                    {dateRanges.map(range => (
                        <a href="#" key={range} onClick={(e) => { e.preventDefault(); setDateRange(range); setDateDropdownOpen(false); }}
                           className="block px-4 py-2 text-sm text-text-main hover:bg-primary/20">
                            {range}
                        </a>
                    ))}
                </div>
            )}
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <button className="flex items-center space-x-2 bg-primary hover:bg-primary/90 text-white font-bold py-2 px-4 rounded-lg transition-colors">
            <Icon name="add_circle"/>
            <span>Add Trade</span>
        </button>
        <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-slate-600 rounded-full flex items-center justify-center font-bold text-text-main">
                {user.name.charAt(0)}
            </div>
            <span className="hidden lg:block text-text-secondary text-sm">{user.name}</span>
        </div>
      </div>
    </header>
  );
};
