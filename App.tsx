import React, { useState } from 'react';
import { ClassLevel, QuizData, UserAnswers } from './types';
import { generateQuiz } from './services/geminiService';
import { ClassSelector } from './components/ClassSelector';
import { Quiz } from './components/Quiz';
import { Results } from './components/Results';

type AppState = 'SELECTION' | 'LOADING' | 'QUIZ' | 'RESULTS';

function App() {
  const [view, setView] = useState<AppState>('SELECTION');
  const [classLevel, setClassLevel] = useState<ClassLevel | null>(null);
  const [quizData, setQuizData] = useState<QuizData | null>(null);
  const [userAnswers, setUserAnswers] = useState<UserAnswers>({});

  const handleClassSelect = async (level: ClassLevel) => {
    setClassLevel(level);
    setView('LOADING');
    try {
      const data = await generateQuiz(level);
      setQuizData(data);
      setView('QUIZ');
    } catch (error) {
      console.error("Failed to load quiz", error);
      alert("Oops! Something went wrong generating the quiz. Please try again.");
      setView('SELECTION');
    }
  };

  const handleQuizComplete = (answers: UserAnswers) => {
    setUserAnswers(answers);
    setView('RESULTS');
  };

  const handleRetake = () => {
    if (classLevel) {
      handleClassSelect(classLevel); // Generate new unique quiz
    } else {
      setView('SELECTION');
    }
  };

  const handleHome = () => {
    setView('SELECTION');
    setQuizData(null);
    setUserAnswers({});
    setClassLevel(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-slate-50 to-amber-50 flex flex-col font-sans text-slate-800">
      {/* Navbar */}
      <header className="py-6 px-6 md:px-12 flex items-center justify-between sticky top-0 z-10 backdrop-blur-md bg-white/70 border-b border-white/20">
        <div className="flex items-center gap-2 cursor-pointer" onClick={handleHome}>
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-indigo-200 transform hover:scale-105 transition-transform">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900 hidden sm:block">BrainBoost<span className="text-indigo-600">GK</span></span>
        </div>
        
        {view === 'QUIZ' && classLevel && (
           <span className="text-sm font-semibold bg-white border border-slate-200 px-3 py-1 rounded-full shadow-sm">
             Class {classLevel}
           </span>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-grow flex items-center justify-center py-8 md:py-12">
        {view === 'SELECTION' && (
          <ClassSelector onSelect={handleClassSelect} isLoading={false} />
        )}

        {view === 'LOADING' && (
          <div className="text-center px-4 animate-fade-in">
             <div className="w-24 h-24 mx-auto mb-6 relative">
                 <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
                 <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl">🧠</span>
                 </div>
             </div>
             <h2 className="text-2xl font-bold text-slate-800 mb-2">Generating Quiz...</h2>
             <p className="text-slate-500 max-w-md mx-auto">
               Curating unique questions for Class {classLevel}. Get ready to boost your brain!
             </p>
          </div>
        )}

        {view === 'QUIZ' && quizData && (
          <Quiz 
            data={quizData} 
            onComplete={handleQuizComplete} 
            onExit={handleHome}
          />
        )}

        {view === 'RESULTS' && quizData && (
          <Results 
            data={quizData} 
            answers={userAnswers} 
            onRetake={handleRetake}
            onHome={handleHome}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-slate-400 text-sm">
        <p>© {new Date().getFullYear()} BrainBoost GK. Powered by Gemini AI.</p>
      </footer>
      
      {/* Global CSS Logic for simple animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

export default App;
