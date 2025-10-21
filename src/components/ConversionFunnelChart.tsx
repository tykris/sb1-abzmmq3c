import React from 'react';
import { motion } from 'framer-motion';
import { TrendingDown, TrendingUp, Activity } from 'lucide-react';

interface FunnelStep {
  label: string;
  value: number;
  percentage: number;
  dropoff?: number;
  color: string;
}

interface ConversionFunnelChartProps {
  steps: FunnelStep[];
  title?: string;
  showPercentages?: boolean;
  showDropoff?: boolean;
}

export const ConversionFunnelChart: React.FC<ConversionFunnelChartProps> = ({
  steps,
  title = 'Conversion Funnel',
  showPercentages = true,
  showDropoff = true,
}) => {
  const maxValue = steps[0]?.value || 1;

  return (
    <div className="bg-white rounded-3xl p-6 shadow-premium">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
          <Activity className="w-6 h-6 text-purple-600" />
          {title}
        </h3>
        <div className="text-sm text-gray-600">
          {steps[steps.length - 1]?.value || 0} / {maxValue} converted
        </div>
      </div>

      <div className="space-y-4">
        {steps.map((step, index) => {
          const widthPercentage = (step.value / maxValue) * 100;
          const isLast = index === steps.length - 1;

          return (
            <div key={index}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900">{step.label}</span>
                    <div className="flex items-center gap-3">
                      {showPercentages && (
                        <span className="text-lg font-bold" style={{ color: step.color }}>
                          {step.percentage.toFixed(1)}%
                        </span>
                      )}
                      <span className="text-sm text-gray-600">{step.value.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="h-16 bg-gray-100 rounded-2xl overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${widthPercentage}%` }}
                    transition={{ duration: 0.8, delay: index * 0.1, ease: 'easeOut' }}
                    className="h-full rounded-2xl relative"
                    style={{
                      background: `linear-gradient(135deg, ${step.color}dd, ${step.color})`,
                    }}
                  >
                    <div className="absolute inset-0 bg-white/10" />
                  </motion.div>
                </div>
              </div>

              {!isLast && showDropoff && step.dropoff !== undefined && step.dropoff > 0 && (
                <div className="mt-2 flex items-center justify-center gap-2 text-xs">
                  <div className="flex items-center gap-1 px-3 py-1 bg-red-50 text-red-700 rounded-full">
                    <TrendingDown className="w-3 h-3" />
                    <span className="font-medium">{step.dropoff.toFixed(1)}% drop-off</span>
                  </div>
                  <div className="h-8 w-px bg-gray-300" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 p-4 bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-purple-600">
              {((steps[steps.length - 1]?.value / maxValue) * 100).toFixed(1)}%
            </div>
            <div className="text-xs text-gray-600 mt-1">Overall Conversion</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-600">{maxValue.toLocaleString()}</div>
            <div className="text-xs text-gray-600 mt-1">Total Started</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-600">
              {steps[steps.length - 1]?.value.toLocaleString() || 0}
            </div>
            <div className="text-xs text-gray-600 mt-1">Completed</div>
          </div>
        </div>
      </div>
    </div>
  );
};
