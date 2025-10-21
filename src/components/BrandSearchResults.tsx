import React from 'react';
import { Crown, ShoppingBag } from 'lucide-react';

interface Brand {
  id: string;
  name: string;
  logo: string;
  description?: string;
  followers: number;
  products: number;
  verified?: boolean;
  categories?: string[];
  engagement?: number;
  views?: number;
  featured?: boolean;
}

interface BrandSearchResultsProps {
  brands: Brand[];
  onViewBrand?: (brandId: string) => void;
  showViewAll?: boolean;
  onViewAll?: () => void;
}

export const BrandSearchResults: React.FC<BrandSearchResultsProps> = ({
  brands,
  onViewBrand,
  showViewAll = false,
  onViewAll
}) => {
  const handleViewBrand = (brandId: string) => {
    if (onViewBrand) {
      onViewBrand(brandId);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white flex items-center">
          <Crown className="h-6 w-6 text-blue-500 mr-2" />
          Popular Brands
        </h2>
        {showViewAll && brands.length > 3 && (
          <button
            onClick={onViewAll}
            className="text-blue-500 text-sm hover:text-blue-400 transition-colors"
          >
            View All
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {brands.slice(0, 3).map(brand => (
          <div
            key={brand.id}
            className="bg-gray-900/80 backdrop-blur-lg rounded-xl p-4 hover:bg-gray-800/80 transition-all duration-300 transform hover:scale-[1.02] cursor-pointer"
            onClick={() => handleViewBrand(brand.id)}
          >
            <div className="flex items-center mb-3">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-800">
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="ml-3">
                <div className="flex items-center">
                  <h3 className="text-white font-medium">{brand.name}</h3>
                  {brand.verified && (
                    <Crown className="h-4 w-4 text-blue-500 ml-1" />
                  )}
                </div>
                <p className="text-gray-400 text-sm">{brand.followers.toLocaleString()} followers</p>
              </div>
            </div>

            {brand.description && (
              <p className="text-gray-300 text-sm mb-3 line-clamp-2">{brand.description}</p>
            )}

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center text-gray-400">
                <ShoppingBag className="h-4 w-4 mr-1" />
                <span>{brand.products.toLocaleString()} products</span>
              </div>
              {brand.featured ? (
                <span className="bg-blue-500/20 text-blue-500 px-2 py-0.5 rounded-full text-xs">
                  Featured
                </span>
              ) : (
                <button className="text-blue-500 hover:text-blue-400 transition-colors">
                  View Store
                </button>
              )}
            </div>

            {brand.categories && brand.categories.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-3">
                {brand.categories.slice(0, 3).map((category, index) => (
                  <span
                    key={index}
                    className="bg-gray-800 text-gray-300 px-2 py-0.5 rounded-full text-xs"
                  >
                    {category}
                  </span>
                ))}
                {brand.categories.length > 3 && (
                  <span className="bg-gray-800 text-gray-300 px-2 py-0.5 rounded-full text-xs">
                    +{brand.categories.length - 3}
                  </span>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
