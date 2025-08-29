import React from 'react';
import { CoffeeRecommendation } from '../types';
import { RadarChart } from './RadarChart';
import { BrewingGuide } from './BrewingGuide';
import { SubRecommendations } from './SubRecommendations';
import { CustomizationSuggestions } from './CustomizationSuggestions';
import { AmazonSearchButton } from './AmazonSearchButton';

interface ResultScreenProps {
  recommendation: CoffeeRecommendation;
  subRecommendations?: CoffeeRecommendation[];
  onRestart: () => void;
  onShare: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  recommendation,
  subRecommendations = [],
  onRestart,
  onShare
}) => {
  return (
    <div className="max-w-4xl mx-auto animate-fade-in space-y-6">
      {/* Main recommendation */}
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-coffee-brown mb-2">
            診断結果
          </h1>
          <p className="text-gray-600">あなたにおすすめのコーヒーは...</p>
        </div>

        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-dark-gray mb-2">
            {recommendation.name}
          </h2>
          <div className="text-coffee-brown font-medium mb-4">
            {recommendation.brand} | {recommendation.origin}
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            {recommendation.description}
          </p>
        </div>

        {/* Coffee details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="flex justify-center">
            <RadarChart profile={recommendation.profile} size={250} />
          </div>
          
          <div className="space-y-4">
            <div className="bg-cream-beige rounded-lg p-4">
              <h4 className="font-semibold text-dark-gray mb-3">コーヒー詳細</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">焙煎度:</span>
                  <span>{recommendation.roastLevel}</span>
                </div>
                {recommendation.altitude && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">標高:</span>
                    <span>{recommendation.altitude}</span>
                  </div>
                )}
                {recommendation.process && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">精製方法:</span>
                    <span>{recommendation.process}</span>
                  </div>
                )}
              </div>
            </div>
            
            {/* Pairings */}
            <div className="bg-cream-beige rounded-lg p-4">
              <h4 className="font-semibold text-dark-gray mb-3">おすすめのペアリング</h4>
              <div className="flex flex-wrap gap-2">
                {recommendation.pairings.map((pairing, index) => (
                  <span
                    key={index}
                    className="bg-white px-3 py-1 rounded text-sm"
                  >
                    {pairing}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={onRestart}
            className="flex-1 bg-coffee-brown text-white px-6 py-3 rounded-lg hover:bg-dark-brown transition-all duration-200 hover:scale-105"
          >
            もう一度診断する
          </button>
          <button
            onClick={onShare}
            className="flex-1 bg-gray-200 text-dark-gray px-6 py-3 rounded-lg hover:bg-gray-300 transition-all duration-200 hover:scale-105"
          >
            結果をシェア
          </button>
        </div>
      </div>

      {/* Amazon Search Button */}
      <AmazonSearchButton coffee={recommendation} />

      {/* Brewing guide */}
      <BrewingGuide methods={recommendation.brewingMethods} />

      {/* Sub recommendations */}
      {subRecommendations.length > 0 && (
        <SubRecommendations recommendations={subRecommendations} />
      )}

      {/* Customization suggestions */}
      <CustomizationSuggestions />
    </div>
  );
};