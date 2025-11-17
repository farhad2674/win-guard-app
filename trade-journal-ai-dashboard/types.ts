
export type Page = 'Dashboard' | 'Trades' | 'Daily Journal' | 'Import / Sync' | 'AI Coach' | 'Settings';

export interface User {
  user_id: string;
  name: string;
  email: string;
  time_zone: string;
  base_currency: 'USD' | 'EUR' | 'GBP';
  created_at: string;
}

export interface Account {
  account_id: string;
  user_id: string;
  account_name: string;
  broker: string;
  platform: 'MT5' | 'cTrader' | 'Binance' | 'Other';
  starting_balance: number;
  leverage: number;
  created_at: string;
  status: 'active' | 'archived';
}

export type TradeSource = 'manual_eod' | 'manual_trade' | 'mt5_import' | 'api_telegram';
export type TradeStatus = 'open' | 'closed' | 'partial' | 'canceled';
export type AssetClass = 'forex' | 'crypto' | 'index' | 'commodity';
export type TradeSide = 'long' | 'short';
export type TradingSession = 'Asia' | 'London' | 'New York' | 'Overlap';
export type Timeframe = 'M1' | 'M5' | 'M15' | 'H1' | 'H4' | 'D1';
export type EntryType = 'limit' | 'market' | 'stop';
export type ManagementStyle = 'set_and_forget' | 'active_management' | 'scale_in' | 'scale_out';
export type Emotion = 'calm' | 'anxious' | 'excited' | 'fearful' | 'greedy' | 'neutral' | 'bored' | 'impatient';
export type RuleViolation = 'overleveraged' | 'moved_stop_loss' | 'revenge_trade' | 'FOMO_entry' | 'ignored_signal';


export interface Trade {
  // Meta
  trade_id: string;
  user_id: string;
  account_id: string;
  source: TradeSource;
  status: TradeStatus;

  // Instrument & direction
  symbol: string;
  asset_class: AssetClass;
  side: TradeSide;

  // Timing
  open_time: string;
  close_time?: string;
  holding_time_minutes?: number; // calculated
  session?: TradingSession; // derived from time

  // Prices & size
  entry_price: number;
  exit_price?: number;
  stop_loss_price: number;
  take_profit_price: number;
  position_size: number; // lots or units
  notional_value?: number; // calculated

  // Risk & PnL
  planned_risk_amount?: number;
  planned_rr?: number;
  realized_rr?: number; // calculated
  gross_pnl: number;
  fees_commissions: number;
  net_pnl: number;
  risk_percent?: number;

  // Classification
  strategy_name?: string;
  setup_type?: string;
  timeframe?: Timeframe;
  entry_type?: EntryType;
  management_style?: ManagementStyle;

  // Psychology & behavior
  emotion_before?: Emotion;
  emotion_during?: Emotion;
  emotion_after?: Emotion;
  confidence_level?: number; // 1-10
  discipline_score?: number; // 1-10
  rule_violations?: RuleViolation[];

  // Notes & media
  pre_trade_plan?: string;
  post_trade_review?: string;
  lessons_learned?: string;
  tags?: string[];
  screenshots?: { url: string, analysis?: string }[];

  // Import support
  raw_import_id?: string;
  mt5_ticket_id?: number;
  is_edited_after_import?: boolean;
}

export interface DailyJournal {
  journal_id: string;
  user_id: string;
  account_id: string;
  date: string;
  trades_count: number;
  gross_pnl: number;
  net_pnl: number;
  max_drawdown_intraday?: number;
  best_trade_id?: string;
  worst_trade_id?: string;
  day_win_rate?: number;
  average_rr_for_day?: number;

  // Psychology & routine
  sleep_quality: number; // 1-10
  focus_level: number; // 1-10
  energy_level: number; // 1-10
  discipline_overall: number; // 1-10
  emotional_state_summary: string;
  did_follow_plan: boolean;
  main_lessons: string;
  tomorrow_plan: string;
  tags?: string[];
}

export interface AIInsight {
  insight_id: string;
  user_id: string;
  scope_type: 'trade' | 'day' | 'week' | 'month' | 'account_overview';
  scope_reference_id: string; // trade_id or date
  generated_at: string;
  summary_text: string;
  strengths: string[];
  weaknesses: string[];
  action_items: string[];
  risk_alert_level: 'low' | 'medium' | 'high';
  pattern_tags?: string[];
}
