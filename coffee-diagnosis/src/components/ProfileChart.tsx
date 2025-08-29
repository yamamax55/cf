import React from 'react';
import { CoffeeProfile } from '../types';

interface ProfileChartProps {
  profile: CoffeeProfile;
}

export const ProfileChart: React.FC<ProfileChartProps> = ({ profile }) => {
  const traits = [
    { key: 'bitter', label: '苦味', value: profile.bitter },
    { key: 'sour', label: '酸味', value: profile.sour },
    { key: 'sweet', label: '甘み', value: profile.sweet },
    { key: 'body', label: 'コク', value: profile.body },
    { key: 'aroma', label: '香り', value: profile.aroma },
  ];

  return (
    <div className="bg-cream-beige rounded-lg p-6">
      <h3 className="text-lg font-semibold text-dark-gray mb-4 text-center">
        味わいプロファイル
      </h3>
      <div className="space-y-4">
        {traits.map(trait => (
          <div key={trait.key} className="flex items-center">
            <span className="text-sm font-medium text-dark-gray w-12">
              {trait.label}
            </span>
            <div className="flex-1 mx-4 bg-white rounded-full h-3 relative overflow-hidden">
              <div
                className="bg-coffee-brown h-full rounded-full transition-all duration-1000"
                style={{ width: `${(trait.value / 5) * 100}%` }}
              />
            </div>
            <div className="flex space-x-1">
              {[1, 2, 3, 4, 5].map(i => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full ${
                    i <= trait.value ? 'bg-coffee-brown' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};