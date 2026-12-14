import React, { useState } from 'react';
import { StrategyType, BankrollState } from '../types';
import { calculateNextStake } from '../utils/roulette';
import { Calculator, ShieldCheck, Play, RotateCcw, Check, X } from 'lucide-react';

interface StrategySimulatorProps {
  bankroll: BankrollState;
  setBankroll: React.Dispatch<React.SetStateAction<BankrollState>>;
  addHistoryRecord: (result: 'win' | 'loss', amount: number, profit: number) => void;
}

export const StrategySimulator: React.FC<StrategySimulatorProps> = ({
  bankroll,
  setBankroll,
  addHistoryRecord
}) => {
  const [strategy, setStrategy] = useState<StrategyType>('fibonacci');
  const [baseUnit, setBaseUnit] = useState<number>(10);
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [simResults, setSimResults] = useState<Array<{ round: number; result: 'win' | 'loss'; stake: number; profit: number }>>([]);

  const currentCalc = calculateNextStake(strategy, baseUnit, stepIndex, undefined);
  const nextStake = currentCalc.nextStake;

  const handleSimulateRound = (result: 'win' | 'loss') => {
    const stake = nextStake;
    // Assume payout 1:1 for simplicity in simulation (e.g., Red/Black)
    const profit = result === 'win' ? stake : -stake;

    // Update bankroll
    setBankroll(prev => ({
      ...prev,
      current: prev.current + profit,
      totalWins: result === 'win' ? prev.totalWins + 1 : prev.totalWins,
      totalLosses: result === 'loss' ? prev.totalLosses + 1 : prev.totalLosses
    }));

    const nextCalc = calculateNextStake(strategy, baseUnit, stepIndex, result);
    setStepIndex(nextCalc.nextStep);

    setSimResults(prev => [
      { round: prev.length + 1, result, stake, profit },
      ...prev
    ]);

    addHistoryRecord(result, stake, profit);
  };

  const handleReset = () => {
    setStepIndex(0);
    setSimResults([]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Calculator className="w-5 h-5 text-purple-400" />
          <span>Simulador de Estratégias & Gestão de Stake</span>
        </h2>
        <button
          onClick={handleReset}
          className="text-xs text-slate-400 hover:text-white flex items-center gap-1 bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg transition"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reiniciar Simulação
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Strategy Configuration */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-white">Configurar Estratégia</h3>

          <div className="space-y-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1.5 font-medium">Método de Gestão</label>
              <select
                value={strategy}
                onChange={e => {
                  setStrategy(e.target.value as StrategyType);
                  setStepIndex(0);
                }}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500"
              >
                <option value="fibonacci">Fibonacci (Progressiva Moderada)</option>
                <option value="martingale">Martingale (Dobra após perda)</option>
                <option value="dalembert">D'Alembert (+1 após perda, -1 após vitória)</option>
                <option value="oscars_grind">Oscar's Grind (+1 após vitória até lucro)</option>
                <option value="fixed">Aposta Fixa (Unidade Constante)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1.5 font-medium">Unidade Base (€)</label>
              <input
                type="number"
                min="1"
                value={baseUnit}
                onChange={e => setBaseUnit(Math.max(1, parseFloat(e.target.value) || 1))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-purple-500"
              />
            </div>

            <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 space-y-2">
              <div className="text-xs text-slate-400">Próxima Aposta Recomendada</div>
              <div className="text-2xl font-extrabold text-purple-400">€{nextStake.toFixed(2)}</div>
              <div className="text-[11px] text-slate-500">Passo da progressão: {stepIndex}</div>
            </div>

            {/* Quick simulate buttons */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => handleSimulateRound('win')}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 px-4 rounded-xl shadow-lg transition flex items-center justify-center gap-2 text-sm"
              >
                <Check className="w-4 h-4" /> Vitória (Green)
              </button>
              <button
                onClick={() => handleSimulateRound('loss')}
                className="bg-red-600 hover:bg-red-500 text-white font-semibold py-3 px-4 rounded-xl shadow-lg transition flex items-center justify-center gap-2 text-sm"
              >
                <X className="w-4 h-4" /> Derrota (Red)
              </button>
            </div>
          </div>
        </div>

        {/* Simulation History */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl lg:col-span-2 space-y-4">
          <h3 className="text-sm font-bold text-white">Histórico da Sessão de Apostas</h3>
          {simResults.length === 0 ? (
            <div className="text-center py-16 text-slate-500 text-sm">
              Nenhuma jogada simulada ainda. Clique em Vitória ou Derrota acima para testar a estratégia.
            </div>
          ) : (
            <div className="space-y-2 max-h-[350px] overflow-y-auto pr-1">
              {simResults.map((r, idx) => {
                const isWin = r.result === 'win';
                return (
                  <div key={idx} className="bg-slate-950 border border-slate-800 p-3 rounded-xl flex items-center justify-between text-sm">
                    <div className="flex items-center gap-3">
                      <span className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs ${isWin ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                        {isWin ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                      </span>
                      <div>
                        <div className="font-semibold text-white">Rodada #{r.round}</div>
                        <div className="text-xs text-slate-400">Aposta: €{r.stake.toFixed(2)}</div>
                      </div>
                    </div>
                    <div className={`font-bold ${isWin ? 'text-emerald-400' : 'text-red-400'}`}>
                      {isWin ? '+' : ''}€{r.profit.toFixed(2)}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
