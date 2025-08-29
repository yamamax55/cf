import React, { useState, useEffect } from 'react';
import { AppState } from './types';
import { questions } from './data/questions';
import { getMultipleRecommendations } from './utils/recommendation';
import { StartScreen } from './components/StartScreen';
import { QuestionCard } from './components/QuestionCard';
import { ResultScreen } from './components/ResultScreen';
import { ProgressBar } from './components/ProgressBar';

function App() {
  const [appState, setAppState] = useState<AppState>({
    currentStep: 0,
    answers: {},
    recommendation: null,
    subRecommendations: [],
    isCompleted: false
  });

  useEffect(() => {
    const savedState = localStorage.getItem('coffee-diagnosis-state');
    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);
        setAppState(parsed);
      } catch (error) {
        console.error('Failed to load saved state:', error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('coffee-diagnosis-state', JSON.stringify(appState));
  }, [appState]);

  const handleStart = () => {
    setAppState(prev => ({ ...prev, currentStep: 1 }));
  };

  const handleOptionSelect = (optionId: string) => {
    const currentQuestion = questions[appState.currentStep - 1];
    setAppState(prev => ({
      ...prev,
      answers: { ...prev.answers, [currentQuestion.id]: optionId }
    }));
  };

  const handleNext = () => {
    if (appState.currentStep < questions.length) {
      setAppState(prev => ({ ...prev, currentStep: prev.currentStep + 1 }));
    } else {
      const allRecommendations = getMultipleRecommendations(appState.answers, 4);
      const recommendation = allRecommendations[0];
      const subRecommendations = allRecommendations.slice(1);
      
      setAppState(prev => ({
        ...prev,
        recommendation,
        subRecommendations,
        isCompleted: true
      }));
    }
  };

  const handleBack = () => {
    if (appState.currentStep > 1) {
      setAppState(prev => ({ ...prev, currentStep: prev.currentStep - 1 }));
    }
  };

  const handleRestart = () => {
    setAppState({
      currentStep: 0,
      answers: {},
      recommendation: null,
      subRecommendations: [],
      isCompleted: false
    });
    localStorage.removeItem('coffee-diagnosis-state');
  };

  const handleShare = () => {
    if (appState.recommendation) {
      const text = `私のおすすめコーヒーは「${appState.recommendation.name}」です！\n${appState.recommendation.description}`;
      if (navigator.share) {
        navigator.share({
          title: 'コーヒー診断結果',
          text: text,
          url: window.location.href
        });
      } else {
        navigator.clipboard.writeText(text + '\n' + window.location.href);
        alert('結果をクリップボードにコピーしました！');
      }
    }
  };

  if (appState.isCompleted && appState.recommendation) {
    return (
      <div className="min-h-screen bg-off-white py-8 px-4">
        <div className="container mx-auto">
          <ResultScreen
            recommendation={appState.recommendation}
            subRecommendations={appState.subRecommendations}
            onRestart={handleRestart}
            onShare={handleShare}
          />
        </div>
      </div>
    );
  }

  if (appState.currentStep === 0) {
    return (
      <div className="min-h-screen bg-off-white flex items-center justify-center px-4">
        <div className="container mx-auto">
          <StartScreen onStart={handleStart} />
        </div>
      </div>
    );
  }

  const currentQuestion = questions[appState.currentStep - 1];
  const selectedOption = appState.answers[currentQuestion.id] || null;

  return (
    <div className="min-h-screen bg-off-white py-8 px-4">
      <div className="container mx-auto">
        <ProgressBar currentStep={appState.currentStep} totalSteps={questions.length} />
        <QuestionCard
          question={currentQuestion}
          selectedOption={selectedOption}
          onOptionSelect={handleOptionSelect}
          onNext={handleNext}
          onBack={handleBack}
          canGoBack={appState.currentStep > 1}
          isLastQuestion={appState.currentStep === questions.length}
        />
      </div>
    </div>
  );
}

export default App;
