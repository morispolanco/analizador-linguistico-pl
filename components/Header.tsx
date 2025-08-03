
import React from 'react';

const EditIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
);


export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-6 max-w-4xl flex items-center space-x-4">
        <EditIcon className="w-12 h-12 text-teal-600"/>
        <div>
            <h1 className="text-3xl font-bold text-slate-800 font-serif">Analizador Lingüístico de Prensa</h1>
            <p className="text-md text-slate-600 mt-1">Identificando y explicando errores comunes en el español</p>
        </div>
      </div>
    </header>
  );
};
