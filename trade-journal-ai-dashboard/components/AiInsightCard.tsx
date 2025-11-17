
import React from 'react';
import type { AIInsight } from '../types';
import { Icon } from './Icon';

interface AiInsightCardProps {
  insight: AIInsight;
}

const RiskAlertChip: React.FC<{ level: 'low' | 'medium' | 'high' }> = ({ level }) => {
    const config = {
        low: { text: 'Low Risk', icon: 'check_circle', color: 'bg-green-500/20 text-green-400' },
        medium: { text: 'Medium Risk', icon: 'warning', color: 'bg-yellow-500/20 text-yellow-400' },
        high: { text: 'High Risk', icon: 'error', color: 'bg-red-500/20 text-red-400' },
    };
    const { text, icon, color } = config[level];
    return (
        <div className={`flex items-center text-xs font-bold px-2.5 py-1 rounded-full ${color}`}>
            <Icon name={icon} className="mr-1.5 text-sm"/>
            <span>{text}</span>
        </div>
    )
};


export const AiInsightCard: React.FC<AiInsightCardProps> = ({ insight }) => {
  return (
    <div className="bg-surface p-5 rounded-xl border border-secondary/20 space-y-4">
      <div className="flex justify-between items-start">
        <div>
            <h4 className="font-bold text-text-main capitalize">{insight.scope_type} Analysis</h4>
            <p className="text-xs text-text-secondary">{new Date(insight.generated_at).toLocaleString()}</p>
        </div>
        <RiskAlertChip level={insight.risk_alert_level} />
      </div>

      <p className="text-sm text-text-secondary italic">"{insight.summary_text}"</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
        <div>
            <h5 className="flex items-center font-semibold text-positive mb-2"><Icon name="thumb_up" className="mr-2 text-base"/>Strengths</h5>
            <ul className="list-disc list-inside space-y-1 text-text-secondary">
                {insight.strengths.map((s, i) => <li key={i}>{s}</li>)}
            </ul>
        </div>
        <div>
            <h5 className="flex items-center font-semibold text-yellow-400 mb-2"><Icon name="lightbulb" className="mr-2 text-base"/>Weaknesses</h5>
            <ul className="list-disc list-inside space-y-1 text-text-secondary">
                {insight.weaknesses.map((w, i) => <li key={i}>{w}</li>)}
            </ul>
        </div>
        <div>
            <h5 className="flex items-center font-semibold text-primary mb-2"><Icon name="rocket_launch" className="mr-2 text-base"/>Action Items</h5>
            <ul className="list-disc list-inside space-y-1 text-text-secondary">
                {insight.action_items.map((a, i) => <li key={i}>{a}</li>)}
            </ul>
        </div>
      </div>
       {insight.pattern_tags && insight.pattern_tags.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-2 border-t border-secondary/20">
            {insight.pattern_tags.map(tag => (
                <span key={tag} className="bg-secondary/50 text-text-secondary text-xs font-medium px-2.5 py-0.5 rounded-full">{tag}</span>
            ))}
        </div>
      )}
    </div>
  );
};
