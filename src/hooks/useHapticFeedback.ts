export const useHapticFeedback = () => {
  const trigger = (intensity: 'light' | 'medium' | 'heavy' | 'success' = 'medium') => {
    if ('vibrate' in navigator) {
      switch (intensity) {
        case 'light':
          navigator.vibrate(10);
          break;
        case 'medium':
          navigator.vibrate(20);
          break;
        case 'heavy':
          navigator.vibrate(40);
          break;
        case 'success':
          navigator.vibrate([10, 50, 10]);
          break;
      }
    }
  };

  return { trigger };
};
