
import { GoogleGenAI } from "@google/genai";
import { Trade, DailyJournal, AIInsight } from "../types";

// IMPORTANT: This key is managed externally by the execution environment.
// Do not hardcode or change this.
// Safely access the API key to prevent a crash in browser environments where 'process' is not defined.
const API_KEY = typeof process !== 'undefined' && process.env ? process.env.API_KEY : undefined;


// Initialize the AI client only if the API key is available.
// This prevents the app from crashing on load if the key is not configured.
const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

if (!ai) {
  console.warn("API_KEY environment variable not set. AI features will be disabled.");
}

const generateText = async (prompt: string, modelName: 'gemini-2.5-flash-lite' | 'gemini-2.5-flash'): Promise<string> => {
    if (!ai) return "AI service is unavailable. API key not configured.";
    try {
        const response = await ai.models.generateContent({
            model: modelName,
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error generating text with Gemini:", error);
        return "An error occurred while generating AI insights.";
    }
};

const fileToGenerativePart = async (file: File) => {
    const base64EncodedDataPromise = new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
        reader.readAsDataURL(file);
    });
    return {
        inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
    };
};

export const analyzeImage = async (imageFile: File, prompt: string): Promise<string> => {
    if (!ai) return "AI service is unavailable. API key not configured.";
    try {
        const imagePart = await fileToGenerativePart(imageFile);
        const textPart = { text: prompt };
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [imagePart, textPart] }
        });

        return response.text;
    } catch (error) {
        console.error("Error analyzing image with Gemini:", error);
        return "An error occurred while analyzing the image.";
    }
}


export const generateTradeInsight = async (trade: Trade): Promise<Partial<AIInsight>> => {
    const prompt = `
        Analyze the following trading record and provide a concise analysis.
        The user is a forex/crypto trader looking for actionable feedback.
        
        Trade Data:
        - Symbol: ${trade.symbol}
        - Side: ${trade.side}
        - Strategy: ${trade.strategy_name || 'N/A'}
        - Net PnL: ${trade.net_pnl.toFixed(2)} USD
        - Realized R:R: ${trade.realized_rr?.toFixed(2) || 'N/A'}
        - Emotion Before: ${trade.emotion_before || 'N/A'}
        - Emotion After: ${trade.emotion_after || 'N/A'}
        - Discipline Score (1-10): ${trade.discipline_score || 'N/A'}
        - Rule Violations: ${trade.rule_violations?.join(', ') || 'None'}
        - Pre-trade plan: ${trade.pre_trade_plan || 'N/A'}
        - Post-trade review: ${trade.post_trade_review || 'N/A'}

        Based on this data, provide:
        1.  A one-sentence summary of the trade's outcome and execution.
        2.  A bullet point list of what was done well (strengths).
        3.  A bullet point list of what could be improved (weaknesses).
        4.  A bullet point list of 1-3 concrete, actionable suggestions.
        
        Format the response as a JSON object with keys: "summary_text", "strengths", "weaknesses", "action_items".
        Each key should have a value of a string or an array of strings.
        Example: 
        {
            "summary_text": "This was a well-executed winning trade that followed the plan, though profit-taking could be optimized.",
            "strengths": ["Followed the entry signal perfectly.", "Good risk management with a defined stop-loss."],
            "weaknesses": ["Exited slightly early, missing out on further profit.", "Initial confidence was low despite a high-quality setup."],
            "action_items": ["Consider using a trailing stop for similar setups to maximize winners.", "Trust your analysis more when the setup aligns with your A+ criteria."]
        }
    `;

    try {
        const responseText = await generateText(prompt, 'gemini-2.5-flash-lite');
        const parsedResponse = JSON.parse(responseText.replace(/```json|```/g, '').trim());
        return {
            ...parsedResponse,
            risk_alert_level: trade.net_pnl < 0 && (trade.rule_violations?.length || 0) > 0 ? 'medium' : 'low',
        };
    } catch (error) {
        console.error("Failed to parse AI response for trade insight", error);
        return {
            summary_text: "Could not generate AI insight due to a formatting error.",
            strengths: [],
            weaknesses: [],
            action_items: [],
            risk_alert_level: 'low'
        };
    }
};

export const generateDailyInsight = async (journal: DailyJournal, trades: Trade[]): Promise<Partial<AIInsight>> => {
    const tradesSummary = trades.map(t => `- ${t.symbol} (${t.side}): ${t.net_pnl.toFixed(2)} USD, R:R: ${t.realized_rr?.toFixed(2) || 'N/A'}`).join('\n');

    const prompt = `
        Analyze the following end-of-day trading journal and the trades taken.
        The user is a forex/crypto trader looking for actionable feedback on their daily performance.

        Daily Journal:
        - Date: ${journal.date}
        - Net PnL: ${journal.net_pnl.toFixed(2)} USD
        - Trades Count: ${journal.trades_count}
        - Win Rate: ${journal.day_win_rate?.toFixed(0)}%
        - Discipline Score (1-10): ${journal.discipline_overall}
        - Followed Plan: ${journal.did_follow_plan ? 'Yes' : 'No'}
        - Emotional State Summary: ${journal.emotional_state_summary}
        - Main Lessons: ${journal.main_lessons}

        Trades Taken Today:
        ${tradesSummary}

        Based on ALL this data, provide:
        1.  A one-paragraph summary of the day's performance, considering both financial results and psychological factors.
        2.  A bullet point list of strengths observed today.
        3.  A bullet point list of weaknesses or patterns to watch out for.
        4.  A bullet point list of 1-3 concrete action items for tomorrow.
        
        Format the response as a JSON object with keys: "summary_text", "strengths", "weaknesses", "action_items".
        Each key should have a value of a string or an array of strings.
    `;

     try {
        const responseText = await generateText(prompt, 'gemini-2.5-flash-lite');
        const parsedResponse = JSON.parse(responseText.replace(/```json|```/g, '').trim());
        return {
            ...parsedResponse,
            risk_alert_level: journal.net_pnl < 0 && !journal.did_follow_plan ? 'high' : 'low',
        };
    } catch (error) {
        console.error("Failed to parse AI response for daily insight", error);
        return {
            summary_text: "Could not generate AI insight due to a formatting error.",
            strengths: [],
            weaknesses: [],
            action_items: [],
            risk_alert_level: 'low'
        };
    }
};
