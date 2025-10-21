import React from 'react';
import { useHapticFeedback } from '../hooks/useHapticFeedback';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex justify-center p-4 mobile-loading">
      <div className="mobile-loading-spinner"></div>
    </div>
  );
};

export default LoadingSpinner;