import React, { useState } from 'react';
import { Navigation } from '../components/Navigation';
import { PageHeader } from '../components/PageHeader';
import { useAuth } from '../context/AuthContext';
import { useVendorProducts } from '../hooks/useVendorProducts';
import { ProductUploadModal } from '../components/ProductUploadModal';
import {
  Plus,
  Package,
  DollarSign,
  TrendingUp,
  Eye,
  Edit,
  Trash2,
  MoreVertical,
  ShoppingCart,
  ToggleLeft,
  ToggleRight,
  AlertCircle,
  Zap,
  Activity,
  ArrowRight
} from 'lucide-react';

interface VendorDashboardPageProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export const VendorDashboardPage: React.FC<VendorDashboardPageProps> = ({
  currentPage,
  onPageChange
}) => {
  const { user } = useAuth();
  const { products, loading, deleteProduct, toggleProductStatus, updateStock } = useVendorProducts(user?.id);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  const stats = {
    totalProducts: products.length,
    activeProducts: products.filter(p => p.is_active).length,
    totalValue: products.reduce((sum, p) => sum + (p.base_price * p.stock_quantity), 0),
    lowStock: products.filter(p => p.stock_quantity < 10 && p.stock_quantity > 0).length,
    outOfStock: products.filter(p => p.stock_quantity === 0).length
  };

  const handleDelete = async (productId: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(productId);
      } catch (error) {
        alert('Failed to delete product');
      }
    }
  };

  const handleToggleStatus = async (productId: string) => {
    try {
      await toggleProductStatus(productId);
    } catch (error) {
      alert('Failed to update product status');
    }
  };

  const handleStockUpdate = async (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const newQuantity = prompt(`Update stock for "${product.name}"`, product.stock_quantity.toString());
    if (newQuantity !== null) {
      try {
        await updateStock(productId, parseInt(newQuantity));
      } catch (error) {
        alert('Failed to update stock');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pb-24">
      <PageHeader title="Vendor Dashboard" showBack onBack={() => onPageChange('home')} />

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <Package className="w-5 h-5 text-blue-500" />
              <span className="text-sm text-gray-500">Total Products</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalProducts}</p>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-green-500" />
              <span className="text-sm text-gray-500">Active</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.activeProducts}</p>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-5 h-5 text-purple-500" />
              <span className="text-sm text-gray-500">Inventory Value</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              ${stats.totalValue.toLocaleString()}
            </p>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="w-5 h-5 text-orange-500" />
              <span className="text-sm text-gray-500">Low Stock</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.lowStock}</p>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <ShoppingCart className="w-5 h-5 text-red-500" />
              <span className="text-sm text-gray-500">Out of Stock</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.outOfStock}</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-4">
          <button
            onClick={() => onPageChange('data-connect')}
            className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all text-left group"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-xl flex items-center justify-center">
                  <Zap className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Activate Platform</p>
                  <p className="text-sm text-gray-500">Seed sample data</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all" />
            </div>
          </button>

          <button
            onClick={() => onPageChange('system-test')}
            className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all text-left group"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-xl flex items-center justify-center">
                  <Activity className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">System Tests</p>
                  <p className="text-sm text-gray-500">Run diagnostics</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
            </div>
          </button>
        </div>

        {/* Add Product Button */}
        <button
          onClick={() => setShowUploadModal(true)}
          className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-4 rounded-2xl font-bold shadow-lg hover:scale-[1.02] tesla-transition flex items-center justify-center gap-2"
        >
          <Plus className="w-6 h-6" />
          Add New Product
        </button>

        {/* Products List */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              Your Products ({products.length})
            </h3>
          </div>

          {loading ? (
            <div className="p-12 text-center text-gray-500">Loading products...</div>
          ) : products.length === 0 ? (
            <div className="p-12 text-center">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 mb-4">No products yet</p>
              <button
                onClick={() => setShowUploadModal(true)}
                className="bg-blue-500 text-white px-6 py-2 rounded-xl font-semibold hover:bg-blue-600 transition-colors"
              >
                Add Your First Product
              </button>
            </div>
          ) : (
            <div className="divide-y divide-gray-200 dark:divide-gray-800">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <div className="flex gap-4">
                    {/* Product Image */}
                    <div className="w-24 h-24 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 flex-shrink-0">
                      {product.images.length > 0 ? (
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Package className="w-8 h-8 text-gray-400" />
                        </div>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-gray-900 dark:text-white truncate">
                            {product.name}
                          </h4>
                          <p className="text-sm text-gray-500 line-clamp-1">
                            {product.description}
                          </p>
                        </div>
                        <button
                          onClick={() =>
                            setSelectedProduct(selectedProduct === product.id ? null : product.id)
                          }
                          className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
                        >
                          <MoreVertical className="w-5 h-5 text-gray-500" />
                        </button>
                      </div>

                      {/* Product Details */}
                      <div className="flex items-center gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">Price:</span>
                          <span className="font-semibold text-gray-900 dark:text-white ml-1">
                            ${product.sale_price || product.base_price}
                          </span>
                          {product.sale_price && (
                            <span className="text-gray-400 line-through ml-1">
                              ${product.base_price}
                            </span>
                          )}
                        </div>

                        <div>
                          <span className="text-gray-500">Stock:</span>
                          <span
                            className={`font-semibold ml-1 ${
                              product.stock_quantity === 0
                                ? 'text-red-500'
                                : product.stock_quantity < 10
                                ? 'text-orange-500'
                                : 'text-green-500'
                            }`}
                          >
                            {product.stock_quantity}
                          </span>
                        </div>

                        <div>
                          <span className="text-gray-500">Category:</span>
                          <span className="font-semibold text-gray-900 dark:text-white ml-1">
                            {product.category}
                          </span>
                        </div>

                        <div className="flex items-center gap-1">
                          {product.is_active ? (
                            <ToggleRight className="w-5 h-5 text-green-500" />
                          ) : (
                            <ToggleLeft className="w-5 h-5 text-gray-400" />
                          )}
                          <span
                            className={`text-xs font-semibold ${
                              product.is_active ? 'text-green-500' : 'text-gray-400'
                            }`}
                          >
                            {product.is_active ? 'Active' : 'Inactive'}
                          </span>
                        </div>
                      </div>

                      {/* Actions Menu */}
                      {selectedProduct === product.id && (
                        <div className="mt-3 flex items-center gap-2">
                          <button
                            onClick={() => handleStockUpdate(product.id)}
                            className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-semibold hover:bg-blue-600 transition-colors flex items-center gap-2"
                          >
                            <Package className="w-4 h-4" />
                            Update Stock
                          </button>
                          <button
                            onClick={() => handleToggleStatus(product.id)}
                            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2 ${
                              product.is_active
                                ? 'bg-orange-500 text-white hover:bg-orange-600'
                                : 'bg-green-500 text-white hover:bg-green-600'
                            }`}
                          >
                            {product.is_active ? (
                              <>
                                <ToggleLeft className="w-4 h-4" />
                                Deactivate
                              </>
                            ) : (
                              <>
                                <ToggleRight className="w-4 h-4" />
                                Activate
                              </>
                            )}
                          </button>
                          <button
                            onClick={() => handleDelete(product.id)}
                            className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm font-semibold hover:bg-red-600 transition-colors flex items-center gap-2"
                          >
                            <Trash2 className="w-4 h-4" />
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <ProductUploadModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onSuccess={() => {
          setShowUploadModal(false);
        }}
      />

      <div className="fixed bottom-0 left-0 right-0 z-50 glass-nav border-t border-gray-100 shadow-premium backdrop-premium">
        <Navigation currentPage={currentPage} onPageChange={onPageChange} />
      </div>
    </div>
  );
};
