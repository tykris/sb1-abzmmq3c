import React, { useState } from 'react';
import { useProducts, Product } from '../hooks/useProducts';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../context/AuthContext';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  category?: string;
  limit?: number;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ category, limit }) => {
  const { products, loading, error } = useProducts({ category });
  const { user } = useAuth();
  const { addToCart, loading: cartLoading } = useCart(user?.id);
  const [addingToCart, setAddingToCart] = useState<string | null>(null);
  const [addedToCart, setAddedToCart] = useState<string[]>([]);

  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="bg-gray-100 rounded-2xl h-80 animate-pulse" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 mb-2">Error loading products</p>
        <p className="text-sm text-gray-500">{error.message}</p>
      </div>
    );
  }

  const displayProducts = limit ? products.slice(0, limit) : products;

  if (displayProducts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">No products found</p>
      </div>
    );
  }

  const handleAddToCart = async (product: Product) => {
    if (!user) {
      alert('Please sign in to add items to cart');
      return;
    }

    setAddingToCart(product.id);
    try {
      await addToCart(product.id, undefined, 1);
      setAddedToCart(prev => [...prev, product.id]);
      setTimeout(() => {
        setAddedToCart(prev => prev.filter(id => id !== product.id));
      }, 2000);
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Failed to add to cart');
    } finally {
      setAddingToCart(null);
    }
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {displayProducts.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          index={index}
          onAddToCart={handleAddToCart}
          addingToCart={addingToCart === product.id}
          addedToCart={addedToCart.includes(product.id)}
        />
      ))}
    </div>
  );
};
