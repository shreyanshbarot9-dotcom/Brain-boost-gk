import React from 'react';
import { ClassLevel } from '../types';
import { Button } from './Button';

interface ClassSelectorProps {
  onSelect: (level: ClassLevel) => void;
  isLoading: boolean;
}

export const ClassSelector: React.FC<ClassSelectorProps> = ({ onSelect, isLoading }) => {
  return (
    <div className="max-w-4xl mx-auto text-center px-4 animate-fade-in-up">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-4 tracking-tight">
          Welcome to <span className="text-indigo-600">BrainBoost GK</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
          Level up your knowledge with our AI-powered quizzes. Pick your class to get started!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[8, 9, 10].map((level) => (
          <button
            key={level}
            onClick={() => onSelect(level as ClassLevel)}
            disabled={isLoading}
            className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl border border-slate-100 transition-all duration-300 transform hover:-translate-y-1 text-left disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-sm"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
               <svg className="w-16 h-16 text-indigo-600" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-5 2.5L12 22l10-8.5-5-2.5-5 2.5z"/></svg>
            </div>
            
            <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-sm font-semibold mb-4">
              Class {level}
            </span>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">
              {level === 8 ? "Explorer" : level === 9 ? "Challenger" : "Master"}
            </h3>
            <p className="text-slate-500 text-sm">
              {level === 8 && "Fun facts & basic awareness."}
              {level === 9 && "Logic puzzles & cool science."}
              {level === 10 && "Advanced topics & analysis."}
            </p>
            
            <div className="mt-6 flex items-center text-indigo-600 font-medium group-hover:underline decoration-2 underline-offset-2">
              Start Quiz 
              <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </div>
          </button>
        ))}
      </div>
      
      {isLoading && (
        <div className="mt-12 text-center text-slate-500 animate-pulse">
           Generating a unique quiz just for you... 🚀
        </div>
      )}
    </div>
  );
};
