import React from 'react';
import { Smartphone, Globe, Download, ExternalLink, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const AccessAppView: React.FC = () => {
  const webAppUrl = "https://ais-pre-w7sxdpeqt2hyl73aruk4y3-190498626522.europe-west1.run.app";

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <div className="text-center space-y-3">
        <div className="w-16 h-16 bg-gradient-to-tr from-emerald-600 via-amber-500 to-red-600 rounded-2xl mx-auto flex items-center justify-center shadow-xl shadow-amber-500/20">
          <Smartphone className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-white">Aceder ao Site & Instalar App no Android</h2>
        <p className="text-sm text-slate-400 max-w-lg mx-auto">
          A aplicação está pronta para ser executada no navegador e instalada no seu telemóvel Android como aplicativo nativo (PWA).
        </p>
      </div>

      {/* Access Website Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Globe className="w-5 h-5 text-emerald-400" />
          <span>Acesso Direto à Aplicação Web</span>
        </h3>
        <p className="text-xs text-slate-300">
          Pode aceder instantaneamente à versão web completa a partir de qualquer computador ou telemóvel através do link oficial seguro:
        </p>
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <code className="text-xs font-mono text-amber-400 break-all">{webAppUrl}</code>
          <a
            href={webAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2.5 px-5 rounded-xl transition flex items-center justify-center gap-2 text-xs shrink-0 shadow-lg shadow-emerald-600/20"
          >
            <span>Abrir Site Oficial</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Android Installation Instructions */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Download className="w-5 h-5 text-amber-400" />
          <span>Como instalar como App no Android (Equivalente ao APK)</span>
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed">
          As aplicações Web Progressivas (PWA) modernas instaladas via navegador funcionam exatamente como um arquivo APK instalado, com ícone na tela inicial, tela cheia e alta performance, sem necessidade de compilar arquivos `.apk` manuais.
        </p>

        <div className="space-y-3 pt-2">
          <div className="flex items-start gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
            <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 font-bold text-xs flex items-center justify-center shrink-0">1</span>
            <div className="text-xs text-slate-300 space-y-1">
              <strong className="text-white">Abra o link no Google Chrome</strong> no seu telemóvel Android.
            </div>
          </div>

          <div className="flex items-start gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
            <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 font-bold text-xs flex items-center justify-center shrink-0">2</span>
            <div className="text-xs text-slate-300 space-y-1">
              <strong className="text-white">Toque no menu do navegador</strong> (os três pontos verticais no canto superior direito do Chrome).
            </div>
          </div>

          <div className="flex items-start gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
            <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 font-bold text-xs flex items-center justify-center shrink-0">3</span>
            <div className="text-xs text-slate-300 space-y-1">
              <strong className="text-white">Selecione "Instalar aplicativo"</strong> ou <strong className="text-white">"Adicionar à tela inicial"</strong>.
            </div>
          </div>

          <div className="flex items-start gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
            <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-xs flex items-center justify-center shrink-0">✓</span>
            <div className="text-xs text-slate-300 space-y-1">
              <strong className="text-white">Pronto!</strong> O ícone da aplicação aparecerá no seu ecrã inicial do Android para acesso rápido com um toque.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
