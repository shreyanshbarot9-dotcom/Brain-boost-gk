import React, { useState } from 'react';
import { QuizData, UserAnswers, QuizQuestion } from '../types';
import { Button } from './Button';

interface QuizProps {
  data: QuizData;
  onComplete: (answers: UserAnswers) => void;
  onExit: () => void;
}

export const Quiz: React.FC<QuizProps> = ({ data, onComplete, onExit }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<UserAnswers>({});
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  const currentQuestion = data.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / data.questions.length) * 100;

  const handleOptionSelect = (optionId: string) => {
    setSelectedOptionId(optionId);
  };

  const handleNext = () => {
    if (selectedOptionId) {
      setAnswers((prev) => ({
        ...prev,
        [currentQuestion.id]: selectedOptionId,
      }));
      
      if (currentQuestionIndex < data.questions.length - 1) {
        setCurrentQuestionIndex((prev) => prev + 1);
        setSelectedOptionId(null);
      } else {
        // Last question
        onComplete({
          ...answers,
          [currentQuestion.id]: selectedOptionId,
        });
      }
    }
  };

  return (
    <div className="max-w-2xl mx-auto w-full px-4">
      {/* Header / Progress */}
      <div className="mb-8 flex items-center justify-between">
         <button onClick={onExit} className="text-slate-400 hover:text-slate-600 font-medium text-sm flex items-center">
             <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
             Exit
         </button>
         <div className="text-sm font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
            Question {currentQuestionIndex + 1} / {data.questions.length}
         </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-200 rounded-full h-2 mb-8">
        <div 
          className="bg-indigo-600 h-2 rounded-full transition-all duration-500 ease-out" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 md:p-8 animate-fade-in">
        <h2 className="text-xl md:text-2xl font-bold text-slate-800 mb-6 leading-relaxed">
          {currentQuestion.questionText}
        </h2>

        <div className="space-y-3">
          {currentQuestion.options.map((option) => (
            <button
              key={option.id}
              onClick={() => handleOptionSelect(option.id)}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center group ${
                selectedOptionId === option.id 
                  ? 'border-indigo-600 bg-indigo-50 shadow-md ring-1 ring-indigo-600' 
                  : 'border-slate-100 bg-slate-50 hover:border-indigo-300 hover:bg-white'
              }`}
            >
              <span className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold mr-4 transition-colors ${
                  selectedOptionId === option.id ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-500 group-hover:bg-indigo-100 group-hover:text-indigo-600'
              }`}>
                  {option.id.toUpperCase()}
              </span>
              <span className={`font-medium ${selectedOptionId === option.id ? 'text-indigo-900' : 'text-slate-700'}`}>
                {option.text}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="mt-8 flex justify-end">
        <Button 
          onClick={handleNext} 
          disabled={!selectedOptionId}
          size="lg"
          className="w-full md:w-auto shadow-xl shadow-indigo-200"
        >
          {currentQuestionIndex === data.questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
        </Button>
      </div>
    </div>
  );
};
