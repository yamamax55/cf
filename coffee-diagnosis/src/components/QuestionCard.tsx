import React from 'react';
import { Question, Option } from '../types';

interface QuestionCardProps {
  question: Question;
  selectedOption: string | null;
  onOptionSelect: (optionId: string) => void;
  onNext: () => void;
  onBack: () => void;
  canGoBack: boolean;
  isLastQuestion: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedOption,
  onOptionSelect,
  onNext,
  onBack,
  canGoBack,
  isLastQuestion
}) => {
  return (
    <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8 animate-fade-in">
      <h2 className="text-2xl font-bold text-dark-gray mb-8 text-center">
        {question.text}
      </h2>
      
      <div className="space-y-4 mb-8">
        {question.options.map((option: Option) => (
          <button
            key={option.id}
            onClick={() => onOptionSelect(option.id)}
            className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 hover:scale-105 ${
              selectedOption === option.id
                ? 'border-coffee-brown bg-cream-beige text-dark-brown'
                : 'border-gray-200 bg-white text-dark-gray hover:border-coffee-brown'
            }`}
          >
            {option.text}
          </button>
        ))}
      </div>
      
      <div className="flex justify-between">
        <button
          onClick={onBack}
          disabled={!canGoBack}
          className={`px-6 py-3 rounded-lg transition-all duration-200 ${
            canGoBack
              ? 'bg-gray-200 text-dark-gray hover:bg-gray-300'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
          }`}
        >
          戻る
        </button>
        
        <button
          onClick={onNext}
          disabled={!selectedOption}
          className={`px-6 py-3 rounded-lg transition-all duration-200 ${
            selectedOption
              ? 'bg-coffee-brown text-white hover:bg-dark-brown hover:scale-105'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {isLastQuestion ? '診断結果を見る' : '次へ'}
        </button>
      </div>
    </div>
  );
};