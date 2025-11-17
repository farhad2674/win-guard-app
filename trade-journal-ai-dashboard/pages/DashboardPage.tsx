
import React, { useState, useEffect } from 'react';
import type { Account, Trade, AIInsight } from '../types';
import { getDashboardData, getAIInsights } from '../services/api';
import { KpiCard } from '../components/KpiCard';
import { BalanceChart } from '../components/BalanceChart';
import { PnlAreaChart } from '../components/PnlAreaChart';
import { DailyPnlBarChart } from '../components/DailyPnlBarChart';
import { TradesTable } from '../components/TradesTable';
import { AiInsightCard } from '../components/AiInsightCard';

interface DashboardPageProps {
  account: Account;
  dateRange: string;
}

interface DashboardData {
    kpis: {
        totalNetPnl: number;
        winRate: number;
        avgRR: number;
        profitFactor: number;
        bestSymbol: string;
        bestTime: string;
        avgDuration: string;
    };
    charts: {
        balanceHistory: { time: string; value: number }[];
        pnlHistory: { name: string; pnl: number }[];
        dailyPnlData: { date: string; pnl: number }[];
    };
    recentTrades: Trade[];
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ account, dateRange }) => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const dashboardData = await getDashboardData(account.account_id, dateRange);
      const aiInsights = await getAIInsights(account.account_id);
      setData(dashboardData as DashboardData);
      setInsights(aiInsights.slice(0, 3));
      setLoading(false);
    };
    fetchData();
  }, [account, dateRange]);

  if (loading) {
    return <div className="flex items-center justify-center h-full"><div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-primary"></div></div>;
  }

  if (!data) {
    return <div className="text-center text-text-secondary">No data available for this account.</div>;
  }

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
        <KpiCard title="Total Net PnL" value={data.kpis.totalNetPnl} isCurrency={true} trend={data.kpis.totalNetPnl > 0 ? 'up' : 'down'} />
        <KpiCard title="Win Rate" value={`${data.kpis.winRate.toFixed(1)}%`} trend={data.kpis.winRate > 50 ? 'up' : 'down'} />
        <KpiCard title="Average R:R" value={data.kpis.avgRR.toFixed(2)} trend={data.kpis.avgRR > 1 ? 'up' : 'down'}/>
        <KpiCard title="Profit Factor" value={data.kpis.profitFactor.toFixed(2)} trend={data.kpis.profitFactor > 1 ? 'up' : 'down'}/>
        <KpiCard title="Best Symbol" value={data.kpis.bestSymbol} />
        <KpiCard title="Best Time" value={data.kpis.bestTime} />
        <KpiCard title="Avg. Duration" value={data.kpis.avgDuration} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-1">
            <BalanceChart data={data.charts.balanceHistory} startingBalance={account.starting_balance} />
        </div>
        <div className="xl:col-span-1">
            <PnlAreaChart data={data.charts.pnlHistory} />
        </div>
        <div className="xl:col-span-1">
            <DailyPnlBarChart data={data.charts.dailyPnlData} />
        </div>
      </div>
      
      {/* Recent Trades and AI Insights */}
       <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
            <TradesTable trades={data.recentTrades} title="Recent Trades" onRowClick={(trade) => console.log('View trade', trade.trade_id)} />
        </div>
        <div className="space-y-4">
            <h3 className="text-lg font-semibold text-text-main">Latest AI Insights</h3>
            {insights.length > 0 ? (
                insights.map(insight => <AiInsightCard key={insight.insight_id} insight={insight} />)
            ) : (
                <div className="bg-surface p-4 rounded-xl border border-secondary/20 text-center text-text-secondary">
                    No AI insights available yet. Complete some trades or a daily journal to get started.
                </div>
            )}
        </div>
      </div>
    </div>
  );
};
