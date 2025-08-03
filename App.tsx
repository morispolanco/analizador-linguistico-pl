
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { DateInput } from './components/DateInput';
import { ResultsDisplay } from './components/ResultsDisplay';
import { analysisService } from './services/geminiService';
import { AnalysisResult, GroundingSource } from './types';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [analysisResults, setAnalysisResults] = useState<AnalysisResult[]>([]);
  const [groundingSources, setGroundingSources] = useState<GroundingSource[]>([]);
  const [analysisDate, setAnalysisDate] = useState<string | null>(null);

  const handleAnalysis = useCallback(async (date: string) => {
    setIsLoading(true);
    setError(null);
    setAnalysisResults([]);
    setGroundingSources([]);
    setAnalysisDate(date);
    try {
      const { results, sources } = await analysisService(date);
      setAnalysisResults(results);
      setGroundingSources(sources);
    } catch (err) {
      console.error(err);
      const message = err instanceof Error ? err.message : 'Ocurrió un error al analizar los artículos. Por favor, asegúrate de que la fecha sea válida e inténtalo de nuevo más tarde.';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-100/50">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <DateInput onAnalyze={handleAnalysis} isLoading={isLoading} />
        <ResultsDisplay
          isLoading={isLoading}
          error={error}
          results={analysisResults}
          sources={groundingSources}
          analysisDate={analysisDate}
        />
      </main>
      <footer className="text-center py-6 text-sm text-slate-500">
        <p>Desarrollado con React y Gemini API. Un proyecto de análisis lingüístico.</p>
      </footer>
    </div>
  );
};

export default App;
