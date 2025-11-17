
import React, { useState } from 'react';
import type { DailyJournal, Trade, AIInsight } from '../types';
import { Icon } from './Icon';
import { generateDailyInsight } from '../services/geminiService';
import { saveAIInsight } from '../services/api';

interface DailyJournalFormProps {
  journal: DailyJournal;
  trades: Trade[];
  onSave: (journal: DailyJournal) => void;
}

export const DailyJournalForm: React.FC<DailyJournalFormProps> = ({ journal: initialJournal, trades, onSave }) => {
  const [journal, setJournal] = useState<DailyJournal>(initialJournal);
  const [isGeneratingInsight, setIsGeneratingInsight] = useState(false);
  const [aiInsight, setAiInsight] = useState<AIInsight | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setJournal({ ...journal, [e.target.name]: e.target.value });
  };
  
  const handleSliderChange = (name: string, value: number) => {
    setJournal({ ...journal, [name]: value });
  };
  
  const handleGenerateInsight = async () => {
    setIsGeneratingInsight(true);
    const insightData = await generateDailyInsight(journal, trades);
    const newInsight: AIInsight = {
      insight_id: `ai_${journal.date}_${Date.now()}`,
      user_id: journal.user_id,
      scope_type: 'day',
      scope_reference_id: journal.date,
      generated_at: new Date().toISOString(),
      summary_text: insightData.summary_text || "Analysis failed.",
      strengths: insightData.strengths || [],
      weaknesses: insightData.weaknesses || [],
      action_items: insightData.action_items || [],
      risk_alert_level: insightData.risk_alert_level || 'low',
    };
    await saveAIInsight(newInsight);
    setAiInsight(newInsight);
    setIsGeneratingInsight(false);
  };

  const SliderInput: React.FC<{label: string, name: keyof DailyJournal, value: number}> = ({label, name, value}) => (
      <div>
          <label className="block text-sm font-medium text-text-secondary mb-1">{label} ({value})</label>
          <input type="range" min="1" max="10" value={value} name={name} onChange={(e) => handleSliderChange(name, parseInt(e.target.value))} className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"/>
      </div>
  );
  
  return (
    <div className="bg-surface p-6 rounded-xl border border-secondary/20 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Summary Column */}
            <div className="space-y-4 p-4 bg-background/50 rounded-lg">
                <h3 className="text-lg font-semibold flex items-center"><Icon name="summarize" className="mr-2 text-primary"/>Summary</h3>
                <div>
                    <label className="block text-sm font-medium text-text-secondary">Net PnL</label>
                    <input type="number" name="net_pnl" value={journal.net_pnl} onChange={handleChange} className="mt-1 w-full bg-secondary/30 border-secondary/50 rounded-md p-2" />
                </div>
                {/* Add other summary fields here */}
            </div>

            {/* Psychology Column */}
            <div className="space-y-4 p-4 bg-background/50 rounded-lg">
                 <h3 className="text-lg font-semibold flex items-center"><Icon name="psychology" className="mr-2 text-primary"/>Psychology</h3>
                 <SliderInput label="Sleep Quality" name="sleep_quality" value={journal.sleep_quality}/>
                 <SliderInput label="Focus Level" name="focus_level" value={journal.focus_level}/>
                 <SliderInput label="Energy Level" name="energy_level" value={journal.energy_level}/>
                 <SliderInput label="Discipline Overall" name="discipline_overall" value={journal.discipline_overall}/>
            </div>
            
            {/* Reflection Column */}
            <div className="space-y-4 p-4 bg-background/50 rounded-lg">
                <h3 className="text-lg font-semibold flex items-center"><Icon name="auto_stories" className="mr-2 text-primary"/>Reflection</h3>
                <div>
                    <label className="block text-sm font-medium text-text-secondary">Main Lessons Learned</label>
                    <textarea name="main_lessons" value={journal.main_lessons} onChange={handleChange} rows={3} className="mt-1 w-full bg-secondary/30 border-secondary/50 rounded-md p-2"></textarea>
                </div>
                 <div>
                    <label className="block text-sm font-medium text-text-secondary">Plan for Tomorrow</label>
                    <textarea name="tomorrow_plan" value={journal.tomorrow_plan} onChange={handleChange} rows={3} className="mt-1 w-full bg-secondary/30 border-secondary/50 rounded-md p-2"></textarea>
                </div>
            </div>
        </div>
        
        {aiInsight && (
            <div className="bg-background/50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold mb-2">AI Review for the Day</h3>
                <pre className="text-xs whitespace-pre-wrap">{JSON.stringify(aiInsight, null, 2)}</pre>
            </div>
        )}

        <div className="flex justify-end items-center gap-4 pt-4 border-t border-secondary/20">
            <button onClick={handleGenerateInsight} disabled={isGeneratingInsight} className="bg-accent hover:bg-accent/90 text-white font-bold py-2 px-4 rounded-lg flex items-center disabled:opacity-50">
                <Icon name="auto_awesome" className="mr-2"/>
                {isGeneratingInsight ? 'Generating...' : 'Generate AI Review'}
            </button>
            <button onClick={() => onSave(journal)} className="bg-primary hover:bg-primary/90 text-white font-bold py-2 px-4 rounded-lg">
                Save Journal
            </button>
        </div>
    </div>
  );
};
