import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../hooks/useCart';

interface ShoppingCartWidgetProps {
  userId?: string;
  onClick?: () => void;
}

export const ShoppingCartWidget: React.FC<ShoppingCartWidgetProps> = ({
  userId = 'demo-user-123',
  onClick
}) => {
  const { itemCount, cartTotal } = useCart(userId);

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      window.location.hash = '#marketplace-enhanced';
    }
  };

  return (
    <button
      onClick={handleClick}
      className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
      title="Shopping Cart"
    >
      <ShoppingCart className="w-5 h-5 text-gray-600" />

      {itemCount > 0 && (
        <>
          <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
            {itemCount}
          </span>

          <div className="absolute top-full right-0 mt-2 bg-gray-900 text-white rounded-lg px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
            <p className="text-sm font-medium">${cartTotal.toFixed(2)}</p>
          </div>
        </>
      )}
    </button>
  );
};

export default ShoppingCartWidget;
