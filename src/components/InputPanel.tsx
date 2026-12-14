import React, { useState } from 'react';
import { Plus, Trash2, Upload, Sparkles, RefreshCw, AlertCircle, CheckCircle2 } from 'lucide-react';
import { getNumberColor } from '../utils/roulette';

interface InputPanelProps {
  numbers: number[];
  setNumbers: React.Dispatch<React.SetStateAction<number[]>>;
  onAnalyze: () => void;
  isAnalyzing: boolean;
}

export const InputPanel: React.FC<InputPanelProps> = ({
  numbers,
  setNumbers,
  onAnalyze,
  isAnalyzing
}) => {
  const [bulkInput, setBulkInput] = useState('');
  const [manualNum, setManualNum] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleAddSingle = (num: number) => {
    if (isNaN(num) || num < 0 || num > 36) return;
    const updated = [...numbers, num];
    setNumbers(updated);
    setManualNum('');
    setSuccessMsg(`Número ${num} adicionado!`);
    setTimeout(() => setSuccessMsg(''), 2500);
    onAnalyze();
  };

  const handleBulkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      const parsed = bulkInput
        .split(/[,;\s]+/)
        .filter(s => s.trim() !== '')
        .map(s => {
          const n = parseInt(s, 10);
          if (isNaN(n) || n < 0 || n > 36) {
            throw new Error(`Número inválido: "${s}". Use apenas valores de 0 a 36.`);
          }
          return n;
        });

      if (parsed.length === 0) {
        throw new Error('Nenhum número válido encontrado.');
      }

      // Limit to 500 max as requested
      const limited = parsed.slice(-500);
      setNumbers(limited);
      setBulkInput('');
      setSuccessMsg(`${limited.length} rodadas carregadas com sucesso!`);
      setTimeout(() => setSuccessMsg(''), 3000);
      onAnalyze();
    } catch (err: any) {
      setErrorMsg(err.message || 'Erro ao processar números.');
    }
  };

  const handleLoadPreset = () => {
    // 50 realistic European roulette numbers
    const preset = [
      12, 0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10,
      5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26, 0, 32,
      15, 19, 4, 21, 2, 25, 17, 34, 6, 27
    ];
    setNumbers(preset);
    setSuccessMsg('50 rodadas de exemplo carregadas!');
    setTimeout(() => setSuccessMsg(''), 2500);
    onAnalyze();
  };

  const handleClear = () => {
    if (window.confirm('Tem certeza que deseja limpar todo o histórico de rodadas?')) {
      setNumbers([]);
      setSuccessMsg('Histórico limpo.');
      setTimeout(() => setSuccessMsg(''), 2000);
    }
  };

  const handleRemoveLast = () => {
    if (numbers.length > 0) {
      const updated = numbers.slice(0, -1);
      setNumbers(updated);
      onAnalyze();
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 py-6">
      {/* Success / Error Banners */}
      {successMsg && (
        <div className="bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 px-4 py-3 rounded-xl flex items-center gap-3 shadow-lg animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm font-medium">{successMsg}</span>
        </div>
      )}
      {errorMsg && (
        <div className="bg-red-950/80 border border-red-500/50 text-red-300 px-4 py-3 rounded-xl flex items-center gap-3 shadow-lg animate-fade-in">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
          <span className="text-sm font-medium">{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bulk Importer Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl lg:col-span-1 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Upload className="w-5 h-5 text-emerald-400" />
              <span>Importar Últimas Rodadas</span>
            </h2>
            <span className="text-xs bg-slate-800 text-slate-400 px-2 py-1 rounded">Até 500</span>
          </div>
          <p className="text-xs text-slate-400">
            Cole as últimas rodadas do seu site ou app de apostas separadas por vírgula (ex: <code className="text-amber-400">12, 0, 32, 15, 19...</code>)
          </p>

          <form onSubmit={handleBulkSubmit} className="space-y-3">
            <textarea
              value={bulkInput}
              onChange={e => setBulkInput(e.target.value)}
              placeholder="Cole os números aqui..."
              rows={6}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition font-mono resize-none"
            />
            <div className="flex items-center gap-2">
              <button
                type="submit"
                className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2.5 px-4 rounded-xl shadow-lg shadow-emerald-600/20 transition flex items-center justify-center gap-2 text-sm"
              >
                <Sparkles className="w-4 h-4" />
                <span>Processar & Analisar</span>
              </button>
              <button
                type="button"
                onClick={handleLoadPreset}
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium py-2.5 px-3 rounded-xl transition text-xs"
                title="Carregar Exemplo com 50 Rodadas"
              >
                Exemplo
              </button>
            </div>
          </form>

          <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
            <button
              onClick={handleRemoveLast}
              disabled={numbers.length === 0}
              className="text-xs text-slate-400 hover:text-white disabled:opacity-50 transition flex items-center gap-1"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Remover Último
            </button>
            <button
              onClick={handleClear}
              disabled={numbers.length === 0}
              className="text-xs text-red-400 hover:text-red-300 disabled:opacity-50 transition flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" /> Limpar Tudo
            </button>
          </div>
        </div>

        {/* Manual Keypad & Live Entry */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Plus className="w-5 h-5 text-amber-400" />
              <span>Teclado Manual (0 a 36)</span>
            </h2>
            <div className="text-xs text-slate-400">
              Total Registrado: <span className="text-white font-bold">{numbers.length}</span> giros
            </div>
          </div>
          <p className="text-xs text-slate-400">
            Clique nos números abaixo à medida que saem na mesa para atualizar os padrões e previsões em tempo real.
          </p>

          {/* Quick Manual input field */}
          <div className="flex items-center gap-3">
            <input
              type="number"
              min="0"
              max="36"
              value={manualNum}
              onChange={e => setManualNum(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  const val = parseInt(manualNum, 10);
                  if (!isNaN(val)) handleAddSingle(val);
                }
              }}
              placeholder="Nº (0-36)"
              className="w-32 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white font-mono focus:outline-none focus:border-amber-500"
            />
            <button
              onClick={() => {
                const val = parseInt(manualNum, 10);
                if (!isNaN(val)) handleAddSingle(val);
              }}
              className="bg-amber-600 hover:bg-amber-500 text-white font-semibold py-2 px-4 rounded-xl transition text-sm shadow-lg shadow-amber-600/20"
            >
              Adicionar Rápido
            </button>
          </div>

          {/* Grid 0 to 36 */}
          <div className="grid grid-cols-7 sm:grid-cols-13 gap-1.5 pt-2">
            {/* Zero button */}
            <button
              onClick={() => handleAddSingle(0)}
              className="col-span-7 sm:col-span-13 bg-emerald-700 hover:bg-emerald-600 text-white font-bold py-2 rounded-lg text-sm shadow transition flex items-center justify-center gap-2"
            >
              <span>0 (Zero)</span>
            </button>

            {Array.from({ length: 36 }, (_, i) => i + 1).map(num => {
              const color = getNumberColor(num);
              const bgClass =
                color === 'red'
                  ? 'bg-red-700 hover:bg-red-600 text-white'
                  : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700';
              return (
                <button
                  key={num}
                  onClick={() => handleAddSingle(num)}
                  className={`${bgClass} font-bold py-2.5 rounded-lg text-sm shadow transition transform active:scale-95 flex items-center justify-center`}
                >
                  {num}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent History Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
        <h3 className="text-sm font-semibold text-slate-300 flex items-center justify-between">
          <span>Últimos Giros Registrados (Mais recentes à direita)</span>
          <span className="text-xs text-slate-500">{numbers.length} giros</span>
        </h3>
        {numbers.length === 0 ? (
          <div className="text-center py-6 text-slate-500 text-sm">
            Nenhum número registrado ainda. Cole acima ou clique no teclado para começar.
          </div>
        ) : (
          <div className="flex items-center gap-2 overflow-x-auto py-2 scrollbar-none">
            {numbers.slice(-30).map((n, idx) => {
              const color = getNumberColor(n);
              const colorClass =
                color === 'green'
                  ? 'bg-emerald-600 text-white border-emerald-400'
                  : color === 'red'
                  ? 'bg-red-600 text-white border-red-400'
                  : 'bg-slate-800 text-white border-slate-600';
              return (
                <div
                  key={idx}
                  className={`w-9 h-9 rounded-xl border flex items-center justify-center font-bold text-xs shrink-0 shadow-md ${colorClass}`}
                >
                  {n}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
