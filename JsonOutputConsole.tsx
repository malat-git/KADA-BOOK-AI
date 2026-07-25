import React, { useState } from 'react';
import { Code, CheckCircle, Copy, Check, Zap, ArrowUpRight, Volume2, Info } from 'lucide-react';
import { ParsedTransaction, ParseApiResponse } from '../types';
import { TranslationDictionary } from '../data/translations';

interface JsonOutputConsoleProps {
  parseResponse: ParseApiResponse | null;
  isLoading: boolean;
  onExecuteTransaction: (parsed: ParsedTransaction) => void;
  executedStatus: string | null;
  lang: TranslationDictionary;
}

export const JsonOutputConsole: React.FC<JsonOutputConsoleProps> = ({
  parseResponse,
  isLoading,
  onExecuteTransaction,
  executedStatus,
  lang,
}) => {
  const [copied, setCopied] = useState(false);
  const [isPrettified, setIsPrettified] = useState(true);

  if (isLoading) {
    return (
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 text-white min-h-[360px] flex flex-col items-center justify-center text-center space-y-4 shadow-lg">
        <div className="relative">
          <div className="w-16 h-16 rounded-full border-4 border-orange-500/20 border-t-orange-500 animate-spin" />
          <Zap className="w-6 h-6 text-orange-400 absolute inset-0 m-auto" />
        </div>
        <div>
          <h3 className="text-base font-bold text-white">Parsing Transaction...</h3>
          <p className="text-xs text-slate-400 mt-1">
            Extracting transaction details into structured format
          </p>
        </div>
      </div>
    );
  }

  if (!parseResponse) {
    return (
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 text-white min-h-[360px] flex flex-col items-center justify-center text-center space-y-3 shadow-lg">
        <div className="w-12 h-12 rounded-xl bg-slate-800 text-slate-400 flex items-center justify-center border border-slate-700">
          <Code className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-200">{lang.parsedResultTitle}</h3>
          <p className="text-xs text-slate-400 max-w-xs mt-1">
            {lang.noDataParsed}
          </p>
        </div>
      </div>
    );
  }

  const { data, source, latencyMs } = parseResponse;

  const rawJsonString = JSON.stringify(data);
  const prettyJsonString = JSON.stringify(data, null, 2);
  const displayString = isPrettified ? prettyJsonString : rawJsonString;

  const handleCopy = () => {
    navigator.clipboard.writeText(rawJsonString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const speakConfirmation = () => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    let phrase = '';
    if (data.action === 'ADD_CREDIT') {
      phrase = `Added ${data.amount || ''} rupees credit for ${data.customer_name || 'customer'}`;
    } else if (data.action === 'COLLECT_PAYMENT') {
      phrase = `Collected ${data.amount || ''} rupees payment from ${data.customer_name || 'customer'}`;
    } else if (data.action === 'ADD_STOCK') {
      phrase = `Added ${data.quantity || ''} ${data.product_name || 'items'} to shop stock`;
    } else if (data.action === 'CHECK_BALANCE') {
      phrase = `Checking ledger balance for ${data.customer_name || 'customer'}`;
    }

    const utterance = new SpeechSynthesisUtterance(phrase);
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  };

  const getBadgeColor = (act: string) => {
    switch (act) {
      case 'ADD_CREDIT':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
      case 'COLLECT_PAYMENT':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
      case 'ADD_STOCK':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'CHECK_BALANCE':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
      default:
        return 'bg-slate-700 text-slate-300';
    }
  };

  return (
    <div className="bg-slate-950 rounded-2xl border border-slate-800 shadow-xl overflow-hidden text-slate-100 flex flex-col justify-between space-y-0">
      
      {/* Header Bar */}
      <div>
        <div className="bg-slate-900 px-5 py-3.5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Code className="w-4 h-4 text-orange-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
              {lang.parsedResultTitle}
            </span>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getBadgeColor(data.action)}`}>
              {data.action}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsPrettified(!isPrettified)}
              className="text-[11px] font-mono text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 px-2 py-1 rounded transition"
            >
              {isPrettified ? 'Compact' : 'Pretty'}
            </button>
            <button
              onClick={handleCopy}
              className="text-[11px] flex items-center gap-1 font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 px-2.5 py-1 rounded transition"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        {/* Explicit Preview Notice Banner */}
        <div className="bg-indigo-950/80 border-b border-indigo-800/60 px-4 py-2.5 flex items-start gap-2 text-indigo-200 text-xs">
          <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
          <span>{lang.previewOnlyNotice}</span>
        </div>

        {/* JSON Display Area */}
        <div className="p-4 bg-slate-950 font-mono text-xs overflow-x-auto text-emerald-400 border-b border-slate-800/80 max-h-[180px]">
          <pre className="whitespace-pre-wrap leading-relaxed select-all">
            {displayString}
          </pre>
        </div>

        {/* Parsed Fields Summary Table */}
        <div className="p-4 bg-slate-900/60 space-y-3">
          <div className="text-[11px] font-bold uppercase text-slate-400 tracking-wider flex items-center justify-between">
            <span>{lang.parsedResultSub}</span>
            {latencyMs && (
              <span className="text-[10px] font-mono text-slate-500">
                Latency: {latencyMs}ms
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="bg-slate-950 p-2 rounded-lg border border-slate-800">
              <span className="text-[10px] text-slate-500 block uppercase font-semibold">{lang.actionType}</span>
              <span className="font-mono font-bold text-orange-400">{data.action}</span>
            </div>

            <div className="bg-slate-950 p-2 rounded-lg border border-slate-800">
              <span className="text-[10px] text-slate-500 block uppercase font-semibold">{lang.customerName}</span>
              <span className="font-mono font-bold text-slate-200">
                {data.customer_name ? data.customer_name : <span className="text-slate-600">null</span>}
              </span>
            </div>

            <div className="bg-slate-950 p-2 rounded-lg border border-slate-800">
              <span className="text-[10px] text-slate-500 block uppercase font-semibold">{lang.amount}</span>
              <span className="font-mono font-bold text-emerald-400">
                {data.amount !== null ? `₹${data.amount}` : <span className="text-slate-600">null</span>}
              </span>
            </div>

            <div className="bg-slate-950 p-2 rounded-lg border border-slate-800">
              <span className="text-[10px] text-slate-500 block uppercase font-semibold">{lang.productName} / {lang.quantity}</span>
              <span className="font-mono font-bold text-blue-300 truncate block">
                {data.product_name || data.quantity
                  ? `${data.product_name || ''} ${data.quantity ? `(${data.quantity})` : ''}`
                  : <span className="text-slate-600">null</span>}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Critical Action Execution (Only records when user clicks!) */}
      <div className="p-4 bg-slate-900 border-t border-slate-800 space-y-3">
        
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-1">
          <button
            onClick={speakConfirmation}
            className="w-full sm:w-auto px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition"
          >
            <Volume2 className="w-4 h-4 text-orange-400" />
            <span>Audio Speak</span>
          </button>

          <button
            onClick={() => onExecuteTransaction(data)}
            className="w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-slate-950 font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 transition-all transform active:scale-95 cursor-pointer"
          >
            <Zap className="w-4 h-4 fill-slate-950" />
            <span>{lang.confirmSaveBtn}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {executedStatus && (
          <div className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold p-3 rounded-lg text-center animate-fade-in shadow-inner">
            {executedStatus}
          </div>
        )}

      </div>

    </div>
  );
};
