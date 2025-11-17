
import React from 'react';
import { Icon } from './Icon';

interface KpiCardProps {
  title: string;
  value: string | number;
  isCurrency?: boolean;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
}

export const KpiCard: React.FC<KpiCardProps> = ({ title, value, isCurrency = false, trend, trendValue }) => {
    
  const valueColor = typeof value === 'number' 
    ? value > 0 ? 'text-positive' : value < 0 ? 'text-negative' : 'text-text-main'
    : 'text-text-main';

  const trendColor = trend === 'up' ? 'text-positive' : trend === 'down' ? 'text-negative' : 'text-text-secondary';
  const trendIcon = trend === 'up' ? 'trending_up' : trend === 'down' ? 'trending_down' : 'trending_flat';

  return (
    <div className="bg-surface p-4 rounded-xl border border-secondary/20 flex flex-col justify-between">
      <h3 className="text-sm text-text-secondary font-medium">{title}</h3>
      <div className="mt-2">
        <p className={`text-2xl lg:text-3xl font-bold ${valueColor}`}>
          {isCurrency && typeof value === 'number' ? `${value < 0 ? '-' : ''}$${Math.abs(value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : value}
        </p>
        {trend && trendValue && (
            <div className={`flex items-center text-xs mt-1 ${trendColor}`}>
                <Icon name={trendIcon} className="mr-1 text-base"/>
                <span>{trendValue}</span>
            </div>
        )}
      </div>
    </div>
  );
};
