import React from 'react';
import { Brain, ShieldAlert, Sparkles, AlertTriangle, TrendingUp, Zap, CheckCircle2 } from 'lucide-react';
import { RouletteAnalysis } from '../types';
import { getNumberColor } from '../utils/roulette';

interface PredictionRadarProps {
  analysis: RouletteAnalysis | null;
  onAnalyze: () => void;
  isAnalyzing: boolean;
  totalSpins: number;
}

export const PredictionRadar: React.FC<PredictionRadarProps> = ({
  analysis,
  onAnalyze,
  isAnalyzing,
  totalSpins
}) => {
  if (totalSpins === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-20 h-20 bg-amber-500/10 border border-amber-500/30 rounded-3xl mx-auto flex items-center justify-center shadow-2xl shadow-amber-500/20">
          <Brain className="w-10 h-10 text-amber-400 animate-pulse" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white">Radar de Previsão IA Pronto</h2>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            Adicione rodadas na aba "Entrada & Rodadas" (manualmente ou colando uma lista) para ativar o motor de inteligência artificial e análise estatística.
          </p>
        </div>
        <button
          onClick={() => {
            // Load preset automatically if none
            onAnalyze();
          }}
          className="bg-gradient-to-r from-amber-600 to-emerald-600 hover:from-amber-500 hover:to-emerald-500 text-white font-semibold py-3 px-6 rounded-xl shadow-lg transition"
        >
          Executar Análise Inicial
        </button>
      </div>
    );
  }

  const confidence = analysis?.confidenceScore || 75;
  const riskColor =
    analysis?.riskLevel === 'Baixo'
      ? 'text-emerald-400 bg-emerald-950/60 border-emerald-500/40'
      : analysis?.riskLevel === 'Alto'
      ? 'text-red-400 bg-red-950/60 border-red-500/40'
      : 'text-amber-400 bg-amber-950/60 border-amber-500/40';

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Top AI Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-6 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" /> Motor Neuronal Ativo ({totalSpins} rodadas analisadas)
          </div>
          <h2 className="text-xl font-bold text-white">
            {analysis?.primaryRecommendation || "Analisando probabilidade da próxima rodada..."}
          </h2>
          <p className="text-xs text-slate-400 max-w-xl">
            {analysis?.patternDetected || "Identificando desvios estatísticos na distribuição de cores e setores."}
          </p>
        </div>

        <div className="flex items-center gap-4">
          {/* Confidence Gauge */}
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-center min-w-[120px]">
            <div className="text-[10px] uppercase tracking-wider text-slate-400">Assertividade IA</div>
            <div className="text-2xl font-extrabold text-emerald-400 mt-1">{confidence}%</div>
          </div>

          {/* Risk Badge */}
          <div className={`border rounded-2xl p-4 text-center min-w-[120px] ${riskColor}`}>
            <div className="text-[10px] uppercase tracking-wider opacity-80">Nível de Risco</div>
            <div className="text-lg font-bold mt-1">{analysis?.riskLevel || 'Moderado'}</div>
          </div>

          <button
            onClick={onAnalyze}
            disabled={isAnalyzing}
            className="bg-amber-600 hover:bg-amber-500 text-white font-semibold p-4 rounded-2xl shadow-lg shadow-amber-600/20 transition flex items-center justify-center disabled:opacity-50"
            title="Recalcular Análise"
          >
            <Zap className={`w-5 h-5 ${isAnalyzing ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Recommended Bets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {analysis?.suggestedBets?.map((bet, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3 relative overflow-hidden group hover:border-amber-500/50 transition">
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-xl group-hover:bg-amber-500/10 transition"></div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300">
                {bet.category}
              </span>
              <span className="text-xs font-bold text-emerald-400">{bet.confidence}% Confiança</span>
            </div>
            <h3 className="text-lg font-bold text-white">{bet.selection}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{bet.reason}</p>
          </div>
        ))}
      </div>

      {/* Strategic Advice & Hot/Cold Numbers */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Strategic Advice */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl lg:col-span-2 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-amber-400" />
            <span>Recomendação Tática & Gestão de Banca</span>
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed bg-slate-950/60 border border-slate-800 p-4 rounded-xl">
            {analysis?.strategicAdvice || "Mantenha rigor na unidade de aposta. Utilize progressão geométrica apenas após sinal verde do radar."}
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-800/80">
              <div className="text-xs text-slate-400">Multiplicador de Stake Sugerido</div>
              <div className="text-lg font-bold text-amber-400 mt-1">{analysis?.suggestedStakeMultiplier || 1}x Unidade Base</div>
            </div>
            <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-800/80">
              <div className="text-xs text-slate-400">Proteção de Stop Loss</div>
              <div className="text-lg font-bold text-emerald-400 mt-1">Recomendado (20%)</div>
            </div>
          </div>
        </div>

        {/* Hot & Cold Numbers */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            <span>Números Quentes & Frios</span>
          </h3>
          
          <div className="space-y-3">
            <div>
              <div className="text-xs text-slate-400 mb-1.5 font-medium">🔥 Mais Frequentes (Quentes)</div>
              <div className="flex items-center gap-2">
                {analysis?.hotNumbers?.map((n, idx) => {
                  const color = getNumberColor(n);
                  const bg = color === 'red' ? 'bg-red-600' : color === 'green' ? 'bg-emerald-600' : 'bg-slate-800';
                  return (
                    <div key={idx} className={`w-9 h-9 rounded-xl ${bg} text-white font-bold text-xs flex items-center justify-center shadow`}>
                      {n}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-2">
              <div className="text-xs text-slate-400 mb-1.5 font-medium">🧊 Menos Frequentes (Frios)</div>
              <div className="flex items-center gap-2">
                {analysis?.coldNumbers?.map((n, idx) => {
                  const color = getNumberColor(n);
                  const bg = color === 'red' ? 'bg-red-600' : color === 'green' ? 'bg-emerald-600' : 'bg-slate-800';
                  return (
                    <div key={idx} className={`w-9 h-9 rounded-xl ${bg} text-white font-bold text-xs flex items-center justify-center shadow`}>
                      {n}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
