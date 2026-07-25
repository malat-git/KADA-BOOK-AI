import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Sparkles, Globe, ArrowRight, RotateCcw } from 'lucide-react';
import { VernacularPreset, SupportedLanguage } from '../types';
import { VERNACULAR_PRESETS } from '../data/presetPrompts';
import { TranslationDictionary } from '../data/translations';

interface VoiceInputConsoleProps {
  inputText: string;
  setInputText: (val: string) => void;
  onParse: (textToParse?: string) => void;
  isLoading: boolean;
  lang: TranslationDictionary;
  currentLang: SupportedLanguage;
}

export const VoiceInputConsole: React.FC<VoiceInputConsoleProps> = ({
  inputText,
  setInputText,
  onParse,
  isLoading,
  lang,
  currentLang,
}) => {
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState<boolean>(true);
  const recognitionRef = useRef<any>(null);

  // Map app preferred language to speech recognition BCP-47 tag
  const langTagMap: Record<SupportedLanguage, string> = {
    en: 'en-IN',
    ta: 'ta-IN',
    hi: 'hi-IN',
    te: 'te-IN',
    kn: 'kn-IN',
  };

  const selectedSpeechLang = langTagMap[currentLang] || 'en-IN';

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSpeechSupported(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = selectedSpeechLang;

    recognition.onresult = (event: any) => {
      let transcript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      setInputText(transcript);
    };

    recognition.onerror = (event: any) => {
      console.warn('Speech recognition error:', event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
  }, [selectedSpeechLang]);

  const toggleListening = () => {
    if (!recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.lang = selectedSpeechLang;
        recognitionRef.current.start();
        setIsListening(true);
      } catch (e) {
        console.error('Failed to start speech recognition:', e);
        setIsListening(false);
      }
    }
  };

  const handleSelectPreset = (preset: VernacularPreset) => {
    setInputText(preset.text);
    onParse(preset.text);
  };

  // Filter example presets relevant to selected language or show versatile presets
  const filteredPresets = VERNACULAR_PRESETS.filter((p) => {
    if (currentLang === 'ta') return p.language === 'Tamil' || p.language === 'Tanglish';
    if (currentLang === 'hi') return p.language === 'Hindi' || p.language === 'Hinglish';
    if (currentLang === 'te') return p.language === 'Telugu';
    if (currentLang === 'kn') return p.language === 'Kannada';
    return true; // English shows all
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
      
      {/* Header Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Mic className="w-5 h-5 text-orange-600" />
            {lang.voiceInputTitle}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {lang.voiceInputSub}
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-slate-50 p-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600">
          <Globe className="w-4 h-4 text-orange-500" />
          <span>Speech Mode: {selectedSpeechLang}</span>
        </div>
      </div>

      {/* Main Mic Recording Section */}
      <div className="bg-slate-50 rounded-xl p-5 border border-slate-200/80 flex flex-col items-center justify-center space-y-4 text-center relative overflow-hidden">
        
        {/* Animated Pulse Waves when recording */}
        {isListening && (
          <div className="absolute inset-0 bg-orange-500/5 animate-pulse flex items-center justify-center pointer-events-none">
            <div className="w-32 h-32 rounded-full border-2 border-orange-400/40 animate-ping opacity-75" />
          </div>
        )}

        {/* Mic Button */}
        <button
          onClick={toggleListening}
          disabled={!speechSupported || isLoading}
          className={`relative z-10 w-20 h-20 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 transform hover:scale-105 active:scale-95 ${
            isListening
              ? 'bg-red-600 text-white ring-4 ring-red-300 animate-bounce'
              : 'bg-gradient-to-tr from-orange-500 to-amber-500 text-white hover:shadow-orange-500/25 ring-4 ring-orange-100'
          }`}
          title={isListening ? 'Click to stop listening' : 'Click to start voice recording'}
        >
          {isListening ? (
            <MicOff className="w-8 h-8" />
          ) : (
            <Mic className="w-8 h-8" />
          )}
        </button>

        <div>
          <span className="text-sm font-semibold text-slate-800 block">
            {isListening ? lang.listening : lang.micButton}
          </span>
          <span className="text-xs text-slate-500">
            {!speechSupported ? 'Speech recognition not supported in browser; please type below' : lang.speakOrType}
          </span>
        </div>
      </div>

      {/* Text Area & Control Buttons */}
      <div className="space-y-3">
        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
          {lang.speakOrType}
        </label>
        <div className="relative">
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={lang.speakOrType}
            rows={3}
            className="w-full rounded-xl border border-slate-300 p-3.5 text-slate-900 placeholder-slate-400 text-sm font-medium focus:ring-2 focus:ring-orange-500 focus:border-orange-500 focus:outline-none transition-all shadow-inner"
          />
          {inputText && (
            <button
              onClick={() => setInputText('')}
              className="absolute top-3 right-3 text-slate-400 hover:text-slate-600 text-xs font-medium bg-slate-100 hover:bg-slate-200 px-2 py-1 rounded"
              title="Clear input"
            >
              Clear
            </button>
          )}
        </div>

        <div className="flex items-center justify-between pt-1">
          <button
            onClick={() => setInputText(currentLang === 'ta' ? 'சுரேஷுக்கு 500 ரூபாய் கடன் குறிச்சிக்கோ' : currentLang === 'hi' ? 'रमेश को 500 रुपये उधार दर्ज करो' : 'Give Ramesh 500 credit')}
            className="text-xs text-slate-500 hover:text-orange-600 flex items-center gap-1 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>

          <button
            onClick={() => onParse()}
            disabled={isLoading || !inputText.trim()}
            className={`px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 shadow-sm transition-all ${
              isLoading || !inputText.trim()
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : 'bg-orange-600 hover:bg-orange-700 active:bg-orange-800 text-white shadow-orange-600/20 hover:shadow-md'
            }`}
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Parsing...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-200" />
                <span>{lang.parseButton}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Preset Vernacular Prompts for 1-Click Testing */}
      <div className="pt-4 border-t border-slate-100 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-orange-500" />
            {lang.quickExamplesTitle}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {filteredPresets.slice(0, 6).map((preset) => (
            <button
              key={preset.id}
              onClick={() => handleSelectPreset(preset)}
              className="text-left bg-slate-50 hover:bg-orange-50/80 border border-slate-200 hover:border-orange-300 p-2.5 rounded-xl transition-all duration-150 group"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-200 group-hover:bg-orange-200 text-slate-700 group-hover:text-orange-900 transition">
                  {preset.label}
                </span>
                <span className="text-[10px] font-mono text-slate-500 font-semibold uppercase">
                  {preset.expectedAction}
                </span>
              </div>
              <p className="text-xs font-bold text-slate-900 group-hover:text-orange-950 font-sans leading-snug">
                "{preset.text}"
              </p>
              <p className="text-[11px] text-slate-500 italic mt-0.5">
                {preset.translation}
              </p>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};
