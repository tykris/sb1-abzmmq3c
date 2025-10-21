import React from 'react';
import { motion } from 'framer-motion';
import { useHapticFeedback } from '../hooks/useHapticFeedback';

interface HapticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  rounded?: 'full' | 'lg' | 'md' | 'sm';
}

const HapticButton: React.FC<HapticButtonProps> = ({
  children,
  onClick,
  className = '',
  variant = 'primary',
  size = 'md',
  disabled = false,
  fullWidth = false,
  icon,
  iconPosition = 'left',
  rounded = 'lg'
}) => {
  const { trigger } = useHapticFeedback();
  
  // Base styles
  const baseStyles = 'font-medium transition-all duration-200 flex items-center justify-center mobile-button';
  
  // Size styles
  const sizeStyles = {
    sm: 'text-xs py-2 px-3',
    md: 'text-sm py-2.5 px-4',
    lg: 'text-base py-3 px-5'
  };
  
  // Variant styles
  const variantStyles = {
    primary: 'bg-white hover:bg-white/90 text-black',
    secondary: 'bg-white/10 hover:bg-white/20 text-white border border-white/10',
    outline: 'bg-transparent border border-white/20 text-white hover:bg-white/5',
    ghost: 'bg-transparent hover:bg-white/5 text-white'
  };
  
  // Rounded styles
  const roundedStyles = {
    full: 'rounded-full',
    lg: 'rounded-lg',
    md: 'rounded-md',
    sm: 'rounded-sm'
  };
  
  // Disabled styles
  const disabledStyles = disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer';
  
  // Full width styles
  const widthStyles = fullWidth ? 'w-full' : '';

  const handleClick = () => {
    if (!disabled && onClick) {
      trigger('medium');
      onClick();
    }
  };

  return (
    <motion.button
      onClick={handleClick}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${roundedStyles[rounded]} ${disabledStyles} ${widthStyles} ${className}`}
      whileTap={{ scale: disabled ? 1 : 0.97 }}
      disabled={disabled}
    >
      {icon && iconPosition === 'left' && <span className="mr-2">{icon}</span>}
      {children}
      {icon && iconPosition === 'right' && <span className="ml-2">{icon}</span>}
    </motion.button>
  );
};

export default HapticButton;