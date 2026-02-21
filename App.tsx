
import React, { useState } from 'react';
import { analyzeWriting, tuneStyle } from './services/gemini';
import { AnalysisResult, TunedVersion, TuningStyle } from './types';
import AnalysisDashboard from './components/AnalysisDashboard';

const App: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isTuning, setIsTuning] = useState(false);
  const [tunedVersion, setTunedVersion] = useState<TunedVersion | null>(null);
  const [selectedTuningStyle, setSelectedTuningStyle] = useState<TuningStyle>(TuningStyle.PROFESSIONAL);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!inputText.trim()) return;
    setIsAnalyzing(true);
    setError(null);
    try {
      const result = await analyzeWriting(inputText);
      setAnalysis(result);
      setTunedVersion(null);
    } catch (err: any) {
      setError(err.message || 'Analysis Engine Interrupted');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleTune = async () => {
    if (!inputText.trim()) return;
    setIsTuning(true);
    setError(null);
    try {
      const result = await tuneStyle(inputText, selectedTuningStyle);
      setTunedVersion(result);
    } catch (err: any) {
      setError(err.message || 'Stylistic Tuning Failed');
    } finally {
      setIsTuning(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-blue-100">
      <header className="bg-white/90 backdrop-blur-xl border-b border-slate-200 sticky top-0 z-30 px-4 py-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-slate-950 rounded-xl flex items-center justify-center text-white text-xl font-serif shadow-xl shadow-slate-200">
              S
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tighter">ScribeSense</h1>
              <p className="text-[9px] text-blue-600 font-black uppercase tracking-[0.3em]">Essayist Intelligence</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center space-x-4">
            <button 
              onClick={handleAnalyze}
              disabled={isAnalyzing || !inputText.trim()}
              className="bg-blue-700 hover:bg-blue-800 disabled:bg-slate-200 disabled:text-slate-400 text-white px-8 py-2.5 rounded-2xl font-bold transition-all flex items-center text-xs shadow-xl shadow-blue-200/50"
            >
              {isAnalyzing ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-2 h-3 w-3 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  Decoding Manuscript...
                </span>
              ) : 'Start Deep Analysis'}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8 sm:px-8 flex flex-col lg:flex-row gap-8">
        <div className="flex-1 flex flex-col space-y-6">
          <div className="flex-1 bg-white rounded-3xl shadow-sm border border-slate-200 flex flex-col overflow-hidden transition-all focus-within:ring-2 focus-within:ring-blue-100">
            <div className="px-6 py-4 bg-slate-50/50 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Live Editor</span>
              </div>
              <span className="text-[10px] text-slate-400 font-mono">
                {inputText.length} chars / {inputText.split(/\s+/).filter(x => x).length} words
              </span>
            </div>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Enter your essay or personal narrative..."
              className="flex-1 p-8 text-slate-800 resize-none focus:outline-none text-xl leading-relaxed font-serif placeholder:text-slate-200 scrollbar-hide"
            />
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Stylistic Shift</h3>
              <div className="flex flex-wrap gap-2">
                {Object.values(TuningStyle).map((style) => (
                  <button
                    key={style}
                    onClick={() => setSelectedTuningStyle(style)}
                    className={`px-4 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all ${
                      selectedTuningStyle === style ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>
            <button 
              onClick={handleTune}
              disabled={isTuning || !inputText.trim()}
              className="w-full bg-slate-900 hover:bg-black text-white px-8 py-4 rounded-2xl font-bold text-xs tracking-widest uppercase transition-all shadow-xl shadow-slate-200"
            >
              {isTuning ? 'Recalibrating Voice...' : 'Perform Style Transformation'}
            </button>
          </div>

          {tunedVersion && (
            <div className="bg-white rounded-3xl shadow-2xl shadow-blue-50 border border-blue-50 p-10 space-y-6 animate-slide-up relative">
              <div className="absolute top-0 right-10 transform -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                Refined Draft
              </div>
              <p className="text-slate-800 leading-[1.8] font-serif text-xl italic whitespace-pre-wrap">{tunedVersion.text}</p>
              <div className="pt-6 border-t border-slate-50 flex items-center space-x-3">
                 <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                 <span className="text-[11px] text-slate-400 font-medium italic">{tunedVersion.explanation}</span>
              </div>
            </div>
          )}
        </div>

        <div className="lg:w-[450px] xl:w-[500px] space-y-6">
          {error && (
            <div className="bg-rose-50 border border-rose-100 text-rose-600 p-6 rounded-3xl text-xs font-bold flex items-center space-x-3">
              <span className="text-lg">⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {!analysis && !isAnalyzing && (
            <div className="h-full min-h-[500px] flex flex-col items-center justify-center text-center p-12 bg-white rounded-3xl border-2 border-dashed border-slate-100 text-slate-300">
              <div className="text-7xl mb-8 opacity-10">✒️</div>
              <h3 className="text-2xl font-serif font-bold text-slate-400 mb-4 tracking-tight">Manuscript Awaiting</h3>
              <p className="max-w-xs text-xs leading-relaxed uppercase tracking-widest font-bold opacity-50">
                Linguistic patterns will manifest here once the engine decodes your text.
              </p>
            </div>
          )}

          {isAnalyzing && (
            <div className="h-[500px] flex flex-col items-center justify-center space-y-8 bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden relative">
               <div className="absolute inset-0 bg-gradient-to-b from-blue-50/20 to-transparent"></div>
               <div className="relative">
                 <div className="w-24 h-24 border-2 border-blue-50 border-t-blue-600 rounded-full animate-spin"></div>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 bg-blue-600 rounded-xl shadow-2xl animate-pulse"></div>
                 </div>
               </div>
               <div className="flex flex-col items-center space-y-2 relative z-10">
                 <span className="text-blue-600 text-xs font-black uppercase tracking-[0.4em]">Neural Mapping</span>
                 <span className="text-slate-300 text-[10px] font-bold animate-pulse">Computing Literary Dimensionality...</span>
               </div>
            </div>
          )}

          {analysis && !isAnalyzing && <AnalysisDashboard result={analysis} />}
        </div>
      </main>

      <footer className="bg-white border-t border-slate-100 py-12 px-4 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col items-center space-y-6">
          <div className="flex space-x-8 opacity-20 grayscale">
             <span className="text-xs font-serif font-bold">Linguistics</span>
             <span className="text-xs font-serif font-bold">Semantics</span>
             <span className="text-xs font-serif font-bold">Narrative</span>
          </div>
          <p className="text-slate-400 text-[9px] font-black uppercase tracking-[0.5em]">
            ScribeSense Essayist Intelligence • Laboratory v2.5
          </p>
        </div>
      </footer>

      <style>{`
        @keyframes fade-in { from { opacity: 0; transform: scale(0.98); } to { opacity: 1; transform: scale(1); } }
        @keyframes slide-up { from { transform: translateY(30px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .animate-fade-in { animation: fade-in 1s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-slide-up { animation: slide-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default App;
