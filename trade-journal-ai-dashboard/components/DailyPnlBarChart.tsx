
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface DailyPnlBarChartProps {
  data: { date: string; pnl: number }[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const pnl = payload[0].value;
    const color = pnl >= 0 ? 'text-positive' : 'text-negative';
    const formattedDate = new Date(label).toLocaleDateString('en-US', {month: 'short', day: 'numeric'})
    return (
      <div className="bg-slate-800 p-2 border border-secondary rounded-md">
        <p className="label text-text-secondary">{formattedDate}</p>
        <p className={`intro ${color}`}>{`Net PnL: $${pnl.toLocaleString()}`}</p>
      </div>
    );
  }
  return null;
};

export const DailyPnlBarChart: React.FC<DailyPnlBarChartProps> = ({ data }) => {
  return (
    <div className="h-80 bg-surface p-4 rounded-xl border border-secondary/20">
      <h3 className="text-lg font-semibold text-text-main mb-4">Daily PnL</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="date" stroke="#94a3b8" tickFormatter={(tick) => new Date(tick).getDate()} tick={{ fontSize: 12 }}/>
          <YAxis stroke="#94a3b8" tickFormatter={(value) => `$${Number(value/1000).toLocaleString()}k`} tick={{ fontSize: 12 }}/>
          <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(148, 163, 184, 0.1)'}}/>
          <Bar dataKey="pnl">
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.pnl >= 0 ? '#22c55e' : '#ef4444'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
