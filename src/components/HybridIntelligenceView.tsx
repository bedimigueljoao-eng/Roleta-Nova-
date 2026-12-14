import React from 'react';
import { runHybridAnalysis } from '../utils/hybridIntelligence';
import { Brain, ShieldCheck, Activity, GitBranch, Cpu, AlertCircle, CheckCircle2, Zap } from 'lucide-react';
import { RED_NUMBERS, BLACK_NUMBERS, getNumberColor } from '../utils/roulette';

interface HybridIntelligenceViewProps {
  numbers: number[];
}

export const HybridIntelligenceView: React.FC<HybridIntelligenceViewProps> = ({ numbers }) => {
  const analysis = runHybridAnalysis(numbers);
  const total = numbers.length;

  let redCount = 0, blackCount = 0, zeroCount = 0;
  numbers.forEach(n => {
    if (n === 0) zeroCount++;
    else if (RED_NUMBERS.includes(n)) redCount++;
    else blackCount++;
  });

  const redPct = total > 0 ? ((redCount / total) * 100).toFixed(2) : '0.00';
  const blackPct = total > 0 ? ((blackCount / total) * 100).toFixed(2) : '0.00';
  const zeroPct = total > 0 ? ((zeroCount / total) * 100).toFixed(2) : '0.00';

  const suggestionStateColor =
    analysis.suggestion.state === 'SUGESTÃO EXPERIMENTAL'
      ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300'
      : analysis.suggestion.state === 'OBSERVAÇÃO'
      ? 'bg-amber-950/80 border-amber-500 text-amber-300'
      : 'bg-slate-900 border-slate-700 text-slate-300';

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Brain className="w-5 h-5 text-amber-400" />
          <span>Core de Inteligência Híbrida — Mercado Primário (Vermelho / Preto)</span>
        </h2>
        <span className="text-xs bg-slate-800 text-slate-400 px-3 py-1 rounded-lg">
          {total} Rodadas Analisadas
        </span>
      </div>

      {/* Suggestion Engine Hero Card */}
      <div className={`border rounded-2xl p-6 shadow-2xl space-y-4 ${suggestionStateColor}`}>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs uppercase tracking-wider font-semibold opacity-80 flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" /> Motor de Sugestão de Decisão
            </div>
            <div className="text-2xl font-black tracking-wide text-white">
              {analysis.suggestion.state}
            </div>
            <div className="text-sm font-medium">
              Seleção Recomendada: <strong className="text-white underline">{analysis.suggestion.selection}</strong>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-slate-950/60 p-4 rounded-xl border border-white/10 shrink-0">
            <div>
              <div className="text-[10px] uppercase text-slate-400">Probabilidade Estimada</div>
              <div className="text-xl font-extrabold text-white">{analysis.suggestion.probability}%</div>
            </div>
            <div className="h-8 w-px bg-white/10"></div>
            <div>
              <div className="text-[10px] uppercase text-slate-400">Baseline Matemático</div>
              <div className="text-xl font-extrabold text-amber-400">{analysis.suggestion.baseline}%</div>
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-white/10 text-xs leading-relaxed opacity-90">
          <strong>Justificativa do Motor:</strong> {analysis.suggestion.justification}
          <div className="mt-1 text-[11px] opacity-75">
            Intervalo de Incerteza (95%): [{analysis.suggestion.uncertainty[0]}% - {analysis.suggestion.uncertainty[1]}%]
          </div>
        </div>
      </div>

      {/* Primary Market Deep Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-red-400 uppercase">Vermelho (18 números)</span>
            <span className="text-xs text-slate-400">Baseline: 48.65%</span>
          </div>
          <div className="text-3xl font-extrabold text-white">{redPct}%</div>
          <div className="text-xs text-slate-400">Observados: {redCount} giros | Bayesiano: {analysis.bayesRed}%</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-slate-200 uppercase">Preto (18 números)</span>
            <span className="text-xs text-slate-400">Baseline: 48.65%</span>
          </div>
          <div className="text-3xl font-extrabold text-white">{blackPct}%</div>
          <div className="text-xs text-slate-400">Observados: {blackCount} giros | Bayesiano: {analysis.bayesBlack}%</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-emerald-400 uppercase">Zero (1 número)</span>
            <span className="text-xs text-slate-400">Baseline: 2.70%</span>
          </div>
          <div className="text-3xl font-extrabold text-white">{zeroPct}%</div>
          <div className="text-xs text-slate-400">Observados: {zeroCount} giros (Estado Independente)</div>
        </div>
      </div>

      {/* Entropy & Active Models */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-blue-400" />
            <span>Entropia de Shannon & Detecção de Regime</span>
          </h3>
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="text-xs text-slate-400">Entropia Calculada (Max ~1.585)</div>
            <div className="text-2xl font-bold text-blue-400">{analysis.entropy} bits</div>
            <p className="text-xs text-slate-400 leading-relaxed pt-1">
              Valores próximos ao máximo indicam alta aleatoriedade e ausência de viés sistemático previsível.
            </p>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Cpu className="w-4 h-4 text-purple-400" />
            <span>Arquitetura de Modelos Híbridos (Ativos & Candidatos)</span>
          </h3>
          <div className="space-y-2 text-xs">
            {analysis.activeModels.map((m, idx) => (
              <div key={idx} className="flex items-center justify-between bg-slate-950 p-3 rounded-xl border border-slate-800">
                <div>
                  <div className="font-bold text-white">{m.name} <span className="text-slate-400 font-normal">({m.version})</span></div>
                  <div className="text-[10px] text-slate-500">Brier Score: {m.brier}</div>
                </div>
                <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                  m.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                }`}>
                  {m.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
