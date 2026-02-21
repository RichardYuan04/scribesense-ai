
import React from 'react';
import { AnalysisResult, DimensionGroup } from '../types';

interface AnalysisDashboardProps {
  result: AnalysisResult;
}

const SectionHeader: React.FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => (
  <div className="mb-6 relative">
    <div className="absolute -left-4 top-0 bottom-0 w-1 bg-blue-600 rounded-full"></div>
    <h3 className="text-xl font-bold text-slate-900 tracking-tight">{title}</h3>
    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mt-1">{subtitle}</p>
  </div>
);

const DimensionBar: React.FC<{ label: string; value: number; color: string }> = ({ label, value, color }) => (
  <div className="space-y-1.5">
    <div className="flex justify-between items-end">
      <span className="text-xs font-medium text-slate-600">{label}</span>
      <span className="text-[10px] font-mono text-slate-400">{value}%</span>
    </div>
    <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
      <div 
        className={`h-full ${color} transition-all duration-1000 ease-out`}
        style={{ width: `${value}%` }}
      />
    </div>
  </div>
);

const DimensionSection: React.FC<{ group: DimensionGroup; color: string }> = ({ group, color }) => (
  <div className="space-y-4">
    <h4 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] border-b pb-2 mb-4">{group.label}</h4>
    {group.metrics.map((m, i) => (
      <DimensionBar key={i} label={m.label} value={m.value} color={color} />
    ))}
  </div>
);

const AnalysisDashboard: React.FC<AnalysisDashboardProps> = ({ result }) => {
  if (!result.isLiterary) {
    return (
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-rose-100 text-center animate-fade-in">
        <div className="text-4xl mb-4">🚫</div>
        <h3 className="text-lg font-bold text-rose-900 mb-2">Non-Literary Detection</h3>
        <p className="text-sm text-rose-700 leading-relaxed italic">{result.contentTypeReasoning}</p>
      </div>
    );
  }

  const getSentimentColor = (score: number) => {
    if (score > 0.3) return 'bg-emerald-500';
    if (score < -0.3) return 'bg-rose-500';
    return 'bg-slate-400';
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Literary Echo */}
      <div className="bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 p-8 rounded-3xl text-white shadow-2xl relative overflow-hidden group border border-blue-900/50">
        <div className="absolute -right-10 -top-10 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
          <svg className="w-48 h-48" fill="currentColor" viewBox="0 0 24 24"><path d="M13 3l-2 3H8l-1 4H4l-1 4v5h18v-5l-1-4h-3l-1-4h-3l-2-3z"/></svg>
        </div>
        <div className="relative z-10">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-blue-400/80 mb-2 block">{result.uiLabels.echoOfStyle}</span>
          <h3 className="text-3xl font-serif font-bold mb-4 tracking-tight">{result.literaryPersona.author}</h3>
          <p className="text-blue-100/70 text-sm leading-relaxed mb-6 font-serif italic">"{result.literaryPersona.reasoning}"</p>
          
          <div className="grid grid-cols-2 gap-y-5 gap-x-8 text-xs border-t border-white/10 pt-6">
            <div>
              <p className="font-medium text-blue-50 leading-relaxed">{result.literaryPersona.similarities.style}</p>
            </div>
            <div>
              <p className="font-medium text-blue-50 leading-relaxed">{result.literaryPersona.similarities.countryOrigin}</p>
            </div>
            <div>
              <p className="font-medium text-blue-50 leading-relaxed">{result.literaryPersona.similarities.logic}</p>
            </div>
            <div>
              <p className="font-medium text-blue-50 leading-relaxed">{result.literaryPersona.similarities.spirit}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Lexical Atmosphere (Word Cloud) */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
        <SectionHeader title={result.uiLabels.lexicalAtmosphere} subtitle={result.language} />
        <div className="flex flex-wrap gap-x-3 gap-y-2 justify-center items-center py-4 px-2 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
          {result.wordCloud.map((item, i) => (
            <span 
              key={i} 
              className="transition-all hover:text-blue-600 cursor-default"
              style={{ 
                fontSize: `${0.7 + item.weight * 0.15}rem`, 
                fontWeight: item.weight > 5 ? 700 : 400,
                opacity: 0.3 + (item.weight / 10) * 0.7,
                color: item.weight > 7 ? '#1e3a8a' : '#475569'
              }}
            >
              {item.text}
            </span>
          ))}
        </div>
      </div>

      {/* Linguistic Deep Dimensions */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
        <SectionHeader title={result.uiLabels.deepDimensions} subtitle={result.language} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <DimensionSection group={result.dimensions.lexical} color="bg-blue-600" />
          <DimensionSection group={result.dimensions.syntactic} color="bg-indigo-600" />
          <DimensionSection group={result.dimensions.affective} color="bg-cyan-600" />
          <DimensionSection group={result.dimensions.narrative} color="bg-slate-700" />
        </div>
      </div>

      {/* Structural Timeline */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
        <SectionHeader title={result.uiLabels.structuralMap} subtitle={result.language} />
        <div className="relative pl-8 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
          {result.structure.nodes.map((node, i) => (
            <div key={i} className="relative group">
              <div className={`absolute -left-10 top-1 w-6 h-6 rounded-full border-4 border-white shadow-md flex items-center justify-center transition-transform group-hover:scale-110 ${
                node.type === 'introduction' ? 'bg-blue-600' :
                node.type === 'conclusion' ? 'bg-indigo-800' :
                'bg-slate-300'
              }`}>
              </div>
              <h4 className="font-bold text-slate-800 text-sm">{node.title}</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">{node.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Key Points */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
        <SectionHeader title={result.uiLabels.coreEssence} subtitle={result.language} />
        <div className="grid grid-cols-1 gap-3">
          {result.keyPoints.map((point, i) => (
            <div key={i} className="flex items-center p-4 bg-slate-50 rounded-2xl border border-slate-100 transition-all hover:bg-white hover:shadow-md hover:border-blue-100 group">
              <span className="text-blue-200 group-hover:text-blue-500 mr-4 font-serif italic text-2xl">0{i+1}</span>
              <p className="text-sm text-slate-700 font-medium">{point}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tone Summary Footer */}
      <div className="bg-slate-900 p-6 rounded-3xl text-white">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{result.uiLabels.sentimentSpectrum}</span>
          <span className="text-xs font-bold text-slate-400">{result.sentiment.label}</span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-1.5 relative overflow-hidden">
          <div 
            className={`absolute h-full transition-all duration-1000 ease-out ${getSentimentColor(result.sentiment.score)}`}
            style={{ 
              left: '50%', 
              width: `${Math.abs(result.sentiment.score) * 50}%`,
              transform: result.sentiment.score < 0 ? 'translateX(-100%)' : 'translateX(0%)'
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default AnalysisDashboard;
