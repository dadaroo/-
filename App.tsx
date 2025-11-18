import React, { useState, useCallback, useMemo } from 'react';
import StartScreen from './components/StartScreen';
import QuestionScreen from './components/QuestionScreen';
import ResultScreen from './components/ResultScreen';
import Background from './components/Background';
import { Animal, AnimalResult } from './types';
import { QUESTIONS, RESULTS } from './constants';

type GameState = 'start' | 'test' | 'result';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('start');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  
  const initialScores = useMemo(() => Object.keys(Animal).reduce((acc, key) => {
    acc[key as Animal] = 0;
    return acc;
  }, {} as Record<Animal, number>), []);

  const [scores, setScores] = useState<Record<Animal, number>>(initialScores);

  const [finalResult, setFinalResult] = useState<AnimalResult | null>(null);

  const handleStart = useCallback(() => {
    setCurrentQuestionIndex(0);
    setScores(initialScores);
    setFinalResult(null);
    setGameState('test');
  }, [initialScores]);

  const handleAnswer = useCallback((answerTypes: Animal[]) => {
    setScores(prevScores => {
      const newScores = { ...prevScores };
      answerTypes.forEach(type => {
        newScores[type]++;
      });
      return newScores;
    });

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prevIndex => prevIndex + 1);
    } else {
      // Calculate result
      setScores(prevScores => {
        const finalScores = { ...prevScores };
        answerTypes.forEach(type => {
            finalScores[type]++;
        });
        
        let maxScore = -1;
        let resultType: Animal | null = null;
        
        // Find the animal with the highest score.
        // To make it more interesting, we'll shuffle the keys to handle ties randomly.
        const shuffledAnimals = Object.keys(finalScores).sort(() => 0.5 - Math.random()) as Animal[];

        for (const animal of shuffledAnimals) {
            if (finalScores[animal] > maxScore) {
                maxScore = finalScores[animal];
                resultType = animal;
            }
        }
        
        if (resultType) {
            setFinalResult(RESULTS[resultType]);
        }
        setGameState('result');
        return finalScores;
      });
    }
  }, [currentQuestionIndex]);

  const handleRestart = useCallback(() => {
    setCurrentQuestionIndex(0);
    setScores(initialScores);
    setFinalResult(null);
    setGameState('start');
  }, [initialScores]);

  const renderScreen = () => {
    switch (gameState) {
      case 'start':
        return <StartScreen onStart={handleStart} />;
      case 'test':
        return (
          <QuestionScreen
            question={QUESTIONS[currentQuestionIndex]}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={QUESTIONS.length}
            onAnswer={handleAnswer}
          />
        );
      case 'result':
        return finalResult ? (
          <ResultScreen result={finalResult} onRestart={handleRestart} />
        ) : null;
      default:
        return <StartScreen onStart={handleStart} />;
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-amber-100 to-yellow-300 text-slate-800 flex items-center justify-center p-4 overflow-hidden">
        <Background />
        <main className="w-full max-w-2xl mx-auto z-10">
            {renderScreen()}
        </main>
    </div>
  );
};

export default App;