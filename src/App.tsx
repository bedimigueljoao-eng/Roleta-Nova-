import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { InputPanel } from './components/InputPanel';
import { PredictionRadar } from './components/PredictionRadar';
import { StatisticsView } from './components/StatisticsView';
import { StrategySimulator } from './components/StrategySimulator';
import { ChartsView } from './components/ChartsView';
import { HistoryTable } from './components/HistoryTable';
import { BankrollModal } from './components/BankrollModal';
import { BiasDetectionView } from './components/BiasDetectionView';
import { WheelIntelligenceView } from './components/WheelIntelligenceView';
import { ProbabilityEngineView } from './components/ProbabilityEngineView';
import { HybridIntelligenceView } from './components/HybridIntelligenceView';
import { AccessAppView } from './components/AccessAppView';
import { RouletteAnalysis, BankrollState, HistoryRecord } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('access');
  const [numbers, setNumbers] = useState<number[]>([]);
  const [analysis, setAnalysis] = useState<RouletteAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isBankrollModalOpen, setIsBankrollModalOpen] = useState<boolean>(false);

  const [bankroll, setBankroll] = useState<BankrollState>({
    initial: 1000,
    current: 1000,
    baseUnit: 10,
    stopLoss: 200,
    takeProfit: 500,
    totalWins: 0,
    totalLosses: 0
  });

  const [history, setHistory] = useState<HistoryRecord[]>([]);

  // Function to call AI analysis backend
  const handleAnalyze = async () => {
    if (numbers.length === 0) return;
    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/analyze-roulette', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ numbers })
      });
      const data = await response.json();
      setAnalysis(data);
    } catch (err) {
      console.error('Erro ao analisar roleta:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  useEffect(() => {
    if (numbers.length > 0) {
      handleAnalyze();
    }
  }, [numbers.length]);

  const addHistoryRecord = (result: 'win' | 'loss', amount: number, profit: number) => {
    const lastNum = numbers[numbers.length - 1] ?? 0;
    const now = new Date().toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const newRecord: HistoryRecord = {
      id: Math.random().toString(36).substring(2, 9),
      spinNumber: lastNum,
      timestamp: now,
      result,
      betAmount: amount,
      profit
    };
    setHistory(prev => [newRecord, ...prev]);

    // Play beep if sound enabled
    if (soundEnabled) {
      try {
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = result === 'win' ? 'sine' : 'sawtooth';
        osc.frequency.setValueAtTime(result === 'win' ? 587.33 : 220, ctx.currentTime);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.2);
      } catch (e) {
        // AudioContext not allowed or supported
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-black">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        bankroll={bankroll}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        onOpenBankrollModal={() => setIsBankrollModalOpen(true)}
        totalSpins={numbers.length}
      />

      <main className="flex-1 pb-16">
        {activeTab === 'access' && (
          <AccessAppView />
        )}

        {activeTab === 'hybrid' && (
          <HybridIntelligenceView numbers={numbers} />
        )}

        {activeTab === 'predict' && (
          <PredictionRadar
            analysis={analysis}
            onAnalyze={handleAnalyze}
            isAnalyzing={isAnalyzing}
            totalSpins={numbers.length}
          />
        )}

        {activeTab === 'input' && (
          <InputPanel
            numbers={numbers}
            setNumbers={setNumbers}
            onAnalyze={handleAnalyze}
            isAnalyzing={isAnalyzing}
          />
        )}

        {activeTab === 'bias' && (
          <BiasDetectionView numbers={numbers} />
        )}

        {activeTab === 'wheel' && (
          <WheelIntelligenceView numbers={numbers} />
        )}

        {activeTab === 'probability' && (
          <ProbabilityEngineView numbers={numbers} />
        )}

        {activeTab === 'stats' && (
          <StatisticsView numbers={numbers} />
        )}

        {activeTab === 'strategy' && (
          <StrategySimulator
            bankroll={bankroll}
            setBankroll={setBankroll}
            addHistoryRecord={addHistoryRecord}
          />
        )}

        {activeTab === 'charts' && (
          <ChartsView bankroll={bankroll} history={history} />
        )}

        {activeTab === 'history' && (
          <HistoryTable history={history} numbers={numbers} />
        )}
      </main>

      <BankrollModal
        isOpen={isBankrollModalOpen}
        onClose={() => setIsBankrollModalOpen(false)}
        bankroll={bankroll}
        setBankroll={setBankroll}
      />
    </div>
  );
}
