
import React from 'react';
import { Question, Answer } from '../types';

interface QuestionScreenProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (answerTypes: Answer['types']) => void;
}

const QuestionScreen: React.FC<QuestionScreenProps> = ({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
}) => {
  const progressPercentage = (questionNumber / totalQuestions) * 100;

  return (
    <div className="p-6 md:p-8 bg-white/70 rounded-3xl shadow-xl backdrop-blur-md border border-white/50 w-full animate-fade-in">
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2 text-sm text-orange-700 font-medium">
            <span>진행도</span>
            <span>{questionNumber} / {totalQuestions}</span>
        </div>
        <div className="w-full bg-yellow-400/50 rounded-full h-2.5">
          <div
            className="bg-orange-500 h-2.5 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Question */}
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-slate-800 min-h-[6rem] flex items-center justify-center">
        {question.text}
      </h2>

      {/* Answers */}
      <div className="space-y-4">
        {question.answers.map((answer, index) => (
          <button
            key={index}
            onClick={() => onAnswer(answer.types)}
            className="w-full text-left p-4 bg-amber-50 hover:bg-orange-100 border-2 border-amber-200 hover:border-orange-400 rounded-lg text-lg text-slate-700 transition-all duration-200 transform hover:scale-102 focus:outline-none focus:ring-2 focus:ring-orange-400"
          >
            {answer.text}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionScreen;