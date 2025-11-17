
import React, { useState, useEffect } from 'react';
import type { Trade, AIInsight } from '../types';
import { Icon } from './Icon';
import { generateTradeInsight, analyzeImage } from '../services/geminiService';
import { getTradeById, saveAIInsight } from '../services/api';

interface TradeModalProps {
  trade: Trade;
  onClose: () => void;
  onSave: (trade: Trade) => void;
}

export const TradeModal: React.FC<TradeModalProps> = ({ trade: initialTrade, onClose, onSave }) => {
  const [trade, setTrade] = useState<Trade>(initialTrade);
  const [activeTab, setActiveTab] = useState('Overview');
  const [aiInsight, setAiInsight] = useState<AIInsight | null>(null);
  const [isGeneratingInsight, setIsGeneratingInsight] = useState(false);
  const [screenshotFile, setScreenshotFile] = useState<File | null>(null);
  const [isAnalyzingImage, setIsAnalyzingImage] = useState(false);

  useEffect(() => {
    // Fetch related AI insight if it exists
    // This is mocked for now
    const fetchInsight = async () => {
      // In a real app, you would fetch this from your backend
      // setAiInsight(fetchedInsight);
    };
    fetchInsight();
  }, [trade.trade_id]);

  const handleGenerateInsight = async () => {
    setIsGeneratingInsight(true);
    const insightData = await generateTradeInsight(trade);
    const newInsight: AIInsight = {
      insight_id: `ai_${trade.trade_id}_${Date.now()}`,
      user_id: trade.user_id,
      scope_type: 'trade',
      scope_reference_id: trade.trade_id,
      generated_at: new Date().toISOString(),
      summary_text: insightData.summary_text || "Analysis failed.",
      strengths: insightData.strengths || [],
      weaknesses: insightData.weaknesses || [],
      action_items: insightData.action_items || [],
      risk_alert_level: insightData.risk_alert_level || 'low',
    };
    await saveAIInsight(newInsight); // Save to mock API
    setAiInsight(newInsight);
    setIsGeneratingInsight(false);
  };
  
  const handleImageAnalysis = async () => {
    if (!screenshotFile) return;
    setIsAnalyzingImage(true);
    const prompt = "Analyze this trading chart screenshot. Identify the market structure, any visible patterns (e.g., head and shoulders, trendlines, flags), and comment on the potential entry/exit points shown. Is this a high or low probability setup and why?";
    const analysis = await analyzeImage(screenshotFile, prompt);
    const newScreenshot = { url: URL.createObjectURL(screenshotFile), analysis: analysis };
    setTrade(prev => ({...prev, screenshots: [...(prev.screenshots || []), newScreenshot]}));
    setScreenshotFile(null);
    setIsAnalyzingImage(false);
  };

  const tabs = ['Overview', 'Psychology', 'Notes & Screenshots', 'AI Insight'];

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-xl border border-secondary/20 w-full max-w-4xl max-h-[90vh] flex flex-col">
        <header className="flex items-center justify-between p-4 border-b border-secondary/20">
          <h2 className="text-xl font-bold text-text-main">{trade.symbol} - {trade.side.toUpperCase()}</h2>
          <button onClick={onClose} className="text-text-secondary hover:text-text-main">
            <Icon name="close" />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto">
            <div className="border-b border-secondary/20">
                <nav className="flex space-x-4 px-4">
                    {tabs.map(tab => (
                        <button key={tab} onClick={() => setActiveTab(tab)} className={`py-3 px-1 text-sm font-medium transition-colors ${activeTab === tab ? 'border-b-2 border-primary text-primary' : 'text-text-secondary hover:text-text-main'}`}>
                            {tab}
                        </button>
                    ))}
                </nav>
            </div>
            <div className="p-6">
                {activeTab === 'Overview' && <div>Overview content here...</div>}
                {activeTab === 'Psychology' && <div>Psychology content here...</div>}
                {activeTab === 'Notes & Screenshots' && (
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg">Screenshots</h3>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {trade.screenshots?.map((ss, index) => (
                                <div key={index} className="bg-background p-3 rounded-lg">
                                    <img src={ss.url} alt={`Screenshot ${index+1}`} className="rounded-md w-full object-cover" />
                                    {ss.analysis && <p className="text-xs text-text-secondary mt-2 p-2 bg-slate-800 rounded-md italic"><strong>AI Analysis:</strong> {ss.analysis}</p>}
                                </div>
                            ))}
                        </div>
                        <div className="flex items-center gap-4">
                            <input type="file" accept="image/*" onChange={(e) => setScreenshotFile(e.target.files?.[0] || null)} className="text-sm text-text-secondary file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"/>
                            <button onClick={handleImageAnalysis} disabled={!screenshotFile || isAnalyzingImage} className="bg-accent hover:bg-accent/90 text-white font-bold py-2 px-4 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed">
                                {isAnalyzingImage ? 'Analyzing...' : 'Analyze Image'}
                            </button>
                        </div>
                    </div>
                )}
                {activeTab === 'AI Insight' && (
                    <div className="space-y-4">
                        <button onClick={handleGenerateInsight} disabled={isGeneratingInsight} className="bg-primary hover:bg-primary/90 text-white font-bold py-2 px-4 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed">
                            {isGeneratingInsight ? 'Generating...' : 'Generate AI Insight for this Trade'}
                        </button>
                        {isGeneratingInsight && <div className="text-center text-text-secondary">AI is analyzing your trade...</div>}
                        {aiInsight && <div className="mt-4"><pre className="bg-background p-4 rounded-md text-sm text-text-main whitespace-pre-wrap">{JSON.stringify(aiInsight, null, 2)}</pre></div>}
                    </div>
                )}
            </div>
        </div>
        <footer className="p-4 bg-background/50 border-t border-secondary/20 flex justify-end gap-4">
            <button onClick={onClose} className="bg-secondary/50 hover:bg-secondary/80 text-white font-bold py-2 px-4 rounded-lg">Cancel</button>
            <button onClick={() => onSave(trade)} className="bg-primary hover:bg-primary/90 text-white font-bold py-2 px-4 rounded-lg">Save Changes</button>
        </footer>
      </div>
    </div>
  );
};
