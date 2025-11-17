
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface BalanceChartProps {
  data: { time: string; value: number }[];
  startingBalance: number;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-800 p-2 border border-secondary rounded-md">
        <p className="label text-text-secondary">{`${label}`}</p>
        <p className="intro text-text-main">{`Balance: $${payload[0].value.toLocaleString()}`}</p>
      </div>
    );
  }
  return null;
};

export const BalanceChart: React.FC<BalanceChartProps> = ({ data, startingBalance }) => {
  return (
    <div className="h-80 bg-surface p-4 rounded-xl border border-secondary/20">
        <h3 className="text-lg font-semibold text-text-main mb-4">Balance Growth</h3>
        <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 30, left: 20, bottom: 20 }}>
                <defs>
                    <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22c55e" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="time" stroke="#94a3b8" tick={{ fontSize: 12 }}/>
                <YAxis stroke="#94a3b8" tickFormatter={(value) => `$${Number(value).toLocaleString()}`} tick={{ fontSize: 12 }} domain={['dataMin - 1000', 'dataMax + 1000']}/>
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="value" stroke="#22c55e" fillOpacity={1} fill="url(#colorUv)" />
            </AreaChart>
        </ResponsiveContainer>
    </div>
  );
};
