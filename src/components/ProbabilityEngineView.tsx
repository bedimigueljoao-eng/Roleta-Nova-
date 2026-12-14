import React from 'react';
import { calculateBayesianEstimates, calculateMarkovTransitions } from '../utils/statisticsEngine';
import { getNumberColor } from '../utils/roulette';
import { GitCommit, Layers, Sparkles } from 'lucide-react';

interface ProbabilityEngineViewProps {
  numbers: number[];
}

export const ProbabilityEngineView: React.FC<ProbabilityEngineViewProps> = ({ numbers }) => {
  const bayesianData = calculateBayesianEstimates(numbers);
  const markov = calculateMarkovTransitions(numbers);
  const total = numbers.length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <GitCommit className="w-5 h-5 text-purple-400" />
          <span>Motor Probabilístico Avançado (Baseline vs Observado vs Bayesiano)</span>
        </h2>
        <span className="text-xs bg-slate-800 text-slate-400 px-3 py-1 rounded-lg">
          {total} Rodadas
        </span>
      </div>

      {/* Comparison Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-white">Comparativo de Probabilidades por Número</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase border-b border-slate-800">
              <tr>
                <th className="px-4 py-3">Número</th>
                <th className="px-4 py-3">Baseline Matemático (Teórico)</th>
                <th className="px-4 py-3">Frequência Observada</th>
                <th className="px-4 py-3">Estimativa Bayesiana (Prior Uniforme)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 font-mono">
              {bayesianData.map(item => {
                const color = getNumberColor(item.number);
                const colorClass =
                  color === 'green'
                    ? 'bg-emerald-600 text-white'
                    : color === 'red'
                    ? 'bg-red-600 text-white'
                    : 'bg-slate-800 text-white';

                return (
                  <tr key={item.number} className="hover:bg-slate-800/40 transition">
                    <td className="px-4 py-2.5">
                      <span className={`inline-flex w-7 h-7 rounded-lg items-center justify-center font-bold text-xs ${colorClass}`}>
                        {item.number}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-slate-400">{item.baseline}%</td>
                    <td className="px-4 py-2.5 font-bold text-white">{item.observedPct}%</td>
                    <td className="px-4 py-2.5 text-purple-400 font-bold">{item.bayesianEst}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Markov Chain Transition Matrix */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-white">Cadeia de Markov (Transição entre Cores Consecutivas)</h3>
        <p className="text-xs text-slate-400">
          Matriz de transição condicional P(Próximo | Anterior) para cores.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(markov).map(([currColor, transitions]) => (
            <div key={currColor} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
              <div className="text-xs font-bold text-white uppercase tracking-wider">Após sair: {currColor}</div>
              <div className="space-y-2 text-xs">
                {Object.entries(transitions).map(([nextColor, count]) => (
                  <div key={nextColor} className="flex justify-between items-center bg-slate-900 p-2.5 rounded-lg">
                    <span className="text-slate-300">{nextColor}</span>
                    <span className="font-bold text-amber-400">{count} vezes</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
