
import React from 'react';
import { AnalysisResult } from '../types';

const NewspaperIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3h2m-4 3H9m-4 3h2m-4 3h2m-4 3h2" />
    </svg>
);

const TagIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-5 5a2 2 0 01-2.828 0l-7-7A2 2 0 013 8V3z" />
    </svg>
);

const CorrectionIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
);

const ErrorIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const InfoIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const ExternalLinkIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
);

interface AnalysisCardProps {
    result: AnalysisResult;
}

export const AnalysisCard: React.FC<AnalysisCardProps> = ({ result }) => {
    const uniqueId = React.useId();
    return (
    <article aria-labelledby={`article-title-${uniqueId}`} className="bg-white rounded-lg shadow-lg overflow-hidden border border-slate-200 transition-shadow duration-300 hover:shadow-xl">
        <header className="p-6 bg-slate-50 border-b border-slate-200">
        <div className="flex items-center text-slate-600 mb-3 text-sm">
            <NewspaperIcon className="w-5 h-5 mr-2 flex-shrink-0" />
            <p className="font-semibold">{result.articleSection}</p>
        </div>
        <h3 id={`article-title-${uniqueId}`} className="text-xl font-bold text-slate-800 font-serif">“{result.originalArticleTitle}”</h3>
        {result.sourceUrl && (
          <div className="mt-2">
            <a href={result.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm font-medium text-teal-600 hover:text-teal-800 transition-colors">
              <ExternalLinkIcon className="w-4 h-4 mr-1.5" />
              Ver fuente original
            </a>
          </div>
        )}
        <p className="text-sm text-slate-500 mt-2">Fecha de publicación: {result.publicationDate}</p>
        <div className="mt-4">
            <span className="inline-flex items-center bg-rose-100 text-rose-800 text-sm font-medium px-3 py-1 rounded-full">
                <TagIcon className="w-4 h-4 mr-1.5" />
                Error: {result.errorType}
            </span>
        </div>
        </header>
        <div className="p-6 space-y-6">
        <section>
            <h4 className="text-md font-semibold text-slate-700 flex items-center mb-2">
                <ErrorIcon className="w-5 h-5 mr-2 text-red-500" />
                Frase con Error
            </h4>
            <blockquote className="border-l-4 border-red-400 pl-4 py-2 bg-red-50 text-red-800 rounded-r-md">
                <p className="italic">{result.errorSentence}</p>
            </blockquote>
        </section>

        <section>
            <h4 className="text-md font-semibold text-slate-700 flex items-center mb-2">
                <CorrectionIcon className="w-5 h-5 mr-2 text-green-500" />
                Frase Corregida
            </h4>
            <blockquote className="border-l-4 border-green-400 pl-4 py-2 bg-green-50 text-green-800 rounded-r-md">
                <p className="italic">{result.correctedSentence}</p>
            </blockquote>
        </section>

        <section>
            <h4 className="text-md font-semibold text-slate-700 flex items-center mb-2">
                <InfoIcon className="w-5 h-5 mr-2 text-sky-500" />
                Explicación
            </h4>
            <p className="text-slate-600 text-base leading-relaxed">{result.briefExplanation}</p>
        </section>
        </div>
    </article>
    );
};
