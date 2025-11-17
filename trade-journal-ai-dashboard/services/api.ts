
import { Trade, Account, DailyJournal, AIInsight } from '../types';
import { mockTrades, mockAccounts, mockDailyJournals, mockAIInsights, mockUser } from '../constants';

// Simulate API latency
const LATENCY = 500;

// This is a mock API. In a real application, this would make network requests to a backend.
// For now, it just works with the mock data in memory.
let trades: Trade[] = [...mockTrades];
let dailyJournals: DailyJournal[] = [...mockDailyJournals];
let aiInsights: AIInsight[] = [...mockAIInsights];

export const getAccounts = async (): Promise<Account[]> => {
    return new Promise(resolve => setTimeout(() => resolve(mockAccounts), LATENCY));
};

export const getTrades = async (accountId: string): Promise<Trade[]> => {
    return new Promise(resolve => {
        setTimeout(() => {
            const accountTrades = trades.filter(t => t.account_id === accountId);
            resolve(accountTrades);
        }, LATENCY);
    });
};

export const getTradeById = async (tradeId: string): Promise<Trade | undefined> => {
    return new Promise(resolve => {
        setTimeout(() => {
            const trade = trades.find(t => t.trade_id === tradeId);
            resolve(trade);
        }, LATENCY)
    })
}

export const saveTrade = async (trade: Trade): Promise<Trade> => {
    return new Promise(resolve => {
        setTimeout(() => {
            const index = trades.findIndex(t => t.trade_id === trade.trade_id);
            if (index !== -1) {
                trades[index] = trade;
            } else {
                trades.push(trade);
            }
            resolve(trade);
        }, LATENCY);
    });
};

export const getDailyJournal = async (accountId: string, date: string): Promise<DailyJournal | undefined> => {
    return new Promise(resolve => {
        setTimeout(() => {
            const journal = dailyJournals.find(j => j.account_id === accountId && j.date === date);
            resolve(journal);
        }, LATENCY);
    });
};

export const saveDailyJournal = async (journal: DailyJournal): Promise<DailyJournal> => {
    return new Promise(resolve => {
        setTimeout(() => {
            const index = dailyJournals.findIndex(j => j.journal_id === journal.journal_id);
            if (index !== -1) {
                dailyJournals[index] = journal;
            } else {
                dailyJournals.push(journal);
            }
            resolve(journal);
        }, LATENCY);
    });
};

export const getDashboardData = async (accountId: string, dateRange: string) => {
    // In a real app, dateRange would filter the data. Here we return aggregated mock data.
    return new Promise(resolve => {
        setTimeout(() => {
            const accountTrades = trades.filter(t => t.account_id === accountId && t.status === 'closed');
            const totalNetPnl = accountTrades.reduce((acc, t) => acc + t.net_pnl, 0);
            const winningTrades = accountTrades.filter(t => t.net_pnl > 0).length;
            const winRate = accountTrades.length > 0 ? (winningTrades / accountTrades.length) * 100 : 0;
            const totalRR = accountTrades.reduce((acc, t) => acc + (t.realized_rr || 0), 0);
            const avgRR = accountTrades.length > 0 ? totalRR / accountTrades.length : 0;
            const grossProfit = accountTrades.filter(t => t.net_pnl > 0).reduce((acc, t) => acc + t.gross_pnl, 0);
            const grossLoss = Math.abs(accountTrades.filter(t => t.net_pnl < 0).reduce((acc, t) => acc + t.gross_pnl, 0));
            const profitFactor = grossLoss > 0 ? grossProfit / grossLoss : Infinity;

            // Chart data
            const account = mockAccounts.find(a => a.account_id === accountId);
            let balance = account?.starting_balance || 100000;
            const balanceHistory = [{ time: 'Start', value: balance }];
            accountTrades.sort((a,b) => new Date(a.open_time).getTime() - new Date(b.open_time).getTime()).forEach((trade, index) => {
                balance += trade.net_pnl;
                balanceHistory.push({ time: `Trade ${index+1}`, value: balance });
            });

             let cumulativePnl = 0;
            const pnlHistory = [{ name: 'Start', pnl: 0 }];
            accountTrades.forEach((trade, index) => {
                cumulativePnl += trade.net_pnl;
                pnlHistory.push({ name: `T${index + 1}`, pnl: cumulativePnl });
            });


            const dailyPnl = accountTrades.reduce((acc, trade) => {
                const date = new Date(trade.open_time).toISOString().split('T')[0];
                if (!acc[date]) {
                    acc[date] = 0;
                }
                acc[date] += trade.net_pnl;
                return acc;
            }, {} as Record<string, number>);

            const dailyPnlData = Object.entries(dailyPnl).map(([date, pnl]) => ({ date, pnl }));

            resolve({
                kpis: {
                    totalNetPnl,
                    winRate,
                    avgRR,
                    profitFactor,
                    bestSymbol: 'XAUUSD',
                    bestTime: 'London',
                    avgDuration: '4h 15m'
                },
                charts: {
                    balanceHistory,
                    pnlHistory,
                    dailyPnlData
                },
                recentTrades: accountTrades.slice(-5).reverse(),
            });
        }, LATENCY);
    });
};

export const getAIInsights = async (accountId: string): Promise<AIInsight[]> => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(aiInsights);
        }, LATENCY)
    });
};


export const saveAIInsight = async (insight: AIInsight): Promise<AIInsight> => {
    return new Promise(resolve => {
        setTimeout(() => {
            const index = aiInsights.findIndex(i => i.insight_id === insight.insight_id);
            if (index !== -1) {
                aiInsights[index] = insight;
            } else {
                aiInsights.push(insight);
            }
            resolve(insight);
        }, LATENCY);
    });
};
