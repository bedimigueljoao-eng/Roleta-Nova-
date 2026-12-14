import React from 'react';
import { performChiSquareTest, calculateNumberBiasDetails, performRunsTest } from '../utils/statisticsEngine';
import { ShieldAlert, CheckCircle2, AlertTriangle, Activity, BarChart2 } from 'lucide-react';
import { getNumberColor } from '../utils/roulette';

interface BiasDetectionViewProps {
  numbers: number[];
}

export const BiasDetectionView: React.FC<BiasDetectionViewProps> = ({ numbers }) => {
  const total = numbers.length;
  const chiResult = performChiSquareTest(numbers);
  const biasDetails = calculateNumberBiasDetails(numbers);
  const runsResult = performRunsTest(numbers);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-amber-400" />
          <span>Motor de Detecção de Viés Estatístico (Qui-Quadrado & Testes)</span>
        </h2>
        <span className="text-xs bg-slate-800 text-slate-400 px-3 py-1 rounded-lg">
          Amostra: {total} giros
        </span>
      </div>

      {/* Chi-Square Summary Banner */}
      <div className={`border rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 ${
        chiResult.isSignificant ? 'bg-amber-950/40 border-amber-500/50' : 'bg-slate-900 border-slate-800'
      }`}>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            {chiResult.isSignificant ? (
              <AlertTriangle className="w-5 h-5 text-amber-400" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            )}
            <h3 className="text-base font-bold text-white">
              {chiResult.isSignificant ? 'Desvio Estatístico Detectado' : 'Distribuição Uniforme Normal'}
            </h3>
          </div>
          <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
            {chiResult.interpretation}
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 text-center min-w-[100px]">
            <div className="text-[10px] text-slate-400 uppercase">Estatística Qui²</div>
            <div className="text-lg font-bold text-white mt-1">{chiResult.statistic}</div>
          </div>
          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 text-center min-w-[100px]">
            <div className="text-[10px] text-slate-400 uppercase">Valor-p</div>
            <div className={`text-lg font-bold mt-1 ${chiResult.isSignificant ? 'text-amber-400' : 'text-emerald-400'}`}>
              {chiResult.pValue}
            </div>
          </div>
        </div>
      </div>

      {/* Runs Test & Randomness */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-blue-400" />
            <span>Teste de Sequências (Runs Test)</span>
          </h3>
          <p className="text-xs text-slate-400">
            Avalia a independência entre resultados consecutivos (Par/Ímpar), testando se há agrupamento ou alternância excessiva.
          </p>
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="text-[10px] text-slate-400">Sequências (Runs)</div>
              <div className="text-base font-bold text-white mt-1">{runsResult.runs}</div>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="text-[10px] text-slate-400">Escore Z</div>
              <div className="text-base font-bold text-blue-400 mt-1">{runsResult.zScore}</div>
            </div>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <div className="text-[10px] text-slate-400">Aleatoriedade</div>
              <div className={`text-base font-bold mt-1 ${runsResult.isRandom ? 'text-emerald-400' : 'text-amber-400'}`}>
                {runsResult.isRandom ? 'Normal' : 'Ajustado'}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-purple-400" />
            <span>Nota Metodológica & Guardrail</span>
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-4 rounded-xl border border-slate-800">
            A frequência histórica observada reflete variabilidade estatística natural. Este módulo calcula desvios com intervalos de confiança de 95% sem classificar números frios como "devidos" (Falácia do Jogador).
          </p>
        </div>
      </div>

      {/* Number-by-Number Bias Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-white">Análise Detalhada por Número (0 a 36)</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase border-b border-slate-800">
              <tr>
                <th className="px-4 py-3">Número</th>
                <th className="px-4 py-3">Observado</th>
                <th className="px-4 py-3">Esperado (Teórico)</th>
                <th className="px-4 py-3">Desvio (Obs - Esp)</th>
                <th className="px-4 py-3">Contribuição Qui²</th>
                <th className="px-4 py-3">IC 95% Frequência</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 font-mono">
              {biasDetails.map(item => {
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
                    <td className="px-4 py-2.5 font-bold text-white">{item.observed}</td>
                    <td className="px-4 py-2.5 text-slate-400">{item.expected}</td>
                    <td className={`px-4 py-2.5 font-bold ${item.deviation > 0 ? 'text-emerald-400' : item.deviation < 0 ? 'text-red-400' : 'text-slate-300'}`}>
                      {item.deviation > 0 ? `+${item.deviation}` : item.deviation}
                    </td>
                    <td className="px-4 py-2.5 text-slate-300">{item.chiSquareContrib}</td>
                    <td className="px-4 py-2.5 text-slate-400">[{item.confidenceInterval[0]}% - {item.confidenceInterval[1]}%]</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
