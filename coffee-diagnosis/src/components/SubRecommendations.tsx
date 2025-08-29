import React from 'react';
import { CoffeeRecommendation } from '../types';

interface SubRecommendationsProps {
  recommendations: CoffeeRecommendation[];
}

export const SubRecommendations: React.FC<SubRecommendationsProps> = ({ 
  recommendations 
}) => {
  if (!recommendations || recommendations.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg p-6">
      <h3 className="text-lg font-semibold text-dark-gray mb-4">
        その他のおすすめ
      </h3>
      
      <div className="space-y-4">
        {recommendations.map((coffee, index) => (
          <div 
            key={index}
            className="border border-gray-200 rounded-lg p-4 hover:border-coffee-brown transition-colors duration-200"
          >
            <div className="flex justify-between items-start mb-2">
              <div>
                <h4 className="font-semibold text-dark-gray">
                  {coffee.name}
                </h4>
                <p className="text-sm text-gray-600">
                  {coffee.brand} | {coffee.origin}
                </p>
              </div>
              <div className="text-xs text-coffee-brown font-medium">
                {coffee.roastLevel}
              </div>
            </div>
            
            <p className="text-sm text-gray-700 mb-3">
              {coffee.description}
            </p>
            
            {/* Mini profile indicators */}
            <div className="flex items-center space-x-4 text-xs">
              <div className="flex items-center space-x-1">
                <span className="text-gray-600">苦味:</span>
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map(i => (
                    <div
                      key={i}
                      className={`w-2 h-2 rounded-full ${
                        i <= coffee.profile.bitter ? 'bg-coffee-brown' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-gray-600">酸味:</span>
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map(i => (
                    <div
                      key={i}
                      className={`w-2 h-2 rounded-full ${
                        i <= coffee.profile.sour ? 'bg-coffee-brown' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-gray-600">甘み:</span>
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map(i => (
                    <div
                      key={i}
                      className={`w-2 h-2 rounded-full ${
                        i <= coffee.profile.sweet ? 'bg-coffee-brown' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};