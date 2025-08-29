import React from 'react';
import { customizationSuggestions } from '../data/coffees';

export const CustomizationSuggestions: React.FC = () => {
  return (
    <div className="bg-white rounded-lg p-6">
      <h3 className="text-lg font-semibold text-dark-gray mb-4">
        カスタマイズ提案
      </h3>
      
      <div className="space-y-6">
        {/* Milk options */}
        <div>
          <h4 className="font-medium text-coffee-brown mb-3">
            ミルクの種類
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {customizationSuggestions.milkOptions.map((milk, index) => (
              <div
                key={index}
                className="bg-cream-beige rounded px-3 py-2 text-sm text-center"
              >
                {milk}
              </div>
            ))}
          </div>
        </div>
        
        {/* Sweetener options */}
        <div>
          <h4 className="font-medium text-coffee-brown mb-3">
            甘味料の種類
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {customizationSuggestions.sweetenerOptions.map((sweetener, index) => (
              <div
                key={index}
                className="bg-cream-beige rounded px-3 py-2 text-sm text-center"
              >
                {sweetener}
              </div>
            ))}
          </div>
        </div>
        
        {/* Arrangement recipes */}
        <div>
          <h4 className="font-medium text-coffee-brown mb-3">
            アレンジレシピ
          </h4>
          <div className="space-y-2">
            {customizationSuggestions.arrangementRecipes.map((recipe, index) => (
              <div
                key={index}
                className="bg-off-white rounded p-3 text-sm"
              >
                {recipe}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};