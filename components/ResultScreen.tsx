import React from 'react';
import { AnimalResult } from '../types';
import { RefreshCwIcon } from './icons';

interface ResultScreenProps {
  result: AnimalResult;
  onRestart: () => void;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ result, onRestart }) => {
  return (
    <div className="p-6 md:p-8 bg-white/70 rounded-3xl shadow-xl backdrop-blur-md border border-white/50 animate-fade-in-slow text-center">
      <h2 className="text-4xl md:text-5xl font-bold mb-2 text-slate-800">
        {result.name} 타입{' '}
        <span role="img" aria-label={result.name}>{result.emoji}</span>
      </h2>
      <p className="text-lg md:text-xl text-orange-600 font-semibold mb-6 px-2">
        “{result.motto}”
      </p>

      <div className="w-full h-80 md:h-96 my-6 rounded-2xl overflow-hidden shadow-lg border-2 border-amber-300">
        <img
          src={result.imageUrl}
          alt={result.name}
          className="w-full h-full object-cover"
        />
      </div>
      
      <ul className="space-y-3 text-lg text-slate-700 mb-8 text-left leading-relaxed list-none p-0 md:px-4">
        {result.details.map((detail, index) => (
          <li key={index} className="flex items-start">
            <span className="text-orange-500 mr-3 mt-1 font-bold text-xl">✓</span>
            <span>{detail}</span>
          </li>
        ))}
      </ul>

      <button
        onClick={onRestart}
        className="flex items-center justify-center gap-2 w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-full text-xl transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-orange-300 focus:ring-opacity-75 shadow-lg"
      >
        <RefreshCwIcon className="w-6 h-6"/>
        <span>다시하기</span>
      </button>
    </div>
  );
};

export default ResultScreen;