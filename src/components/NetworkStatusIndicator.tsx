import React, { useEffect, useState } from 'react';
import { Wifi, WifiOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNetworkStatus } from '../hooks/useNetworkStatus';

const NetworkStatusIndicator: React.FC = () => {
  const { isOnline, isLowBandwidth } = useNetworkStatus();
  const [showIndicator, setShowIndicator] = useState(false);
  const [lastStatus, setLastStatus] = useState(isOnline);

  useEffect(() => {
    // Only show the indicator when the status changes
    if (lastStatus !== isOnline) {
      setShowIndicator(true);
      const timer = setTimeout(() => {
        setShowIndicator(false);
      }, 3000);
      
      setLastStatus(isOnline);
      
      return () => clearTimeout(timer);
    }
  }, [isOnline, lastStatus]);

  return (
    <AnimatePresence>
      {showIndicator && (
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -50, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className={`fixed top-0 left-0 right-0 z-50 ${
            isOnline ? 'bg-green-500' : 'bg-red-500'
          } text-white py-2 px-4 flex items-center justify-center shadow-md`}
        >
          {isOnline ? (
            <>
              <Wifi className="h-5 w-5 mr-2" />
              <span>
                {isLowBandwidth 
                  ? 'Connected with low bandwidth' 
                  : 'Connected to the internet'}
              </span>
            </>
          ) : (
            <>
              <WifiOff className="h-5 w-5 mr-2" />
              <span>You are offline. Some features may be unavailable.</span>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NetworkStatusIndicator;