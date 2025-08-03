
import React from 'react';
import { AnalysisResult, GroundingSource } from '../types';
import { AnalysisCard } from './AnalysisCard';
import { generateAndDownloadHtml } from '../utils/htmlGenerator';

interface ResultsDisplayProps {
  isLoading: boolean;
  error: string | null;
  results: AnalysisResult[];
  sources: GroundingSource[];
  analysisDate: string | null;
}

const DownloadIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);


export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ isLoading, error, results, sources, analysisDate }) => {
  
  const handleExport = () => {
    if (results.length > 0 && analysisDate) {
      generateAndDownloadHtml({ results, sources, analysisDate });
    }
  };
  
  if (isLoading) {
    return (
      <div className="text-center p-10 bg-white rounded-lg shadow-md">
        <div className="flex justify-center items-center mb-4">
            <svg className="animate-spin h-8 w-8 text-teal-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
        </div>
        <p className="text-lg font-semibold text-slate-700">Analizando artículos reales...</p>
        <p className="text-slate-500">Esto puede tardar unos segundos.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md shadow-md" role="alert">
        <p className="font-bold">Error</p>
        <p>{error}</p>
      </div>
    );
  }

  if (results.length === 0) {
    return (
        <div className="text-center p-10 bg-white rounded-lg shadow-md border border-slate-200">
            <h2 className="text-xl font-semibold text-slate-700 font-serif">Listo para el análisis</h2>
            <p className="text-slate-500 mt-2">Por favor, selecciona una fecha y haz clic en "Analizar artículos" para comenzar.</p>
        </div>
    );
  }

  return (
    <section aria-labelledby="analysis-results-heading">
       <div className="flex justify-between items-center pb-2 mb-6 border-b-2 border-teal-500">
        <h2 id="analysis-results-heading" className="text-2xl font-bold text-slate-800 font-serif">Resultados del Análisis</h2>
        <button
            onClick={handleExport}
            className="inline-flex items-center justify-center px-4 py-2 bg-white text-teal-600 border border-teal-600 font-semibold rounded-md shadow-sm hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-all duration-200"
            aria-label="Exportar resultados a HTML"
        >
          <DownloadIcon className="w-5 h-5 mr-2" />
          Exportar
        </button>
      </div>
       <div className="grid grid-cols-1 gap-8">
          {results.map((result, index) => (
            <AnalysisCard key={index} result={result} />
          ))}
        </div>

        {sources.length > 0 && (
          <div className="mt-12">
            <h3 className="text-xl font-bold text-slate-800 pb-2 mb-4 border-b font-serif">Fuentes Consultadas</h3>
            <ul className="list-disc list-inside space-y-2">
              {sources.map((source, index) => (
                <li key={index} className="text-slate-600">
                  <a href={source.uri} target="_blank" rel="noopener noreferrer" className="text-teal-600 hover:text-teal-800 hover:underline transition-colors" title={source.title}>
                    {source.title || source.uri}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
    </section>
  );
};
