import React from 'react';

interface StartScreenProps {
  onStart: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="max-w-2xl mx-auto text-center animate-fade-in">
      <div className="bg-white rounded-lg shadow-lg p-12">
        <h1 className="text-4xl font-bold text-coffee-brown mb-4">
          コーヒー診断
        </h1>
        <p className="text-xl text-dark-gray mb-8">
          あなたにとって最高の一杯をお届けします
        </p>
        <p className="text-gray-600 mb-8 leading-relaxed">
          5つの簡単な質問に答えて、<br />
          あなたの好みに合った最適なコーヒーを見つけましょう。
        </p>
        <button
          onClick={onStart}
          className="bg-coffee-brown text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-dark-brown transform hover:scale-105 transition-all duration-200 shadow-md"
        >
          診断を始める
        </button>
      </div>
    </div>
  );
};