import React from 'react';
import { BookOpen, Mic, Package, Code2, Sparkles, UserCheck, Globe, CheckCircle2 } from 'lucide-react';
import { SupportedLanguage, MerchantProfile } from '../types';
import { TranslationDictionary } from '../data/translations';

interface HeaderProps {
  activeTab: 'parser' | 'ledger' | 'stock' | 'profile' | 'api';
  setActiveTab: (tab: 'parser' | 'ledger' | 'stock' | 'profile' | 'api') => void;
  apiStatus: 'checking' | 'connected' | 'fallback';
  totalOutstanding: number;
  currentLang: SupportedLanguage;
  onChangeLanguage: (lang: SupportedLanguage) => void;
  lang: TranslationDictionary;
  profile: MerchantProfile;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  apiStatus,
  totalOutstanding,
  currentLang,
  onChangeLanguage,
  lang,
  profile,
}) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Logo & Store Branding */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-500 to-amber-400 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-orange-500/20 ring-2 ring-orange-400/30">
              KB
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
                  {lang.appName} <span className="text-orange-400 font-black">AI</span>
                </h1>
                {profile.isVerified ? (
                  <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    Verified Store
                  </span>
                ) : (
                  <span className="bg-orange-500/20 text-orange-300 border border-orange-500/30 text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Kirana Ledger
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400">
                {lang.appSubtitle} • {profile.storeName || 'Sri Lakshmi Store'}
              </p>
            </div>
          </div>

          {/* Right Bar: Language Selector & Outstanding Balance */}
          <div className="flex items-center flex-wrap gap-3">
            
            {/* Preferred Language Selector */}
            <div className="bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1 flex items-center gap-2">
              <Globe className="w-4 h-4 text-orange-400 shrink-0" />
              <div className="flex flex-col">
                <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Language</span>
                <select
                  value={currentLang}
                  onChange={(e) => onChangeLanguage(e.target.value as SupportedLanguage)}
                  className="bg-transparent text-xs font-bold text-orange-300 outline-none cursor-pointer"
                >
                  <option value="en" className="bg-slate-900 text-white">English (English)</option>
                  <option value="ta" className="bg-slate-900 text-white">தமிழ் (Tamil)</option>
                  <option value="hi" className="bg-slate-900 text-white">हिंदी (Hindi)</option>
                  <option value="te" className="bg-slate-900 text-white">తెలుగు (Telugu)</option>
                  <option value="kn" className="bg-slate-900 text-white">ಕನ್ನಡ (Kannada)</option>
                </select>
              </div>
            </div>

            {/* Total Outstanding Dues */}
            <div className="bg-slate-800/90 border border-slate-700/80 rounded-lg px-3 py-1 flex items-center space-x-3">
              <div>
                <span className="text-[10px] uppercase font-semibold text-slate-400 block tracking-wider">
                  {lang.totalDues}
                </span>
                <span className="text-sm font-bold text-emerald-400 font-mono">
                  ₹{totalOutstanding.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* AI Status Pill */}
            <div className="hidden sm:flex items-center space-x-2 bg-slate-800/60 border border-slate-700/60 rounded-lg px-3 py-1.5 text-xs text-slate-300">
              <Sparkles className="w-4 h-4 text-orange-400 animate-pulse" />
              <div className="flex flex-col">
                <span className="text-[10px] font-semibold text-slate-400">{lang.aiEngineStatus}</span>
                <span className="font-mono text-slate-200 flex items-center gap-1">
                  Gemini 3.6
                  {apiStatus === 'connected' && (
                    <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" title="Gemini API Connected" />
                  )}
                  {apiStatus === 'fallback' && (
                    <span className="w-2 h-2 rounded-full bg-amber-500 inline-block" title="Rule Engine Active" />
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center space-x-1 mt-4 overflow-x-auto pb-1 no-scrollbar border-t border-slate-800 pt-3 text-sm">
          <button
            onClick={() => setActiveTab('parser')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg font-medium transition-all duration-150 whitespace-nowrap ${
              activeTab === 'parser'
                ? 'bg-orange-500 text-slate-950 font-semibold shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Mic className="w-4 h-4" />
            <span>{lang.tabVoiceParser}</span>
          </button>

          <button
            onClick={() => setActiveTab('ledger')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg font-medium transition-all duration-150 whitespace-nowrap ${
              activeTab === 'ledger'
                ? 'bg-orange-500 text-slate-950 font-semibold shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>{lang.tabLedger}</span>
          </button>

          <button
            onClick={() => setActiveTab('stock')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg font-medium transition-all duration-150 whitespace-nowrap ${
              activeTab === 'stock'
                ? 'bg-orange-500 text-slate-950 font-semibold shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>{lang.tabStock}</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg font-medium transition-all duration-150 whitespace-nowrap ${
              activeTab === 'profile'
                ? 'bg-orange-500 text-slate-950 font-semibold shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <UserCheck className="w-4 h-4" />
            <span>{lang.tabProfile}</span>
          </button>

          <button
            onClick={() => setActiveTab('api')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg font-medium transition-all duration-150 whitespace-nowrap ${
              activeTab === 'api'
                ? 'bg-orange-500 text-slate-950 font-semibold shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>{lang.tabApi}</span>
          </button>
        </div>

      </div>
    </header>
  );
};
