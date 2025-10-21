import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface DataPoint {
  label: string;
  value: number;
  date?: Date;
}

interface TrendLineChartProps {
  data: DataPoint[];
  title: string;
  color?: string;
  showTrend?: boolean;
  height?: number;
}

export const TrendLineChart: React.FC<TrendLineChartProps> = ({
  data,
  title,
  color = '#9333EA',
  showTrend = true,
  height = 200,
}) => {
  if (data.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-6 shadow-premium">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">{title}</h3>
        <div className="text-center py-8 text-gray-600">No data available</div>
      </div>
    );
  }

  const maxValue = Math.max(...data.map((d) => d.value));
  const minValue = Math.min(...data.map((d) => d.value));
  const valueRange = maxValue - minValue || 1;

  const points = data.map((point, index) => {
    const x = (index / (data.length - 1)) * 100;
    const normalizedValue = ((point.value - minValue) / valueRange);
    const y = 100 - (normalizedValue * 100);
    return { x, y, value: point.value, label: point.label };
  });

  const pathData = points
    .map((point, index) => {
      const command = index === 0 ? 'M' : 'L';
      return `${command} ${point.x} ${point.y}`;
    })
    .join(' ');

  const areaPathData = `${pathData} L 100 100 L 0 100 Z`;

  const firstValue = data[0].value;
  const lastValue = data[data.length - 1].value;
  const trendValue = lastValue - firstValue;
  const trendPercentage = firstValue !== 0 ? (trendValue / firstValue) * 100 : 0;
  const isPositiveTrend = trendValue >= 0;

  return (
    <div className="bg-white rounded-3xl p-6 shadow-premium">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
        {showTrend && (
          <div
            className={`flex items-center gap-1 px-3 py-1 rounded-full ${
              isPositiveTrend ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}
          >
            {isPositiveTrend ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            <span className="text-sm font-semibold">
              {isPositiveTrend ? '+' : ''}
              {trendPercentage.toFixed(1)}%
            </span>
          </div>
        )}
      </div>

      <div className="relative" style={{ height: `${height}px` }}>
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="w-full h-full"
          style={{ overflow: 'visible' }}
        >
          <defs>
            <linearGradient id={`gradient-${title}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={color} stopOpacity="0.3" />
              <stop offset="100%" stopColor={color} stopOpacity="0.05" />
            </linearGradient>
          </defs>

          <motion.path
            d={areaPathData}
            fill={`url(#gradient-${title})`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          />

          <motion.path
            d={pathData}
            fill="none"
            stroke={color}
            strokeWidth="0.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, ease: 'easeInOut' }}
          />

          {points.map((point, index) => (
            <g key={index}>
              <motion.circle
                cx={point.x}
                cy={point.y}
                r="1.5"
                fill={color}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                className="cursor-pointer hover:r-2 transition-all"
              />

              <title>
                {point.label}: {point.value.toLocaleString()}
              </title>
            </g>
          ))}
        </svg>

        <div className="absolute inset-x-0 bottom-0 flex justify-between text-xs text-gray-600 mt-2">
          <span>{data[0].label}</span>
          <span>{data[Math.floor(data.length / 2)]?.label}</span>
          <span>{data[data.length - 1].label}</span>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-4 text-center">
        <div>
          <div className="text-2xl font-bold" style={{ color }}>
            {firstValue.toLocaleString()}
          </div>
          <div className="text-xs text-gray-600 mt-1">Start</div>
        </div>
        <div>
          <div className="text-2xl font-bold" style={{ color }}>
            {maxValue.toLocaleString()}
          </div>
          <div className="text-xs text-gray-600 mt-1">Peak</div>
        </div>
        <div>
          <div className="text-2xl font-bold" style={{ color }}>
            {lastValue.toLocaleString()}
          </div>
          <div className="text-xs text-gray-600 mt-1">Current</div>
        </div>
      </div>
    </div>
  );
};
