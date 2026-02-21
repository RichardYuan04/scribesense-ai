
export interface DimensionMetric {
  label: string;
  value: number;
}

export interface DimensionGroup {
  label: string;
  metrics: DimensionMetric[];
}

export interface AnalysisResult {
  isLiterary: boolean;
  contentTypeReasoning?: string;
  language: string;
  sentiment: {
    score: number;
    label: string;
    intensity: number;
  };
  structure: {
    nodes: {
      title: string;
      description: string;
      type: 'introduction' | 'argument' | 'narrative_point' | 'conclusion';
    }[];
  };
  keyPoints: string[];
  literaryPersona: {
    author: string;
    reasoning: string;
    similarities: {
      style: string;
      countryOrigin: string;
      logic: string;
      spirit: string;
    };
  };
  wordCloud: { text: string; weight: number }[];
  dimensions: {
    lexical: DimensionGroup;
    syntactic: DimensionGroup;
    affective: DimensionGroup;
    narrative: DimensionGroup;
  };
  uiLabels: {
    lexicalAtmosphere: string;
    deepDimensions: string;
    structuralMap: string;
    coreEssence: string;
    sentimentSpectrum: string;
    echoOfStyle: string;
  };
}

export interface TunedVersion {
  text: string;
  explanation: string;
}

export enum TuningStyle {
  PROFESSIONAL = 'Professional',
  CASUAL = 'Casual',
  ACADEMIC = 'Academic',
  POETIC = 'Poetic',
  MINIMALIST = 'Minimalist'
}
