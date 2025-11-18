import React from 'react';
import { PawPrintIcon } from './icons';

interface StartScreenProps {
  onStart: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="text-center p-8 bg-white/70 rounded-3xl shadow-xl backdrop-blur-md border border-white/50 animate-fade-in">
      <h1 className="text-4xl md:text-5xl font-bold text-orange-600 mb-4 tracking-tight">
        나와 닮은 멸종위기 동물은?
      </h1>
      <p className="text-lg text-slate-600 mb-8 max-w-md mx-auto">
        간단한 질문에 답하고, 나와 가장 닮은 멸종위기 동물을 찾아봐요!
        동물을 사랑하는 너의 마음을 보여줘!
      </p>
      <button
        onClick={onStart}
        className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-full text-xl transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-orange-300 focus:ring-opacity-75 shadow-lg"
      >
        <PawPrintIcon className="w-6 h-6"/>
        <span>테스트 시작하기</span>
      </button>
    </div>
  );
};

export default StartScreen;