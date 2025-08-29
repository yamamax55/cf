import React, { useState } from 'react';
import { BrewingMethod } from '../types';

interface BrewingGuideProps {
  methods: BrewingMethod[];
}

export const BrewingGuide: React.FC<BrewingGuideProps> = ({ methods }) => {
  const [activeMethod, setActiveMethod] = useState(0);

  if (!methods || methods.length === 0) {
    return <div>抽出方法の情報がありません</div>;
  }

  const currentMethod = methods[activeMethod];

  return (
    <div className="bg-cream-beige rounded-lg p-6">
      <h3 className="text-lg font-semibold text-dark-gray mb-4">
        おすすめの抽出方法
      </h3>
      
      {/* Method tabs */}
      {methods.length > 1 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {methods.map((method, index) => (
            <button
              key={index}
              onClick={() => setActiveMethod(index)}
              className={`px-3 py-1 rounded text-sm transition-all duration-200 ${
                activeMethod === index
                  ? 'bg-coffee-brown text-white'
                  : 'bg-white text-dark-gray hover:bg-gray-100'
              }`}
            >
              {method.method}
            </button>
          ))}
        </div>
      )}

      {/* Method details */}
      <div className="bg-white rounded p-4">
        <h4 className="font-semibold text-coffee-brown mb-3">
          {currentMethod.method}
        </h4>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">豆の挽き方:</span>
              <span className="text-sm font-medium">{currentMethod.grind}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">豆と水の比率:</span>
              <span className="text-sm font-medium">{currentMethod.ratio}</span>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">お湯の温度:</span>
              <span className="text-sm font-medium">{currentMethod.temperature}°C</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">抽出時間:</span>
              <span className="text-sm font-medium">{currentMethod.time}</span>
            </div>
          </div>
        </div>
        
        {/* Tips */}
        <div className="bg-off-white rounded p-3">
          <div className="text-sm text-coffee-brown font-medium mb-1">
            ワンポイントアドバイス
          </div>
          <div className="text-sm text-gray-700">
            {currentMethod.tips}
          </div>
        </div>
      </div>
    </div>
  );
};