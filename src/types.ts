export interface BetSuggestion {
  category: string;
  selection: string;
  confidence: number;
  reason: string;
}

export interface RouletteAnalysis {
  confidenceScore: number;
  riskLevel: 'Baixo' | 'Moderado' | 'Alto';
  primaryRecommendation: string;
  suggestedBets: BetSuggestion[];
  hotNumbers: number[];
  coldNumbers: number[];
  patternDetected: string;
  strategicAdvice: string;
  suggestedStakeMultiplier: number;
  aiFallback?: boolean;
  aiError?: string;
}

export interface HistoryRecord {
  id: string;
  spinNumber: number;
  timestamp: string;
  result?: 'win' | 'loss' | 'pending';
  betAmount?: number;
  profit?: number;
}

export type StrategyType = 'martingale' | 'fibonacci' | 'dalembert' | 'oscars_grind' | 'fixed';

export interface BankrollState {
  initial: number;
  current: number;
  baseUnit: number;
  stopLoss: number;
  takeProfit: number;
  totalWins: number;
  totalLosses: number;
}
