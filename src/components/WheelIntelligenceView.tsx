import React, { useState } from 'react';
import { WHEEL_ORDER, getNumberColor, VOISINS_DE_ZERO, TIERS_DU_CYLINDRE, ORPHELINS, getSector } from '../utils/roulette';
import { Compass, Info, Target, Layers } from 'lucide-react';

interface WheelIntelligenceViewProps {
  numbers: number[];
}

export const WheelIntelligenceView: React.FC<WheelIntelligenceViewProps> = ({ numbers }) => {
  const [selectedNum, setSelectedNum] = useState<number>(0);

  // Find physical neighbors on wheel (e.g. 2 numbers left, 2 numbers right)
  const selectedIdx = WHEEL_ORDER.indexOf(selectedNum);
  const left2 = WHEEL_ORDER[(selectedIdx - 2 + 37) % 37];
  const left1 = WHEEL_ORDER[(selectedIdx - 1 + 37) % 37];
  const right1 = WHEEL_ORDER[(selectedIdx + 1) % 37];
  const right2 = WHEEL_ORDER[(selectedIdx + 2) % 37];

  const sectorName = getSector(selectedNum);

  // Frequency count of selected number
  const count = numbers.filter(n => n === selectedNum).length;

  // Sector frequencies in history
  let voisinsHits = 0;
  let tiersHits = 0;
  let orphelinsHits = 0;

  numbers.forEach(n => {
    const s = getSector(n);
    if (s === 'Voisins du Zéro') voisinsHits++;
    else if (s === 'Tiers du Cylindre') tiersHits++;
    else if (s === 'Orphelins') orphelinsHits++;
  });

  const total = numbers.length || 1;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Compass className="w-5 h-5 text-emerald-400" />
          <span>Inteligência do Cilindro Europeu (Ordem Física Real)</span>
        </h2>
        <span className="text-xs bg-slate-800 text-slate-400 px-3 py-1 rounded-lg">
          37 Posições Cilíndricas
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Wheel Physical Layout Map */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">Mapa Físico do Cilindro (Horário)</h3>
            <span className="text-xs text-slate-400">Clique em qualquer número para inspecionar</span>
          </div>

          <div className="grid grid-cols-6 sm:grid-cols-9 md:grid-cols-13 gap-2">
            {WHEEL_ORDER.map((num, idx) => {
              const color = getNumberColor(num);
              const isSelected = num === selectedNum;
              const bgClass =
                color === 'green'
                  ? 'bg-emerald-600 text-white'
                  : color === 'red'
                  ? 'bg-red-600 text-white'
                  : 'bg-slate-800 text-white border border-slate-700';

              return (
                <button
                  key={idx}
                  onClick={() => setSelectedNum(num)}
                  className={`py-3 rounded-xl font-bold text-sm transition transform hover:scale-105 flex flex-col items-center justify-center shadow ${bgClass} ${
                    isSelected ? 'ring-4 ring-amber-400 scale-110 z-10' : ''
                  }`}
                >
                  <span>{num}</span>
                  <span className="text-[9px] opacity-70">#{idx}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Number Inspector */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg shadow-lg ${
              getNumberColor(selectedNum) === 'green' ? 'bg-emerald-600 text-white' : getNumberColor(selectedNum) === 'red' ? 'bg-red-600 text-white' : 'bg-slate-800 text-white'
            }`}>
              {selectedNum}
            </div>
            <div>
              <div className="text-xs text-slate-400">Número Selecionado</div>
              <div className="text-base font-bold text-white uppercase">{sectorName}</div>
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-800 text-xs">
            <div className="flex justify-between bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-400">Frequência Histórica</span>
              <span className="font-bold text-white">{count} vezes ({((count / total) * 100).toFixed(1)}%)</span>
            </div>

            <div className="space-y-1.5">
              <span className="text-slate-400 font-medium">Vizinhos Físicos na Roda:</span>
              <div className="flex items-center gap-2">
                {[left2, left1, selectedNum, right1, right2].map((n, i) => {
                  const c = getNumberColor(n);
                  const bg = c === 'green' ? 'bg-emerald-600' : c === 'red' ? 'bg-red-600' : 'bg-slate-800';
                  return (
                    <button
                      key={i}
                      onClick={() => setSelectedNum(n)}
                      className={`w-9 h-9 rounded-xl ${bg} text-white font-bold text-xs flex items-center justify-center shadow transition hover:scale-105 ${
                        n === selectedNum ? 'ring-2 ring-amber-400' : ''
                      }`}
                    >
                      {n}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sector Breakdown */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-white">Frequência por Setores da Roda</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="text-xs text-slate-400">Voisins du Zéro (17 números)</div>
            <div className="text-xl font-bold text-amber-400">{voisinsHits} ({((voisinsHits / total) * 100).toFixed(1)}%)</div>
            <div className="text-[10px] text-slate-500">Teórico esperado: ~45.9%</div>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="text-xs text-slate-400">Tiers du Cylindre (12 números)</div>
            <div className="text-xl font-bold text-blue-400">{tiersHits} ({((tiersHits / total) * 100).toFixed(1)}%)</div>
            <div className="text-[10px] text-slate-500">Teórico esperado: ~32.4%</div>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="text-xs text-slate-400">Orphelins (8 números)</div>
            <div className="text-xl font-bold text-purple-400">{orphelinsHits} ({((orphelinsHits / total) * 100).toFixed(1)}%)</div>
            <div className="text-[10px] text-slate-500">Teórico esperado: ~21.6%</div>
          </div>
        </div>
      </div>
    </div>
  );
};
