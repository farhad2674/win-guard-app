
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

interface PnlAreaChartProps {
  data: { name: string; pnl: number }[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const pnl = payload[0].value;
    const color = pnl >= 0 ? 'text-positive' : 'text-negative';
    return (
      <div className="bg-slate-800 p-2 border border-secondary rounded-md">
        <p className="label text-text-secondary">{`${label}`}</p>
        <p className={`intro ${color}`}>{`Cumulative PnL: $${pnl.toLocaleString()}`}</p>
      </div>
    );
  }
  return null;
};

export const PnlAreaChart: React.FC<PnlAreaChartProps> = ({ data }) => {
  const gradientOffset = () => {
    const dataMax = Math.max(...data.map((i) => i.pnl));
    const dataMin = Math.min(...data.map((i) => i.pnl));

    if (dataMax <= 0) return 0;
    if (dataMin >= 0) return 1;

    return dataMax / (dataMax - dataMin);
  };

  const off = gradientOffset();

  return (
    <div className="h-80 bg-surface p-4 rounded-xl border border-secondary/20">
       <h3 className="text-lg font-semibold text-text-main mb-4">Cumulative PnL Curve</h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 20, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="name" stroke="#94a3b8" tick={{ fontSize: 12 }}/>
          <YAxis stroke="#94a3b8" tickFormatter={(value) => `$${Number(value).toLocaleString()}`} tick={{ fontSize: 12 }}/>
          <Tooltip content={<CustomTooltip />}/>
          <defs>
            <linearGradient id="splitColor" x1="0" y1="0" x2="0" y2="1">
              <stop offset={off} stopColor="#22c55e" stopOpacity={1} />
              <stop offset={off} stopColor="#ef4444" stopOpacity={1} />
            </linearGradient>
          </defs>
          <ReferenceLine y={0} stroke="#94a3b8" strokeDasharray="3 3" />
          <Area type="monotone" dataKey="pnl" stroke="url(#splitColor)" fill="url(#splitColor)" fillOpacity={0.2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
