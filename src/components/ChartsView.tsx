import React from 'react';
import { BankrollState, HistoryRecord } from '../types';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { TrendingUp, Award, Target, ShieldCheck } from 'lucide-react';

interface ChartsViewProps {
  bankroll: BankrollState;
  history: HistoryRecord[];
}

export const ChartsView: React.FC<ChartsViewProps> = ({ bankroll, history }) => {
  // Build chart data from history
  let runningBal = bankroll.initial;
  const chartData = history.slice().reverse().map((h, idx) => {
    runningBal += (h.profit || 0);
    return {
      round: `#${idx + 1}`,
      bankroll: Number(runningBal.toFixed(2)),
      profit: Number((runningBal - bankroll.initial).toFixed(2))
    };
  });

  // Add initial point if empty
  if (chartData.length === 0) {
    chartData.push({ round: '#0', bankroll: bankroll.initial, profit: 0 });
  }

  const totalBets = bankroll.totalWins + bankroll.totalLosses;
  const winRate = totalBets > 0 ? ((bankroll.totalWins / totalBets) * 100).toFixed(1) : '0.0';

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-rose-400" />
          <span>Evolução da Banca & Histórico de Assertividade</span>
        </h2>
        <span className="text-xs bg-slate-800 text-slate-400 px-3 py-1 rounded-lg">
          Assertividade: <strong className="text-emerald-400">{winRate}%</strong>
        </span>
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-1">
          <div className="text-xs text-slate-400 flex items-center gap-1.5">
            <Award className="w-4 h-4 text-amber-400" /> Vitórias Totais
          </div>
          <div className="text-2xl font-bold text-emerald-400">{bankroll.totalWins}</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-1">
          <div className="text-xs text-slate-400 flex items-center gap-1.5">
            <Target className="w-4 h-4 text-red-400" /> Derrotas Totais
          </div>
          <div className="text-2xl font-bold text-red-400">{bankroll.totalLosses}</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-1">
          <div className="text-xs text-slate-400 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-blue-400" /> Taxa de Assertividade
          </div>
          <div className="text-2xl font-bold text-blue-400">{winRate}%</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-1">
          <div className="text-xs text-slate-400 flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-emerald-400" /> Lucro Líquido
          </div>
          <div className={`text-2xl font-bold ${bankroll.current >= bankroll.initial ? 'text-emerald-400' : 'text-red-400'}`}>
            €{(bankroll.current - bankroll.initial).toFixed(2)}
          </div>
        </div>
      </div>

      {/* Bankroll Chart */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-white">Gráfico de Crescimento da Banca</h3>
        <div className="h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="bankrollGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
              <XAxis dataKey="round" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} domain={['auto', 'auto']} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', color: '#fff' }}
              />
              <Area type="monotone" dataKey="bankroll" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#bankrollGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
