
import React from 'react';
import { Page } from '../types';
import { SIDEBAR_ITEMS } from '../constants';
import { Icon } from './Icon';

interface SidebarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentPage, setCurrentPage }) => {
  return (
    <div className="hidden md:flex flex-col w-64 bg-surface border-r border-secondary/20">
      <div className="flex items-center h-16 px-6 border-b border-secondary/20">
        <Icon name="monitoring" className="text-primary text-3xl mr-2" />
        <h1 className="text-xl font-bold text-text-main">TradeJournal AI</h1>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        {SIDEBAR_ITEMS.map((item) => (
          <a
            key={item.name}
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setCurrentPage(item.name as Page);
            }}
            className={`flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 ${
              currentPage === item.name
                ? 'bg-primary/10 text-primary'
                : 'text-text-secondary hover:bg-secondary/20 hover:text-text-main'
            }`}
          >
            <Icon name={item.icon} className="mr-3 text-lg" />
            <span>{item.name}</span>
          </a>
        ))}
      </nav>
      <div className="px-4 py-4 border-t border-secondary/20">
         <div className="text-xs text-text-secondary">© 2024 TradeJournal AI</div>
      </div>
    </div>
  );
};
