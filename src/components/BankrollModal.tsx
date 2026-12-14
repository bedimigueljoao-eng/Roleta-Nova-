import React, { useState } from 'react';
import { BankrollState } from '../types';
import { X, DollarSign, Shield, Target, AlertTriangle } from 'lucide-react';

interface BankrollModalProps {
  isOpen: boolean;
  onClose: () => void;
  bankroll: BankrollState;
  setBankroll: React.Dispatch<React.SetStateAction<BankrollState>>;
}

export const BankrollModal: React.FC<BankrollModalProps> = ({
  isOpen,
  onClose,
  bankroll,
  setBankroll
}) => {
  const [initial, setInitial] = useState(bankroll.initial.toString());
  const [current, setCurrent] = useState(bankroll.current.toString());
  const [baseUnit, setBaseUnit] = useState(bankroll.baseUnit.toString());
  const [stopLoss, setStopLoss] = useState(bankroll.stopLoss.toString());
  const [takeProfit, setTakeProfit] = useState(bankroll.takeProfit.toString());

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const initVal = parseFloat(initial) || 1000;
    const currVal = parseFloat(current) || initVal;
    const unitVal = parseFloat(baseUnit) || 10;
    const slVal = parseFloat(stopLoss) || 200;
    const tpVal = parseFloat(takeProfit) || 500;

    setBankroll(prev => ({
      ...prev,
      initial: initVal,
      current: currVal,
      baseUnit: unitVal,
      stopLoss: slVal,
      takeProfit: tpVal
    }));
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-amber-400" />
            <span>Configuração de Banca & Gestão de Risco</span>
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6 space-y-4">
          <div>
            <label className="block text-xs text-slate-400 mb-1 font-medium">Banca Inicial (€)</label>
            <input
              type="number"
              value={initial}
              onChange={e => setInitial(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1 font-medium">Banca Atual (€)</label>
            <input
              type="number"
              value={current}
              onChange={e => setCurrent(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1 font-medium">Unidade Base de Aposta (€)</label>
            <input
              type="number"
              value={baseUnit}
              onChange={e => setBaseUnit(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1 font-medium">Stop Loss (Limite Perda €)</label>
              <input
                type="number"
                value={stopLoss}
                onChange={e => setStopLoss(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1 font-medium">Take Profit (Meta Lucro €)</label>
              <input
                type="number"
                value={takeProfit}
                onChange={e => setTakeProfit(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="pt-4 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold shadow-lg shadow-amber-600/20 transition"
            >
              Salvar Configurações
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
