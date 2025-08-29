import React from 'react';
import { CoffeeProfile } from '../types';

interface RadarChartProps {
  profile: CoffeeProfile;
  size?: number;
}

export const RadarChart: React.FC<RadarChartProps> = ({ profile, size = 200 }) => {
  const center = size / 2;
  const radius = size / 2 - 20;
  
  const traits = [
    { key: 'bitter', label: '苦味', angle: 0 },
    { key: 'sour', label: '酸味', angle: 72 },
    { key: 'sweet', label: '甘み', angle: 144 },
    { key: 'body', label: 'コク', angle: 216 },
    { key: 'aroma', label: '香り', angle: 288 }
  ];

  const getPoint = (value: number, angle: number) => {
    const radian = (angle - 90) * (Math.PI / 180);
    const distance = (value / 5) * radius;
    return {
      x: center + Math.cos(radian) * distance,
      y: center + Math.sin(radian) * distance
    };
  };

  const getGridPoint = (level: number, angle: number) => {
    const radian = (angle - 90) * (Math.PI / 180);
    const distance = (level / 5) * radius;
    return {
      x: center + Math.cos(radian) * distance,
      y: center + Math.sin(radian) * distance
    };
  };

  const createPath = () => {
    const points = traits.map(trait => {
      const value = profile[trait.key as keyof CoffeeProfile];
      return getPoint(value, trait.angle);
    });
    
    return `M ${points[0].x} ${points[0].y} ` + 
           points.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ') + 
           ' Z';
  };

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} className="mb-4">
        {/* Grid circles */}
        {[1, 2, 3, 4, 5].map(level => (
          <circle
            key={level}
            cx={center}
            cy={center}
            r={(level / 5) * radius}
            fill="none"
            stroke={level === 5 ? "#6F4E37" : "#e2e8f0"}
            strokeWidth={level === 5 ? 2 : 1}
            opacity={level === 5 ? 0.8 : 0.3}
          />
        ))}
        
        {/* Grid lines */}
        {traits.map(trait => {
          const outerPoint = getGridPoint(5, trait.angle);
          return (
            <line
              key={trait.key}
              x1={center}
              y1={center}
              x2={outerPoint.x}
              y2={outerPoint.y}
              stroke="#e2e8f0"
              strokeWidth={1}
              opacity={0.3}
            />
          );
        })}
        
        {/* Data area */}
        <path
          d={createPath()}
          fill="#6F4E37"
          fillOpacity={0.3}
          stroke="#6F4E37"
          strokeWidth={2}
        />
        
        {/* Data points */}
        {traits.map(trait => {
          const value = profile[trait.key as keyof CoffeeProfile];
          const point = getPoint(value, trait.angle);
          return (
            <circle
              key={trait.key}
              cx={point.x}
              cy={point.y}
              r={4}
              fill="#6F4E37"
            />
          );
        })}
        
        {/* Labels */}
        {traits.map(trait => {
          const labelPoint = getGridPoint(5.8, trait.angle);
          return (
            <text
              key={trait.key}
              x={labelPoint.x}
              y={labelPoint.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="12"
              fill="#333333"
              className="font-medium"
            >
              {trait.label}
            </text>
          );
        })}
        
        {/* Value labels */}
        {traits.map(trait => {
          const value = profile[trait.key as keyof CoffeeProfile];
          const valuePoint = getPoint(value, trait.angle);
          const offset = 15;
          const radian = (trait.angle - 90) * (Math.PI / 180);
          const textX = valuePoint.x + Math.cos(radian) * offset;
          const textY = valuePoint.y + Math.sin(radian) * offset;
          
          return (
            <text
              key={`${trait.key}-value`}
              x={textX}
              y={textY}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="10"
              fill="#6F4E37"
              className="font-bold"
            >
              {value}
            </text>
          );
        })}
      </svg>
      
      {/* Legend */}
      <div className="text-center text-sm text-gray-600">
        <div>味覚プロファイル（5段階評価）</div>
      </div>
    </div>
  );
};