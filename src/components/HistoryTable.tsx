import React from 'react';
import { HistoryRecord } from '../types';
import { History, Check, X, Clock } from 'lucide-react';
import { getNumberColor } from '../utils/roulette';

interface HistoryTableProps {
  history: HistoryRecord[];
  numbers: number[];
}

export const HistoryTable: React.FC<HistoryTableProps> = ({ history, numbers }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <History className="w-5 h-5 text-amber-400" />
          <span>Histórico Detalhado de Rodadas & Assertividade</span>
        </h2>
        <span className="text-xs bg-slate-800 text-slate-400 px-3 py-1 rounded-lg">
          {history.length} Registros
        </span>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
        {history.length === 0 ? (
          <div className="text-center py-16 text-slate-500 text-sm">
            Nenhum histórico de aposta registrado. Simule apostas ou jogue no simulador para preencher esta tabela.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-slate-950 text-xs uppercase text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="px-6 py-4">Rodada</th>
                  <th className="px-6 py-4">Horário</th>
                  <th className="px-6 py-4">Número Sorteado</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Valor Aposta</th>
                  <th className="px-6 py-4 text-right">Lucro / Prejuízo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 font-mono">
                {history.map((h, idx) => {
                  const num = h.spinNumber;
                  const color = getNumberColor(num);
                  const colorClass =
                    color === 'green'
                      ? 'bg-emerald-600 text-white'
                      : color === 'red'
                      ? 'bg-red-600 text-white'
                      : 'bg-slate-800 text-white';

                  const isWin = h.result === 'win';

                  return (
                    <tr key={h.id || idx} className="hover:bg-slate-800/40 transition">
                      <td className="px-6 py-4 font-bold text-white">#{history.length - idx}</td>
                      <td className="px-6 py-4 text-slate-400 text-xs flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" /> {h.timestamp}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex w-8 h-8 rounded-lg items-center justify-center font-bold text-xs shadow ${colorClass}`}>
                          {num}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold ${
                          isWin ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                        }`}>
                          {isWin ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                          {isWin ? 'Vitória' : 'Derrota'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-300">€{h.betAmount?.toFixed(2) || '0.00'}</td>
                      <td className={`px-6 py-4 text-right font-bold ${isWin ? 'text-emerald-400' : 'text-red-400'}`}>
                        {isWin ? '+' : ''}€{h.profit?.toFixed(2) || '0.00'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
