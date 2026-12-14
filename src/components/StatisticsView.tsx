import React from 'react';
import { calculateLocalStats } from '../utils/roulette';
import { BarChart3, PieChart, Activity, Shield } from 'lucide-react';
import { getDozen, getColumn, getParity, getSector } from '../utils/roulette';

interface StatisticsViewProps {
  numbers: number[];
}

export const StatisticsView: React.FC<StatisticsViewProps> = ({ numbers }) => {
  const stats = calculateLocalStats(numbers);
  const total = numbers.length;

  // Dozen counts
  let dozen1 = 0, dozen2 = 0, dozen3 = 0, zeroCount = 0;
  let col1 = 0, col2 = 0, col3 = 0;
  let voisinsCount = 0, tiersCount = 0, orphelinsCount = 0;

  numbers.forEach(n => {
    if (n === 0) zeroCount++;
    else if (n <= 12) dozen1++;
    else if (n <= 24) dozen2++;
    else dozen3++;

    if (n !== 0) {
      if (n % 3 === 1) col1++;
      else if (n % 3 === 2) col2++;
      else col3++;

      const sector = getSector(n);
      if (sector === 'Voisins du Zéro') voisinsCount++;
      else if (sector === 'Tiers du Cylindre') tiersCount++;
      else if (sector === 'Orphelins') orphelinsCount++;
    }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-blue-400" />
          <span>Estatísticas Avançadas & Setores da Roleta</span>
        </h2>
        <span className="text-xs bg-slate-800 text-slate-400 px-3 py-1 rounded-lg">
          {total} Rodadas Analisadas
        </span>
      </div>

      {/* Color & Parity Distribution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Colors */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <PieChart className="w-4 h-4 text-rose-400" />
            <span>Distribuição de Cores (Vermelho vs Preto)</span>
          </h3>

          <div className="space-y-3">
            <div className="flex justify-between text-xs text-slate-400">
              <span className="text-red-400 font-semibold">Vermelho: {stats.redCount} ({stats.redPct}%)</span>
              <span className="text-slate-200 font-semibold">Preto: {stats.blackCount} ({stats.blackPct}%)</span>
              <span className="text-emerald-400 font-semibold">Zero: {stats.greenCount}</span>
            </div>

            {/* Progress bar */}
            <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden flex">
              <div className="bg-red-600 transition-all duration-500" style={{ width: `${total ? (stats.redCount / total) * 100 : 0}%` }}></div>
              <div className="bg-emerald-600 transition-all duration-500" style={{ width: `${total ? (stats.greenCount / total) * 100 : 0}%` }}></div>
              <div className="bg-slate-600 transition-all duration-500" style={{ width: `${total ? (stats.blackCount / total) * 100 : 0}%` }}></div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800 flex justify-between text-xs text-slate-400">
            <div>Maior Sequência Vermelha: <span className="text-red-400 font-bold">{stats.maxRedStreak}</span></div>
            <div>Maior Sequência Preta: <span className="text-slate-200 font-bold">{stats.maxBlackStreak}</span></div>
          </div>
        </div>

        {/* Parity */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-blue-400" />
            <span>Paridade (Par vs Ímpar)</span>
          </h3>

          <div className="space-y-3">
            <div className="flex justify-between text-xs text-slate-400">
              <span className="text-blue-400 font-semibold">Par: {stats.evenCount} ({total ? ((stats.evenCount / (total - zeroCount || 1)) * 100).toFixed(1) : 0}%)</span>
              <span className="text-amber-400 font-semibold">Ímpar: {stats.oddCount} ({total ? ((stats.oddCount / (total - zeroCount || 1)) * 100).toFixed(1) : 0}%)</span>
            </div>

            <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden flex">
              <div className="bg-blue-600 transition-all duration-500" style={{ width: `${total ? (stats.evenCount / (total || 1)) * 100 : 0}%` }}></div>
              <div className="bg-amber-600 transition-all duration-500" style={{ width: `${total ? (stats.oddCount / (total || 1)) * 100 : 0}%` }}></div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800 text-xs text-slate-400">
            Sequência Atual: <span className="text-white font-bold uppercase">{stats.currentStreak.type || 'Nenhuma'} ({stats.currentStreak.count} seguidos)</span>
          </div>
        </div>
      </div>

      {/* Dozens & Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Dozens */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-white">Dúzias (1-12, 13-24, 25-36)</h3>
          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-300">1ª Dúzia (1-12)</span>
              <span className="font-bold text-white">{dozen1} ({total ? ((dozen1/total)*100).toFixed(1) : 0}%)</span>
            </div>
            <div className="flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-300">2ª Dúzia (13-24)</span>
              <span className="font-bold text-white">{dozen2} ({total ? ((dozen2/total)*100).toFixed(1) : 0}%)</span>
            </div>
            <div className="flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-300">3ª Dúzia (25-36)</span>
              <span className="font-bold text-white">{dozen3} ({total ? ((dozen3/total)*100).toFixed(1) : 0}%)</span>
            </div>
          </div>
        </div>

        {/* Wheel Sectors */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-white">Setores da Roda (Voisins, Tiers, Orphelins)</h3>
          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-300">Voisins du Zéro (17 números)</span>
              <span className="font-bold text-amber-400">{voisinsCount} giros</span>
            </div>
            <div className="flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-300">Tiers du Cylindre (12 números)</span>
              <span className="font-bold text-blue-400">{tiersCount} giros</span>
            </div>
            <div className="flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-300">Orphelins (8 números)</span>
              <span className="font-bold text-purple-400">{orphelinsCount} giros</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
