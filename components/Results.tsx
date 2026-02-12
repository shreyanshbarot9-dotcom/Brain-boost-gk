import React from 'react';
import { QuizData, UserAnswers } from '../types';
import { Button } from './Button';

interface ResultsProps {
  data: QuizData;
  answers: UserAnswers;
  onRetake: () => void;
  onHome: () => void;
}

export const Results: React.FC<ResultsProps> = ({ data, answers, onRetake, onHome }) => {
  let score = 0;
  data.questions.forEach((q) => {
    if (answers[q.id] === q.correctOptionId) {
      score++;
    }
  });

  const percentage = (score / data.questions.length) * 100;
  
  let gradeColor = 'text-green-600';
  let gradeBg = 'bg-green-100';
  if (percentage < 50) {
      gradeColor = 'text-red-600';
      gradeBg = 'bg-red-100';
  } else if (percentage < 80) {
      gradeColor = 'text-amber-600';
      gradeBg = 'bg-amber-100';
  }

  return (
    <div className="max-w-3xl mx-auto px-4 w-full pb-12 animate-fade-in">
      {/* Score Header */}
      <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
        
        <div className="mb-4">
            <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-bold ${gradeBg} ${gradeColor}`}>
                {percentage >= 80 ? 'Outstanding!' : percentage >= 50 ? 'Good Job!' : 'Keep Learning!'}
            </span>
        </div>
        
        <h1 className="text-5xl font-extrabold text-slate-900 mb-2">{score}/{data.questions.length}</h1>
        <p className="text-slate-500 text-lg mb-6">You scored {percentage}%</p>
        
        <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100 mx-auto max-w-lg">
             <p className="text-indigo-800 font-medium italic">"{data.motivationalMessage}"</p>
        </div>

        <div className="flex gap-4 justify-center mt-8">
            <Button onClick={onRetake} variant="secondary">New Quiz</Button>
            <Button onClick={onHome} variant="outline">Change Class</Button>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-slate-800 mb-6 px-2">Detailed Analysis</h2>

      <div className="space-y-6">
        {data.questions.map((q, index) => {
            const userAnswerId = answers[q.id];
            const isCorrect = userAnswerId === q.correctOptionId;
            const correctOption = q.options.find(o => o.id === q.correctOptionId);
            const userOption = q.options.find(o => o.id === userAnswerId);

            return (
                <div key={q.id} className={`bg-white rounded-2xl p-6 border-l-4 shadow-sm ${isCorrect ? 'border-green-500' : 'border-red-500'}`}>
                    <div className="flex items-start gap-4">
                        <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-white mt-1 ${isCorrect ? 'bg-green-500' : 'bg-red-500'}`}>
                            {index + 1}
                        </div>
                        <div className="flex-1">
                            <h3 className="text-lg font-semibold text-slate-800 mb-3">{q.questionText}</h3>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                <div className={`p-3 rounded-lg text-sm border ${isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                                    <span className="block text-xs font-bold uppercase mb-1 opacity-70">Your Answer</span>
                                    <span className="font-medium">{userOption?.text || "Skipped"}</span>
                                </div>
                                {!isCorrect && (
                                    <div className="p-3 rounded-lg text-sm bg-green-50 border border-green-200">
                                        <span className="block text-xs font-bold uppercase mb-1 text-green-700 opacity-70">Correct Answer</span>
                                        <span className="font-medium text-green-900">{correctOption?.text}</span>
                                    </div>
                                )}
                            </div>

                            <div className="bg-slate-50 p-3 rounded-lg text-slate-600 text-sm">
                                <span className="font-bold text-slate-700 mr-2">💡 Explanation:</span>
                                {q.explanation}
                            </div>
                        </div>
                    </div>
                </div>
            )
        })}
      </div>

       <div className="flex gap-4 justify-center mt-12 mb-8">
            <Button onClick={onRetake} variant="primary" size="lg" className="shadow-xl">Start Another Quiz</Button>
        </div>
    </div>
  );
};
