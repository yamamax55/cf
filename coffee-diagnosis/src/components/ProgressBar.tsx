import React from 'react';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, totalSteps }) => {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="w-full bg-cream-beige rounded-full h-2 mb-8">
      <div 
        className="bg-coffee-brown h-2 rounded-full transition-all duration-500 ease-out"
        style={{ width: `${progress}%` }}
      />
      <div className="text-center mt-2 text-dark-gray text-sm">
        {currentStep} / {totalSteps}
      </div>
    </div>
  );
};