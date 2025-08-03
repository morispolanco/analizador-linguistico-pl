
import React, { useState } from 'react';

interface DateInputProps {
  onAnalyze: (date: string) => void;
  isLoading: boolean;
}

const CalendarIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

const SearchIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);

export const DateInput: React.FC<DateInputProps> = ({ onAnalyze, isLoading }) => {
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (date) {
      const [year, month, day] = date.split('-');
      onAnalyze(`${day}/${month}/${year}`);
    }
  };

  return (
    <section className="bg-white p-6 rounded-lg shadow-lg border border-slate-200 mb-8">
      <form onSubmit={handleSubmit}>
        <label htmlFor="date-input" className="block text-lg font-medium text-slate-700 mb-2 flex items-center">
          <CalendarIcon className="w-6 h-6 mr-2 text-teal-600"/>
          Selecciona una fecha para analizar
        </label>
        <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4">
          <input
            id="date-input"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full sm:w-auto flex-grow px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors"
            required
          />
          <button
            type="submit"
            disabled={isLoading}
            className="mt-4 sm:mt-0 w-full sm:w-auto inline-flex items-center justify-center px-6 py-2.5 bg-teal-600 text-white font-semibold rounded-md shadow-sm hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 disabled:bg-slate-400 disabled:cursor-not-allowed transition-all duration-200"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analizando...
              </>
            ) : (
              <>
                <SearchIcon className="w-5 h-5 mr-2" />
                Analizar artículos
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
};
