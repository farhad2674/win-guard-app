
import React, { useState, useEffect } from 'react';
import type { Account, AIInsight } from '../types';
import { getAIInsights } from '../services/api';
import { AiInsightCard } from '../components/AiInsightCard';

interface AiCoachPageProps {
  account: Account;
}

export const AiCoachPage: React.FC<AiCoachPageProps> = ({ account }) => {
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const fetchInsights = async () => {
      setLoading(true);
      const allInsights = await getAIInsights(account.user_id);
      setInsights(allInsights);
      setLoading(false);
    };
    fetchInsights();
  }, [account]);
  
  const filteredInsights = insights.filter(insight => {
    if (filter === 'All') return true;
    return insight.scope_type === filter.toLowerCase();
  });

  if (loading) {
    return <div className="flex items-center justify-center h-full"><div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-primary"></div></div>;
  }

  return (
    <div className="space-y-6">
       <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <h2 className="text-2xl font-bold text-text-main">AI Coach</h2>
        <div className="flex items-center gap-2 p-1 rounded-lg bg-surface border border-secondary/20">
            {['All', 'Trade', 'Day', 'Week', 'Month'].map(f => (
                <button key={f} onClick={() => setFilter(f)} className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${filter === f ? 'bg-primary text-white' : 'text-text-secondary hover:bg-secondary/30'}`}>
                    {f}
                </button>
            ))}
        </div>
      </div>

      <div className="space-y-6">
        {filteredInsights.length > 0 ? (
          filteredInsights.map(insight => (
            <AiInsightCard key={insight.insight_id} insight={insight} />
          ))
        ) : (
          <div className="text-center py-16 bg-surface rounded-xl border border-secondary/20 text-text-secondary">
            <p>No AI insights found for the selected filter.</p>
          </div>
        )}
      </div>
    </div>
  );
};
